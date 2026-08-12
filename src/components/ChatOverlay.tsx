import React, { useState, useEffect, useRef } from 'react';
import { XCircle, Send, ArrowUp, Delete } from 'lucide-react';
import type { Message } from '../types';
import { sendMessage } from '../services/chatService';
import autoAwesomeIcon from '../assets/Vector.svg';
import thumbUpIcon from '../assets/thumb_up.svg';
import thumbDownIcon from '../assets/thumb_down.svg';
import questionIcon from '../assets/question.svg';

import actNowIcon from '../assets/actnow.png';
import needsAttentionIcon from '../assets/needsattention.png';
import onTrackIcon from '../assets/ontrack.png';

interface ChatOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatMetricRow = ({ onClick }: { onClick?: () => void }) => (
  <div
    onClick={onClick}
    className="ml-[0px] mt-2 w-full bg-white rounded-lg border border-gray-100 flex items-center justify-between px-4 py-3 cursor-pointer active:bg-gray-50"
  >
    <div className="flex items-center space-x-3">
      <img src={actNowIcon} className="w-8 h-8" />
      <div>
        <p className="text-gray-800 font-medium">Blood Pressure</p>
        <p className="text-xs text-gray-500">03-Dec-2024</p>
      </div>
    </div>

    <div className="flex items-center space-x-2">
      <div className="text-right">
        <span className="text-[#0f4c81] font-semibold underline decoration-dotted underline-offset-4">
          189/98
        </span>
        <span className="text-[#0f4c81] text-xs ml-0.5">mmHg</span>
      </div>
    </div>
  </div>
);

// Custom Bot Avatar matching the screenshot
const BotAvatar = () => (
  <div className="w-15 h-15 rounded-full bg-[#e8eaf6] flex items-center justify-center flex-shrink-0 shadow-sm border border-gray-200 overflow-hidden">
    <img
      src="../src/assets/chatbot.png"
      alt="Chatbot"
      className="w-12 h-12 object-contain"
    />
  </div>
);

const FeedbackCard = ({
  feedbackSelection,
  setFeedbackSelection,
}: {
  feedbackSelection: 'yes' | 'no' | null;
  setFeedbackSelection: (value: 'yes' | 'no') => void;
}) => (
  <div className="ml-[0px] mt-3 w-full bg-[#CFDDFF] rounded-lg p-4 flex flex-col items-center text-center">
    <div className="mb-3">
      <img src={questionIcon} className="w-6 h-6" />
    </div>

    <p className="text-sm text-[#0D0422] mb-4">
      Are you finding this chat helpful?
    </p>

    <div className="flex gap-2 w-full">
      <button
        onClick={() => setFeedbackSelection('yes')}
        className={`flex-1 flex items-center justify-center gap-2 border rounded-lg py-2 text-sm transition-colors ${
          feedbackSelection === 'yes'
            ? 'bg-[#084C7C] text-[#CFDDFF] border-[#084C7C]'
            : 'border-[#0D0422] text-[#0D0422]'
        }`}
      >
        <img
          src={thumbUpIcon}
          className={`w-4 h-4 ${
            feedbackSelection === 'yes' ? 'brightness-0 invert' : ''
          }`}
        />
        Yes
      </button>

      <button
        onClick={() => setFeedbackSelection('no')}
        className={`flex-1 flex items-center justify-center gap-2 border rounded-lg py-2 text-sm transition-colors ${
          feedbackSelection === 'no'
            ? 'bg-[#084C7C] text-[#CFDDFF] border-[#084C7C]'
            : 'border-[#0D0422] text-[#0D0422]'
        }`}
      >
        <img
          src={thumbDownIcon}
          className={`w-4 h-4 ${
            feedbackSelection === 'no' ? 'brightness-0 invert' : ''
          }`}
        />
        No
      </button>
    </div>
  </div>
);

const Key = ({
  children,
  onClick,
  className = '',
  special = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
  special?: boolean;
}) => (
  <button
    onMouseDown={(e) => {
      e.preventDefault();
      onClick();
    }}
    className={`h-11 rounded-md shadow-[0_1px_0_rgba(0,0,0,0.3)] flex items-center justify-center text-lg active:bg-gray-300 transition-colors ${
      special ? 'bg-[#b3b8c0] text-black' : 'bg-white text-black'
    } ${className}`}
  >
    {children}
  </button>
);

