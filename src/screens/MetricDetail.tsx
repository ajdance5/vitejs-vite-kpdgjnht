import React from 'react';
import { ArrowLeft, Share2, Info, ChevronDown, Plus } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Dot,
} from 'recharts';
import type { Screen } from '../types';
import chatbotImg from '../assets/chatbot.png';
interface MetricDetailProps {
  onNavigate: (screen: Screen) => void;
  onOpenChat: () => void;
}

const mockData = [
  { date: "Jan '21", sys: 85, dia: 65 },
  { date: '', sys: 125, dia: 80 },
  { date: "Apr '22", sys: 110, dia: 55 },
  { date: '', sys: 125, dia: 80 },
  { date: '', sys: 135, dia: 105 },
  { date: "Aug '23", sys: 182, dia: 113 },
];

export const MetricDetail: React.FC<MetricDetailProps> = ({
  onNavigate,
  onOpenChat,
}) => {
  const [showNudge, setShowNudge] = React.useState(false);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowNudge(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="h-full flex flex-col bg-white overflow-y-auto no-scrollbar pb-24 relative">
      {/* Header */}
      <div className="px-4 py-3 flex justify-between items-center pt-12">
        <div className="flex items-center space-x-2">
          <button onClick={() => onNavigate('results')} className="p-1 -ml-1">
            <ArrowLeft className="w-6 h-6 text-[#3b2c59]" />
          </button>
          <h1 className="text-xl font-medium text-[#3b2c59]">Cardiovascular</h1>
        </div>
        <button>
          <Share2 className="w-5 h-5 text-[#3b2c59]" />
        </button>
      </div>

      <div className="px-6 pt-4">
        {/* Metric Title */}
        <div className="flex items-center space-x-1 mb-2">
          <h2 className="text-lg text-[#3b2c59]">Blood Pressure</h2>
          <ChevronDown className="w-4 h-4 text-[#3b2c59]" />
        </div>

        {/* Value & Badge */}
        <div className="flex items-end space-x-3 mb-1">
          <div className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-red-600 mr-2 mb-2"></div>
            <span className="text-5xl font-light tracking-tight text-gray-900">
              182/113
            </span>
            <span className="text-sm text-gray-600 ml-1 mb-2">mmHg</span>
          </div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded border border-red-200">
              Severe
            </span>
            <Info className="w-5 h-5 text-gray-400" />
          </div>
        </div>
        <p className="text-xs text-gray-500 mb-6">Measured on: 08-Nov-2021</p>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button className="flex-1 pb-3 border-b-2 border-[#3b2c59] text-[#3b2c59] font-medium flex justify-center items-center space-x-2">
            <GraphIcon />
            <span>Graph</span>
          </button>
          <button className="flex-1 pb-3 text-gray-500 font-medium flex justify-center items-center space-x-2">
            <TableIcon />
            <span>Table</span>
          </button>
        </div>

        {/* Chart Area */}
        <div className="h-48 w-full mb-8">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={mockData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#eee"
              />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#666' }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: '#666' }}
                ticks={[50, 100, 190]}
              />

              {/* Systolic Line */}
              <Line
                type="linear"
                dataKey="sys"
                stroke="#2563eb"
                strokeWidth={2}
                dot={<CustomDot />}
                activeDot={false}
                isAnimationActive={false}
              />
              {/* Diastolic Line */}
              <Line
                type="linear"
                dataKey="dia"
                stroke="#2563eb"
                strokeWidth={2}
                dot={<CustomDot />}
                activeDot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recommendations */}
        <div className="mb-8">
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            Your recommendations
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Your blood pressure is high. Speak to your doctor or pharmacist in
            the next 3 weeks, unless you have done so recently.
          </p>
        </div>

        {/* FAQs */}
        <div>
          <h3 className="text-xl font-medium text-gray-900 mb-4">
            Common questions about Blood Pressure
          </h3>

          <div className="border-t border-gray-200 py-4 flex justify-between items-center">
            <span className="font-bold text-gray-900">
              What is blood pressure?
            </span>
            <Plus className="w-5 h-5 text-gray-500" />
          </div>

          <div className="border-t border-gray-200 py-4 flex justify-between items-center">
            <span className="font-bold text-gray-900">
              What contributes to high blood pressure?
            </span>
            <Plus className="w-5 h-5 text-gray-500" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 right-4 flex flex-col items-end z-30">
        {/* ✅ Chat bubble */}
        {showNudge && (
          <div className="mb-2 bg-white border border-gray-200 shadow-md px-3 py-2 rounded-lg text-sm text-gray-800 animate-fade-in">
            Need help understanding this result?
          </div>
        )}

        {/* ✅ Bot button */}
        <button
          onClick={onOpenChat}
          className="w-16 h-16 bg-blue-50 rounded-full shadow-lg border-2 border-blue-100 flex items-center justify-center hover:scale-105 transition-transform"
        >
          <img
            src={chatbotImg}
            alt="Chatbot"
            className="w-10 h-10 object-contain"
          />
        </button>
      </div>
    </div>
  );
};

// Custom dot for Recharts to match screenshot (colored rings)
const CustomDot = (props: any) => {
  const { cx, cy, value } = props;
  let color = '#eab308'; // yellow/orange
  if (value > 130) color = '#dc2626'; // red

  return (
    <svg x={cx - 5} y={cy - 5} width={10} height={10}>
      <circle cx="5" cy="5" r="4" fill="white" stroke={color} strokeWidth="2" />
    </svg>
  );
};

const GraphIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

const TableIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="3" y1="15" x2="21" y2="15" />
    <line x1="9" y1="3" x2="9" y2="21" />
    <line x1="15" y1="3" x2="15" y2="21" />
  </svg>
);
