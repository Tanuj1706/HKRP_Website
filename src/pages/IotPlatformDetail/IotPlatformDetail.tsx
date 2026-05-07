import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './IotPlatformDetail.scss';

import connectBanner from '../../assets/connect-banner.gif';
import communicateBanner from '../../assets/communicate-banner.gif';
import computeBanner from '../../assets/compute-banner.gif';
import manageBanner from '../../assets/manage-banner.gif';
import analyzeBanner from '../../assets/analyze-banner.gif';

// // import panelImg from '../../assets/panel.png';
// import smartBuilding from '../../assets/Smart-Building.gif';
// import performanceImg from '../../assets/Performance.png';
// import operatingCostImg from '../../assets/operatingcost.png';
// import downtimeImg from '../../assets/downtime.jpg';

interface Platform {
  id: string;
  title: string;
  image: string;
  image2?: string;
  intro: string;
  whyMatters: string;
  benefits: string[];
  seamlessTitle: string;
  seamlessContent: string;
  seamlessBenefits: string[];
  advantage: string;
  advantageBenefits: { title: string; desc: string }[];
}

const platforms: Platform[] = [
  {
    id: 'connect',
    title: 'Connect',
    image: connectBanner,
    // image2: panelImg,
    intro: 'In today\'s data-driven world, connectivity is key. At HKRP, we understand the importance of integrating diverse sensors and actuators into a unified system to unlock the full potential of Industrial IoT (IIoT) solutions.',
    whyMatters: 'In industrial settings, seamless connectivity between diverse sensors and actuators has become a necessary asset. This ability to gather and exchange data in real-time empowers businesses to optimize operations and improve efficiency.',
    benefits: [
      'Proactively maintain equipment: Identify issues early',
      'Optimize processes: Improve productivity',
      'Reduce operational costs: Save money'
    ],
    seamlessTitle: 'Seamless Integration with HKRP',
    seamlessContent: 'We connect diverse sensors into a unified system.',
    seamlessBenefits: ['Real-time visibility', 'Automated data collection', 'Unified operations'],
    advantage: 'Client-centric IoT solutions tailored for your needs.',
    advantageBenefits: [
      { title: 'Customization', desc: 'Tailored to your business' },
      { title: 'Scalability', desc: 'Grows with your system' },
      { title: 'Reliability', desc: 'High uptime guaranteed' }
    ]
  },
  {
    id: 'communicate',
    title: 'Communicate',
    image: communicateBanner,
    // image2: smartBuilding,
    intro: 'Ensuring seamless communication between sensors, actuators, and systems is crucial for harnessing the true power of your data.',
    whyMatters: 'Effective communication is the backbone of any successful industrial operation.',
    benefits: ['Real-time data exchange', 'Protocol flexibility', 'Reduced data latency'],
    seamlessTitle: 'Multi-Protocol Communication',
    seamlessContent: 'HKRP supports virtually every industrial communication protocol.',
    seamlessBenefits: ['Modbus, MQTT, OPC-UA', 'Legacy system integration', 'Real-time protocol translation'],
    advantage: 'Our communication solutions are built on decades of industrial expertise.',
    advantageBenefits: [
      { title: 'Secure Transmission', desc: 'End-to-end encryption' },
      { title: 'High Availability', desc: 'Redundant pathways' },
      { title: 'Global Connectivity', desc: 'Cloud-native platform' }
    ]
  },
  {
    id: 'compute',
    title: 'Compute',
    image: computeBanner,
    // image2: performanceImg,
    intro: 'The ability to process crucial data efficiently is paramount for driving informed decision-making and operational excellence.',
    whyMatters: 'Raw data is only valuable when processed and transformed into actionable insights.',
    benefits: ['Edge computing for reduced latency', 'Cloud-scale processing', 'Real-time analytics'],
    seamlessTitle: 'SCADA Integration',
    seamlessContent: 'Our proven SCADA system forms the foundation of our compute capabilities.',
    seamlessBenefits: ['Real-time monitoring', 'Historical data analysis', 'Alarm management'],
    advantage: 'HKRP compute platform scales from edge devices to the cloud.',
    advantageBenefits: [
      { title: 'Platform as a Service', desc: 'No infrastructure overhead' },
      { title: 'ML Ready', desc: 'Built-in AI/ML support' },
      { title: 'Industry 4.0', desc: 'Modern industrial requirements' }
    ]
  },
  {
    id: 'manage',
    title: 'Manage',
    image: manageBanner,
    // image2: operatingCostImg,
    intro: 'The ability to scale and manage your applications becomes paramount with vast networks of devices and sensors.',
    whyMatters: 'Managing thousands of connected devices and their data is a significant challenge.',
    benefits: ['Centralized device management', 'Automated provisioning', 'Over-the-air updates'],
    seamlessTitle: 'Unified Management Console',
    seamlessContent: 'Our intuitive console provides complete visibility and control over your IoT ecosystem.',
    seamlessBenefits: ['Device health monitoring', 'Automated alerts', 'Role-based access control'],
    advantage: 'Designed to grow with your business, from pilot to enterprise scale.',
    advantageBenefits: [
      { title: 'Scalable Architecture', desc: 'Hundreds to millions of data points' },
      { title: 'Multi-tenant Support', desc: 'Multiple sites from single platform' },
      { title: 'Compliance Ready', desc: 'Audit trails and reporting' }
    ]
  },
  {
    id: 'analyze',
    title: 'Analyze',
    image: analyzeBanner,
    // image2: downtimeImg,
    intro: 'The true value of data lies in its ability to be transformed into actionable intelligence.',
    whyMatters: 'Data without analysis is just noise. Analytics transform raw data into business value.',
    benefits: ['Advanced analytics with ML', 'Custom dashboards', 'Trend analysis'],
    seamlessTitle: 'AI-Powered Insights',
    seamlessContent: 'Our platform leverages AI and ML to identify anomalies and predict failures.',
    seamlessBenefits: ['Predictive maintenance', 'Energy optimization', 'Anomaly detection'],
    advantage: 'The intelligence layer your operation needs for proactive management.',
    advantageBenefits: [
      { title: 'Custom Reports', desc: 'Tailored to your requirements' },
      { title: 'API Integration', desc: 'Seamless with existing systems' },
      { title: 'Historical Analysis', desc: 'Long-term trend identification' }
    ]
  }
];

const IotPlatformDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    const found = platforms.find((p) => p.id === id) || platforms[0];
    setPlatform(found);
  }, [id]);

  if (!platform) return null;

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <h1>Industrial IoT Platform</h1>
        </div>
      </div>

      <section className="detail-section">
        <div className="container">
          <div className="detail-layout">
            <div className="detail-content">
              <div className="detail-hero-image">
                <img src={platform.image} alt={platform.title} />
              </div>

              <h2>{platform.title}</h2>
              <p className="intro-text">{platform.intro}</p>

              <h3>Why Connectivity Matters</h3>
              <p>{platform.whyMatters}</p>

              <ul className="benefits-list">
                {platform.benefits.map((b, index) => (
                  <li key={index}>{b}</li>
                ))}
              </ul>
            </div>

            {platform.image2 && (
              <div className="detail-side-image">
                <img src={platform.image2} alt="Illustration" />
              </div>
            )}
          </div>

          <div className="detail-full-width">
            <div className="info-block">
              <h3>{platform.seamlessTitle}</h3>
              <p>{platform.seamlessContent}</p>

              <ul className="benefits-list">
                {platform.seamlessBenefits.map((b, index) => (
                  <li key={index}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="info-block">
              <h3>The HKRP Advantage</h3>
              <p>{platform.advantage}</p>

              <ul className="benefits-list">
                {platform.advantageBenefits.map((b, index) => (
                  <li key={index}>
                    <strong>{b.title}:</strong> {b.desc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IotPlatformDetail;
