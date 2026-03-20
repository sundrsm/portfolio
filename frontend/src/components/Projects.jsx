import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'Booking Conflict Checker',
      desc: 'A DSA-based solution utilizing Interval Trees to efficiently detect overlapping booking intervals, optimizing performance for real-time conflict handling in large datasets.',
      tech: ['Data Structures', 'Algorithms', 'C++'],
      github: '#', link: '#'
    },
    {
      title: 'Second-Hand Goods Marketplace',
      desc: 'A web-based platform for buying and selling pre-owned items across categories, featuring a responsive UI and full backend for listing and purchasing.',
      tech: ['HTML/CSS', 'Bootstrap', 'Backend'],
      github: '#', link: '#'
    },
    {
      title: 'Student Management System',
      desc: 'Software system for efficiently managing student records, attendance, and academic performance with a simple, easy-to-use interface.',
      tech: ['Java/Python', 'Database', 'OOP'],
      github: '#', link: '#'
    },
    {
      title: 'Smart Irrigation System',
      desc: 'An automated IoT irrigation solution controlling water supply using soil moisture detection to reduce wastage and support sustainable farming.',
      tech: ['IoT', 'Sensors', 'Automation'],
      github: '#', link: '#'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="reveal">Featured <span className="text-gradient">Projects</span></h2>
        
        <div className="grid-3 reveal">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="tech-stack">
                  {project.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
              </div>
              <div className="project-links">
                <a href={project.github} className="btn-icon"><FiGithub size={20} /></a>
                <a href={project.link} className="btn-icon"><FiExternalLink size={20} /></a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .project-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }
        .project-content h3 {
          font-size: 1.4rem;
          margin-bottom: 1rem;
          color: var(--text-main);
        }
        .project-content p {
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }
        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .tech-tag {
          font-size: 0.8rem;
          padding: 0.2rem 0.8rem;
          background: var(--primary-glow);
          color: var(--primary);
          border-radius: 20px;
          font-weight: 600;
        }
        .project-links {
          display: flex;
          gap: 1rem;
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
        }
        .btn-icon {
          color: var(--text-muted);
          transition: color 0.3s ease;
        }
        .btn-icon:hover {
          color: var(--primary);
        }
      `}</style>
    </section>
  );
};

export default Projects;
