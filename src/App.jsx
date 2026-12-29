import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ChatArea from './components/ChatArea';
import ChatForm from './components/ChatForm';
import Footer from './components/Footer';
import NamePromptModal from './components/NamePromptModal';
import SettingsPanel from './components/SettingsPanel';
import './App.css';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const formatTime = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const INITIAL_MESSAGE = {
  id: 'welcome-1',
  sender: 'bot',
  text: 'Hello! I am KhushiNLP, your Natural Language Processing assistant. Send me any sentence or question and I will respond and classify its underlying intent.',
  timestamp: formatTime(),
  intent: 'greeting',
  confidence: '99%',
};

export default function App() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('khushinlp-theme') || 'dark';
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('khushinlp-username') || '';
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleSaveName = (name) => {
    localStorage.setItem('khushinlp-username', name);
    setUserName(name);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('khushinlp-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSendMessage = async (text) => {
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const data = await response.json();
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply,
        intent: data.intent,
        confidence: data.confidence_pct,
        timestamp: formatTime(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'Unable to reach the KhushiNLP backend at http://localhost:8000. Please start the FastAPI server and try again.',
        timestamp: formatTime(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    setMessages([{ ...INITIAL_MESSAGE, timestamp: formatTime() }]);
    setIsTyping(false);
  };

  return (
    <div className="app-shell">
      <Navbar
        onClearChat={handleClearChat}
        messageCount={messages.length}
        theme={theme}
        onToggleTheme={toggleTheme}
        isSettingsOpen={isSettingsOpen}
        onToggleSettings={() => setIsSettingsOpen((prev) => !prev)}
      />

      <main className={`main-stage ${isSettingsOpen ? 'app-blurred' : ''}`}>
        <div className="main-container">
          <div className="chat-card">
            <ChatArea
              messages={messages}
              isTyping={isTyping}
              onSelectPrompt={handleSendMessage}
              userName={userName}
            />
            <ChatForm onSendMessage={handleSendMessage} disabled={isTyping} />
          </div>
        </div>
      </main>

      <div className={isSettingsOpen ? 'app-blurred' : ''}>
        <Footer />
      </div>

      {isSettingsOpen && (
        <SettingsPanel
          userName={userName}
          onSaveName={handleSaveName}
          theme={theme}
          onSetTheme={setTheme}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      {!userName && <NamePromptModal onSaveName={handleSaveName} />}
    </div>
  );
}
