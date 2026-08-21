// import React, { useState } from 'react';
import React, { useState, useEffect } from 'react';
import './Careers.scss';
import initialJobsData from '../../data/careers.json';
import LogoPNG from '../../assets/logo.png';

interface Job {
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string | string[];
  skills: string[];
  expanded: boolean;
}

const Careers: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // Fetch from backend API proxy to keep Google Sheet URL hidden
        const res = await fetch("/api/jobs");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const formatted = data.map((job: any) => ({
              title: job.title || "",
              department: job.department || "",
              location: job.location || "",
              type: job.type || "",
              experience: job.experience || "",
              description: job.description
                ? (Array.isArray(job.description) ? job.description : job.description.split("|").map((d: string) => d.trim()))
                : [],
              skills: job.skills
                ? (Array.isArray(job.skills) ? job.skills : job.skills.split(",").map((s: string) => s.trim()))
                : [],
              expanded: false
            }));
            setJobs(formatted);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        // Backend API offline / not reachable - fall through to static JSON
      }

      // Fallback to static JSON
      try {
        const formatted = initialJobsData.map((job: any) => ({
          title: job.title || "",
          department: job.department || "",
          location: job.location || "",
          type: job.type || "",
          experience: job.experience || "",
          description: job.description
            ? (Array.isArray(job.description) ? job.description : job.description.split("|").map((d: string) => d.trim()))
            : [],
          skills: job.skills
            ? (Array.isArray(job.skills) ? job.skills : job.skills.split(",").map((s: string) => s.trim()))
            : [],
          expanded: false
        }));
        setJobs(formatted);
      } catch (staticErr) {
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const toggleJob = (index: number) => {
    setJobs(prevJobs => prevJobs.map((job, i) =>
      i === index ? { ...job, expanded: !job.expanded } : job
    ));
  };

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="careers-hero">
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1>Build the Future of<br />Energy with HKRP</h1>
          <p>Join a team of innovators using IoT and cloud technology to power a smarter, greener India.</p>
          <a href="#openings" className="btn-primary">View Open Positions</a>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="why-section">
        <div className="container">
          <div className="section-heading">
            <h2>Why Work at HKRP?</h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Innovation First</h3>
              <p>We push boundaries every day. If you love solving complex problems with technology, you'll thrive here.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Green Mission</h3>
              <p>Every product we build contributes to India's clean energy future. Your work has real-world impact.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Collaborative Culture</h3>
              <p>Flat hierarchy, open communication, and a team that celebrates wins together.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📈</div>
              <h3>Growth Mindset</h3>
              <p>Learning budgets, certifications, and career paths that grow with you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="openings-section" id="openings">
        <div className="container">
          <div className="section-heading">
            <h2>Current Openings</h2>
          </div>

          <div className="openings-list">
            {loading ? (
              <p>Loading jobs...</p>
            ) : jobs.length === 0 ? (
              <p>No jobs available</p>
            ) : (
              jobs.map((job, index) => (
                <div key={index} className={`job-card ${job.expanded ? 'open' : ''}`}>
                  <div className="job-header" onClick={() => toggleJob(index)}>
                    <div className="job-meta">
                      <h3>{job.title}</h3>
                      <div className="job-tags">
                        <span className="tag dept">{job.department}</span>
                        <span className="tag loc">📍 {job.location}</span>
                        <span className="tag type">{job.type}</span>
                        <span className="tag exp">{job.experience}</span>
                      </div>
                    </div>
                    <div className={`expand-icon ${job.expanded ? 'rotated' : ''}`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  {job.expanded && (
                    <div className="job-body">
                      <div className="job-desc">
                        {(Array.isArray(job.description)
                          ? job.description
                          : [job.description]
                        ).map((para, i) =>
                          para ? (
                            <p key={i}>{para}</p>
                          ) : (
                            <div key={i} style={{ height: "12px" }} />
                          )
                        )}
                      </div>
                      <div className="skills-section">
                        <p className="skills-label">Key Skills:</p>
                        <div className="skills-list">
                          {job.skills.map((skill, i) => (
                            <span key={i} className="skill-chip">{skill}</span>
                          ))}
                        </div>
                      </div>
                      <a
                        className="apply-btn"
                        href={`https://tally.so/r/q4jj49?role=${encodeURIComponent(job.title)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => console.log("ROLE:", job.title)}
                      >
                        Apply Now
                      </a>

                    </div>
                  )}
                </div>
                  ))
  )}
</div>
        </div>
      </section>

      {/* General CTA */}
      <section className="general-apply">
        <div className="container">
          <div className="general-card">
            <div className="general-content">
              <h3>Don't see a role that fits?</h3>
              <p>We're always looking for talented individuals passionate about IoT and energy technology. Send us your resume.</p>
            </div>
            <a href="mailto:careers@hkrpinnovations.com" className="btn-primary">Send Your CV</a>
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

export default Careers;
