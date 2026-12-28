import { Sparkles, RotateCcw } from 'lucide-react';

/**
 * Top navigation bar featuring the KhushiNLP brand title.
 * Hovering or focusing the title smoothly expands "NLP" into "Natural language processing".
 */
export default function Navbar({ onClearChat, messageCount }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a
          href="#top"
          className="brand-title"
          aria-label="KhushiNLP — Natural language processing"
          onClick={(e) => e.preventDefault()}
        >
          <span className="brand-icon" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span className="brand-text">
            <span className="brand-khushi">Khushi</span>
            <span className="brand-nlp-group">
              <span className="brand-space" aria-hidden="true">&nbsp;</span>
              <span className="brand-letter">N</span>
              <span className="brand-expand">atural&nbsp;</span>
              <span className="brand-letter">l</span>
              <span className="brand-expand">anguage&nbsp;</span>
              <span className="brand-letter">p</span>
              <span className="brand-expand">rocessing</span>
            </span>
          </span>
        </a>

        <div className="navbar-actions">
          <div className="status-pill" title="Chatbot is ready">
            <span className="status-dot" aria-hidden="true" />
            <span>Intent Engine Ready</span>
          </div>

          {messageCount > 1 && (
            <button
              type="button"
              className="clear-btn"
              onClick={onClearChat}
              title="Reset conversation"
            >
              <RotateCcw size={15} />
              <span>New Chat</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
