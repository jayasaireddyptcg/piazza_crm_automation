import React, { useState, useEffect } from 'react';
import { ActionType } from '../../types/node';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Select } from '../ui/Select';
import { Toggle } from '../ui/Toggle';
import { mockAgents, mockCategories } from '../../data/mockData';

interface ActionInspectorProps {
  subType: ActionType;
  config: any;
  onUpdate: (config: any) => void;
}

export const ActionInspector: React.FC<ActionInspectorProps> = ({ subType, config, onUpdate }) => {
  const [localConfig, setLocalConfig] = useState(config);

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleChange = (key: string, value: any) => {
    const newConfig = { ...localConfig, [key]: value };
    setLocalConfig(newConfig);
    onUpdate(newConfig);
  };

  if (subType === 'create_note') {
    return (
      <div className="space-y-4">
        <TextArea
          label="Note Content"
          value={localConfig.note_content || ''}
          onChange={(e) => handleChange('note_content', e.target.value)}
          placeholder="Enter note content..."
          rows={6}
        />
      </div>
    );
  }

  if (subType === 'send_email') {
    return (
      <div className="space-y-4">
        <Input
          label="To"
          type="email"
          value={localConfig.to || '{{lead.email}}'}
          onChange={(e) => handleChange('to', e.target.value)}
          placeholder="{{lead.email}}"
        />
        
        <Input
          label="Subject"
          value={localConfig.subject || ''}
          onChange={(e) => handleChange('subject', e.target.value)}
          placeholder="Email subject"
        />
        
        <TextArea
          label="Body"
          value={localConfig.body || ''}
          onChange={(e) => handleChange('body', e.target.value)}
          placeholder="Email body content..."
          rows={8}
        />

        <div className="bg-zinc-950/40 border border-white/10 rounded-lg p-3">
          <p className="text-[10px] text-zinc-500 font-mono">Available variables:</p>
          <code className="text-xs text-emerald-400 font-mono block mt-1">
            {'{{lead.first_name}}, {{lead.email}}, {{lead.phone}}'}
          </code>
        </div>
      </div>
    );
  }

  if (subType === 'send_sms') {
    return (
      <div className="space-y-4">
        <Input
          label="Phone"
          type="tel"
          value={localConfig.phone || '{{lead.phone}}'}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="{{lead.phone}}"
        />
        
        <TextArea
          label="Message"
          value={localConfig.message || ''}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="SMS message content..."
          rows={4}
          maxLength={160}
        />
        
        <p className="text-[10px] text-zinc-500">
          Character count: {(localConfig.message || '').length} / 160
        </p>
      </div>
    );
  }

  if (subType === 'assign_agent') {
    return (
      <div className="space-y-4">
        <Select
          label="Agent"
          value={localConfig.agent_id || ''}
          onChange={(e) => handleChange('agent_id', e.target.value)}
          options={[
            { value: '', label: 'Select an agent' },
            ...mockAgents.map(agent => ({ value: agent.id, label: agent.name })),
          ]}
        />
      </div>
    );
  }

  if (subType === 'change_category') {
    return (
      <div className="space-y-4">
        <Select
          label="Category"
          value={localConfig.category || ''}
          onChange={(e) => handleChange('category', e.target.value)}
          options={[
            { value: '', label: 'Select a category' },
            ...mockCategories.map(cat => ({ value: cat, label: cat })),
          ]}
        />
      </div>
    );
  }

  if (subType === 'create_task') {
    return (
      <div className="space-y-4">
        <Select
          label="Task Type"
          value={localConfig.type || 'Call'}
          onChange={(e) => handleChange('type', e.target.value)}
          options={[
            { value: 'Call', label: 'Call' },
            { value: 'Follow Up', label: 'Follow Up' },
          ]}
        />
        
        <Select
          label="Priority"
          value={localConfig.priority || 'Medium'}
          onChange={(e) => handleChange('priority', e.target.value)}
          options={[
            { value: 'Low', label: 'Low' },
            { value: 'Medium', label: 'Medium' },
            { value: 'High', label: 'High' },
          ]}
        />
        
        <Select
          label="Assign To"
          value={localConfig.agent || ''}
          onChange={(e) => handleChange('agent', e.target.value)}
          options={[
            { value: '', label: 'Select an agent' },
            ...mockAgents.map(agent => ({ value: agent.id, label: agent.name })),
          ]}
        />
        
        <TextArea
          label="Description"
          value={localConfig.description || ''}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Task description..."
          rows={3}
        />
        
        <Input
          label="Date"
          type="date"
          value={localConfig.date || ''}
          onChange={(e) => handleChange('date', e.target.value)}
        />
        
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <Input
              label="Time"
              type="time"
              value={localConfig.time || ''}
              onChange={(e) => handleChange('time', e.target.value)}
              disabled={localConfig.all_day}
            />
          </div>
          <div className="pt-6">
            <Toggle
              label="All Day"
              checked={localConfig.all_day || false}
              onChange={(checked) => handleChange('all_day', checked)}
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
};
