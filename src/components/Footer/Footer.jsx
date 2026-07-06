function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M3 6h18" stroke="white" strokeWidth="2" />
            <path
              d="M16 10a4 4 0 01-8 0"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span>Shopping Cart</span>
        </div>
        <p className="footer-copy">2025 Shopping Cart. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
