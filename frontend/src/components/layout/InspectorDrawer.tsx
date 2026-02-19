import React from 'react';
import { X } from 'lucide-react';
import { AutomationNode } from '../../types/node';
import { TriggerInspector } from '../inspector/TriggerInspector';
import { ConditionInspector } from '../inspector/ConditionInspector';
import { ActionInspector } from '../inspector/ActionInspector';
import { Button } from '../ui/Button';

interface InspectorDrawerProps {
  node: AutomationNode | null;
  onClose: () => void;
  onUpdate: (nodeId: string, config: any) => void;
  onDelete: (nodeId: string) => void;
}

export const InspectorDrawer: React.FC<InspectorDrawerProps> = ({
  node,
  onClose,
  onUpdate,
  onDelete,
}) => {
  if (!node) return null;

  const handleUpdate = (config: any) => {
    onUpdate(node.id, config);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this node?')) {
      onDelete(node.id);
    }
  };

  return (
    <div className="w-96 bg-zinc-900/40 backdrop-blur-xl border-l border-white/5 flex flex-col">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-mono uppercase tracking-wider text-white">{node.data.label}</h2>
          <p className="text-[10px] text-zinc-500 mt-1 uppercase">{node.data.nodeType}</p>
        </div>
        <button
          onClick={onClose}
          className="text-zinc-400 hover:text-white transition-colors duration-200"
          data-testid="inspector-close-button"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {node.data.nodeType === 'trigger' && (
          <TriggerInspector
            subType={node.data.subType as any}
            config={node.data.config as any}
            onUpdate={handleUpdate}
          />
        )}
        {node.data.nodeType === 'condition' && (
          <ConditionInspector
            config={node.data.config as any}
            onUpdate={handleUpdate}
          />
        )}
        {node.data.nodeType === 'action' && (
          <ActionInspector
            subType={node.data.subType as any}
            config={node.data.config as any}
            onUpdate={handleUpdate}
          />
        )}
      </div>

      <div className="p-6 border-t border-white/5">
        <Button
          variant="danger"
          onClick={handleDelete}
          className="w-full"
          data-testid="delete-node-button"
        >
          Delete Node
        </Button>
      </div>
    </div>
  );
};
