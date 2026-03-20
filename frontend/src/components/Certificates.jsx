import { useState } from 'react';
import { FiAward, FiX } from 'react-icons/fi';

const Certificates = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const certs = [
    {
      title: 'Computational Theory',
      issuer: 'Language Principle & Finite Automata Theory',
      year: "Aug' 25",
      image: '/cert1.png',
      desc: 'Mastered the foundational concepts of automata theory, formal languages, and computability, crucial for designing robust parsers and compilers.'
    },
    {
      title: 'ChatGPT-4 Prompt Engineering',
      issuer: 'Generative AI & LLM',
      year: "Dec' 25",
      image: '/cert2.png',
      desc: 'Developed advanced skills in crafting effective prompts, interacting with Large Language Models, and building AI-driven generative solutions.'
    },
    {
      title: 'Hardware & Operating Systems',
      issuer: 'IT Fundamentals',
      year: "Sep' 25",
      image: '/cert3.png',
      desc: 'Gained a deep understanding of computer architecture, operating system layers, and hardware-software interaction for optimized performance.'
    },
    {
      title: 'Generative AI Apps Solutions',
      issuer: 'No-Code Tools',
      year: "Aug' 25",
      image: '/cert4.png',
      desc: 'Learned to rapidly prototype and deploy AI applications using low-code/no-code platforms, focusing on agile development workflows.'
    },
    {
      title: 'Computer Networking',
      issuer: 'The Bits and Bytes',
      year: "Aug' 25",
      image: '/cert5.png',
      desc: 'Acquired practical knowledge of the TCP/IP suite, network protocols, routing, and troubleshooting modern internet architectures.'
    }
  ];

  return (
    <section id="certificates" className="certificates-section">
      <div className="container">
        <h2 className="reveal">My <span className="text-gradient">Certificates</span></h2>
        
        <div className="certificates-horizontal reveal">
          {certs.map((cert, index) => (
            <div key={index} className="cert-card glass-card">
              <div 
                className="cert-image-container" 
                onClick={() => cert.image && setSelectedImage(cert.image)}
                title={cert.image ? "Click to view full screen" : ""}
              >
                {cert.image ? (
                  <img src={cert.image} alt={cert.title} className="cert-image" />
                ) : (
                  <div className="cert-icon">
                    <FiAward size={30} />
                  </div>
                )}
              </div>
              <div className="cert-content">
                <h3>{cert.title}</h3>
                <div className="cert-meta">
                  <span className="issuer">{cert.issuer}</span>
                  <span className="year">{cert.year}</span>
                </div>
                <p className="cert-desc">{cert.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="cert-modal" onClick={() => setSelectedImage(null)}>
          <button className="close-modal" aria-label="Close Modal" onClick={() => setSelectedImage(null)}>
            <FiX size={28} />
          </button>
          <img 
            src={selectedImage} 
            alt="Certificate Full View" 
            className="modal-image" 
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      <style>{`
        .certificates-section { padding: 6rem 0; }
        .certificates-horizontal {
          display: flex;
          overflow-x: auto;
          gap: 2.5rem;
          padding: 1rem 0 2rem 0;
          scroll-snap-type: x mandatory;
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .certificates-horizontal::-webkit-scrollbar {
          display: none;
        }
        .cert-card {
          flex: 0 0 420px;
          text-align: left;
          padding: 1.5rem;
          scroll-snap-align: center;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        @media (max-width: 768px) {
          .cert-card { flex: 0 0 320px; }
        }
        .cert-image-container {
          width: 100%;
          height: 240px;
          border-radius: 12px;
          overflow: hidden;
          background: rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          cursor: pointer;
          position: relative;
        }
        .cert-image-container::after {
          content: 'View Full Screen';
          position: absolute;
          bottom: 10px;
          right: 10px;
          background: rgba(0,0,0,0.6);
          color: white;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          font-size: 0.8rem;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        .cert-image-container:hover::after {
          opacity: 1;
        }
        .cert-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          background-color: var(--bg-color);
          transition: transform 0.4s ease;
        }
        .cert-card:hover .cert-image {
          transform: scale(1.04);
        }
        .cert-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: var(--primary-glow);
          color: var(--primary);
        }
        .cert-content h3 {
          font-size: 1.25rem;
          margin-bottom: 0.8rem;
          line-height: 1.4;
        }
        .cert-meta {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          color: var(--primary);
          font-size: 0.95rem;
          font-weight: 600;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border);
        }
        .year {
          display: inline-block;
          color: var(--text-main);
          font-size: 0.85rem;
        }
        .cert-desc {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Modal Styles */
        .cert-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          animation: modalFadeIn 0.3s ease forwards;
        }
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .modal-image {
          max-width: 90%;
          max-height: 90vh;
          object-fit: contain;
          border-radius: 8px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.6);
          animation: imageScaleUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes imageScaleUp {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .close-modal {
          position: absolute;
          top: 2rem;
          right: 3rem;
          background: rgba(255,255,255,0.1);
          color: white;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10001;
        }
        .close-modal:hover {
          background: rgba(255,255,255,0.3);
          transform: rotate(90deg);
        }
        @media (max-width: 768px) {
          .close-modal {
            top: 1rem;
            right: 1rem;
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </section>
  );
};

export default Certificates;
