import React, { useState } from 'react';
import { Home, ArrowLeft, Sparkles, Check, Trees, Dumbbell, Music, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../contexts/BookingContext';
import { DANCE_CLASSES, FITNESS_PROGRAMS, ROOMS, EVENT_SERVICES } from '../data/mockData';
import type { Room } from '../data/mockData';

type MobileTab = 'home' | 'resort' | 'classes' | 'events' | 'inquiries';

export const MobileSimulator: React.FC = () => {
  const {
    activeVertical,
    setActiveVertical,
    checkInDate,
    setCheckInDate,
    checkOutDate,
    guestsCount,
    setGuestsCount,
    selectedRoom,
    setSelectedRoom,
    bookingsList,
    addBooking,
    showInquiryToast,
  } = useBooking();

  const [activeTab, setActiveTab] = useState<MobileTab>('home');
  const [mobileSubScreen, setMobileSubScreen] = useState<'main' | 'room-details' | 'event-form'>('main');
  
  // Local state for classes view toggles (Dance vs Gym)
  const [classSubTab, setClassSubTab] = useState<'dance' | 'fitness'>('dance');

  const [gymSubmitted, setGymSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    serviceDetails: 'Wedding Planning',
  });

  const getActiveTabTitle = () => {
    switch (activeTab) {
      case 'resort': return 'Rooms & Suites';
      case 'classes': return 'Schedules & Batches';
      case 'events': return 'Event Decorator';
      case 'inquiries': return 'My Inquiries';
      case 'home':
      default:
        return 'CRAZY';
    }
  };

  const handleCategoryClick = (category: 'dance' | 'fitness' | 'events' | 'resort') => {
    setActiveVertical(category);
    setMobileSubScreen('main');
    
    if (category === 'dance') {
      setActiveTab('classes');
      setClassSubTab('dance');
    } else if (category === 'fitness') {
      setActiveTab('classes');
      setClassSubTab('fitness');
    } else if (category === 'events') {
      setActiveTab('events');
    } else if (category === 'resort') {
      setActiveTab('resort');
    }
  };

  const handleMobileBookRoom = (room: Room) => {
    addBooking({
      type: 'room',
      title: room.name,
      details: `${checkInDate} to ${checkOutDate} | ${guestsCount} Guests`,
    });
  };

  return (
    <div className={`iphone-frame theme-${activeVertical}`}>
      {/* App Shell Content */}
      <div className="iphone-screen-content">
        {/* Dynamic Header */}
        <header className="app-header">
          {mobileSubScreen !== 'main' ? (
            <button className="app-back-btn" onClick={() => setMobileSubScreen('main')}>
              <ArrowLeft size={16} /> Back
            </button>
          ) : activeTab !== 'home' ? (
            <button className="app-back-btn" onClick={() => { setActiveTab('home'); setActiveVertical('home'); }}>
              <ArrowLeft size={16} /> Home
            </button>
          ) : null}

          <span className="app-title-text" style={{
            background: activeTab === 'home' ? 'linear-gradient(90deg, var(--color-dance), var(--color-fitness), var(--color-events), var(--color-resort))' : 'none',
            WebkitBackgroundClip: activeTab === 'home' ? 'text' : 'none',
            WebkitTextFillColor: activeTab === 'home' ? 'transparent' : 'none',
            color: activeTab !== 'home' ? 'var(--theme-color)' : 'inherit'
          }}>
            {getActiveTabTitle()}
          </span>
        </header>

        {/* Dynamic Toast Alert inside Simulator */}
        {showInquiryToast && (
          <div className="mobile-toast">
            <Check size={16} className="mobile-toast-icon" />
            <span>{showInquiryToast}</span>
          </div>
        )}

        {/* App Scrollable Content */}
        <div className="app-body-scrollable">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (mobileSubScreen !== 'main' ? `-${mobileSubScreen}` : '') + (activeTab === 'classes' ? `-${classSubTab}` : '')}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              {/* 1. HOME TAB */}
              {activeTab === 'home' && (
                <>
                  <div className="mobile-home-hero">
                    <div className="mobile-hero-details">
                      <span className="mobile-hero-tag">One Brand</span>
                      <h4 className="mobile-hero-title">ENDLESS EXPERIENCES</h4>
                      <p className="mobile-hero-subtitle">Premium Dance, Gym, Events & Resorts.</p>
                    </div>
                    <div className="mobile-hero-img-box">
                      <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=150&q=80" alt="CRAZY" className="mobile-hero-img" />
                    </div>
                  </div>

                  <div className="mobile-categories-grid">
                    <motion.div className="mobile-category-card dance" whileTap={{ scale: 0.95 }} onClick={() => handleCategoryClick('dance')}>
                      <div className="mobile-cat-header">
                        <Music className="mobile-cat-icon" />
                      </div>
                      <div className="mobile-cat-info">
                        <span className="mobile-cat-name">Dance</span>
                        <span className="mobile-cat-desc">5 Batch Timings</span>
                      </div>
                    </motion.div>

                    <motion.div className="mobile-category-card fitness" whileTap={{ scale: 0.95 }} onClick={() => handleCategoryClick('fitness')}>
                      <div className="mobile-cat-header">
                        <Dumbbell className="mobile-cat-icon" />
                      </div>
                      <div className="mobile-cat-info">
                        <span className="mobile-cat-name">Fitness</span>
                        <span className="mobile-cat-desc">Zumba & Gym</span>
                      </div>
                    </motion.div>

                    <motion.div className="mobile-category-card events" whileTap={{ scale: 0.95 }} onClick={() => handleCategoryClick('events')}>
                      <div className="mobile-cat-header">
                        <Sparkles className="mobile-cat-icon" />
                      </div>
                      <div className="mobile-cat-info">
                        <span className="mobile-cat-name">Events</span>
                        <span className="mobile-cat-desc">Grand decors</span>
                      </div>
                    </motion.div>

                    <motion.div className="mobile-category-card resort" whileTap={{ scale: 0.95 }} onClick={() => handleCategoryClick('resort')}>
                      <div className="mobile-cat-header">
                        <Trees className="mobile-cat-icon" />
                      </div>
                      <div className="mobile-cat-info">
                        <span className="mobile-cat-name">Resort</span>
                        <span className="mobile-cat-desc">Kerala Stays</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="glass-card" style={{ padding: '1rem', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <h4 style={{ fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-primary)' }}>Contact Information</h4>
                    <p style={{ color: 'var(--text-secondary)' }}>📍 Near Temple Road, Bhadrachalam, Telangana</p>
                    <p style={{ color: 'var(--text-secondary)' }}>📞 +91 970 123 4567</p>
                  </div>
                </>
              )}

              {/* 2. RESORT TAB */}
              {activeTab === 'resort' && mobileSubScreen === 'main' && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', textAlign: 'center' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Experience Nature</p>
                    <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>Book Luxury Stay</h3>
                  </div>

                  {/* Room date parameters */}
                  <div className="mobile-grid-specs" style={{ margin: '0.5rem 0' }}>
                    <div>
                      <span className="mobile-spec-label">Check-In</span>
                      <input
                        type="date"
                        className="mobile-input"
                        style={{ border: 'none', background: 'transparent', padding: '0.25rem 0', fontSize: '0.75rem', color: '#fff' }}
                        value={checkInDate}
                        onChange={(e) => setCheckInDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <span className="mobile-spec-label">Guests</span>
                      <select
                        className="mobile-input"
                        style={{ border: 'none', background: 'transparent', padding: '0.25rem 0', fontSize: '0.75rem', color: '#fff' }}
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                      >
                        <option value={1}>1 Guest</option>
                        <option value={2}>2 Guests</option>
                        <option value={4}>4 Guests</option>
                        <option value={6}>6+ Guests</option>
                      </select>
                    </div>
                  </div>

                  <div className="mobile-item-list">
                    {ROOMS.map((room) => (
                      <motion.div
                        key={room.id}
                        className="mobile-list-card"
                        style={{ alignItems: 'flex-start', gap: '1rem', padding: '0.75rem' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setSelectedRoom(room);
                          setMobileSubScreen('room-details');
                        }}
                      >
                        <img src={room.image} alt={room.name} style={{ width: '70px', height: '70px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div className="mobile-list-info" style={{ flexGrow: 1 }}>
                          <span className="mobile-list-name" style={{ fontSize: '0.85rem' }}>{room.name}</span>
                          <span className="mobile-list-tag" style={{ color: 'var(--color-resort)', fontSize: '0.75rem' }}>₹{room.price}/Night</span>
                          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>★ {room.rating} ({room.reviews} reviews)</span>
                        </div>
                        <span className="mobile-list-action" style={{ alignSelf: 'center', color: 'var(--color-resort)' }}>&gt;</span>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}

              {/* ROOM DETAILS DETAILS SCREEN */}
              {activeTab === 'resort' && mobileSubScreen === 'room-details' && selectedRoom && (
                <>
                  <img src={selectedRoom.image} alt={selectedRoom.name} className="mobile-room-details-img" />

                  <div className="mobile-room-title-row">
                    <div className="mobile-room-meta">
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 800 }}>{selectedRoom.name}</h4>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>★ {selectedRoom.rating} ({selectedRoom.reviews} reviews)</span>
                    </div>
                    <span className="mobile-room-price">₹{selectedRoom.price}/Night</span>
                  </div>

                  <div className="mobile-grid-specs">
                    <div>
                      <span className="mobile-spec-label">Beds</span>
                      <p className="mobile-spec-value">{selectedRoom.beds}</p>
                    </div>
                    <div>
                      <span className="mobile-spec-label">Extra Bed</span>
                      <p className="mobile-spec-value">{selectedRoom.extraBeds}</p>
                    </div>
                    <div>
                      <span className="mobile-spec-label">Bathrooms</span>
                      <p className="mobile-spec-value">{selectedRoom.bathrooms} Rooms</p>
                    </div>
                    <div>
                      <span className="mobile-spec-label">Balcony</span>
                      <p className="mobile-spec-value">{selectedRoom.balcony ? 'Yes' : 'No'}</p>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{selectedRoom.description}</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span className="mobile-spec-label">Amenities Included</span>
                    <div className="mobile-icons-row">
                      {selectedRoom.amenities.map((amenity, idx) => (
                        <div key={idx} className="mobile-icon-badge">
                          <div className="mobile-icon-box">
                            <span style={{ fontSize: '0.65rem', fontWeight: 700 }}>{amenity}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    className="mobile-bottom-btn"
                    style={{ background: 'var(--gradient-resort)' }}
                    onClick={() => {
                      handleMobileBookRoom(selectedRoom);
                      setMobileSubScreen('main');
                    }}
                  >
                    Send WhatsApp Inquiry
                  </button>
                </>
              )}

              {/* 3. CLASSES TAB (DANCE & FITNESS TOGETHER) */}
              {activeTab === 'classes' && (
                <>
                  {/* Selector sub-tabs */}
                  <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.03)', padding: '0.35rem', borderRadius: '10px', marginBottom: '0.75rem' }}>
                    <button
                      style={{
                        flex: 1,
                        padding: '0.5rem',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background: classSubTab === 'dance' ? 'var(--gradient-dance)' : 'transparent',
                        color: '#fff',
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => { setClassSubTab('dance'); setActiveVertical('dance'); }}
                    >
                      Dance classes
                    </button>
                    <button
                      style={{
                        flex: 1,
                        padding: '0.5rem',
                        borderRadius: '8px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background: classSubTab === 'fitness' ? 'var(--gradient-fitness)' : 'transparent',
                        color: '#fff',
                        transition: 'all 0.3s ease'
                      }}
                      onClick={() => { setClassSubTab('fitness'); setActiveVertical('fitness'); }}
                    >
                      Zumba & Gym
                    </button>
                  </div>

                  {classSubTab === 'dance' ? (
                    <div className="mobile-item-list">
                      {DANCE_CLASSES.map((cls) => (
                        <div key={cls.id} className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--color-dance)', textTransform: 'uppercase' }}>{cls.tagline}</span>
                          <h4 style={{ fontSize: '0.95rem', fontWeight: 800 }}>{cls.name}</h4>
                          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{cls.description}</p>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{cls.schedule}</span>
                            <button
                              className="mobile-hero-btn"
                              style={{ padding: '0.35rem 0.65rem', fontSize: '0.65rem', margin: 0, background: 'var(--gradient-dance)' }}
                              onClick={() => addBooking({
                                type: 'dance',
                                title: cls.name,
                                details: cls.schedule,
                              })}
                            >
                              Enroll
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mobile-item-list">
                      {FITNESS_PROGRAMS.map((prog) => (
                        <div key={prog.id} className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--color-fitness)', textTransform: 'uppercase' }}>{prog.tagline}</span>
                          <h4 style={{ fontSize: '0.95rem', fontWeight: 800 }}>{prog.name}</h4>
                          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{prog.description}</p>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{prog.schedule}</span>
                            <button
                              className="mobile-hero-btn"
                              style={{ padding: '0.35rem 0.65rem', fontSize: '0.65rem', margin: 0, background: 'var(--gradient-fitness)' }}
                              onClick={() => addBooking({
                                type: 'fitness',
                                title: prog.name,
                                details: prog.schedule,
                              })}
                            >
                              Join Gym
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* 4. EVENTS TAB */}
              {activeTab === 'events' && mobileSubScreen === 'main' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>We Plan, You Celebrate</p>
                    <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>Event Services</h3>
                  </div>

                  <div className="mobile-item-list">
                    {EVENT_SERVICES.map((srv) => (
                      <motion.div
                        key={srv.id}
                        className="glass-card"
                        style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--color-events)', textTransform: 'uppercase' }}>{srv.tagline}</span>
                        <h4 style={{ fontSize: '0.95rem', fontWeight: 800 }}>{srv.name}</h4>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{srv.description}</p>
                        <button
                          className="mobile-bottom-btn"
                          style={{ marginTop: '0.5rem', padding: '0.5rem', fontSize: '0.75rem', background: 'var(--gradient-events)', border: 'none' }}
                          onClick={() => {
                            setContactForm({ ...contactForm, serviceDetails: srv.name });
                            setMobileSubScreen('event-form');
                          }}
                        >
                          Inquire Now
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'events' && mobileSubScreen === 'event-form' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>Request Details</h3>
                  </div>

                  {gymSubmitted ? (
                    <div style={{ textAlign: 'center', padding: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Check size={28} style={{ color: 'var(--color-events)' }} />
                      </div>
                      <p style={{ fontWeight: 700 }}>Inquiry Triggered!</p>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Opening WhatsApp for details.</p>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!contactForm.name || !contactForm.phone) return;
                        addBooking({
                          type: 'event',
                          title: contactForm.serviceDetails,
                          details: `Inquirer: ${contactForm.name} (${contactForm.phone})`,
                        });
                        setGymSubmitted(true);
                        setTimeout(() => {
                          setGymSubmitted(false);
                          setContactForm({ name: '', phone: '', serviceDetails: 'Wedding Planning' });
                          setMobileSubScreen('main');
                        }, 2000);
                      }}
                      className="mobile-form"
                    >
                      <div className="mobile-input-group">
                        <span className="mobile-input-label">Selected Service</span>
                        <input
                          type="text"
                          className="mobile-input"
                          value={contactForm.serviceDetails}
                          disabled
                          style={{ opacity: 0.7 }}
                        />
                      </div>

                      <div className="mobile-input-group">
                        <span className="mobile-input-label">Your Name</span>
                        <input
                          type="text"
                          className="mobile-input"
                          placeholder="Enter name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          required
                        />
                      </div>

                      <div className="mobile-input-group">
                        <span className="mobile-input-label">Phone Number</span>
                        <input
                          type="tel"
                          className="mobile-input"
                          placeholder="Enter mobile number"
                          value={contactForm.phone}
                          onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                          required
                        />
                      </div>

                      <button type="submit" className="mobile-bottom-btn" style={{ background: 'var(--gradient-events)', border: 'none', width: '100%' }}>
                        Send WhatsApp Request
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* 5. INQUIRIES TAB */}
              {activeTab === 'inquiries' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <h4 style={{ fontSize: '1rem', textTransform: 'uppercase' }}>WhatsApp Requests</h4>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Inquiries sent to our Bhadrachalam branch</p>
                  </div>

                  {bookingsList.length === 0 ? (
                    <div className="mobile-empty-state">
                      <MessageSquare className="mobile-empty-icon" />
                      <span className="mobile-empty-text">No active inquiries. Click book or enroll to send a WhatsApp request!</span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {bookingsList.map((booking) => (
                        <div key={booking.id} className="mobile-booking-card" style={{ borderLeftColor: booking.type === 'room' ? 'var(--color-resort)' : booking.type === 'dance' ? 'var(--color-dance)' : booking.type === 'fitness' ? 'var(--color-fitness)' : 'var(--color-events)' }}>
                          <div className="mobile-booking-header">
                            <span className="mobile-booking-title">{booking.title}</span>
                            <span className="mobile-booking-date">{booking.date}</span>
                          </div>
                          <span className="mobile-booking-details">{booking.details}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation bottom bar */}
        <nav className="iphone-nav-bar">
          <motion.div className={`iphone-nav-item ${activeTab === 'home' ? 'active' : ''}`} whileTap={{ y: -2 }} onClick={() => { setActiveTab('home'); setActiveVertical('home'); setMobileSubScreen('main'); }}>
            <Home className="iphone-nav-icon" />
            <span>Home</span>
          </motion.div>

          <motion.div className={`iphone-nav-item ${activeTab === 'resort' ? 'active' : ''}`} whileTap={{ y: -2 }} onClick={() => { setActiveTab('resort'); setActiveVertical('resort'); setMobileSubScreen('main'); }}>
            <Trees className="iphone-nav-icon" />
            <span>Resort</span>
          </motion.div>

          <motion.div className={`iphone-nav-item ${activeTab === 'classes' ? 'active' : ''}`} whileTap={{ y: -2 }} onClick={() => { setActiveTab('classes'); setMobileSubScreen('main'); }}>
            <Music className="iphone-nav-icon" />
            <span>Classes</span>
          </motion.div>

          <motion.div className={`iphone-nav-item ${activeTab === 'events' ? 'active' : ''}`} whileTap={{ y: -2 }} onClick={() => { setActiveTab('events'); setActiveVertical('events'); setMobileSubScreen('main'); }}>
            <Sparkles className="iphone-nav-icon" />
            <span>Events</span>
          </motion.div>

          <motion.div className={`iphone-nav-item ${activeTab === 'inquiries' ? 'active' : ''}`} whileTap={{ y: -2 }} onClick={() => setActiveTab('inquiries')}>
            <MessageSquare className="iphone-nav-icon" />
            <span>Inquiries</span>
          </motion.div>
        </nav>

        {/* iOS Home Indicator line */}
        <div className="iphone-home-indicator"></div>
      </div>
    </div>
  );
};
export default MobileSimulator;
