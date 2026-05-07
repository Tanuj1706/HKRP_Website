import React from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Contact.scss';
import LogoPNG from '../../assets/logo.png';

const Contact: React.FC = () => {
  const location = useLocation();
  const isSuccess = new URLSearchParams(location.search).get('success');
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: 'b00f258e-16c4-480d-952b-a790927850fd',
          subject: 'New Contact Form Submission from HKRP Website',
          from_name: formData.name,
          ...formData
        })
      });
      
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form', error);
      setStatus('error');
    }
  };

  useEffect(() => {
    if (isSuccess) {
      setShowSuccess(true);

      // hide after 4 seconds
      const timer = setTimeout(() => {
        setShowSuccess(false);
        window.history.replaceState({}, '', '/contact');
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [isSuccess]);
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <h1>
            Ready to Unlock Smarter Energy<br />
            Solutions? Contact Us Today.
          </h1>
        </div>
      </div>

      <section className="contact-form-section">
        <div className="container">
          <div className="form-card">

            {status === 'success' || showSuccess ? (
              <div className="success-msg">
                <div className="success-icon" style={{ fontSize: '32px', marginBottom: '10px' }}>✅</div>
                <h3 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>Thank You!</h3>
                <p style={{ margin: 0 }}>Your message has been sent successfully. We will get back to you shortly.</p>
              </div>
            ) : (
              <form className="custom-contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} placeholder="Company Name" />
                  </div>
                </div>
                
                <div className="form-group message-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="How can we help you?"></textarea>
                </div>
                
                {status === 'error' && (
                  <div className="error-msg" style={{ color: '#d32f2f', backgroundColor: '#ffebee', padding: '10px', borderRadius: '6px', marginBottom: '15px' }}>
                    Something went wrong. Please try again later.
                  </div>
                )}
                
                <button type="submit" className="submit-btn" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                
                {/* <p className="form-note" style={{ fontSize: '12px', color: '#666', marginTop: '15px', textAlign: 'center' }}>
                  <em>Get your Web3Forms Access Key at <a href="https://web3forms.com/" target="_blank" rel="noreferrer">web3forms.com</a> and paste it in Contact.tsx</em>
                </p> */}
              </form>
            )}

          </div>
        </div>
      </section>
      {/* Help Banner */}
      <section className="help-section">
        <div className="container">
          <div className="help-banner">
            <div className="help-content">
              <h3>
                Need some help? We're<br />here for you!
              </h3>
              <div className="help-contacts">
                <div className="contact-item">
                  <div className="icon-circle">📞</div>
                  <div className="contact-info-block">
                    <p className="label">Call Us Now!</p>
                    <strong>+079 26461620/21</strong>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="icon-circle">✉️</div>
                  <div className="contact-info-block">
                    <p className="label">Email Us</p>
                    <strong>sales@hkrpinnovations.com</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="help-image">
              <img src={LogoPNG} alt="IoT Globe" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;