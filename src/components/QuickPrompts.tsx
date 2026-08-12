import React from 'react';
import type { QuickPrompt } from '../types';

interface QuickPromptsProps {
  prompts: QuickPrompt[];
  onSelect: (prompt: string) => void;
  disabled: boolean;
}

export const QuickPrompts: React.FC<QuickPromptsProps> = ({
  prompts,
  onSelect,
  disabled,
}) => {
  if (prompts.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {prompts.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelect(p.prompt)}
          disabled={disabled}
          className="text-sm bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-full hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {p.label}
        </button>
      ))}
    </div>
  );
};
