import React, { useCallback, useRef, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  NodeTypes,
  ReactFlowInstance,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CustomNode } from '../nodes/CustomNode';
import { AutomationNode } from '../../types/node';
import { getNodeDefinition } from '../../nodeRegistry';
import { Clock, Calendar } from 'lucide-react';
import { Select } from '../ui/Select';
import { Input } from '../ui/Input';
import { Toggle } from '../ui/Toggle';

const nodeTypes: NodeTypes = {
  custom: CustomNode,
};

interface CanvasProps {
  nodes: AutomationNode[];
  edges: any[];
  onNodesChange: (changes: any) => void;
  onEdgesChange: (changes: any) => void;
  onConnect: (connection: any) => void;
  onNodeClick: (event: React.MouseEvent, node: AutomationNode) => void;
  onAddNode: (node: AutomationNode) => void;
  executionMode: 'once' | 'recurring';
  schedule: any;
  onExecutionModeChange: (mode: 'once' | 'recurring') => void;
  onScheduleChange: (schedule: any) => void;
}

export const Canvas: React.FC<CanvasProps> = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onNodeClick,
  onAddNode,
  executionMode,
  schedule,
  onExecutionModeChange,
  onScheduleChange,
}) => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const nodeType = event.dataTransfer.getData('application/reactflow');
      if (!nodeType || !reactFlowInstance) return;

      const definition = getNodeDefinition(nodeType);
      if (!definition) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode: AutomationNode = {
        id: `${nodeType}-${Date.now()}`,
        type: 'custom',
        position,
        data: {
          label: definition.label,
          nodeType: definition.category,
          subType: definition.subType,
          config: definition.defaultConfig,
        },
      };

      onAddNode(newNode);
    },
    [reactFlowInstance, onAddNode]
  );

  return (
    <div className="flex-1 flex flex-col">
      <div
        ref={reactFlowWrapper}
        className="flex-1"
        onDrop={onDrop}
        onDragOver={onDragOver}
        data-testid="canvas-container"
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(event, node) => onNodeClick(event, node as AutomationNode)}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          fitView
          className="bg-zinc-950"
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="rgba(255, 255, 255, 0.05)"
          />
          <Controls className="bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-lg" />
          <MiniMap
            className="bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-lg"
            nodeColor={(node) => {
              const definition = getNodeDefinition((node.data as any).subType);
              if (!definition) return '#666';
              if (definition.category === 'trigger') return '#3b82f6';
              if (definition.category === 'condition') return '#f59e0b';
              return '#10b981';
            }}
          />
        </ReactFlow>
      </div>

      <div className="bg-zinc-900/40 backdrop-blur-md border-t border-white/5 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Automation Settings
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => onExecutionModeChange('once')}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                executionMode === 'once'
                  ? 'bg-blue-950/40 border-blue-500/30 shadow-lg shadow-blue-500/20'
                  : 'bg-zinc-900/40 border-white/10 hover:border-white/20'
              }`}
              data-testid="execution-mode-once"
            >
              <h3 className="text-sm font-medium text-white mb-1">Run Once</h3>
              <p className="text-xs text-zinc-400">Execute one time only</p>
            </button>

            <button
              onClick={() => onExecutionModeChange('recurring')}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                executionMode === 'recurring'
                  ? 'bg-blue-950/40 border-blue-500/30 shadow-lg shadow-blue-500/20'
                  : 'bg-zinc-900/40 border-white/10 hover:border-white/20'
              }`}
              data-testid="execution-mode-recurring"
            >
              <h3 className="text-sm font-medium text-white mb-1">Recurring</h3>
              <p className="text-xs text-zinc-400">Execute on schedule</p>
            </button>
          </div>

          {executionMode === 'recurring' && (
            <div className="mt-4 grid grid-cols-2 gap-4 p-4 bg-zinc-950/40 border border-white/10 rounded-xl">
              <Select
                label="Interval"
                value={schedule.interval}
                onChange={(e) => onScheduleChange({ ...schedule, interval: e.target.value })}
                options={[
                  { value: 'daily', label: 'Daily' },
                  { value: 'weekly', label: 'Weekly' },
                  { value: 'monthly', label: 'Monthly' },
                  { value: 'custom', label: 'Custom (Cron)' },
                ]}
              />
              {schedule.interval !== 'custom' ? (
                <Input
                  label="Time"
                  type="time"
                  value={schedule.time}
                  onChange={(e) => onScheduleChange({ ...schedule, time: e.target.value })}
                />
              ) : (
                <Input
                  label="Cron Expression"
                  value={schedule.cron || ''}
                  onChange={(e) => onScheduleChange({ ...schedule, cron: e.target.value })}
                  placeholder="0 9 * * *"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
