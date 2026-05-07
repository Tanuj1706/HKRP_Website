import React from 'react';
import { Link } from 'react-router-dom';
import './Events.scss';
import panelImg from '../../assets/panel.png';
import LogoPNG from '../../assets/logo.png'

import event1 from '../../assets/Elecrama2023ED.png';
import event2 from '../../assets/Elecrama2023CMD.png';
import event3 from '../../assets/Elecrama2023ED2.png';
import event4 from '../../assets/RPMMeeting.png';
import event5 from '../../assets/Elecrama2023CMD2.png';

const events = [
  { id: 'event-1', image: event1, title: 'Elecrama-2023', subtitle: 'ED, PFC at MoP Pavilion' },
  { id: 'event-2', image: event2, title: 'Elecrama-2023', subtitle: 'CMD, PFC at MoP Pavilion' },
  { id: 'event-3', image: event3, title: 'Elecrama-2023', subtitle: 'ED, REC at MoP Pavilion' },
  { id: 'event-4', image: event4, title: 'RPM Meeting, April 2023', subtitle: 'Minister of Power, CMD, PFC, ED, PFC' },
  { id: 'event-5', image: event5, title: 'Elecrama-2023', subtitle: 'CMD, REC at MoP Pavilion' },
];

const Events: React.FC = () => {
  return (
    <div className="page-wrapper">
      <div className="page-hero">
        <div className="container">
          <h1>Events & Acknowledgements</h1>
        </div>
      </div>

      <section className="events-grid-section">
        <div className="container">
          <div className="events-grid">
            {events.map((event, index) => (
              <div key={index} className="event-card">
                <Link to={`/events/${event.id}`}>
                  <div className="event-image">
                    <img src={event.image} alt={event.title} onError={(e) => (e.currentTarget.src = panelImg)} />
                  </div>
                  <div className="event-info">
                    <h3>{event.title}</h3>
                    <p>{event.subtitle}</p>
                  </div>
                </Link>
              </div>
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
              <img src={LogoPNG} alt="IoT Globe" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
