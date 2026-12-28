import { useEffect, useRef } from 'react';
import { User, Tag } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  'What can KhushiNLP help me with?',
  'Book a flight to Mumbai for tomorrow morning',
  'I forgot my account password and need help',
  'Cancel my current subscription plan',
];

/**
 * Scrollable conversation area displaying messages between the user and the NLP chatbot.
 */
export default function ChatArea({ messages, isTyping, onSelectPrompt, userName }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <section className="chat-area" aria-label="Chat conversation">
      <div className="chat-messages">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <article
              key={msg.id}
              className={`message-row ${isUser ? 'message-row-user' : 'message-row-bot'}`}
            >
              {!isUser && (
                <div className="avatar avatar-bot">
                  <img
                    src="/Logo.png"
                    alt="KhushiNLP logo"
                    className="avatar-logo"
                  />
                </div>
              )}

              <div className={`message-bubble ${isUser ? 'bubble-user' : 'bubble-bot'}`}>
                <div className="message-meta">
                  <span className="message-author">
                    {isUser ? userName || 'You' : 'KhushiNLP'}
                  </span>
                  <span className="message-time">{msg.timestamp}</span>
                </div>

                <p className="message-text">{msg.text}</p>

                {msg.intent && (
                  <div className="intent-badge" title="Detected Intent">
                    <Tag size={12} />
                    <span>Intent: {msg.intent}</span>
                    {msg.confidence && (
                      <span className="intent-confidence">({msg.confidence})</span>
                    )}
                  </div>
                )}
              </div>

              {isUser && (
                <div className="avatar avatar-user" aria-hidden="true">
                  <User size={18} />
                </div>
              )}
            </article>
          );
        })}

        {isTyping && (
          <div className="message-row message-row-bot" aria-live="polite">
            <div className="avatar avatar-bot">
              <img
                src="/Logo.png"
                alt="KhushiNLP logo"
                className="avatar-logo"
              />
            </div>
            <div className="message-bubble bubble-bot typing-bubble">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        )}

        {messages.length === 1 && !isTyping && (
          <div className="suggestions-wrap">
            <p className="suggestions-label">Try an example prompt:</p>
            <div className="suggestions-grid">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="suggestion-chip"
                  onClick={() => onSelectPrompt(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </section>
  );
}