export const ChatOverlay: React.FC<ChatOverlayProps> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [feedbackSelection, setFeedbackSelection] = useState<
    'yes' | 'no' | null
  >(null);
  const [userType, setUserType] = useState<'bp_high' | 'diabetes_high'>(
    'bp_high'
  );

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsLoading(true);

      setTimeout(() => {
        if (userType === 'bp_high') {
          setMessages([
            {
              id: '1',
              role: 'model',
              text: 'Hi, I’m Vyta, your health companion in the SiSU App',
              timestamp: new Date(),
              hideTimestamp: true,
            },
          ]);

          setTimeout(() => {
            setMessages([
              {
                id: '1',
                role: 'model',
                text: 'Hi, I’m Vyta, your health companion in the SiSU App',
                timestamp: new Date(),
                hideTimestamp: true,
              },
              {
                id: '2',
                role: 'model',
                text: 'I’m here to help you best understand your health results. Based on your most recent results the most important thing to pay attention to is your Blood Pressure',
                timestamp: new Date(),
                hideTimestamp: false,
                components: ['bp_row'],
                quickReplies: [
                  {
                    label: 'Tell me what I should do next',
                    action: 'bp_next_steps',
                  },
                  {
                    label: 'Explain my blood pressure results',
                    action: 'bp_explain',
                  },
                ],
              },
            ]);

            setIsLoading(false);
          }, 800);
        }
      }, 600);
    }
  }, [isOpen, messages.length, userType]);

  useEffect(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [messages, isLoading, showKeyboard]);

  const handleSend = async (action: string, label?: string) => {
    if (!action.trim() || isLoading) return;

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      text: label || action,
      timestamp: new Date(),
    };

    setMessages((prev) =>
      prev
        .map((msg, i) =>
          i === prev.length - 1 ? { ...msg, quickReplies: undefined } : msg
        )
        .concat(userMsg)
    );

    setIsLoading(true);
    setInputValue('');

    try {
      // ✅ await happens HERE (outside setMessages)
      const response = await sendMessage(action, userType);

      // ✅ THEN update messages
      setMessages((prev) => {
        if (response.messages) {
          const newMsgs = response.messages.map((text, i) => ({
            id: (Date.now() + i).toString(),
            role: 'model',
            text,
            timestamp: new Date(),
          }));

          return [
            ...prev,
            ...newMsgs.map((msg, i) => ({
              ...msg,

              // ✅ ONLY attach to LAST message
              quickReplies:
                i === newMsgs.length - 1 ? response.quickReplies : undefined,

              components:
                i === newMsgs.length - 1 ? response.components : undefined,
            })),
          ];
        }

        return [
          ...prev,
          {
            id: Date.now().toString(),
            role: 'model',
            text: response.text,
            timestamp: new Date(),
          },
        ];
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyClick = (key: string) =>
    setInputValue((prev) => prev + key.toLowerCase());

  const handleDelete = () => setInputValue((prev) => prev.slice(0, -1));
  const handleSpace = () => setInputValue((prev) => prev + ' ');

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-black/40">
      <div className="mt-10 flex-1 flex flex-col bg-[#f0f0f0] animate-in slide-in-from-bottom-full duration-300 rounded-t-2xl overflow-hidden">
        <div className="bg-[#45b3e0] text-white px-5 py-4 flex justify-between items-start pt-12 shadow-sm z-10 rounded-lg rounded-bl-none rounded-br-none">
          <div>
            <h2 className="text-[32px] font-medium leading-none mb-1">Vyta</h2>
            <p className="text-[13px] font-medium tracking-wide">
              SiSU Health Companion
            </p>
          </div>
          <button
            onClick={onClose}
            className="mt-1 active:opacity-70 transition-opacity"
          >
            <XCircle className="w-9 h-9 text-white" strokeWidth={1.5} />
          </button>
        </div>

        <div
          className="flex-1 overflow-y-auto p-4 space-y-5 no-scrollbar"
          onClick={() => {
            setShowKeyboard(false);
            inputRef.current?.blur();
          }}
        >
          {messages.map((msg, index) => {
            const isUser = msg.role === 'user';
            const isLastMessage = index === messages.length - 1;

            return (
              <div key={msg.id} className="flex flex-col">
                <div
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="mr-4 self-end">
                      <BotAvatar />
                    </div>
                  )}

                  <div
                    className={`flex flex-col ${
                      isUser ? 'items-end' : 'items-start'
                    } max-w-[78%]`}
                  >
                    <div
                      className={`px-4 py-3 text-[15px] leading-snug shadow-sm ${
                        isUser
                          ? 'bg-[#d0cdd7] text-gray-900 rounded-lg rounded-br-none'
                          : 'bg-[#0f4c81] text-white rounded-lg rounded-bl-none'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {!msg.hideTimestamp && (
                      <span className="text-[11px] ...">
                        {msg.timestamp.toLocaleTimeString([], {
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </span>
                    )}
                  </div>
                </div>

                {msg.components?.includes('bp_row') && (
                  <div className="flex justify-end">
                    <div className="max-w-[78%] w-full">
                      <ChatMetricRow />
                    </div>
                  </div>
                )}

                {msg.components?.includes('feedback') && (
                  <div className="flex justify-end">
                    <div className="max-w-[78%] w-full">
                      <FeedbackCard
                        feedbackSelection={feedbackSelection}
                        setFeedbackSelection={setFeedbackSelection}
                      />
                    </div>
                  </div>
                )}

                {msg.quickReplies && (
                  <div className="flex justify-end">
                    <div className="max-w-[78%] w-full mt-3 flex flex-col gap-2">
                      {msg.quickReplies.map((reply) => (
                        <button
                          key={reply.action}
                          onClick={() => handleSend(reply.action, reply.label)}
                          className="w-full flex items-center gap-2 px-4 py-3 border border-[#0D0422] text-[#0D0422] rounded-lg text-sm text-left"
                        >
                          <img src={autoAwesomeIcon} className="w-4 h-4" />
                          <span className="flex-1">{reply.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start mt-2">
              <div className="mr-3 mt-1">
                <BotAvatar />
              </div>
              <div className="bg-[#0f4c81] px-4 py-3.5 rounded-lg rounded-tl-none flex items-center space-x-1.5 h-[42px] shadow-sm">
                <div
                  className="w-2 h-2 bg-white rounded-full animate-bounce"
                  style={{ animationDelay: '0ms' }}
                />
                <div
                  className="w-2 h-2 bg-white rounded-full animate-bounce"
                  style={{ animationDelay: '150ms' }}
                />
                <div
                  className="w-2 h-2 bg-white rounded-full animate-bounce"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} className="h-2" />
        </div>

        <div className="bg-white p-3 flex items-center shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-20 relative">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setShowKeyboard(true)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
            placeholder="Type your message here..."
            className="flex-1 pl-2 pr-4 py-2 bg-transparent border-none focus:outline-none text-[16px] text-gray-800 placeholder-gray-500"
          />
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              handleSend(inputValue);
            }}
            disabled={!inputValue.trim() || isLoading}
            className="p-2 text-[#45b3e0] disabled:opacity-50 active:scale-95 transition-transform"
          >
            <Send className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {showKeyboard && (
        <div
          className="bg-[#d1d4d9] px-1.5 pt-2 pb-8 flex flex-col gap-2 w-full animate-in slide-in-from-bottom-2 duration-200 z-30"
          onMouseDown={(e) => e.preventDefault()}
        >
          <div className="flex justify-center gap-1.5 w-full">
            {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((k) => (
              <Key key={k} onClick={() => handleKeyClick(k)} className="flex-1">
                {k}
              </Key>
            ))}
          </div>

          <div className="flex justify-center gap-1.5 w-full px-[5%]">
            {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'].map((k) => (
              <Key key={k} onClick={() => handleKeyClick(k)} className="flex-1">
                {k}
              </Key>
            ))}
          </div>

          <div className="flex justify-center gap-1.5 w-full">
            <Key special className="w-[12%]" onClick={() => {}}>
              <ArrowUp className="w-5 h-5" />
            </Key>
            {['Z', 'X', 'C', 'V', 'B', 'N', 'M'].map((k) => (
              <Key key={k} onClick={() => handleKeyClick(k)} className="flex-1">
                {k}
              </Key>
            ))}
            <Key special className="w-[12%]" onClick={handleDelete}>
              <Delete className="w-5 h-5" />
            </Key>
          </div>

          <div className="flex justify-center gap-1.5 w-full">
            <Key special className="w-[22%]" onClick={() => {}}>
              123
            </Key>
            <Key className="flex-1" onClick={handleSpace}>
              space
            </Key>
            <Key
              special
              className="w-[22%]"
              onClick={() => handleSend(inputValue)}
            >
              Go
            </Key>
          </div>
        </div>
      )}
    </div>
  );
};
