import { RotateCcw, Sun, Moon } from 'lucide-react';

/**
 * Top navigation bar featuring the theme toggle logo and KhushiNLP brand title on the left.
 * Hovering or focusing the title smoothly expands "NLP" into "Natural language processing".
 */
export default function Navbar({ onClearChat, messageCount, theme, onToggleTheme }) {
  const isLight = theme === 'light';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a
          href="#top"
          className="brand-title"
          aria-label="KhushiNLP — Natural language processing"
          onClick={(e) => e.preventDefault()}
        >
          <img
            src="/Logo.png"
            alt="KhushiNLP logo"
            className="brand-logo"
          />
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

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {isLight ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
