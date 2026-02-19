import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { getNodeDefinition } from '../../nodeRegistry';
import { AutomationNode } from '../../types/node';

interface CustomNodeProps {
  data: AutomationNode['data'];
  selected: boolean;
}

export const CustomNode: React.FC<CustomNodeProps> = ({ data, selected }) => {
  const definition = getNodeDefinition(data.subType as string);
  
  if (!definition) return null;

  const Icon = definition.icon;
  const status = data.status || 'idle';

  const statusColors = {
    idle: '',
    running: 'border-blue-400 shadow-blue-400/40',
    success: 'border-emerald-400 shadow-emerald-400/40',
    error: 'border-red-400 shadow-red-400/40',
  };

  const statusIndicator = {
    idle: null,
    running: <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-400 rounded-full animate-pulse" />,
    success: <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full" />,
    error: <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full" />,
  };

  return (
    <div className="relative">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-zinc-700 border-2 border-white/20"
      />
      
      <div
        className={`
          ${definition.colorClass}
          ${definition.borderClass}
          ${definition.glowClass}
          ${selected ? 'ring-2 ring-white/50 scale-105' : ''}
          ${statusColors[status]}
          border-2 rounded-xl p-4 min-w-[200px] backdrop-blur-md
          hover:scale-105 transition-all duration-200 shadow-xl
          cursor-pointer relative
        `}
        data-testid={`canvas-node-${data.subType}`}
      >
        {statusIndicator[status]}
        
        <div className="flex items-center space-x-3 mb-2">
          <Icon className="w-5 h-5 text-white flex-shrink-0" />
          <span className="text-sm font-medium text-white">{data.label}</span>
        </div>
        
        <div className="text-[10px] text-zinc-400 font-mono uppercase">
          {definition.category}
        </div>
        
        {Object.keys(data.config).length > 0 && (
          <div className="mt-3 pt-3 border-t border-white/10">
            <div className="text-[10px] text-zinc-500 truncate">
              {JSON.stringify(data.config).slice(0, 50)}...
            </div>
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-zinc-700 border-2 border-white/20"
      />
    </div>
  );
};
