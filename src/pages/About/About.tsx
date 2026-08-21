import React from 'react';
import './About.scss';
import panelImg from '../../assets/panel.png';
// import humanImg from '../../assets/human.png';
import pallavImg from '../../assets/Pallav gandhi.png';
import kunrangImg from '../../assets/KunrangP.jpg';
import jayeshImg from '../../assets/Jayesh Gandhi.png';
import kaxilImg from '../../assets/Kaxil PAtel.jpg';
import utsavImg from '../../assets/Utsav-Panchal.webp';
import sachinImg from '../../assets/Sachin Munot.jpg';
import vineshImg from '../../assets/Vinesh Soni.png';
// import rbPatelImg from '../../assets/RBPatel.png';
import LogoPNG from '../../assets/logo.png';

const visionMission = [
  {
    title: 'Our Vision',
    icon: '👁️',
    desc: 'To be a global leader in providing sustainable and intelligent energy solutions through innovation and technological excellence.'
  },
  {
    title: 'Our Mission',
    icon: '🚀',
    desc: 'Empowering industries with smart IoT solutions that optimize energy consumption, reduce costs, and drive environmental sustainability.'
  },
  {
    title: 'Our Values',
    icon: '💎',
    desc: 'Integrity, Innovation, Sustainability, and Customer Centricity are the pillars that guide our actions and decisions.'
  }
];

const teamFacilities = [
  { title: 'In-house R&D', icon: '🔬', color: 'pink' },
  { title: 'Hardware Design', icon: '📐', color: 'blue' },
  { title: 'Software Dev', icon: '💻', color: 'purple' },
  { title: 'Manufacturing', icon: '🏭', color: 'green' },
  { title: 'Quality Assurance', icon: '✔️', color: 'orange' }
];

const leaders = [
  {
    name: 'Kurang Panchal',
    title: 'Managing Director & Founder',
    image: kunrangImg,
    bio: 'With over 40 years of experience in power transmission, distribution, and smart grid innovation, Kurang Panchal leads HKRP with a strategic vision to transform India\'s energy sector.'
  },
  {
    name: 'Jayesh Gandhi',
    title: 'Managing Director & Co-Founder',
    image: jayeshImg,
    bio: 'A technocrat and visionary leader with extensive expertise in Industrial IoT, cloud SCADA architecture, and smart grid energy management platforms.'
  },
  {
    name: 'Pallav Gandhi',
    title: 'Co-Founder & VP Engineering / Head of R&D',
    image: pallavImg,
    bio: 'Holds B.E. (E&TC) from MIT Pune & M.Tech from Nirma University. Specializes in Industrial IoT, smart distribution transformers, and virtual feeder segregation for power utilities.'
  },
  {
    name: 'Kaxil Patel',
    title: 'Director & Chief Financial Officer (CFO)',
    image: kaxilImg,
    bio: 'Oversees financial strategy, operations, corporate governance, and project delivery execution, ensuring operational excellence across large-scale smart energy deployments.'
  },
  {
    name: 'Utsav Panchal',
    title: 'Director & Chief Executive Officer (CEO)',
    image: utsavImg,
    bio: 'Drives strategic market expansion, utility partnerships, and enterprise growth initiatives across smart grid, solar, and renewable energy sectors.'
  },
  {
    name: 'Vinesh Soni',
    title: 'Director - Business Development',
    image: vineshImg,
    bio: 'Brings over 15 years of rich experience in business development, strategic utility partnerships, and client growth across renewable energy sectors.'
  }
];

// const advisers = [
//   {
//     name: 'R. B. Patel',
//     title: 'Technical Advisor',
//     image: rbPatelImg,
//     bio: 'Former director at NTPC with 30+ years of experience in power systems and grid management.'
//   },
//   {
//     name: 'C S Patel',
//     title: 'Scientific Advisor',
//     image: humanImg,
//     bio: 'Renowned academic researcher specializing in renewable energy integration and smart grid technologies.'
//   }
// ];

