import React from 'react';
import './About.scss';
import panelImg from '../../assets/panel.png';
import humanImg from '../../assets/human.png';
import pallavImg from '../../assets/Pallav.png';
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
    name: 'Kunrang Panchal',
    title: 'Founder & CEO',
    image: humanImg,
    bio: 'With over 15 years of experience in the energy sector, Kunrang Panchal leads HKRP with a vision to transform India\'s energy landscape.'
  },
  {
    name: 'Jayesh Gandhi',
    title: 'Chief Technology Officer',
    image: humanImg,
    bio: 'A technocrat with deep expertise in IoT and cloud computing, Jayesh drives the product innovation and technical strategy.'
  },
  {
    name: 'Vinesh Soni',
    title: 'Director - Business',
    image: humanImg,
    bio: 'Vinesh brings a wealth of experience in business development and strategic partnerships across renewable energy sectors.'
  },
  {
    name: 'Pallav Gandhi',
    title: 'VP Engineering',
    image: pallavImg,
    bio: 'Pallav oversees the hardware and software integration, ensuring our solutions meet the highest industrial standards.'
  },
  {
    name: 'Kaxil Patel',
    title: 'Head of Operations',
    image: humanImg,
    bio: 'Kaxil manages the supply chain and production, focusing on delivery excellence and operational efficiency.'
  },
  {
    name: 'Utsav Panchal',
    title: 'Head of Sales',
    image: humanImg,
    bio: 'Utsav leads the market expansion efforts, building strong relationships with government and private sector clients.'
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
  { name: 'Sachin Munot', title: 'Embedded Dev' },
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
                  <h3>{person.name}</h3>
                  <p className="designation">{person.title}</p>
                  <p className="bio">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Team */}
      {/* <section className="advisory-section">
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
                  <h3>{person.name}</h3>
                  <p className="designation">{person.title}</p>
                  <p className="bio">{person.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Core Technical Team */}
      <section className="core-tech-section">
        <div className="container">
          <div className="section-heading">
            <h2>Core Technical Team</h2>
          </div>
          <div className="core-grid">
            {technicalTeam.map((member, index) => (
              <div key={index} className="core-member">
                <div className="core-avatar">👤</div>
                <h4>{member.name}</h4>
                <p>{member.title}</p>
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
