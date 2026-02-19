import { Lead, Task } from '../types/lead';
import { Workflow } from '../types/node';

export const mockLeads: Lead[] = [
  {
    id: 'lead-001',
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1-555-0123',
    address: '123 Main St, San Francisco, CA',
    source: 'Website',
    origin: 'Contact Form',
    category: 'Hot',
    type: 'B2B',
    status: 'New',
    score: 85,
    assigned_agent: 'agent-001',
    registered_date: '2025-01-15',
    last_activity: '2025-01-20',
    communication_count: 5,
    tags: ['enterprise', 'priority'],
  },
  {
    id: 'lead-002',
    first_name: 'Jane',
    last_name: 'Smith',
    email: 'jane.smith@company.io',
    phone: '+1-555-0456',
    source: 'Referral',
    category: 'Warm',
    type: 'B2C',
    status: 'Contacted',
    score: 65,
    assigned_agent: 'agent-002',
    registered_date: '2025-01-18',
    tags: ['small-business'],
  },
];

export const mockTasks: Task[] = [
  {
    id: 'task-001',
    lead_id: 'lead-001',
    type: 'Call',
    priority: 'High',
    agent: 'agent-001',
    description: 'Follow up on demo request',
    date: '2025-01-25',
    time: '14:00',
    status: 'Pending',
  },
  {
    id: 'task-002',
    lead_id: 'lead-002',
    type: 'Follow Up',
    priority: 'Medium',
    agent: 'agent-002',
    description: 'Send pricing information',
    date: '2025-01-26',
    all_day: true,
    status: 'Pending',
  },
];

export const mockAgents = [
  { id: 'agent-001', name: 'Alex Johnson' },
  { id: 'agent-002', name: 'Maria Garcia' },
  { id: 'agent-003', name: 'David Chen' },
  { id: 'agent-004', name: 'Sarah Williams' },
];

export const mockCategories = ['Hot', 'Warm', 'Cold', 'Qualified', 'Unqualified'];

export const sampleWorkflow: Workflow = {
  id: 'workflow-sample-001',
  name: 'Hot Lead Auto-Assignment',
  description: 'Automatically assign hot leads to top agents and create follow-up tasks',
  nodes: [
    {
      id: '1',
      type: 'custom',
      position: { x: 250, y: 100 },
      data: {
        label: 'Lead Created',
        nodeType: 'trigger',
        subType: 'lead_created',
        config: {},
      },
    },
    {
      id: '2',
      type: 'custom',
      position: { x: 250, y: 250 },
      data: {
        label: 'Check if Hot Lead',
        nodeType: 'condition',
        subType: 'condition',
        config: {
          field: 'lead_category',
          operator: 'equals',
          value: 'Hot',
        },
      },
    },
    {
      id: '3',
      type: 'custom',
      position: { x: 100, y: 400 },
      data: {
        label: 'Assign to Top Agent',
        nodeType: 'action',
        subType: 'assign_agent',
        config: {
          agent_id: 'agent-001',
        },
      },
    },
    {
      id: '4',
      type: 'custom',
      position: { x: 400, y: 400 },
      data: {
        label: 'Create Follow-up Task',
        nodeType: 'action',
        subType: 'create_task',
        config: {
          type: 'Call',
          priority: 'High',
          agent: 'agent-001',
          description: 'Initial contact for hot lead',
          date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        },
      },
    },
  ],
  edges: [
    { id: 'e1-2', source: '1', target: '2', animated: true },
    { id: 'e2-3', source: '2', target: '3', label: 'true', animated: true },
    { id: 'e2-4', source: '2', target: '4', label: 'true', animated: true },
  ],
  execution_mode: 'recurring',
  schedule: {
    interval: 'daily',
    time: '09:00',
  },
  created_at: '2025-01-20T10:00:00Z',
  updated_at: '2025-01-20T10:00:00Z',
};