const technicalTeam = [
  { name: 'Hardik Shah', title: 'Sr. IoT Engineer' },
  { name: 'Suchit Patel', title: 'Cloud Architect' },
  { name: 'Sachin Munot', title: 'Embedded Dev & IoT Specialist', image: sachinImg },
  { name: 'Shrenik Wakdekar', title: 'QA Lead' }
];

const journey = [
  { year: '2016', event: 'Inception of HKRP Innovations with a focus on smart energy.' },
  { year: '2018', event: 'Launched IntelliLight - our first smart lighting solution.' },
  { year: '2020', event: 'Expanded into Substation Monitoring with IntelliPower.' },
  { year: '2022', event: 'Reached milestone of 10,000+ IoT nodes deployed nationwide.' },
  { year: '2024', event: 'Recognized as a leading innovator in India\'s Green Tech sector.' }
];

const About: React.FC = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="hero-card">
            <h1>Empowering Smarter<br />Energy Decisions</h1>
            <p>HKRP is a leading provider of Smart Energy Management solutions, leveraging the power of Industrial IoT and cloud technologies to drive business transformation in the energy sector.</p>
            <p>We believe in enabling smarter energy decisions that create a sustainable and profitable future for our partners and the environment.</p>
          </div>
        </div>
      </section>

      {/* Vision Mission Values */}
      <section className="vision-mission">
        <div className="container">
          <div className="vision-grid">
            {visionMission.map((item, index) => (
              <div key={index} className="vision-card">
                <div className="vision-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* End-to-end Team / Facility */}
      <section className="facility-section">
        <div className="container">
          <div className="section-heading">
            <h2>Our In-house Facility & End-to-end team</h2>
          </div>
          <div className="facility-wave">
            {teamFacilities.map((f, i) => (
              <div key={i} className={`facility-node ${f.color}`}>
                <div className="node-icon">{f.icon}</div>
                <p>{f.title}</p>
              </div>
            ))}
            <div className="wave-line"></div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="team-section">
        <div className="container">
          <div className="section-heading">
            <h2>Our Leadership Team</h2>
          </div>
          <div className="team-grid">
            {leaders.map((person, index) => (
              <div key={index} className="person-card">
                <div className="person-img">
                  <img src={person.image} alt={person.name} onError={(e) => (e.currentTarget.src = panelImg)} />
                </div>
                <div className="person-info">
                  <p className="designation">{person.title}</p>
                  <h3>{person.name}</h3>
                  <p className="bio">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Advisory Team Section (Commented Out)
      <section className="advisory-section">
        <div className="container">
          <div className="section-heading">
            <h2>Technical Advisory Team</h2>
          </div>
          <div className="advisory-grid">
            {advisers.map((person, index) => (
              <div key={index} className="person-card horizontal">
                <div className="person-img">
                  <img src={person.image} alt={person.name} onError={(e) => (e.currentTarget.src = panelImg)} />
                </div>
                <div className="person-info">
                  <p className="designation">{person.title}</p>
                  <h3>{person.name}</h3>
                  <p className="bio">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Core Technical Team */}
      <section className="core-tech-section">
        <div className="container">
          <div className="section-heading">
            <h2>Core Technical Team</h2>
          </div>
          <div className="core-grid">
            {technicalTeam.map((member, index) => (
              <div key={index} className="core-member">
                <div className="core-avatar">
                  {member.image ? (
                    <img src={member.image} alt={member.name} onError={(e) => (e.currentTarget.src = panelImg)} />
                  ) : (
                    '👤'
                  )}
                </div>
                <p className="designation">{member.title}</p>
                <h4>{member.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="journey-section">
        <div className="container">
          <div className="section-heading">
            <h2>Our Journey</h2>
          </div>
          <div className="journey-timeline">
            {journey.map((item, index) => (
              <div key={index} className={`journey-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="journey-dot"></div>
                <div className="journey-card">
                  <div className="year-badge">{item.year}</div>
                  <p>{item.event}</p>
                </div>
              </div>
            ))}
            <div className="timeline-line"></div>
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
              <img src={LogoPNG} alt="IoT Globe" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
