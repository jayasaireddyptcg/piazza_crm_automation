import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-[10px] uppercase tracking-wider text-zinc-400 font-mono">
          {label}
        </label>
      )}
      <textarea
        className={`w-full bg-zinc-900/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 backdrop-blur-md transition-all duration-200 min-h-[100px] ${className}`}
        {...props}
      />
    </div>
  );
};
