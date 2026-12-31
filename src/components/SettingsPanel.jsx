import { useState } from 'react';
import { X, User, Sun, Moon, Cpu, Sparkles, Check } from 'lucide-react';

/**
 * Apple Liquid Glass settings panel for updating user name, theme, and viewing project info.
 */
export default function SettingsPanel({
  userName,
  onSaveName,
  theme,
  onSetTheme,
  onClose,
}) {
  const [nameInput, setNameInput] = useState(userName || '');
  const [saved, setSaved] = useState(false);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onSaveName(trimmed);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div
      className="settings-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section className="settings-panel">
        <div className="settings-header">
          <div className="settings-header-title">
            <img
              src={`${import.meta.env.BASE_URL}Logo.png`}
              alt="KhushiNLP logo"
              className="settings-logo"
            />
            <div>
              <h2 id="settings-title">Settings</h2>
              <p className="settings-subtitle">Customize your KhushiNLP experience</p>
            </div>
          </div>
          <button
            type="button"
            className="settings-close-btn"
            onClick={onClose}
            aria-label="Close settings"
          >
            <X size={18} />
          </button>
        </div>

        <div className="settings-body">
          {/* User Name Section */}
          <div className="settings-card">
            <div className="settings-card-label">
              <User size={16} />
              <span>Display Name</span>
            </div>
            <p className="settings-card-desc">
              This name appears on your chat bubbles and is saved locally in your browser.
            </p>
            <form className="settings-name-form" onSubmit={handleNameSubmit}>
              <input
                type="text"
                className="settings-input"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Enter your name"
                maxLength={40}
                aria-label="Display name"
              />
              <button
                type="submit"
                className="settings-save-btn"
                disabled={!nameInput.trim()}
              >
                {saved ? (
                  <>
                    <Check size={15} />
                    <span>Saved</span>
                  </>
                ) : (
                  <span>Save</span>
                )}
              </button>
            </form>
          </div>

          {/* Theme Section */}
          <div className="settings-card">
            <div className="settings-card-label">
              {theme === 'light' ? <Sun size={16} /> : <Moon size={16} />}
              <span>Appearance</span>
            </div>
            <p className="settings-card-desc">
              Switch between Dark and Light mode for the background stage and footer.
            </p>
            <div className="settings-theme-group" role="group" aria-label="Theme selection">
              <button
                type="button"
                className={`settings-theme-btn ${theme === 'dark' ? 'is-active' : ''}`}
                onClick={() => onSetTheme('dark')}
              >
                <Moon size={15} />
                <span>Dark</span>
              </button>
              <button
                type="button"
                className={`settings-theme-btn ${theme === 'light' ? 'is-active' : ''}`}
                onClick={() => onSetTheme('light')}
              >
                <Sun size={15} />
                <span>Light</span>
              </button>
            </div>
          </div>

          {/* Project Info Section */}
          <div className="settings-card settings-card-about">
            <div className="settings-card-label">
              <Cpu size={16} />
              <span>About KhushiNLP</span>
            </div>
            <p className="settings-card-desc">
              <strong>KhushiNLP</strong> is a full-stack Natural Language Processing &amp;
              Intent Classification chatbot powered by a deep learning{' '}
              <strong>LSTM (Long Short-Term Memory)</strong> neural network (
              <code>lstm-khushiNLP-v1.2.keras</code>). It classifies user queries across{' '}
              <strong>150 intent classes</strong> with a <strong>72.97%</strong>{' '}
              confidence threshold and graceful out-of-scope (<code>oos</code>) handling.
            </p>
            <div className="settings-creator-pill">
              <Sparkles size={14} />
              <span>
                Created by <strong>@luckythecoder</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
