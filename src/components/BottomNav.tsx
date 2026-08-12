import React from 'react';
import { Home, Activity, QrCode, BookOpen, MapPin } from 'lucide-react';
import type { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentScreen,
  onNavigate,
}) => {
  return (
    <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 flex justify-between items-center px-6 py-2 pb-6 z-40">
      <button
        onClick={() => onNavigate('dashboard')}
        className={`flex flex-col items-center space-y-1 ${
          currentScreen === 'dashboard' ? 'text-[#0f4c81]' : 'text-gray-400'
        }`}
      >
        <Home
          className="w-6 h-6"
          fill={currentScreen === 'dashboard' ? 'currentColor' : 'none'}
        />
        <span className="text-[10px] font-medium">Home</span>
      </button>

      <button
        onClick={() => onNavigate('results')}
        className={`flex flex-col items-center space-y-1 ${
          currentScreen === 'results' || currentScreen === 'metric'
            ? 'text-[#0f4c81]'
            : 'text-gray-400'
        }`}
      >
        <Activity className="w-6 h-6" />
        <span className="text-[10px] font-medium">Results</span>
      </button>

      <button className="flex flex-col items-center justify-center -mt-6">
        <div className="bg-[#0f4c81] p-3 rounded-full shadow-lg text-white">
          <QrCode className="w-7 h-7" />
        </div>
      </button>

      <button className="flex flex-col items-center space-y-1 text-gray-400">
        <BookOpen className="w-6 h-6" />
        <span className="text-[10px] font-medium">Resources</span>
      </button>

      <button className="flex flex-col items-center space-y-1 text-gray-400">
        <MapPin className="w-6 h-6" />
        <span className="text-[10px] font-medium">Find Us</span>
      </button>
    </div>
  );
};
