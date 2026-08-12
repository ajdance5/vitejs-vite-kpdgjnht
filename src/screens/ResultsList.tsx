import React from 'react';
import { ChevronRight, MoreVertical, ArrowLeft } from 'lucide-react';
import type { Screen } from '../types';

import actNowIcon from '../assets/actnow.png';
import needsAttentionIcon from '../assets/needsattention.png';
import onTrackIcon from '../assets/ontrack.png';
import chatbotImg from '../assets/chatbot.png';

interface ResultsListProps {
  onNavigate: (screen: Screen) => void;
  onOpenChat: () => void;
}

export const ResultsList: React.FC<ResultsListProps> = ({
  onNavigate,
  onOpenChat,
}) => {
  return (
    <div className="h-full flex flex-col bg-[#f4f4f6] overflow-hidden relative">
      {/* Header */}
      <div className="bg-white px-4 py-3 flex justify-between items-center pt-12 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <button onClick={() => onNavigate('dashboard')} className="p-1 -ml-1">
            <ArrowLeft className="w-6 h-6 text-[#0f4c81]" />
          </button>
          <h1 className="text-xl font-semibold text-[#0f4c81]">
            My Health Results
          </h1>
        </div>
        <button>
          <MoreVertical className="w-6 h-6 text-[#0f4c81]" />
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white px-4 py-3 flex space-x-2 overflow-x-auto no-scrollbar border-b border-gray-100">
        <button className="px-4 py-1.5 bg-[#3b2c59] text-white rounded-full text-sm font-medium whitespace-nowrap">
          All
        </button>
        <button className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap flex items-center space-x-1">
          <img src={actNowIcon} className="w-4 h-4" />
          <span>Act Now</span>
        </button>
        <button className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap flex items-center space-x-1">
          <img src={needsAttentionIcon} className="w-4 h-4" />
          <span>Needs Attention</span>
        </button>
      </div>

      <div className="flex justify-end px-4 py-2 bg-[#f4f4f6]">
        <button className="flex items-center space-x-1 text-sm font-bold text-gray-800">
          <RefreshIcon />
          <span>Refresh result</span>
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-4 pb-24 space-y-4 no-scrollbar">
        {/* Category 1 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="px-4 py-3 bg-white border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 text-sm">
              Body Weight & Composition
            </h2>
          </div>

          <MetricRow
            icon={<img src={actNowIcon} className="w-8 h-8" />}
            name="Weight"
            date="03-Dec-2024"
            value="82"
            unit="kg"
            onClick={() => onNavigate('metric')}
          />
          <MetricRow
            icon={<img src={onTrackIcon} className="w-8 h-8" />}
            name="BMI"
            date="03-Dec-2024"
            value="24.3"
            unit="BMI"
            onClick={() => onNavigate('metric')}
          />
          <MetricRow
            icon={<img src={needsAttentionIcon} className="w-8 h-8" />}
            name="Body Fat"
            date="03-Dec-2024"
            value="21.1"
            unit="%"
            onClick={() => onNavigate('metric')}
          />
          <MetricRow
            icon={
              <div className="w-8 h-8 rounded-full border-2 border-gray-200"></div>
            }
            name="Height"
            date="03-Dec-2024"
            value="179"
            unit="cm"
            onClick={() => onNavigate('metric')}
          />
        </div>

        {/* Category 2 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="px-4 py-3 bg-white border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 text-sm">
              Cardiovascular Health
            </h2>
          </div>

          <MetricRow
            icon={<img src={actNowIcon} className="w-8 h-8" />}
            name="Blood Pressure"
            date="03-Dec-2024"
            value="189/98"
            unit="mmHg"
            onClick={() => onNavigate('metric')}
          />
          <MetricRow
            icon={<img src={onTrackIcon} className="w-8 h-8" />}
            name="Heart Rate"
            date="03-Dec-2024"
            value="56"
            unit="bpm"
            onClick={() => onNavigate('metric')}
          />
          <MetricRow
            icon={<img src={onTrackIcon} className="w-8 h-8" />}
            name="Smoking Status"
            date="03-Dec-2024"
            value="Non-Smoker"
            unit=""
            onClick={() => onNavigate('metric')}
          />
        </div>

        {/* Category 3 */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm">
          <div className="px-4 py-3 bg-white border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 text-sm">
              Metabolic Health
            </h2>
          </div>
          <MetricRow
            icon={<img src={needsAttentionIcon} className="w-8 h-8" />}
            name="Diabetes Risk"
            date="03-Dec-2024"
            value="7/10"
            unit=""
            onClick={() => onNavigate('metric')}
          />
        </div>
      </div>

      {/* Floating Chat Button */}
      <button
        onClick={onOpenChat}
        className="absolute bottom-20 right-4 w-16 h-16 bg-blue-50 rounded-full shadow-lg border-2 border-blue-100 flex items-center justify-center z-30 hover:scale-105 transition-transform"
      >
        <img
          src={chatbotImg}
          alt="Chatbot"
          className="w-10 h-10 object-contain"
        />
      </button>
    </div>
  );
};

const MetricRow = ({ icon, name, date, value, unit, onClick }: any) => (
  <div
    onClick={onClick}
    className="flex items-center justify-between px-4 py-3 border-b border-gray-50 last:border-0 cursor-pointer active:bg-gray-50"
  >
    <div className="flex items-center space-x-3">
      {icon}
      <div>
        <p className="text-gray-800 font-medium">{name}</p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
    </div>
    <div className="flex items-center space-x-2">
      <div className="text-right">
        <span className="text-[#0f4c81] font-semibold underline decoration-dotted underline-offset-4">
          {value}
        </span>
        {unit && <span className="text-[#0f4c81] text-xs ml-0.5">{unit}</span>}
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </div>
  </div>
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
