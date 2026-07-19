import React from 'react';
import { Phone, MapPin, MessageSquare, Instagram, Facebook, Youtube } from 'lucide-react';
import { useBooking } from '../contexts/BookingContext';
import type { VerticalType } from '../contexts/BookingContext';

export const Footer: React.FC = () => {
  const { setActiveVertical } = useBooking();

  const handleLinkClick = (vertical: VerticalType) => {
    setActiveVertical(vertical);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-desktop">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <h3 className="logo-text" style={{ fontSize: '1.8rem', cursor: 'pointer' }} onClick={() => handleLinkClick('home')}>
              CRAZY
            </h3>
            <p className="footer-brand-desc">
              One brand, endless experiences. Bringing together high-energy dance programs, premium zumba fitness, grand event planning, and a serene getaway resort.
            </p>
            <div className="footer-social-row">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="YouTube">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Our Services</h4>
            <ul className="footer-list">
              <li className="footer-list-item" onClick={() => handleLinkClick('dance')}>Dance Classes</li>
              <li className="footer-list-item" onClick={() => handleLinkClick('fitness')}>Fitness & Zumba</li>
              <li className="footer-list-item" onClick={() => handleLinkClick('events')}>Event Celebrations</li>
              <li className="footer-list-item" onClick={() => handleLinkClick('resort')}>Resort Stay</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-list">
              <li className="footer-list-item" onClick={() => handleLinkClick('home')}>About Us</li>
              <li className="footer-list-item" onClick={() => handleLinkClick('resort')}>Rooms & Suites</li>
              <li className="footer-list-item">Testimonials</li>
              <li className="footer-list-item">Gallery Photos</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Contact Us</h4>
            <div className="footer-contact-item">
              <Phone size={16} className="footer-contact-icon" />
              <div>
                <p style={{ fontWeight: 600 }}>Call Us</p>
                <p style={{ fontSize: '0.85rem' }}>+91 970 123 4567</p>
              </div>
            </div>
            <div className="footer-contact-item">
              <MessageSquare size={16} className="footer-contact-icon" />
              <div>
                <p style={{ fontWeight: 600 }}>WhatsApp</p>
                <p style={{ fontSize: '0.85rem' }}>+91 970 123 4567</p>
              </div>
            </div>
            <div className="footer-contact-item">
              <MapPin size={16} className="footer-contact-icon" />
              <div>
                <p style={{ fontWeight: 600 }}>Visit Us</p>
                <p style={{ fontSize: '0.85rem' }}>Bhadrachalam, Telangana, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CRAZY - Dance, Fitness, Events, Resort. All Rights Reserved.</p>
          <p>Designed with ❤️ for Bhadrachalam, Telangana</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
