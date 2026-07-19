import React from 'react';
import { DesktopView } from './DesktopView';
import { MobileSimulator } from './MobileSimulator';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const ServicePortal: React.FC = () => {
  return (
    <div className="portal-page-container">
      {/* Desktop Layout (shown on screen >= 1024px) */}
      <div className="desktop-only-layout anim-slide-up">
        <Navbar />
        <DesktopView />
        <Footer />
      </div>

      {/* Mobile Layout (shown on screen < 1024px) */}
      <div className="mobile-only-layout anim-slide-up">
        <MobileSimulator />
      </div>

      {/* CSS styling adjustments specific to ServicePortal */}
      <style>{`
        .portal-page-container {
          min-height: 100vh;
          background: #040406;
        }

        /* Desktop view by default */
        .desktop-only-layout {
          display: block;
        }

        .mobile-only-layout {
          display: none;
        }

        /* On mobile devices/tablets (< 1024px), hide desktop, show mobile */
        @media (max-width: 1023px) {
          .desktop-only-layout {
            display: none !important;
          }

          .mobile-only-layout {
            display: block !important;
            width: 100% !important;
            height: 100dvh !important;
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            overflow: hidden !important;
            z-index: 9999 !important;
          }

          /* Stretch MobileSimulator to full-screen */
          .iphone-frame {
            width: 100% !important;
            height: 100% !important;
            border-radius: 0 !important;
            border: none !important;
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ServicePortal;
