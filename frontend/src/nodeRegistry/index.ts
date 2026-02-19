import { 
  Zap, 
  RefreshCw, 
  UserCheck, 
  Users, 
  Clock, 
  Webhook, 
  PenTool,
  GitBranch,
  StickyNote,
  Mail,
  MessageSquare,
  UserPlus,
  FolderEdit,
  CheckSquare
} from 'lucide-react';
import { TriggerType, ActionType } from '../types/node';

interface NodeDefinition {
  id: string;
  label: string;
  icon: any;
  colorClass: string;
  borderClass: string;
  glowClass: string;
  category: 'trigger' | 'condition' | 'action';
  subType: TriggerType | ActionType | 'condition';
  description: string;
  defaultConfig: any;
}

export const nodeRegistry: NodeDefinition[] = [
  {
    id: 'lead_created',
    label: 'Lead Created',
    icon: Zap,
    colorClass: 'bg-blue-950/40',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    category: 'trigger',
    subType: 'lead_created',
    description: 'Triggers when a new lead is created',
    defaultConfig: {},
  },
  {
    id: 'lead_updated',
    label: 'Lead Updated',
    icon: RefreshCw,
    colorClass: 'bg-blue-950/40',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    category: 'trigger',
    subType: 'lead_updated',
    description: 'Triggers when a lead is updated',
    defaultConfig: {},
  },
  {
    id: 'lead_status_changed',
    label: 'Lead Status Changed',
    icon: GitBranch,
    colorClass: 'bg-blue-950/40',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    category: 'trigger',
    subType: 'lead_status_changed',
    description: 'Triggers when lead status changes',
    defaultConfig: {},
  },
  {
    id: 'lead_assigned',
    label: 'Lead Assigned',
    icon: UserCheck,
    colorClass: 'bg-blue-950/40',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    category: 'trigger',
    subType: 'lead_assigned',
    description: 'Triggers when a lead is assigned to an agent',
    defaultConfig: {},
  },
  {
    id: 'schedule',
    label: 'Schedule Trigger',
    icon: Clock,
    colorClass: 'bg-blue-950/40',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    category: 'trigger',
    subType: 'schedule',
    description: 'Triggers at scheduled intervals',
    defaultConfig: {
      interval: 'daily',
      time: '09:00',
    },
  },
  {
    id: 'webhook',
    label: 'Webhook Trigger',
    icon: Webhook,
    colorClass: 'bg-blue-950/40',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    category: 'trigger',
    subType: 'webhook',
    description: 'Triggers via webhook POST request',
    defaultConfig: {
      webhook_url: '',
    },
  },
  {
    id: 'manual_input',
    label: 'Manual Lead Input',
    icon: PenTool,
    colorClass: 'bg-blue-950/40',
    borderClass: 'border-blue-500/30',
    glowClass: 'shadow-blue-500/20',
    category: 'trigger',
    subType: 'manual_input',
    description: 'Test mode: manually input lead data',
    defaultConfig: {
      lead: {
        first_name: '',
        email: '',
      },
    },
  },
  {
    id: 'condition',
    label: 'Condition',
    icon: GitBranch,
    colorClass: 'bg-amber-950/40',
    borderClass: 'border-amber-500/30',
    glowClass: 'shadow-amber-500/20',
    category: 'condition',
    subType: 'condition',
    description: 'Conditional logic based on lead data',
    defaultConfig: {
      field: 'lead_category',
      operator: 'equals',
      value: '',
    },
  },
  {
    id: 'create_note',
    label: 'Create Note',
    icon: StickyNote,
    colorClass: 'bg-emerald-950/40',
    borderClass: 'border-emerald-500/30',
    glowClass: 'shadow-emerald-500/20',
    category: 'action',
    subType: 'create_note',
    description: 'Add a note to the lead',
    defaultConfig: {
      note_content: '',
    },
  },
  {
    id: 'send_email',
    label: 'Send Email',
    icon: Mail,
    colorClass: 'bg-emerald-950/40',
    borderClass: 'border-emerald-500/30',
    glowClass: 'shadow-emerald-500/20',
    category: 'action',
    subType: 'send_email',
    description: 'Send an email to the lead',
    defaultConfig: {
      to: '{{lead.email}}',
      subject: '',
      body: '',
    },
  },
  {
    id: 'send_sms',
    label: 'Send SMS',
    icon: MessageSquare,
    colorClass: 'bg-emerald-950/40',
    borderClass: 'border-emerald-500/30',
    glowClass: 'shadow-emerald-500/20',
    category: 'action',
    subType: 'send_sms',
    description: 'Send SMS to the lead',
    defaultConfig: {
      phone: '{{lead.phone}}',
      message: '',
    },
  },
  {
    id: 'assign_agent',
    label: 'Assign Agent',
    icon: UserPlus,
    colorClass: 'bg-emerald-950/40',
    borderClass: 'border-emerald-500/30',
    glowClass: 'shadow-emerald-500/20',
    category: 'action',
    subType: 'assign_agent',
    description: 'Assign lead to an agent',
    defaultConfig: {
      agent_id: '',
    },
  },
  {
    id: 'change_category',
    label: 'Change Lead Category',
    icon: FolderEdit,
    colorClass: 'bg-emerald-950/40',
    borderClass: 'border-emerald-500/30',
    glowClass: 'shadow-emerald-500/20',
    category: 'action',
    subType: 'change_category',
    description: 'Change the lead category',
    defaultConfig: {
      category: '',
    },
  },
  {
    id: 'create_task',
    label: 'Create Task',
    icon: CheckSquare,
    colorClass: 'bg-emerald-950/40',
    borderClass: 'border-emerald-500/30',
    glowClass: 'shadow-emerald-500/20',
    category: 'action',
    subType: 'create_task',
    description: 'Create a task for the lead',
    defaultConfig: {
      type: 'Call',
      priority: 'Medium',
      agent: '',
      date: new Date().toISOString().split('T')[0],
    },
  },
];

export const getNodeDefinition = (subType: string) => {
  return nodeRegistry.find(node => node.id === subType);
};
