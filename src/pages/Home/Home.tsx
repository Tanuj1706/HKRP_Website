import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CountUpNumber } from '../../components/CountUpNumber/CountUpNumber';
import { SolutionModal, type SolutionData } from '../../components/SolutionModal/SolutionModal';
import './Home.scss';
// import panelImg from '../../assets/panel.png';
import LogoPNG from '../../assets/logo.png';
import NewYorkImg from '../../assets/new-york.png';
import SubstationHeroImg from '../../assets/substation-hero.jpg';
import FarmerSolarHeroImg from '../../assets/farmer-solar-hero.jpg';
import SolarFarmHeroImg from '../../assets/solar-farm-hero.jpg';
import SmartBuilding from '../../assets/smart-buildingF.jpg';
import Substation from '../../assets/substationF.jpg';
import SolarMW from '../../assets/solarF.jpeg';
import Oil from '../../assets/oilF.jpg';
import MakeinIndia from '../../assets/makeinindia.png';
import Performance from '../../assets/performance.png';
import Downtime from '../../assets/downtime.png';
import Energybill from '../../assets/energybill.png';
import OperatingCost from '../../assets/operatingcost.png';
import gardnerDenverGif from '../../assets/gardner-denver.gif';
import ArvindGif from '../../assets/arvind.gif';
import UjaasGif from '../../assets/ujaass.gif';
import ILFSGif from '../../assets/IL&FS.gif';
import TCSGif from '../../assets/TCS.gif';
import HPGif from '../../assets/HP.gif';
import InSolareGif from '../../assets/Insolare.gif';
import LJPng from '../../assets/LJ.png';
import ReilGif from '../../assets/ReilGif.gif';
import AMCGif from '../../assets/AMC.gif';
import IIMGif from '../../assets/IIM.gif';
import UGVCLPng from '../../assets/UGVCL.png';
import PGVCLPng from '../../assets/PGVCL.png';
import TataroofPng from '../../assets/tataroof.png';
import YahooPNG from '../../assets/yahoo.png';
import JvvnlPng from '../../assets/jvvnl.png';
import PedaPNG from '../../assets/peda.png';
import ONGCpng from '../../assets/ongc.png';
import GUVNLpng from '../../assets/guvnl.png';
import HaredaGif from '../../assets/hareda.png';
import AIERTPNG from '../../assets/aiert.png';
import KPMG from '../../assets/kpmg.png';
import GetcoPNG from '../../assets/getco.png';
import MGVCLPNG from '../../assets/mgcl.png';
import JREDAPNG from '../../assets/jreda.png';
import JodhpurVidyutPNG from '../../assets/JVidyut.png';
import MahaVitranPNG from '../../assets/MahaVitran.png';

