import React from 'react';
import { Landmark } from 'lucide-react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex w-full mb-6 justify-start">
      <div className="flex max-w-[85%] md:max-w-[75%] flex-row">
        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-slate-800 mr-3 flex items-center justify-center">
          <Landmark className="h-5 w-5 text-white" />
        </div>
        <div className="flex flex-col items-start">
          <div className="px-5 py-4 rounded-2xl shadow-sm bg-white border border-slate-200 rounded-tl-none flex items-center space-x-2">
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};
