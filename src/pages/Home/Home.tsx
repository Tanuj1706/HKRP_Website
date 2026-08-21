// import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CountUpNumber } from '../../components/CountUpNumber/CountUpNumber';
import './Home.scss';
import panelImg from '../../assets/panel.png';
import LogoPNG from '../../assets/logo.png';
import SmartBuilding from '../../assets/smart-buildingF.jpg';
import Substation from '../../assets/substationF.jpg';
import SolarMW from '../../assets/solarF.jpeg';
import Oil from '../../assets/oilF.jpg';
import MakeinIndia from '../../assets/makeinindia.png';
import Performance from '../../assets/performance.png';
import Downtime from '../../assets/downtime.png';
import Energybill from '../../assets/energybill.png';
import OperatingCost from '../../assets/operatingcost.png';
import UGVCLPng from '../../assets/UGVCL.png';
import KPMGPng from '../../assets/kpmg.png';
import TataroofPng from '../../assets/tataroof.png';
import ONGPng from '../../assets/ongc.png';
import GUVNLPng from '../../assets/guvnl.png';
import UjaasGif from '../../assets/ujaass.gif';

const solutionArenas = [
  { icon: Substation, label: 'Substation' },
  { icon: SolarMW, label: 'Solar MW' },
  { icon: SmartBuilding, label: 'Smart Building' },
  { icon: Oil, label: 'Oil' },
];

const stats = [
  { value: '500+', label: 'SolarRoof Top Plants', icon: '☀️' },
  { value: '100000+', label: 'Solar Pumps', icon: '🔆' },
  { value: '10000+MW', label: 'SolarMW Plants', icon: '⚡' },
  { value: '25000+', label: 'Smart Grid Nodes', icon: '🔌' },
  { value: '5000+', label: 'Smart Lighting Nodes', icon: '💡' },
  { value: '1200+', label: 'SmartOil Wells', icon: '🛢️' },
  { value: '25000+', label: 'IIoT Node', icon: '📡' },
  { value: '5 Million+', label: 'Parameters on Cloud SCADA', icon: '☁️' },
];

const clients = [
  { name: 'UGVCL', logo: UGVCLPng },
  { name: 'KPMG', logo: KPMGPng },
  { name: 'Tata Power', logo: TataroofPng },
  { name: 'ONGC', logo: ONGPng },
  { name: 'GUVNL', logo: GUVNLPng },
  { name: 'Ujaas', logo: UjaasGif },
];

