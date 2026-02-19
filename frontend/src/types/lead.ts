export type Lead = {
  id: string;
  first_name: string;
  last_name?: string;
  email: string;
  phone?: string;
  address?: string;
  source?: string;
  origin?: string;
  category?: string;
  type?: string;
  status?: string;
  score?: number;
  assigned_agent?: string;
  registered_date?: string;
  last_activity?: string;
  last_task?: string;
  communication_count?: number;
  tags?: string[];
};

export type Task = {
  id?: string;
  lead_id?: string;
  type: 'Call' | 'Follow Up';
  priority: 'Low' | 'Medium' | 'High';
  agent: string;
  description?: string;
  date: string;
  time?: string;
  all_day?: boolean;
  status?: 'Pending' | 'Active' | 'Overdue' | 'Completed';
};
