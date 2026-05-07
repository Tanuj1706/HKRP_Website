import React from 'react';
import { Link } from 'react-router-dom';
import './IotPlatform.scss';
import panelImg from '../../assets/panel.png';
import LogoPNG from '../../assets/logo.png';

import connectBanner from '../../assets/connect-banner.gif';
import communicateBanner from '../../assets/communicate-banner.gif';
import computeBanner from '../../assets/compute-banner.gif';
import manageBanner from '../../assets/manage-banner.gif';
import analyzeBanner from '../../assets/analyze-banner.gif';

const platforms = [
  {
    id: 'connect',
    title: 'Connect',
    image: connectBanner,
    description: 'In today\'s data-driven world, connectivity is key. At HKRP, we understand the importance of integrating diverse sensors and actuators into a unified system to unlock the full potential of Industrial IoT (IIoT) solutions. Our Connect feature is dedicated to showcasing how our IoT-enabled data acquisition platform facilitates seamless connections between devices.'
  },
  {
    id: 'communicate',
    title: 'Communicate',
    image: communicateBanner,
    description: 'In today\'s industrial landscape, where diverse sensors, actuators, and systems coexist, ensuring seamless communication between them is crucial for harnessing the true power of your data. HKRP\'s Industrial IoT Platform goes beyond simply connecting devices; it acts as a communication bridge, effortlessly translating data across various mediums and protocols.'
  },
  {
    id: 'compute',
    title: 'Compute',
    image: computeBanner,
    description: 'In the fast-paced world of industrial operations, where making data-driven decisions quickly is essential, the ability to process crucial data efficiently is paramount. At HKRP, we understand the significance of robust data processing solutions in driving informed decision-making and operational excellence.'
  },
  {
    id: 'manage',
    title: 'Manage',
    image: manageBanner,
    description: 'The success of any industrial operation depends on its ability to manage complexity effectively. In the realm of Industrial IoT, where vast networks of devices and sensors generate an abundance of data, the ability to scale and manage your applications becomes paramount.'
  },
  {
    id: 'analyze',
    title: 'Analyze',
    image: analyzeBanner,
    description: 'In today\'s industrial landscape, data reigns supreme. But the true value lies not in the sheer volume of information collected, but in its ability to be transformed into actionable intelligence. At HKRP, our Industrial IoT Platform goes beyond simply collecting and managing your data; it empowers you to analyze it like a pro.'
  }
];

const IotPlatform: React.FC = () => {
  return (
    <div className="page-wrapper">
      {/* HERO */}
      <div className="page-hero">
        <div className="container">
          <h1>Industrial IoT Platform</h1>
        </div>
      </div>

      {/* GRID */}
      <section className="platform-grid-section">
        <div className="container">
          <div className="platform-grid">
            {platforms.map((p, i) => (
              <div key={i} className={`platform-card ${i === 4 ? 'full-width' : ''}`}>
                <div className="card-image">
                  <img 
                    src={p.image} 
                    alt={p.title} 
                    onError={(e) => (e.currentTarget.src = panelImg)} 
                  />
                </div>
                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <Link to={`/iot-platform/${p.id}`} className="btn-primary">READ MORE</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HELP */}
      <section className="help-section" style={{ marginTop: '60px' }}>
        <div className="container">
          <div className="help-banner">
            <div className="help-content">
              <h3>Need some help? We're<br />here for you!</h3>
              <div className="help-contacts">
                <div className="contact-item">
                  <div className="icon-circle">📞</div>
                  <div className="contact-info">
                    <p>Call Us Now!</p>
                    <strong>+079 26461620/21</strong>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="icon-circle">✉️</div>
                  <div className="contact-info">
                    <p>Email Us</p>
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

export default IotPlatform;
