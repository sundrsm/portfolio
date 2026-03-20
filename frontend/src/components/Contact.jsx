import { useState } from 'react';
import { FiSend, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="reveal text-center">Get In <span className="text-gradient">Touch</span></h2>
        
        <div className="contact-content mt-4">
          <div className="contact-info reveal">
            <h3>Let's talk about everything!</h3>
            <p>Feel free to reach out to me via email, phone, or send me a direct message right here. 👋</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="icon"><FiMail /></div>
                <span>sundramkumar82526190@gmail.com</span>
              </div>
              <div className="info-item">
                <div className="icon"><FiMapPin /></div>
                <span>India</span>
              </div>
              <div className="info-item">
                <div className="icon"><FiPhone /></div>
                <span>+91 8252619057</span>
              </div>
            </div>
          </div>
          
          <form className="contact-form glass-card reveal delay-1" onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                name="name" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                name="email" 
                placeholder="Email Address" 
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <textarea 
                name="message" 
                placeholder="Write your message..." 
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'} <FiSend />
            </button>
            
            {status === 'success' && <p className="status-msg success">Message Sent Successfully!</p>}
          </form>
        </div>
      </div>

      <style>{`
        .contact-section { padding-bottom: 6rem; min-height: 80vh; display: flex; align-items: center; }
        .text-center { text-align: center; }
        .mt-4 { margin-top: 3rem; }
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: flex-start;
          width: 100%;
        }
        .contact-info h3 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .contact-info p {
          color: var(--text-muted);
          margin-bottom: 2rem;
        }
        .info-items {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .info-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-weight: 600;
          font-size: 1.1rem;
        }
        .info-item .icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .form-group input, .form-group textarea {
          width: 100%;
          padding: 1rem 1.2rem;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-color);
          color: var(--text-main);
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }
        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
        }
        .status-msg {
          margin-top: 1rem;
          font-weight: 600;
          text-align: center;
        }
        .status-msg.success { color: #10b981; }
        
        @media (max-width: 992px) {
          .contact-content { grid-template-columns: 1fr; gap: 3rem; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
