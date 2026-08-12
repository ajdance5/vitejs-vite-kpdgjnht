import React from 'react';
import { User, ChevronRight, HeartPulse } from 'lucide-react';
import type { Screen } from '../types';
import chatbotImg from '../assets/chatbot.png';

interface DashboardProps {
  onNavigate: (screen: Screen) => void;
  onOpenChat: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onNavigate,
  onOpenChat,
}) => {
  return (
    <div className="h-full flex flex-col bg-[#f8f9fa] overflow-y-auto no-scrollbar pb-24">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex justify-between items-center pt-12 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <HeartPulse className="w-6 h-6 text-blue-500" />
          <span className="text-xl font-bold text-[#0f4c81]">SiSU</span>
          <span className="text-xl text-[#0f4c81]">HEALTH</span>
        </div>
        <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
          <User className="w-5 h-5 text-gray-600" />
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Vita Card */}
        <section>
          <div className="flex items-center space-x-2 mb-3">
            <div className="w-5 h-5 border border-gray-800 rounded flex items-center justify-center text-xs font-bold">
              ?
            </div>
            <h2 className="text-lg font-semibold text-gray-800">
              SiSU Health Companion
            </h2>
            <span className="bg-[#4db6ac] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              New
            </span>
          </div>

          <div
            onClick={onOpenChat}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center border border-blue-100">
                <img
                  src={chatbotImg}
                  alt="Chatbot"
                  className="w-10 h-10 object-contain"
                />
              </div>

              <div>
                <p className="text-gray-800 font-medium leading-tight mb-1">
                  Want a little help
                  <br />
                  understanding your results?
                </p>
                <p className="text-sm font-bold text-gray-900">
                  Chat with Vita now
                </p>
              </div>
            </div>
            <ChevronRight className="w-6 h-6 text-gray-400" />
          </div>
        </section>

        {/* Results Section */}
        <section>
          <div className="flex items-center space-x-2 mb-3">
            <ActivityIcon />
            <h2 className="text-lg font-semibold text-gray-800">Results</h2>
          </div>

          <div
            onClick={() => onNavigate('results')}
            className="bg-white rounded-xl p-4 shadow-sm border-2 border-[#4db6ac] cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-900">Latest Health Results</h3>
              <div className="flex items-center space-x-2">
                <span className="bg-[#4db6ac] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  New
                </span>
                <ChevronRight className="w-5 h-5 text-gray-800" />
              </div>
            </div>
            <p className="text-sm text-gray-600">
              12 Jul 2023 at Priceline Camberwell
            </p>
          </div>

          <div className="flex justify-end mt-2">
            <button className="flex items-center space-x-1 text-sm font-bold text-gray-800">
              <RefreshIcon />
              <span>Refresh result</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

// Simple custom icons to match screenshot
const ActivityIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const RefreshIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 2v6h-6" />
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  </svg>
);
