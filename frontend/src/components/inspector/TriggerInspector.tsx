import React, { useState, useEffect } from 'react';
import { TriggerType } from '../../types/node';
import { Input } from '../ui/Input';
import { TextArea } from '../ui/TextArea';
import { Select } from '../ui/Select';
import { Toggle } from '../ui/Toggle';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';

interface TriggerInspectorProps {
  subType: TriggerType;
  config: any;
  onUpdate: (config: any) => void;
}

export const TriggerInspector: React.FC<TriggerInspectorProps> = ({ subType, config, onUpdate }) => {
  const [localConfig, setLocalConfig] = useState(config);

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleChange = (key: string, value: any) => {
    const newConfig = { ...localConfig, [key]: value };
    setLocalConfig(newConfig);
    onUpdate(newConfig);
  };

  const handleLeadFieldChange = (field: string, value: any) => {
    const newLead = { ...localConfig.lead, [field]: value };
    const newConfig = { ...localConfig, lead: newLead };
    setLocalConfig(newConfig);
    onUpdate(newConfig);
  };

  const copyWebhookUrl = () => {
    const url = localConfig.webhook_url || 'POST /api/workflows/:id/webhook';
    navigator.clipboard.writeText(url);
    toast.success('Webhook URL copied to clipboard');
  };

  if (subType === 'manual_input') {
    return (
      <div className="space-y-4">
        <p className="text-xs text-zinc-400 mb-4">
          TEST MODE: Manually input lead data to test your workflow
        </p>
        
        <Input
          label="First Name"
          value={localConfig.lead?.first_name || ''}
          onChange={(e) => handleLeadFieldChange('first_name', e.target.value)}
          placeholder="John"
        />
        
        <Input
          label="Last Name"
          value={localConfig.lead?.last_name || ''}
          onChange={(e) => handleLeadFieldChange('last_name', e.target.value)}
          placeholder="Doe"
        />
        
        <Input
          label="Email"
          type="email"
          value={localConfig.lead?.email || ''}
          onChange={(e) => handleLeadFieldChange('email', e.target.value)}
          placeholder="john@example.com"
        />
        
        <Input
          label="Phone"
          value={localConfig.lead?.phone || ''}
          onChange={(e) => handleLeadFieldChange('phone', e.target.value)}
          placeholder="+1-555-0123"
        />
        
        <Input
          label="Category"
          value={localConfig.lead?.category || ''}
          onChange={(e) => handleLeadFieldChange('category', e.target.value)}
          placeholder="Hot"
        />
        
        <Input
          label="Source"
          value={localConfig.lead?.source || ''}
          onChange={(e) => handleLeadFieldChange('source', e.target.value)}
          placeholder="Website"
        />

        <div className="pt-4 border-t border-white/5">
          <TextArea
            label="JSON Preview"
            value={JSON.stringify(localConfig.lead, null, 2)}
            readOnly
            className="font-mono text-xs"
          />
        </div>
      </div>
    );
  }

  if (subType === 'webhook') {
    return (
      <div className="space-y-4">
        <p className="text-xs text-zinc-400 mb-4">
          Trigger this workflow via HTTP POST request
        </p>
        
        <div className="bg-zinc-950/40 border border-white/10 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase text-zinc-500">Webhook Endpoint</span>
            <button
              onClick={copyWebhookUrl}
              className="text-zinc-400 hover:text-white transition-colors duration-200"
              data-testid="copy-webhook-url"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <code className="text-xs text-emerald-400 font-mono block break-all">
            POST /api/workflows/:id/webhook
          </code>
        </div>

        <div className="bg-zinc-950/40 border border-white/10 rounded-lg p-4">
          <span className="text-[10px] font-mono uppercase text-zinc-500 block mb-2">Sample Payload</span>
          <pre className="text-xs text-zinc-400 font-mono overflow-x-auto">
{`{
  "lead": {
    "first_name": "John",
    "email": "john@example.com",
    "category": "Hot"
  }
}`}
          </pre>
        </div>
      </div>
    );
  }

  if (subType === 'schedule') {
    return (
      <div className="space-y-4">
        <Select
          label="Interval"
          value={localConfig.interval || 'daily'}
          onChange={(e) => handleChange('interval', e.target.value)}
          options={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
            { value: 'custom', label: 'Custom (Cron)' },
          ]}
        />
        
        {localConfig.interval !== 'custom' && (
          <Input
            label="Time"
            type="time"
            value={localConfig.time || '09:00'}
            onChange={(e) => handleChange('time', e.target.value)}
          />
        )}
        
        {localConfig.interval === 'custom' && (
          <Input
            label="Cron Expression"
            value={localConfig.cron || ''}
            onChange={(e) => handleChange('cron', e.target.value)}
            placeholder="0 9 * * *"
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-zinc-400">
        This trigger activates automatically when the specified event occurs in your CRM.
      </p>
      <div className="bg-zinc-950/40 border border-white/10 rounded-lg p-4">
        <p className="text-xs text-emerald-400 font-mono">No configuration required</p>
      </div>
    </div>
  );
};
