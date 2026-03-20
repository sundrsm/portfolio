import { FiCode, FiLayout, FiDatabase } from 'react-icons/fi';

const About = () => {
  const skills = [
    { title: 'Frontend Development', icon: <FiLayout size={24} />, desc: 'React, Vite, HTML/CSS, Modern UI/UX' },
    { title: 'Backend Architecture', icon: <FiDatabase size={24} />, desc: 'Node.js, Express, MongoDB, RESTful APIs' },
    { title: 'Dynamic Interactivity', icon: <FiCode size={24} />, desc: 'Vanilla CSS Animations, DOM Manipulation' },
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="reveal">About <span className="text-gradient">Me</span></h2>
        
        <div className="about-content">
          <div className="about-text glass-card reveal">
            <h3>Hi, I'm Sundram!</h3>
            <p>
              I am a motivated Computer Science and Engineering student with a strong foundation in programming, data structures, and web development. I am passionate about building efficient and scalable solutions to real-world problems.
            </p>
            <p>
              With hands-on experience in C++, Java, Python, and JavaScript, along with frameworks like React and Node.js, I enjoy solving complex problems, writing clean code, and applying DSA to develop high-performance applications.
            </p>
            <p>
              In addition to technical skills, I possess strong analytical thinking and teamwork abilities gained through hackathons and collaborative projects under time constraints.
            </p>
            <p>
              I am continuously improving my skills and exploring AI, system design, and full-stack development to contribute to impactful software engineering projects.
            </p>
          </div>
          
          <div className="skills-grid reveal delay-1">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card glass-card">
                <div className="skill-icon">{skill.icon}</div>
                <h4>{skill.title}</h4>
                <p>{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }
        .about-text h3 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: var(--primary);
        }
        .about-text p {
          margin-bottom: 1rem;
          font-size: 1.05rem;
          color: var(--text-muted);
        }
        .skills-grid {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .skill-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .skill-icon {
          color: var(--primary);
          background: var(--primary-glow);
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          margin-bottom: 0.5rem;
        }
        @media (max-width: 992px) {
          .about-content {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
