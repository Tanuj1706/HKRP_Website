import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './SolutionModal.scss';

export interface SolutionData {
  id: string;
  icon: string;
  label: string;
  tagline: string;
  description: string;
  highlights: string[];
  features: { title: string; desc: string }[];
  statBadge?: { value: string; label: string };
}

interface SolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  solution: SolutionData | null;
}

export const SolutionModal: React.FC<SolutionModalProps> = ({ isOpen, onClose, solution }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !solution) return null;

  return (
    <div className="solution-modal-overlay" onClick={onClose}>
      <div 
        className="solution-modal-container" 
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="modal-header-banner">
          <div className="banner-image-wrapper">
            <img src={solution.icon} alt={solution.label} className="banner-img" />
            <div className="banner-overlay"></div>
          </div>
          <div className="banner-title-content">
            <span className="arena-badge">Solution Arena</span>
            <h2>{solution.label}</h2>
            <p className="tagline">{solution.tagline}</p>
          </div>
        </div>

        <div className="modal-body-content">
          <div className="solution-overview">
            <h3>Overview</h3>
            <p>{solution.description}</p>
          </div>

          {solution.statBadge && (
            <div className="solution-stat-card">
              <div className="stat-value">{solution.statBadge.value}</div>
              <div className="stat-label">{solution.statBadge.label}</div>
            </div>
          )}

          <div className="solution-features">
            <h3>Key Capabilities & Features</h3>
            <div className="features-grid">
              {solution.features.map((feat, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon-bullet">⚡</div>
                  <div className="feature-text">
                    <h4>{feat.title}</h4>
                    <p>{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {solution.highlights && solution.highlights.length > 0 && (
            <div className="solution-highlights">
              <h3>Key Highlights</h3>
              <ul>
                {solution.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="modal-footer-cta">
          <p>Interested in deploying our {solution.label} solutions?</p>
          <Link 
            to={`/contact?subject=${encodeURIComponent(solution.label + ' Solution Inquiry')}`} 
            className="btn-primary-modal"
            onClick={onClose}
          >
            Inquire Now &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};
