import React, { useState } from 'react';
import type { Screen } from './types';
import { Dashboard } from './screens/Dashboard';
import { ResultsList } from './screens/ResultsList';
import { MetricDetail } from './screens/MetricDetail';
import { BottomNav } from './components/BottomNav';
import { ChatOverlay } from './components/ChatOverlay';
import { sendMessage } from './services/chatService';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const onOpenChat = () => setIsChatOpen(true);

  return (
    <div className="w-full h-full relative bg-white">
      {/* Screen Content */}
      {currentScreen === 'dashboard' && (
        <Dashboard
          onNavigate={handleNavigate}
          onOpenChat={() => setIsChatOpen(true)}
        />
      )}
      {currentScreen === 'results' && (
        <ResultsList
          onNavigate={handleNavigate}
          onOpenChat={() => setIsChatOpen(true)}
        />
      )}
      {currentScreen === 'metric' && (
        <MetricDetail onNavigate={handleNavigate} onOpenChat={onOpenChat} />
      )}

      {/* Bottom Navigation (Hidden when chat is open to match overlay feel) */}
      {!isChatOpen && (
        <BottomNav currentScreen={currentScreen} onNavigate={handleNavigate} />
      )}

      {/* Chat Overlay */}
      <ChatOverlay isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
};

export default App;
