import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ChatArea from './components/ChatArea';
import ChatForm from './components/ChatForm';
import Footer from './components/Footer';
import NamePromptModal from './components/NamePromptModal';
import './App.css';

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

const INTENT_RULES = [
  {
    intent: 'greeting',
    confidence: '97%',
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'greetings'],
    reply:
      'Hello there! How can I assist you with natural language processing or intent classification today?',
  },
  {
    intent: 'travel_booking',
    confidence: '95%',
    keywords: ['book', 'flight', 'hotel', 'ticket', 'trip', 'travel', 'mumbai', 'tokyo'],
    reply:
      'It looks like you want to make a travel or reservation request. Once connected to your backend model, this intent can trigger booking workflows automatically.',
  },
  {
    intent: 'account_support',
    confidence: '94%',
    keywords: ['password', 'login', 'account', 'reset', 'locked', 'sign in', 'access'],
    reply:
      'I detected an account support request. Typically, this routes to password recovery or identity verification services.',
  },
  {
    intent: 'subscription_management',
    confidence: '93%',
    keywords: ['cancel', 'subscription', 'plan', 'billing', 'upgrade', 'refund'],
    reply:
      'This message maps to subscription and billing management. Your intent classifier can route this directly to billing support.',
  },
  {
    intent: 'nlp_inquiry',
    confidence: '96%',
    keywords: ['nlp', 'intent', 'classify', 'khushinlp', 'model', 'what can', 'help'],
    reply:
      'KhushiNLP analyzes user utterances, extracts key intent labels, and powers conversational workflows using Natural Language Processing.',
  },
];

/**
 * Classifies a user message locally as a preview until the backend API is wired in.
 */
function generateBotResponse(userText) {
  const lower = userText.toLowerCase();
  const matched = INTENT_RULES.find((rule) =>
    rule.keywords.some((kw) => lower.includes(kw))
  );

  if (matched) {
    return {
      text: matched.reply,
      intent: matched.intent,
      confidence: matched.confidence,
    };
  }

  return {
    text: `I analyzed your message: "${userText}". While the backend is not connected yet, the NLP pipeline is ready to classify custom intents here.`,
    intent: 'general_query',
    confidence: '88%',
  };
}

export default function App() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('khushinlp-theme') || 'dark';
  });
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('khushinlp-username') || '';
  });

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

  const handleSendMessage = (text) => {
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: formatTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const result = generateBotResponse(text);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: result.text,
        intent: result.intent,
        confidence: result.confidence,
        timestamp: formatTime(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 650);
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
      />

      <main className="main-stage">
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

      <Footer />

      {!userName && <NamePromptModal onSaveName={handleSaveName} />}
    </div>
  );
}
