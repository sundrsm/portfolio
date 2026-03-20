import { FiCode, FiLayers, FiTool, FiUsers } from 'react-icons/fi';

const Skills = () => {
  const categories = [
    {
      title: 'Languages',
      icon: <FiCode size={24} />,
      items: ['C++', 'JAVA', 'JavaScript', 'C', 'PHP', 'Python']
    },
    {
      title: 'Frameworks',
      icon: <FiLayers size={24} />,
      items: ['HTML', 'CSS', 'Bootstrap', 'Node.js', 'React']
    },
    {
      title: 'Tools & Platforms',
      icon: <FiTool size={24} />,
      items: ['Microsoft Excel', 'Dev-C++', 'AutoCAD', 'Git', 'GitHub']
    },
    {
      title: 'Soft Skills',
      icon: <FiUsers size={24} />,
      items: ['Problem-Solving', 'Leadership', 'Adaptability', 'Time management']
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="reveal">My <span className="text-gradient">Skills</span></h2>
        
        <div className="skills-horizontal reveal">
          {categories.map((cat, idx) => (
            <div key={idx} className="skill-category glass-card">
              <div className="cat-header">
                <div className="cat-icon">{cat.icon}</div>
                <h3>{cat.title}</h3>
              </div>
              <div className="skills-list">
                {cat.items.map(skill => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .skills-section {
          padding: 6rem 0;
        }
        .skills-horizontal {
          display: flex;
          overflow-x: auto;
          gap: 2rem;
          padding: 1rem 0 2rem 0;
          scroll-snap-type: x mandatory;
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .skills-horizontal::-webkit-scrollbar {
          display: none;
        }
        .skill-category {
          flex: 0 0 350px;
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          scroll-snap-align: center;
        }
        .cat-header {
          display: flex;
          align-items: center;
          gap: 1.2rem;
        }
        .cat-header h3 {
          margin: 0;
          font-size: 1.4rem;
        }
        .cat-icon {
          color: var(--primary);
          background: var(--primary-glow);
          padding: 1rem;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }
        .skill-badge {
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border);
          padding: 0.6rem 1.2rem;
          border-radius: 30px;
          font-size: 0.95rem;
          font-weight: 600;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: default;
        }
        .skill-badge:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-5px) scale(1.05);
          box-shadow: 0 10px 20px -5px var(--primary-glow);
          border-color: var(--primary);
        }
        @media (max-width: 768px) {
          .skill-category { flex: 0 0 300px; padding: 2rem 1.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Skills;
