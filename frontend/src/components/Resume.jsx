import { FiDownload, FiPrinter } from 'react-icons/fi';
import html2canvas from 'html2canvas';

const Resume = () => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadImage = async () => {
    const element = document.getElementById('cv-document');
    if (!element) return;
    
    // Temporarily adjust styles for perfect capture
    const originalShadow = element.style.boxShadow;
    const originalBorder = element.style.border;
    element.style.boxShadow = 'none';
    element.style.border = 'none';

    try {
      const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
      const link = document.createElement('a');
      link.download = 'Sundram_Kumar_Resume.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Failed to download image', err);
    } finally {
      // Restore styles
      element.style.boxShadow = originalShadow;
      element.style.border = originalBorder;
    }
  };

  return (
    <section id="resume" className="resume-section">
      <div className="container text-center">
        <h2 className="reveal">My <span className="text-gradient">Resume</span></h2>
        <p className="resume-desc reveal delay-1">
          Review my full professional experience, tech stack, and educational history.
        </p>
        
        <div className="resume-document reveal delay-2" id="cv-document">
           {/* Web-rendered CV replacing the image requirement */}
           <div className="cv-container">
             <div className="cv-header">
               <h1 className="cv-name">Sundram kumar</h1>
               <div className="cv-contact">
                 <div className="contact-col-1">
                   <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/sundram-kumar29" target="_blank" rel="noreferrer">linkedin.com/in/sundram-kumar29</a></p>
                   <p><strong>GitHub:</strong> <a href="https://github.com/ssuunddrraamm" target="_blank" rel="noreferrer">github.com/ssuunddrraamm</a></p>
                 </div>
                 <div className="contact-col-2">
                   <p><strong>Email:</strong> sundramkumar82526190@gmail.com</p>
                   <p><strong>Mobile:</strong> +91-8252619057</p>
                 </div>
               </div>
             </div>

             <div className="cv-section">
               <h2 className="cv-section-title">SKILLS</h2>
               <div className="cv-section-content cv-grid">
                 <p><strong>Languages:</strong> C++, JAVA, JavaScript, C, PHP, Python</p>
                 <p><strong>Frameworks:</strong> HTML, CSS, Bootstrap, Node.js, React</p>
                 <p><strong>Tools/Platforms:</strong> Microsoft Excel, Dev-C++, AutoCAD, Git & GitHub</p>
                 <p><strong>Soft Skills:</strong> Problem-Solving, Leadership, Adaptability, Time management</p>
               </div>
             </div>

             <div className="cv-section">
               <h2 className="cv-section-title">PROJECTS</h2>
               <div className="cv-section-content">
                 <div className="cv-item">
                   <div className="flex-between">
                     <p><strong>- Booking Conflict Checker using Interval Tree</strong></p>
                     <p className="cv-date">Jul' 25</p>
                   </div>
                   <p className="cv-desc">In modern scheduling systems such as hotel bookings and appointment management, being able to efficiently identify overlapping time intervals is a critical functionality. Booking Conflict Checker with Interval Tree It is a data structure based solution to deal with this problem.</p>
                 </div>
                 <div className="cv-item mt-2">
                   <div className="flex-between">
                     <p><strong>- Online Second-Hand Goods MarketPlace</strong></p>
                     <p className="cv-date">Apr' 25</p>
                   </div>
                   <p className="cv-desc">An online second-hand goods marketplace is a digital platform where individuals can list, discover, and purchase pre-owned items, offering a wide range of categories such as electronics, furniture, clothing, and household products at affordable prices.</p>
                 </div>
               </div>
             </div>

             <div className="cv-section">
               <h2 className="cv-section-title">TRAINING</h2>
               <div className="cv-section-content">
                 <div className="cv-item">
                   <div className="flex-between">
                     <p><strong>Mastering C++: From Object-Oriented Programming to Dynamic Programming</strong></p>
                     <p className="cv-date">Jul' 25</p>
                   </div>
                   <p className="cv-desc text-muted">Summer Intern program | Certificate</p>
                   <p className="cv-desc"><strong>About:</strong> Here I learn about how to Applied concepts like classes, objects, inheritance, polymorphism, encapsulation, and abstraction.</p>
                 </div>
               </div>
             </div>

             <div className="cv-section">
               <h2 className="cv-section-title">CERTIFICATES</h2>
               <div className="cv-section-content cv-list">
                 <div className="flex-between"><p>• Computational Theory: Language Principle & Finite Automata Theory | Certificate</p><span className="cv-date">Aug' 25</span></div>
                 <div className="flex-between"><p>• ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM | Certificate</p><span className="cv-date">Dec' 25</span></div>
                 <div className="flex-between"><p>• Introduction to Hardware and Operating Systems | Certificate</p><span className="cv-date">Sep' 25</span></div>
                 <div className="flex-between"><p>• Build Generative AI Apps and Solutions with No-Code Tools | Certificate</p><span className="cv-date">Aug' 25</span></div>
                 <div className="flex-between"><p>• The Bits and Bytes of Computer Networking | Certificate</p><span className="cv-date">Aug' 25</span></div>
               </div>
             </div>
             
             <div className="cv-section mt-3">
               <h2 className="cv-section-title">ACHIEVEMENTS</h2>
               <div className="cv-section-content">
                 <div className="cv-item">
                   <div className="flex-between">
                     <p><strong>Participated in the HackWithVertos 1.0:</strong> A 24-hour hackathon organized by ECHO at LPU.</p>
                     <p className="cv-date">May 24</p>
                   </div>
                   <p className="cv-desc">Applied problem-solving and teamwork skills to develop solutions.</p>
                 </div>
                 <div className="cv-item mt-2">
                   <p><strong>Participated in the BinaryBlitz Web Hackathon:</strong> Showcasing web development and design skills. Contributed innovative ideas and strong problem-solving to team projects.</p>
                 </div>
               </div>
             </div>

             <div className="cv-section mt-3">
               <h2 className="cv-section-title">EDUCATION</h2>
               <div className="cv-section-content">
                 <div className="cv-item mb-2">
                   <div className="flex-between"><p><strong>Lovely Professional University</strong></p><p className="cv-date">Phagwara, Punjab</p></div>
                   <div className="flex-between"><p className="cv-desc">Bachelor of Technology</p><p className="cv-date">Aug' 23 - Present</p></div>
                   <p className="cv-desc">Computer Science and Engineering; CGPA: 7.1</p>
                 </div>
                 <div className="cv-item mb-2">
                   <div className="flex-between"><p><strong>Vivekanand Central School</strong></p><p className="cv-date">Hazaribagh, JH</p></div>
                   <div className="flex-between"><p className="cv-desc">Intermediate</p><p className="cv-date">Mar' 20 - Jul' 22</p></div>
                   <p className="cv-desc">PCM; Percentage: 70%</p>
                 </div>
                 <div className="cv-item">
                   <div className="flex-between"><p><strong>Vivekanand Central School</strong></p><p className="cv-date">Hazaribagh, JH</p></div>
                   <div className="flex-between"><p className="cv-desc">Matriculation</p><p className="cv-date">Mar' 19 - Jul' 20</p></div>
                   <p className="cv-desc">Percentage: 63%</p>
                 </div>
               </div>
             </div>
           </div>
        </div>

        <div className="resume-actions reveal delay-3">
          <button onClick={handleDownloadImage} className="btn btn-primary">
            Download Image <FiDownload />
          </button>
          <button onClick={handlePrint} className="btn btn-outline">
            Save as PDF <FiPrinter />
          </button>
        </div>
      </div>
      
      <style>{`
        .resume-section {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          padding: 6rem 0;
        }
        .resume-section::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: radial-gradient(circle at center, var(--primary-glow) 0%, transparent 60%);
          opacity: 0.1;
          z-index: -1;
        }
        .resume-desc {
          font-size: 1.1rem;
          color: var(--text-muted);
          margin: 0 auto 2rem auto;
          max-width: 600px;
        }

        /* Generated CV styles */
        .resume-document {
          width: 100%;
          max-width: 850px;
          margin: 0 auto 2rem auto;
          background: #ffffff;
          color: #000000;
          border-radius: 8px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.3);
          text-align: left;
          font-family: 'Times New Roman', serif;
          padding: 3rem 4rem;
        }
        
        .cv-name {
          font-size: 32px;
          color: #2b3b8c;
          margin-bottom: 0.5rem;
          text-transform: capitalize;
          font-weight: bold;
        }
        .cv-contact {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          border-bottom: 2px solid #2b3b8c;
          padding-bottom: 0.8rem;
          margin-bottom: 1.2rem;
        }
        .cv-contact a {
          color: #2b3b8c;
          text-decoration: underline;
        }
        .contact-col-2 { text-align: right; }
        
        .cv-section { margin-bottom: 1.2rem; }
        .cv-section-title {
          font-size: 16px;
          color: #2b3b8c;
          text-transform: uppercase;
          border-bottom: 1px solid #2b3b8c;
          padding-bottom: 0.2rem;
          margin-bottom: 0.6rem;
          font-weight: bold;
        }
        .cv-section-content {
          font-size: 14px;
          line-height: 1.4;
        }
        .flex-between {
          display: flex;
          justify-content: space-between;
          width: 100%;
        }
        .cv-grid p { margin-bottom: 0.3rem; }
        .cv-item { margin-bottom: 0.5rem; }
        .cv-desc { margin-top: 0.2rem; display: block; }
        .text-muted { font-style: italic; }
        .cv-date { white-space: nowrap; }
        
        .mt-2 { margin-top: 0.8rem; }
        .mt-3 { margin-top: 1.2rem; }
        .mb-2 { margin-bottom: 1rem; }
        
        .resume-actions {
          display: flex;
          justify-content: center;
          margin-top: 2rem;
        }
        
        /* Print functionality */
        @media print {
          body * {
            visibility: hidden;
          }
          #cv-document, #cv-document * {
            visibility: visible;
          }
          #cv-document {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            padding: 0;
            margin: 0;
            box-shadow: none;
            overflow: visible;
            max-height: none;
            background: white !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Resume;