const solutionArenas: SolutionData[] = [
  {
    id: 'substation',
    icon: Substation,
    label: 'Substation',
    tagline: 'Intelligent Grid & Substation Automation Solutions',
    description: 'HKRP provides robust Industrial IoT and Cloud SCADA solutions for primary and secondary electrical substations. We enable real-time monitoring of transformers, circuit breakers, and distribution nodes to prevent power outages, reduce maintenance costs, and ensure grid stability.',
    statBadge: { value: '25,000+', label: 'Smart Grid Nodes Active' },
    features: [
      { title: 'Transformer Health Index', desc: 'Real-time oil temperature, winding temperature, and load telemetry.' },
      { title: 'Fault & Trip Diagnostics', desc: 'Instant push notifications for over-current, earth fault, and trip events.' },
      { title: 'Protocol Interoperability', desc: 'Seamless communication via Modbus, IEC 60870-5-104, and IEC 61850.' },
      { title: 'Remote Control & Analytics', desc: 'Remote breaker operation capabilities paired with predictive maintenance.' }
    ],
    highlights: [
      'Reduces unscheduled feeder downtime by up to 40%',
      'Eliminates manual meter reading errors across distribution sub-stations',
      'Integrated thermal and vibration sensor telemetry',
      'Multi-tenant Cloud SCADA visualization'
    ]
  },
  {
    id: 'solar-mw',
    icon: SolarMW,
    label: 'Solar MW',
    tagline: 'Utility-Scale & Commercial Solar Plant Intelligence',
    description: 'Empower mega-watt solar installations with HKRP’s end-to-end solar monitoring platform. Track string inverter performance, Performance Ratio (PR), weather parameters, and energy export metrics with high accuracy.',
    statBadge: { value: '1986+', label: 'Solar MW Plants Monitored' },
    features: [
      { title: 'String Inverter Telemetry', desc: 'Granular DC/AC performance tracking per string to pinpoint degraded panels.' },
      { title: 'Weather Station Integration', desc: 'Real-time GHI, GTI, ambient/module temperature, and wind speed logs.' },
      { title: 'PR & Degradation Analytics', desc: 'Automated Performance Ratio calculation and yield degradation forecasting.' },
      { title: 'Grid Export Management', desc: 'Net metering telemetry, zero export control, and power factor optimization.' }
    ],
    highlights: [
      'Supports 500+ Rooftop and 1986+ MW utility scale solar plants',
      'Automated daily/monthly energy generation reports',
      'Proactive string mismatch and inverter fault alarms',
      'Seamless REST API integration for central dispatchers'
    ]
  },
  {
    id: 'smart-building',
    icon: SmartBuilding,
    label: 'Smart Building',
    tagline: 'Next-Gen Building Energy Management & Automation (BEMS)',
    description: 'Transform commercial complexes, IT parks, and industrial facilities into smart, energy-efficient assets. HKRP offers centralized monitoring of HVAC systems, sub-metering, peak demand shaving, and intelligent lighting.',
    statBadge: { value: '5,000+', label: 'Smart Lighting & Energy Nodes' },
    features: [
      { title: 'Floor-Wise Sub-Metering', desc: 'Accurate energy consumption profiling across floors, departments, and HVAC units.' },
      { title: 'HVAC & Chiller Optimization', desc: 'Automated temperature and pump control based on real-time heat load.' },
      { title: 'Smart Lighting Nodes', desc: 'Ambient light sensing and schedule-based automated dimming.' },
      { title: 'Peak Load Shaving', desc: 'Automated load shedding and maximum demand limit notifications.' }
    ],
    highlights: [
      'Up to 25% reduction in commercial electricity bills',
      'Real-time power quality (PF, THD) monitoring',
      'Occupancy-driven environmental control',
      'Comprehensive ESG & carbon footprint reporting'
    ]
  },
  {
    id: 'oil',
    icon: Oil,
    label: 'Oil',
    tagline: 'Upstream & Midstream Digital Oilfield Telemetry',
    description: 'Precision IoT monitoring solutions tailored for crude oil wells, sucker rod pumps (SRP), and pipeline networks. HKRP delivers remote monitoring and supervisory control to maximize well production and prevent equipment failures.',
    statBadge: { value: '1,200+', label: 'Smart Oil Wells Automated' },
    features: [
      { title: 'Wellhead Telemetry', desc: 'Real-time casing pressure, tubing pressure, and flow line monitoring.' },
      { title: 'SRP & VFD Control', desc: 'Remote motor parameter tracking, SPM (Strokes Per Minute) adjustment, and trip resets.' },
      { title: 'Leak & Pressure Alarms', desc: 'Instant alerts on pipeline pressure drop and flow deviation.' },
      { title: 'Cloud SCADA Dashboards', desc: 'Unified view of geographically dispersed well pads.' }
    ],
    highlights: [
      'Deployed across 1200+ Smart Oil Wells',
      'Prevents rod pump dry-running and pump-off damage',
      'Ex-proof certified sensor integration',
      'Reduced field engineer site visits by 60%'
    ]
  }
];

const stats = [
  { value: '500+', label: 'SolarRoof Top Plants', icon: '☀️' },
  { value: '100000+', label: 'Solar Pumps', icon: '🔆' },
  { value: '1986+', label: 'SolarMW Plants', icon: '⚡' },
  { value: '25000+', label: 'Smart Grid Nodes', icon: '🔌' },
  { value: '5000+', label: 'Smart Lighting Nodes', icon: '💡' },
  { value: '1200+', label: 'SmartOil Wells', icon: '🛢️' },
  { value: '25000+', label: 'IIoT Node', icon: '📡' },
  { value: '5 Million+', label: 'Parameters on Cloud SCADA', icon: '☁️' },
];

