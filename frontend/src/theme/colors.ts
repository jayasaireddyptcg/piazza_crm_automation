export const colors = {
  base: {
    background: '#000000',
    canvas: 'rgb(9, 9, 11)', // zinc-950
    surface: 'rgba(24, 24, 27, 0.4)', // zinc-900/40
    divider: '#1f1f1f',
  },
  borders: {
    subtle: 'rgba(255, 255, 255, 0.05)',
    medium: 'rgba(255, 255, 255, 0.1)',
  },
  accents: {
    trigger: '#3b82f6', // blue-500
    condition: '#f59e0b', // amber-500
    action: '#10b981', // emerald-500
    api: '#8b5cf6', // violet-500
    system: '#a855f7', // purple-500
  },
  status: {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6',
  },
};

export const getNodeColor = (nodeType: string, subType?: string) => {
  if (nodeType === 'trigger') return colors.accents.trigger;
  if (nodeType === 'condition') return colors.accents.condition;
  if (nodeType === 'action') return colors.accents.action;
  return colors.accents.system;
};
