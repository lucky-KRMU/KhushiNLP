import { useState } from 'react';
import { Info, SendHorizontal } from 'lucide-react';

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
          placeholder="Chat with KhushiNLP..."
          aria-label="Chat message input"
          disabled={disabled}
        />

        <div className="chat-form-actions">
          <div className="shortcut-info-wrap">
            <button
              type="button"
              className="shortcut-info-btn"
              aria-label="Keyboard shortcuts"
            >
              <Info size={14} />
            </button>
            <div className="shortcut-tooltip" role="tooltip">
              <div className="shortcut-row">
                <kbd>Enter</kbd>
                <span>Send message</span>
              </div>
              <div className="shortcut-row">
                <kbd>Shift + Enter</kbd>
                <span>New line</span>
              </div>
            </div>
          </div>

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
      </div>
    </form>
  );
}
