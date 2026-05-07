import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './EventsDetail.scss';
import LogoPNG from '../../assets/logo.png';

interface EventDetail {
  id: string;
  title: string;
  image: string;
  content: string[];
}

import event1 from '../../assets/Elecrama2023ED.png';
import event2 from '../../assets/Elecrama2023CMD.png';
import event3 from '../../assets/Elecrama2023ED2.png';
import event4 from '../../assets/RPMMeeting.png';
import event5 from '../../assets/Elecrama2023CMD2.png';

const events: EventDetail[] = [
  {
    id: 'event-1',
    title: 'Elecrama-2023 ED, PFC at MoP Pavilion',
    image: event1,
    content: [
      'HKRP Innovations participated in Elecrama-2023, India\'s premier electrical industry exhibition.',
      'The exhibition saw participation from leading officials including the Executive Director and Chairman of the Power Finance Corporation at the Ministry of Power Pavilion.',
      'At HKRP\'s booth, visitors had the opportunity to experience our comprehensive suite of IoT-enabled solutions including smart grid monitoring, solar energy platforms, and cloud SCADA demonstrations.',
      'The event facilitated meaningful discussions with potential clients across various sectors including renewable energy, distribution utilities, and industrial facilities.'
    ]
  },
  {
    id: 'event-2',
    title: 'Elecrama-2023 CMD, PFC at MoP Pavilion',
    image: event2,
    content: [
      'HKRP Innovations showcased cutting-edge IoT solutions at the Elecrama-2023 exhibition.',
      'The CMD of PFC visited the HKRP pavilion and appreciated the innovative smart energy management solutions.',
      'Our team demonstrated real-time monitoring capabilities and cloud-based SCADA systems to industry leaders.'
    ]
  },
  {
    id: 'event-3',
    title: 'Elecrama-2023 ED, REC at MoP Pavilion',
    image: event3,
    content: [
      'The Executive Director of REC visited HKRP\'s exhibition at Elecrama-2023.',
      'Our smart grid and renewable energy monitoring solutions received excellent feedback.',
      'The event provided a platform to showcase HKRP\'s commitment to sustainable energy technology.'
    ]
  },
  {
    id: 'event-4',
    title: 'RPM Meeting, April 2023',
    image: event4,
    content: [
      'HKRP participated in the Review, Planning and Monitoring (RPM) meeting in April 2023.',
      'The meeting involved the Minister of Power along with CMD and ED of PFC.',
      'Discussions focused on the implementation of smart grid technologies and the progress of power sector reforms.'
    ]
  },
  {
    id: 'event-5',
    title: 'Elecrama-2023 CMD, REC at MoP Pavilion',
    image: event5,
    content: [
      'The Chairman and Managing Director of REC visited the HKRP booth at Elecrama-2023.',
      'We discussed the potential of IoT in transforming the rural electrification landscape.',
      'The CMD appreciated our localized solutions for monitoring solar installations in remote areas.'
    ]
  }
];

const EventsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<EventDetail | null>(null);

  useEffect(() => {
    const found = events.find((e) => e.id === id) || events[0];
    setEvent(found);
  }, [id]);

  if (!event) return null;

  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <h1>Events Details</h1>
        </div>
      </div>

      <section className="event-detail-section">
        <div className="container">
          <div className="event-hero-image">
            <img src={event.image} alt={event.title} />
          </div>

          <h2>{event.title}</h2>

          <div className="event-content">
            {event.content.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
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
              <img src={LogoPNG} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsDetail;