const clients = [
  { name: 'KPMG', logo: KPMG },
  { name: 'UGVCL', logo: UGVCLPng },
  { name: 'ONGC', logo: ONGCpng },
  { name: 'Tata Power', logo: TataroofPng },
  { name: 'GUVNL', logo: GUVNLpng },
  { name: 'Ujaas', logo: UjaasGif },
  { name: 'REIL', logo: ReilGif },
  { name: 'PGVCL', logo: PGVCLPng },
  { name: 'AMC', logo: AMCGif },
  { name: 'IIM Ahmedabad', logo: IIMGif },
  { name: 'IL&FS', logo: ILFSGif },
  { name: 'InSolare', logo: InSolareGif },
  { name: 'Gardner Denver', logo: gardnerDenverGif },
  { name: 'Arvind', logo: ArvindGif },
  { name: 'LG Varona', logo: LJPng },
  { name: 'HP', logo: HPGif },
  { name: 'TCS', logo: TCSGif },
  { name: 'Yahoo', logo: YahooPNG },
  { name: 'AIERT', logo: AIERTPNG },
  { name: 'JVVNL', logo: JvvnlPng },
  { name: 'PEDA', logo: PedaPNG },
  { name: 'Hareda', logo: HaredaGif },
  { name: 'GETCO', logo: GetcoPNG },
  { name: 'MGVCL', logo: MGVCLPNG },
  { name: 'JREDA', logo: JREDAPNG },
  { name: 'Jodhpur Vidyut', logo: JodhpurVidyutPNG },
  { name: 'MahaVitran', logo: MahaVitranPNG },
];

const heroSlides = [
  {
    id: 'smart-building',
    image: NewYorkImg,
    badge: 'Smart City & BEMS',
    heading: <>Lead the Energy Revolution<br />with HKRP</>,
    text: "Join the forefront of innovation with India's pioneers in IoT and cloud technologies to revolutionize the energy sector with intelligent solutions.",
    link: '#solutions',
    btnText: 'EXPLORE SOLUTIONS'
  },
  {
    id: 'substation',
    image: SubstationHeroImg,
    badge: 'Smart Grid Automation',
    heading: <>Intelligent Grid &<br />Substation Telemetry</>,
    text: 'Real-time telemetry and Cloud SCADA monitoring for primary & secondary power distribution substations across India.',
    link: '#solutions',
    btnText: 'SUBSTATION SCADA'
  },
  {
    id: 'farmer-solar',
    image: FarmerSolarHeroImg,
    badge: 'Agricultural Solarization',
    heading: <>Empowering Farmers with<br />Solar Feeder IoT</>,
    text: 'Driving day-time power reliability for agricultural pump irrigation, powering green farmlands across India under PM-KUSUM & MSKVY schemes.',
    link: '#solutions',
    btnText: 'AGRICULTURAL SOLAR'
  },
  {
    id: 'solar-mw',
    image: SolarFarmHeroImg,
    badge: 'Utility-Scale Solar',
    heading: <>MW Solar Plant<br />Intelligence</>,
    text: 'Granular string inverter performance tracking, weather analytics, automated PR calculation, and real-time yield degradation forecasting.',
    link: '#solutions',
    btnText: 'SOLAR MW PLATFORM'
  }
];

const Home: React.FC = () => {
  const [selectedSolution, setSelectedSolution] = useState<SolutionData | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-bg-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        ))}
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">{heroSlides[currentSlide].badge}</span>
          <h1>{heroSlides[currentSlide].heading}</h1>
          <p>{heroSlides[currentSlide].text}</p>
          <a href={heroSlides[currentSlide].link} className="btn-primary">
            {heroSlides[currentSlide].btnText}
          </a>
        </div>
        <div className="hero-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={index === currentSlide ? 'active' : ''}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Solution Arenas */}
      <section id="solutions" className="solution-arenas">
        <div className="container">
          <div className="section-heading">
            <h2>Our Solution Arenas</h2>
            <p className="section-subheading">Click on any solution area below to explore details, features, and capabilities.</p>
          </div>
          <div className="arenas-grid">
            {solutionArenas.map((arena, index) => (
              <div
                key={index}
                className="arena-card"
                onClick={() => setSelectedSolution(arena)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedSolution(arena);
                  }
                }}
              >
                <div className="arena-icon-wrapper">
                  <img
                    src={arena.icon}
                    className="arena-icon"
                    alt={arena.label}
                  />
                  <div className="arena-hover-overlay">
                    <span>View Details &rarr;</span>
                  </div>
                </div>
                <p className="arena-title">{arena.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Detail Modal */}
      <SolutionModal
        isOpen={!!selectedSolution}
        onClose={() => setSelectedSolution(null)}
        solution={selectedSolution}
      />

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
        </div>

        <div className="marquee-container">
          <div className="marquee-track">
            {[...clients, ...clients].map((client, index) => (
              <div key={index} className="client-logo-card">
                <img
                  src={client.logo}
                  alt={client.name}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="container">
          <div className="view-all-wrapper">
            <Link to="/clients" className="btn-primary blue">View All Clients</Link>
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
