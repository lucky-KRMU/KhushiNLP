import { useState } from 'react';
import { SendHorizontal } from 'lucide-react';

/**
 * Liquid-glass chat input form supporting Enter-to-send and Shift+Enter for new lines.
 */
export default function ChatForm({ onSendMessage, disabled }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || disabled) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="chat-form" onSubmit={handleSubmit}>
      <div className="chat-input-shell">
        <textarea
          className="chat-textarea"
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Chat with KhushiNLP"
          aria-label="Chat message input"
          disabled={disabled}
        />

        <div className="chat-form-actions">
          <button
            type="submit"
            className="send-btn"
            disabled={disabled || !input.trim()}
            aria-label="Send message"
          >
            <SendHorizontal size={17} />
          </button>
        </div>
      </div>
    </form>
  );
}
