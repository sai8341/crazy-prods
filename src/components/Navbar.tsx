import React from 'react';
import { useBooking } from '../contexts/BookingContext';
import type { VerticalType } from '../contexts/BookingContext';

export const Navbar: React.FC = () => {
  const { activeVertical, setActiveVertical } = useBooking();

  const handleNavClick = (vertical: VerticalType) => {
    setActiveVertical(vertical);
    // Smooth scroll to top when changing context
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="main-header">
      <div className="container nav-container">
        <div className="logo-container" style={{ cursor: 'pointer' }} onClick={() => handleNavClick('home')}>
          <span className="logo-text">CRAZY</span>
          <span className="logo-tag">Dance • Fitness • Resort</span>
        </div>

        <nav>
          <ul className="nav-links">
            <li>
              <button
                className={`nav-link ${activeVertical === 'home' ? 'active' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${activeVertical === 'dance' ? 'active' : ''}`}
                onClick={() => handleNavClick('dance')}
              >
                Dance
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${activeVertical === 'fitness' ? 'active' : ''}`}
                onClick={() => handleNavClick('fitness')}
              >
                Fitness
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${activeVertical === 'events' ? 'active' : ''}`}
                onClick={() => handleNavClick('events')}
              >
                Events
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${activeVertical === 'resort' ? 'active' : ''}`}
                onClick={() => handleNavClick('resort')}
              >
                Resort
              </button>
            </li>
          </ul>
        </nav>

        <div>
          <button className="nav-cta" onClick={() => handleNavClick('resort')}>
            Book Now
          </button>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