const Home: React.FC = () => {
  // const [currentSlide, setCurrentSlide] = useState(0);
  // const slides = [0, 1, 2];

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Lead the Energy Revolution<br />with HKRP</h1>
          <p>Join the forefront of innovation with India's pioneers in IoT and cloud technologies to revolutionize the energy sector with intelligent solutions.</p>
          <a href="#solutions" className="btn-primary">READ MORE</a>
        </div>
        {/* <div className="hero-dots">
          {slides.map((_, i) => (
            <button key={i} className={currentSlide === i ? 'active' : ''} onClick={() => setCurrentSlide(i)}></button>
          ))}
        </div> */}
      </section>

      {/* Solution Arenas */}
      <section id="solutions" className="solution-arenas">
        {/* <div className="bg-bubbles">
          <div className="bubble b1"></div>
          <div className="bubble b2"></div>
          <div className="bubble b3"></div>
        </div> */}
        <div className="container">
          <div className="section-heading">
            <h2>Our Solution Arenas</h2>
          </div>
          <div className="arenas-grid">
            {solutionArenas.map((arena, index) => (
              <div key={index} className="arena-card">
                <div className="arena-icon-wrapper">
                  <img
                    src={arena.icon}
                    className="arena-icon"
                    alt={arena.label}
                  />
                </div>
                <p className="arena-title">{arena.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Empowering Section */}
      <section className="empowering">
        <div className="container">
          <div className="empowering-grid">
            <div className="empowering-image">
              <img src={MakeinIndia} alt="Empowering Energy" />
            </div>
            <div className="empowering-card">
              <div className="section-heading left-align">
                <h2>Empowering Smarter Energy Decisions</h2>
              </div>
              <p>HKRP is a leading provider of Smart Energy Management solutions, leveraging the power of Industrial IoT and cloud technologies to drive business transformation in the energy sector. We believe in enabling smarter energy decisions that create a sustainable and profitable future.</p>
              <p>Our solutions span across renewable energy, smart grids, and industrial automation, providing actionable insights that optimize performance and reduce operational costs.</p>
              <Link to="/about" className="btn-primary">READ MORE</Link>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="what-we-do">
        <div className="container">
          <div className="section-heading light">
            <h2>What We Do</h2>
          </div>

          <div className="what-zigzag">
            <div className="zigzag-item top">
              <p>Performance<br />Optimization</p>
              <div className="zz-icon">
                <img src={Performance} alt="Performance" onError={(e) => (e.currentTarget.src = '/assets/images/placeholder-icon.png')} />
              </div>
              <div className="zz-line right-down"></div>
            </div>

            <div className="zigzag-item bottom">
              <div className="zz-icon">
                <img src={Downtime} alt="Down Time" onError={(e) => (e.currentTarget.src = '/assets/images/placeholder-icon.png')} />
              </div>
              <p>Down Time<br />Reduction</p>
              <div className="zz-line right-up"></div>
            </div>

            <div className="zigzag-item top">
              <p>Reduction in energy<br />bills & losses</p>
              <div className="zz-icon">
                <img src={Energybill} alt="Bills" onError={(e) => (e.currentTarget.src = '/assets/images/placeholder-icon.png')} />
              </div>
              <div className="zz-line right-down"></div>
            </div>

            <div className="zigzag-item bottom">
              <div className="zz-icon">
                <img src={OperatingCost} alt="Cost" onError={(e) => (e.currentTarget.src = '/assets/images/placeholder-icon.png')} />
              </div>
              <p>Reduction in<br />Operating Cost</p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Do */}
      <section className="how-we-do">
        <div className="container">
          <div className="section-heading">
            <h2>HOW WE DO</h2>
          </div>

          <div className="process-wrapper">
            <div className="process-left">
              <div className="data-points-box">
                <p className="dp-title">Data Points</p>
                <ul>
                  <li>Energy Parameters</li>
                  <li>Electrical Parameters</li>
                  <li>Equipment Status</li>
                  <li>Equipment Health Parameters</li>
                </ul>
              </div>
              <div className="process-arrow-main">→</div>
            </div>

            <div className="process-steps">
              <div className="process-step">
                <p className="step-top-label">DETECT</p>
                <div className="step-icon-circle">
                  {/* <img src={panelImg} alt="" /> */}
                  <span>🖥️</span>
                </div>
                <div className="step-card">
                  <h4>EDGE Computing</h4>
                  <ul>
                    <li>IoT Enabled Devices</li>
                    <li>Industry 4.0 Edge Tags</li>
                    <li>Support Vibration others</li>
                    <li>Machine Learning</li>
                  </ul>
                  <Link to="/iot-platform" className="btn-step pink">EDGE COMPUTER</Link>
                </div>
                <div className="step-arrow">→</div>
              </div>

              <div className="process-step">
                <p className="step-top-label">ANALYSE &amp; PROCESS</p>
                <div className="step-icon-circle">
                  <span>☁️</span>
                </div>
                <div className="step-card">
                  <h4>Cloud Computing</h4>
                  <ul>
                    <li>IoT enabled cloud platform</li>
                    <li>Provides energy solutions</li>
                    <li>Get Cost &amp; Multi-tenant</li>
                    <li>Supports Standard Protocols</li>
                  </ul>
                  <Link to="/iot-platform" className="btn-step pink">CLOUD SCADA</Link>
                </div>
                <div className="step-arrow">→</div>
              </div>

              <div className="process-step">
                <p className="step-top-label">PERFORM</p>
                <div className="step-icon-circle">
                  <span>📱</span>
                </div>
                <div className="step-card">
                  <h4>Mobile Computing</h4>
                  <ul>
                    <li>Monitoring &amp; Control via mobile</li>
                    <li>Instant Cloud Parameters</li>
                    <li>Get Cost &amp; Multi-tenant</li>
                    <li>Take Actions against Faults</li>
                  </ul>
                  <Link to="/iot-platform" className="btn-step pink">MOBILE APP</Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-bg"></div>
        <div className="stats-overlay"></div>
        <div className="container stats-content">
          <div className="section-heading light">
            <h2>Still Counting</h2>
          </div>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">
                  <CountUpNumber value={stat.value} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="clients-section">
        <div className="container">
          <div className="section-heading">
            <h2>Our Happy Clients</h2>
          </div>
          <div className="clients-logos">
            {clients.map((client, index) => (
              <div key={index} className="client-logo">
                <img src={client.logo} alt={client.name} onError={(e) => (e.currentTarget.src = panelImg)} />
              </div>
            ))}
          </div>
          <div className="view-all-wrapper">
            <Link to="/clients" className="btn-primary blue">View All</Link>
          </div>
        </div>
      </section>

      {/* Help Banner */}
      <section className="help-section">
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
              <img src={LogoPNG} alt="IoT Globe" onError={(e) => (e.currentTarget.style.display = 'none')} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
