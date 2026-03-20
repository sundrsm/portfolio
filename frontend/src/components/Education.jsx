const Education = () => {
  const eduData = [
    {
      year: 'Aug 2023 - Present',
      degree: 'B.Tech (Computer Science and Engineering)',
      institution: 'Lovely Professional University, Punjab',
      desc: 'CGPA: 7.1'
    },
    {
      year: '2020 - 2022',
      degree: 'Intermediate (PCM)',
      institution: 'Vivekanand Central School, Hazaribagh',
      desc: 'Score: 70%'
    },
    {
      year: '2019 - 2020',
      degree: 'Matriculation',
      institution: 'Vivekanand Central School, Hazaribagh',
      desc: 'Score: 63%'
    }
  ];

  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="reveal">My <span className="text-gradient">Education</span></h2>
        
        <div className="education-horizontal reveal">
          {eduData.map((item, index) => (
            <div key={index} className="edu-card glass-card">
              <div className="edu-header">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.degree}</h3>
              </div>
              <span className="institution">{item.institution}</span>
              <p className="edu-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .education-section {
          padding: 6rem 0;
        }
        .education-horizontal {
          display: flex;
          overflow-x: auto;
          gap: 2rem;
          padding: 1rem 0 2rem 0;
          scroll-snap-type: x mandatory;
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .education-horizontal::-webkit-scrollbar {
          display: none;
        }
        .edu-card {
          flex: 0 0 380px;
          padding: 2.5rem 2rem;
          scroll-snap-align: center;
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .edu-header {
          margin-bottom: 1rem;
        }
        .timeline-year {
          display: inline-block;
          font-weight: 600;
          color: var(--primary);
          margin-bottom: 1rem;
          background: var(--primary-glow);
          padding: 0.3rem 1.2rem;
          border-radius: 30px;
          font-size: 0.9rem;
        }
        .edu-card h3 {
          font-size: 1.3rem;
          line-height: 1.4;
          margin-bottom: 0.5rem;
        }
        .institution {
          display: block;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 1rem;
          font-size: 1rem;
        }
        .edu-desc {
          color: var(--text-main);
          font-weight: bold;
          font-size: 0.95rem;
        }
        @media (max-width: 768px) {
          .edu-card { flex: 0 0 300px; padding: 2rem 1.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Education;
