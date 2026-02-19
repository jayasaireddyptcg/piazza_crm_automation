import { Node as ReactFlowNode, Edge } from '@xyflow/react';
import { Lead, Task } from './lead';

export type NodeType = 'trigger' | 'condition' | 'action';

export type TriggerType = 
  | 'lead_created'
  | 'lead_updated'
  | 'lead_status_changed'
  | 'lead_assigned'
  | 'schedule'
  | 'webhook'
  | 'manual_input';

export type ConditionField = 
  | 'assigned_agent'
  | 'lead_category'
  | 'last_contact_date'
  | 'email'
  | 'source'
  | 'type'
  | 'first_name';

export type ConditionOperator = 
  | 'equals'
  | 'not_equals'
  | 'is_any_of'
  | 'is_not_any_of'
  | 'contains'
  | 'before'
  | 'after';

export type ActionType =
  | 'create_note'
  | 'send_email'
  | 'send_sms'
  | 'assign_agent'
  | 'change_category'
  | 'create_task';

export interface ManualInputConfig {
  lead: Partial<Lead>;
}

export interface WebhookTriggerConfig {
  webhook_url?: string;
}

export interface ScheduleTriggerConfig {
  interval: 'daily' | 'weekly' | 'monthly' | 'custom';
  cron?: string;
  time?: string;
}

export interface ConditionConfig {
  field: ConditionField;
  operator: ConditionOperator;
  value: string | string[] | Date;
  logic?: 'AND' | 'OR';
}

export interface CreateNoteConfig {
  note_content: string;
}

export interface SendEmailConfig {
  to: string;
  subject: string;
  body: string;
}

export interface SendSMSConfig {
  phone: string;
  message: string;
}

export interface AssignAgentConfig {
  agent_id: string;
}

export interface ChangeCategoryConfig {
  category: string;
}

export interface CreateTaskConfig {
  type: 'Call' | 'Follow Up';
  priority: 'Low' | 'Medium' | 'High';
  agent: string;
  description?: string;
  date: string;
  time?: string;
  all_day?: boolean;
}

export type NodeConfig = 
  | ManualInputConfig
  | WebhookTriggerConfig
  | ScheduleTriggerConfig
  | ConditionConfig
  | CreateNoteConfig
  | SendEmailConfig
  | SendSMSConfig
  | AssignAgentConfig
  | ChangeCategoryConfig
  | CreateTaskConfig;

export interface AutomationNode extends ReactFlowNode {
  data: {
    label: string;
    nodeType: NodeType;
    subType: TriggerType | ActionType | 'condition';
    config: NodeConfig;
    status?: 'idle' | 'running' | 'success' | 'error';
  };
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  nodes: AutomationNode[];
  edges: Edge[];
  execution_mode: 'once' | 'recurring';
  schedule?: ScheduleTriggerConfig;
  created_at: string;
  updated_at: string;
}
