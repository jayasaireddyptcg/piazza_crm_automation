import React, { useState } from 'react';
import { Search, Zap, GitBranch, Activity } from 'lucide-react';
import { nodeRegistry } from '../../nodeRegistry';
import { Input } from '../ui/Input';

interface SidebarProps {
  onNodeDragStart: (event: React.DragEvent, nodeType: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNodeDragStart }) => {
  const [activeTab, setActiveTab] = useState<'trigger' | 'condition' | 'action'>('trigger');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNodes = nodeRegistry.filter(node => {
    const matchesTab = node.category === activeTab;
    const matchesSearch = node.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         node.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const tabs = [
    { id: 'trigger' as const, label: 'Triggers', icon: Zap },
    { id: 'condition' as const, label: 'Conditions', icon: GitBranch },
    { id: 'action' as const, label: 'Actions', icon: Activity },
  ];

  return (
    <div className="w-80 bg-zinc-900/40 backdrop-blur-md border-r border-white/5 flex flex-col">
      <div className="p-4 border-b border-white/5">
        <h2 className="text-sm font-mono uppercase tracking-wider text-zinc-400 mb-3">Node Library</h2>
        <Input
          type="text"
          placeholder="Search nodes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="text-xs"
        />
      </div>

      <div className="flex border-b border-white/5">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-3 text-[10px] font-mono uppercase tracking-wider transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-white/5 text-white border-b-2 border-blue-500'
                  : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4 mx-auto mb-1" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredNodes.map(node => {
          const Icon = node.icon;
          return (
            <div
              key={node.id}
              draggable
              onDragStart={(e) => onNodeDragStart(e, node.id)}
              className={`group ${
                node.colorClass
              } border ${node.borderClass} rounded-xl p-3 cursor-grab active:cursor-grabbing hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl ${node.glowClass}`}
              data-testid={`node-library-${node.id}`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-0.5">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-white mb-1">{node.label}</h3>
                  <p className="text-[10px] text-zinc-400 leading-relaxed">{node.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
