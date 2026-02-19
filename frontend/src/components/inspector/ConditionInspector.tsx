import React, { useState, useEffect } from 'react';
import { ConditionConfig } from '../../types/node';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';

interface ConditionInspectorProps {
  config: ConditionConfig;
  onUpdate: (config: ConditionConfig) => void;
}

export const ConditionInspector: React.FC<ConditionInspectorProps> = ({ config, onUpdate }) => {
  const [localConfig, setLocalConfig] = useState<ConditionConfig>(config);

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleChange = (key: keyof ConditionConfig, value: any) => {
    const newConfig = { ...localConfig, [key]: value };
    setLocalConfig(newConfig);
    onUpdate(newConfig);
  };

  const fieldOptions = [
    { value: 'assigned_agent', label: 'Assigned Agent' },
    { value: 'lead_category', label: 'Lead Category' },
    { value: 'last_contact_date', label: 'Last Contact Date' },
    { value: 'email', label: 'Email' },
    { value: 'source', label: 'Source' },
    { value: 'type', label: 'Type' },
    { value: 'first_name', label: 'First Name' },
  ];

  const operatorOptions = [
    { value: 'equals', label: 'Equals' },
    { value: 'not_equals', label: 'Not Equals' },
    { value: 'is_any_of', label: 'Is Any Of' },
    { value: 'is_not_any_of', label: 'Is Not Any Of' },
    { value: 'contains', label: 'Contains' },
    { value: 'before', label: 'Before' },
    { value: 'after', label: 'After' },
  ];

  return (
    <div className="space-y-4">
      <p className="text-xs text-zinc-400 mb-4">
        Define conditions to control workflow execution path
      </p>

      <Select
        label="Field"
        value={localConfig.field}
        onChange={(e) => handleChange('field', e.target.value)}
        options={fieldOptions}
      />

      <Select
        label="Operator"
        value={localConfig.operator}
        onChange={(e) => handleChange('operator', e.target.value)}
        options={operatorOptions}
      />

      <Input
        label="Value"
        value={typeof localConfig.value === 'string' ? localConfig.value : ''}
        onChange={(e) => handleChange('value', e.target.value)}
        placeholder="Enter comparison value"
      />

      <div className="pt-4 border-t border-white/5">
        <Select
          label="Logic (for multiple conditions)"
          value={localConfig.logic || 'AND'}
          onChange={(e) => handleChange('logic', e.target.value)}
          options={[
            { value: 'AND', label: 'AND' },
            { value: 'OR', label: 'OR' },
          ]}
        />
      </div>
    </div>
  );
};
