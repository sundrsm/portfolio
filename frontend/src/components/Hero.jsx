import { FiArrowRight, FiDownload } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">
        <div className="hero-text reveal">
          <h2 className="greeting">Hello, I'm</h2>
          <h1 className="name text-gradient">Sundram Kumar</h1>
          <h3 className="role">Full Stack Developer | MERN Specialist</h3>
          <p className="bio">
            Building powerful, scalable, and visually engaging web applications from frontend to backend. Focused on delivering real-world solutions.
          </p>
          
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View My Work <FiArrowRight />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
            <a href="#resume" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              Resume <FiDownload />
            </a>
          </div>
        </div>
        
        <div className="hero-visual reveal delay-2">
          <div className="visual-graphic">
            <div className="glow-orb"></div>
            <div className="glass-panel" style={{ '--rotation': '-15deg' }}></div>
            <div className="glass-panel panel-2" style={{ '--rotation': '5deg' }}></div>
            <div className="glass-panel panel-3" style={{ '--rotation': '-5deg' }}></div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 8rem;
          min-height: 100vh;
          display: flex;
          align-items: center;
        }
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .greeting {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
          text-align: left;
        }
        .name {
          font-size: 4.5rem;
          line-height: 1.1;
          margin-bottom: 1rem;
        }
        .role {
          font-size: 2rem;
          color: var(--text-main);
          margin-bottom: 2rem;
          text-align: left;
        }
        .bio {
          font-size: 1.1rem;
          color: var(--text-muted);
          margin-bottom: 3rem;
          max-width: 500px;
        }
        .hero-cta {
          display: flex;
          gap: 1.5rem;
        }
        
        .hero-visual {
          position: relative;
          height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .visual-graphic {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .glow-orb {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: var(--primary);
          filter: blur(80px);
          opacity: 0.4;
          animation: pulse 4s infinite alternate;
        }
        .glass-panel {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(var(--rotation));
          width: 250px;
          height: 350px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
          animation: float 6s ease-in-out infinite;
        }
        .panel-2 {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          animation-delay: -2s;
          background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0));
        }
        .panel-3 {
          width: 150px;
          height: 150px;
          animation-delay: -4s;
          border-radius: 30px;
        }

        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(0.8); }
          100% { transform: translate(-50%, -50%) scale(1.2); }
        }
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0) rotate(var(--rotation, 0deg)); }
          50% { transform: translate(-50%, -50%) translateY(-20px) rotate(var(--rotation, 0deg)); }
        }

        @media (max-width: 992px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .greeting, .role { text-align: center; }
          .bio { margin: 0 auto 3rem auto; }
          .hero-cta { justify-content: center; }
          .hero-visual { height: 400px; }
        }
        @media (max-width: 768px) {
          .name { font-size: 3rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
