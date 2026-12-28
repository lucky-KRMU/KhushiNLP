const CURRENT_YEAR = new Date().getFullYear();

/**
 * Application footer displaying copyright information.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">
          &copy; {CURRENT_YEAR} <span className="footer-brand">KhushiNLP</span>. All rights reserved.
        </p>
        <p className="footer-sub">
          Natural Language Processing &amp; Intent Classification Interface
        </p>
      </div>
    </footer>
  );
}
