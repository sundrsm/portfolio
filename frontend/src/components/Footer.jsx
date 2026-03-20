const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="text-gradient">Sundram</span> Kumar
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} Sundram Kumar. All rights reserved.
          </p>
        </div>
      </div>

      <style>{`
        .footer {
          padding: 2rem 0;
          border-top: 1px solid var(--border);
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .footer-logo {
          font-size: 1.2rem;
          font-weight: 800;
        }
        .copyright {
          color: var(--text-muted);
          font-size: 0.9rem;
        }
        @media (max-width: 600px) {
          .footer-content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
