import { useState, useEffect } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const Navbar = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'About', 'Skills', 'Projects', 'Certificates', 'Resume', 'Education', 'Contact'];

  return (
    <nav className={`glass-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-content">
        <a href="#home" className="logo">
          <span className="text-gradient">Sundram</span> Kumar
        </a>
        
        <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          {links.map((link) => (
            <li key={link}>
              <a 
                href={`#${link.toLowerCase()}`} 
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
            {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
          
          <button 
            className="mobile-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
      
      <style>{`
        .glass-nav {
          position: fixed;
          top: 1.5rem;
          left: 50%;
          transform: translateX(-50%);
          width: 95%;
          max-width: 1100px;
          z-index: 1000;
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 50px;
          padding: 1rem 2.5rem;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .glass-nav.scrolled {
          top: 0;
          width: 100%;
          max-width: 100%;
          border-radius: 0;
          border-left: none;
          border-right: none;
          border-top: none;
          padding: 1rem 2rem;
          box-shadow: 0 10px 30px -10px rgba(0,0,0,0.3);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        .nav-links a {
          font-weight: 600;
          font-size: 0.95rem;
          position: relative;
          color: var(--text-muted);
          transition: color 0.3s ease;
        }
        .nav-links a:hover {
          color: var(--text-main);
        }
        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 3px;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--primary);
          border-radius: 3px;
          transition: width 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .nav-links a:hover::after {
          width: 100%;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .theme-toggle, .mobile-toggle {
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border);
          color: var(--text-main);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.6rem;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .theme-toggle:hover, .mobile-toggle:hover {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
          transform: rotate(15deg);
        }
        .mobile-toggle {
          display: none;
        }
        @media (max-width: 1024px) {
          .nav-links { gap: 1rem; }
          .nav-links a { font-size: 0.85rem; }
        }
        @media (max-width: 850px) {
          .glass-nav { padding: 1rem 1.5rem; top: 0.5rem; }
          .mobile-toggle { display: flex; }
          .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            flex-direction: column;
            gap: 1.5rem;
            padding: 2rem;
            border-radius: 0 0 20px 20px;
            border: 1px solid var(--border);
            border-top: none;
            clip-path: polygon(0 0, 100% 0, 100% 0, 0 0);
            transition: clip-path 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }
          .glass-nav.scrolled .nav-links { border-radius: 0; }
          .nav-links.active {
            clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
