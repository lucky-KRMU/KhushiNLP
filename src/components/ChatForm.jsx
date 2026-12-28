import { useState } from 'react';
import { SendHorizontal } from 'lucide-react';

/**
 * Chat input form supporting Enter-to-send and Shift+Enter for new lines.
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
          placeholder="Type a message to classify intent or chat with KhushiNLP..."
          aria-label="Chat message input"
          disabled={disabled}
        />
        <button
          type="submit"
          className="send-btn"
          disabled={disabled || !input.trim()}
          aria-label="Send message"
        >
          <span>Send</span>
          <SendHorizontal size={16} />
        </button>
      </div>
      <p className="chat-hint">
        Press <kbd>Enter</kbd> to send, <kbd>Shift + Enter</kbd> for a new line
      </p>
    </form>
  );
}
