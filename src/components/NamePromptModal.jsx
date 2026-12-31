import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Apple Liquid Glass onboarding bubble that asks for the user's name
 * when no name is stored in localStorage.
 */
export default function NamePromptModal({ onSaveName }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSaveName(trimmed);
  };

  return (
    <div className="name-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="name-modal-title">
      <div className="name-modal-bubble">
        <img
          src={`${import.meta.env.BASE_URL}Logo.png`}
          alt="KhushiNLP logo"
          className="name-modal-logo"
        />
        <h2 id="name-modal-title" className="name-modal-title">
          Welcome to KhushiNLP
        </h2>
        <p className="name-modal-subtitle">
          Enter your name to personalize your chat experience.
        </p>

        <form className="name-modal-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="name-modal-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name..."
            aria-label="Your name"
            autoFocus
            maxLength={40}
          />
          <button
            type="submit"
            className="name-modal-btn"
            disabled={!name.trim()}
          >
            <span>Continue</span>
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
