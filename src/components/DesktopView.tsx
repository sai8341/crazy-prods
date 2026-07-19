import React, { useState } from 'react';
import { Calendar, Users, Award, Shield, Sparkles, Check, CheckCircle2, Heart, Dumbbell, Music, Trees } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBooking } from '../contexts/BookingContext';
import { ROOMS, DANCE_CLASSES, FITNESS_PROGRAMS, EVENT_SERVICES } from '../data/mockData';
import type { Room } from '../data/mockData';

export const DesktopView: React.FC = () => {
  const {
    activeVertical,
    setActiveVertical,
    checkInDate,
    setCheckInDate,
    checkOutDate,
    setCheckOutDate,
    guestsCount,
    setGuestsCount,
    addBooking,
    setSelectedRoom,
  } = useBooking();

  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceDetails: 'Wedding Planning',
  });

  const getHeroContent = () => {
    switch (activeVertical) {
      case 'dance':
        return {
          title: 'Crazy Dance Classes',
          subtitle: 'Learn • Perform • Shine. Find your rhythm with expert choreographers.',
          badge: 'Dance Studio',
          bgImage: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1600&q=80',
          ctaText: 'View Batch Timings',
        };
      case 'fitness':
        return {
          title: 'Crazy Fitness & Zumba',
          subtitle: 'Sweat • Smile • Repeat. Premium fitness coaching & aerobic classes.',
          badge: 'Fitness Center',
          bgImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=80',
          ctaText: 'Join Now',
        };
      case 'events':
        return {
          title: 'Crazy Events Planner',
          subtitle: 'We Plan, You Celebrate. Custom designs for weddings & stage shows.',
          badge: 'Grand Celebrations',
          bgImage: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1600&q=80',
          ctaText: 'Plan Your Event',
        };
      case 'resort':
        return {
          title: 'Crazy Wood Resorts',
          subtitle: 'Relax • Recharge • Reconnect. Experience nature like never before in Bhadrachalam.',
          badge: 'Vintage Kerala Resort',
          bgImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80',
          ctaText: 'Book Your Stay',
        };
      case 'home':
      default:
        return {
          title: 'One Brand, Endless Experiences',
          subtitle: 'Explore our premium Dance programs, Fitness coaching, Event decors, and Luxury stays.',
          badge: 'Welcome to Crazy',
          bgImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80',
          ctaText: 'Explore Services',
        };
    }
  };

  const hero = getHeroContent();

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    addBooking({
      type: 'event',
      title: `${formData.serviceDetails} Inquiry`,
      details: `Inquirer: ${formData.name} (${formData.phone})`,
    });
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setFormData({ name: '', phone: '', email: '', serviceDetails: 'Wedding Planning' });
    }, 3000);
  };

  const handleBookRoom = (room: Room) => {
    addBooking({
      type: 'room',
      title: `${room.name} Stay`,
      details: `${checkInDate} to ${checkOutDate} | ${guestsCount} Guests`,
    });
    setSelectedRoom(room);
  };

  // Framer Motion Animation Constants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 90,
        damping: 15
      }
    }
  };

  return (
    <div className={`desktop-portal theme-${activeVertical}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeVertical}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
        >
          {/* Hero section */}
          <section
            className="hero-section"
            style={{ backgroundImage: `url(${hero.bgImage})` }}
          >
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <span className="hero-title-badge">
                {hero.badge}
              </span>
              <h1 className="hero-title">
                {hero.title}
              </h1>
              <p className="hero-subtitle">
                {hero.subtitle}
              </p>
              <button
                className="hero-cta"
                onClick={() => {
                  const targetId = activeVertical === 'home' ? 'services-section' : `${activeVertical}-section`;
                  const section = document.getElementById(targetId);
                  if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {hero.ctaText}
              </button>
            </div>
          </section>
          {/* 1. HOME VIEW */}
          {activeVertical === 'home' && (
            <>
              {/* Why Choose Crazy Section */}
              <section className="why-choose-section container" id="why-section">
                <div className="section-header">
                  <h2 className="section-title">
                    Why Choose <span className="gradient-text">CRAZY</span>?
                  </h2>
                  <p className="section-subtitle">
                    We provide exceptional quality in physical learning, grand celebration aesthetics, and vintage relaxation getaways.
                  </p>
                </div>

                <motion.div
                  className="features-grid"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <motion.div className="glass-card feature-card" variants={cardVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <div className="feature-icon-wrapper"><Sparkles size={22} /></div>
                    <h3 className="feature-title">All-in-One</h3>
                    <p className="feature-desc">Dance, gym workout, celebrations & nature stays.</p>
                  </motion.div>
                  <motion.div className="glass-card feature-card" variants={cardVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <div className="feature-icon-wrapper"><Award size={22} /></div>
                    <h3 className="feature-title">Certified Coaches</h3>
                    <p className="feature-desc">Learn from national choreographers & physical trainers.</p>
                  </motion.div>
                  <motion.div className="glass-card feature-card" variants={cardVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <div className="feature-icon-wrapper"><Shield size={22} /></div>
                    <h3 className="feature-title">Secure Booking</h3>
                    <p className="feature-desc">100% refund guarantee and paperless check-ins.</p>
                  </motion.div>
                  <motion.div className="glass-card feature-card" variants={cardVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <div className="feature-icon-wrapper"><Trees size={22} /></div>
                    <h3 className="feature-title">Natural Stays</h3>
                    <p className="feature-desc">Scenic Kerala style wooden cabins in Bhadrachalam.</p>
                  </motion.div>
                  <motion.div className="glass-card feature-card" variants={cardVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <div className="feature-icon-wrapper"><Music size={22} /></div>
                    <h3 className="feature-title">Grand Events</h3>
                    <p className="feature-desc">Stunning backdrop decors and lighting layouts.</p>
                  </motion.div>
                  <motion.div className="glass-card feature-card" variants={cardVariants} whileHover={{ scale: 1.05, y: -5 }}>
                    <div className="feature-icon-wrapper"><Heart size={22} /></div>
                    <h3 className="feature-title">Top Hospitality</h3>
                    <p className="feature-desc">Trusted by 5000+ local families.</p>
                  </motion.div>
                </motion.div>
              </section>

              {/* Our Services Vertical Section */}
              <section className="services-section container" id="services-section">
                <div className="section-header">
                  <h2 className="section-title">Our Services</h2>
                  <p className="section-subtitle">Pick a vertical to view listings, room availability, and class details.</p>
                </div>
                <motion.div
                  className="services-grid"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: '-100px' }}
                >
                  <motion.div
                    className="service-card glass-card"
                    variants={cardVariants}
                    whileHover={{ scale: 1.04 }}
                    onClick={() => setActiveVertical('dance')}
                  >
                    <div className="service-card-bg" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=500&q=80)` }}></div>
                    <div className="service-card-overlay"></div>
                    <div className="service-card-content">
                      <Music size={24} style={{ color: 'var(--color-dance)' }} />
                      <h3 className="service-title">Dance Classes</h3>
                      <p className="service-subtitle">All styles for all ages</p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="service-card glass-card"
                    variants={cardVariants}
                    whileHover={{ scale: 1.04 }}
                    onClick={() => setActiveVertical('fitness')}
                  >
                    <div className="service-card-bg" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=500&q=80)` }}></div>
                    <div className="service-card-overlay"></div>
                    <div className="service-card-content">
                      <Dumbbell size={24} style={{ color: 'var(--color-fitness)' }} />
                      <h3 className="service-title">Fitness & Zumba</h3>
                      <p className="service-subtitle">Stay fit, stay strong</p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="service-card glass-card"
                    variants={cardVariants}
                    whileHover={{ scale: 1.04 }}
                    onClick={() => setActiveVertical('events')}
                  >
                    <div className="service-card-bg" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=500&q=80)` }}></div>
                    <div className="service-card-overlay"></div>
                    <div className="service-card-content">
                      <Sparkles size={24} style={{ color: 'var(--color-events)' }} />
                      <h3 className="service-title">Events</h3>
                      <p className="service-subtitle">Make moments unforgettable</p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="service-card glass-card"
                    variants={cardVariants}
                    whileHover={{ scale: 1.04 }}
                    onClick={() => setActiveVertical('resort')}
                  >
                    <div className="service-card-bg" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=500&q=80)` }}></div>
                    <div className="service-card-overlay"></div>
                    <div className="service-card-content">
                      <Trees size={24} style={{ color: 'var(--color-resort)' }} />
                      <h3 className="service-title">Resort</h3>
                      <p className="service-subtitle">Relax, recharge, reconnect</p>
                    </div>
                  </motion.div>
                </motion.div>
              </section>

              {/* Quick Cabin Stay Preview */}
              <section className="rooms-section container" style={{ paddingTop: '2rem' }}>
                <div className="section-header">
                  <h2 className="section-title">Popular Rooms & Cottages</h2>
                  <p className="section-subtitle">Experience nature in vintage Kerala-style wooden cottages.</p>
                </div>
                <div className="rooms-grid">
                  {ROOMS.slice(0, 2).map((room) => (
                    <motion.div
                      key={room.id}
                      className="room-card glass-card"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.03, y: -5 }}
                    >
                      <div className="room-img-container">
                        <img src={room.image} alt={room.name} className="room-img" />
                        <span className="room-price-badge">₹{room.price} / Night</span>
                      </div>
                      <div className="room-details">
                        <div className="room-meta">
                          <h3 className="room-name">{room.name}</h3>
                          <div className="room-rating">★ {room.rating}</div>
                        </div>
                        <p className="room-desc">{room.description}</p>
                        <button className="room-btn" onClick={() => setActiveVertical('resort')}>View Stays &gt;</button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* 2. DANCE VIEW */}
          {activeVertical === 'dance' && (
            <section className="container anim-slide-up" id="dance-section" style={{ padding: '5rem 0' }}>
              <div className="section-header">
                <h2 className="section-title">Dance Catalog & Schedules</h2>
                <p className="section-subtitle">Choose your style, experience Indian cultural rhythms or high-energy western steps.</p>
              </div>
              <motion.div
                className="rooms-grid"
                variants={containerVariants}
                initial="hidden"
                animate="show"
              >
                {DANCE_CLASSES.map((cls) => (
                  <motion.div
                    key={cls.id}
                    className="glass-card"
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-dance)', textTransform: 'uppercase' }}>{cls.tagline}</span>
                    <h3 style={{ fontSize: '1.4rem' }}>{cls.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{cls.description}</p>
                    <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                        <strong>Timings:</strong> {cls.schedule}
                      </div>
                      <button
                        className="room-btn"
                        style={{ width: '100%', padding: '0.65rem' }}
                        onClick={() => addBooking({
                          type: 'dance',
                          title: cls.name,
                          details: cls.schedule
                        })}
                      >
                        Enroll Now
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </section>
          )}

          {/* 3. FITNESS VIEW */}
          {activeVertical === 'fitness' && (
            <section className="container anim-slide-up" id="fitness-section" style={{ padding: '5rem 0' }}>
              <div className="section-header">
                <h2 className="section-title">Fitness & Zumba Programs</h2>
                <p className="section-subtitle">Burn fat, build strength, and maintain an active lifestyle under certified gym trainers.</p>
              </div>
              <motion.div
                className="rooms-grid"
                variants={containerVariants}
                initial="hidden"
                animate="show"
              >
                {FITNESS_PROGRAMS.map((prog) => (
                  <motion.div
                    key={prog.id}
                    className="glass-card"
                    variants={cardVariants}
                    whileHover={{ scale: 1.03, y: -5 }}
                    style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-fitness)', textTransform: 'uppercase' }}>{prog.tagline}</span>
                    <h3 style={{ fontSize: '1.4rem' }}>{prog.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{prog.description}</p>
                    <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                        <strong>Timings:</strong> {prog.schedule}
                      </div>
                      <button
                        className="room-btn"
                        style={{ width: '100%', padding: '0.65rem' }}
                        onClick={() => addBooking({
                          type: 'fitness',
                          title: prog.name,
                          details: prog.schedule
                        })}
                      >
                        Join Now
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </section>
          )}

          {/* 4. EVENTS VIEW */}
          {activeVertical === 'events' && (
            <section className="container anim-slide-up" id="events-section" style={{ padding: '5rem 0' }}>
              <div className="section-header">
                <h2 className="section-title">Event Decoration & Management</h2>
                <p className="section-subtitle">Vintage weddings, grand reception backdrops, dynamic stages, and catering coordination.</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 450px', gap: '3rem' }}>
                <motion.div
                  style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                >
                  {EVENT_SERVICES.map((srv) => (
                    <motion.div key={srv.id} className="glass-card" variants={cardVariants} style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                      <div className="feature-icon-wrapper" style={{ flexShrink: 0 }}><Check size={20} /></div>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{srv.name}</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{srv.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  className="glass-card"
                  style={{ padding: '2rem' }}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: 'spring', stiffness: 90 }}
                >
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', textTransform: 'uppercase' }}>Inquire for Event Booking</h3>
                  {inquirySubmitted ? (
                    <div style={{ textAlign: 'center', padding: '3rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                      <CheckCircle2 size={48} style={{ color: 'var(--theme-color)' }} />
                      <p style={{ fontWeight: 600 }}>Thank You!</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Our event management coordinator will contact you in 24 hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <div className="widget-input-group">
                        <span className="widget-label">Your Name</span>
                        <input
                          type="text"
                          className="widget-input"
                          style={{ paddingLeft: '1rem' }}
                          placeholder="Enter full name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="widget-input-group">
                        <span className="widget-label">Phone Number</span>
                        <input
                          type="tel"
                          className="widget-input"
                          style={{ paddingLeft: '1rem' }}
                          placeholder="Enter mobile number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                      <div className="widget-input-group">
                        <span className="widget-label">Service Type</span>
                        <select
                          className="widget-input"
                          style={{ paddingLeft: '1rem' }}
                          value={formData.serviceDetails}
                          onChange={(e) => setFormData({ ...formData, serviceDetails: e.target.value })}
                        >
                          <option value="Wedding Planning">Grand Wedding Decors</option>
                          <option value="Engagement Setup">Floral Engagements</option>
                          <option value="Birthday Party">Kid Birthday Themes</option>
                          <option value="Stage/Show Lights">Stage & Sound Setup</option>
                          <option value="Corporate launches">Corporate Launches</option>
                        </select>
                      </div>
                      <button type="submit" className="widget-btn" style={{ marginTop: '0.5rem', width: '100%' }}>
                        Submit Inquiry
                      </button>
                    </form>
                  )}
                </motion.div>
              </div>
            </section>
          )}

          {/* 5. RESORT VIEW */}
          {activeVertical === 'resort' && (
            <>
              {/* Floating Booking Search Widget (Resort focused) */}
              <motion.div
                className="booking-widget-container"
                style={{ position: 'relative', marginTop: '-60px', zIndex: 10 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 100, delay: 0.1 }}
              >
                <div className="booking-widget">
                  <div className="widget-grid">
                    <div className="widget-input-group">
                      <span className="widget-label">Check-In</span>
                      <div className="widget-input-wrapper">
                        <Calendar className="widget-icon" size={16} />
                        <input
                          type="date"
                          className="widget-input"
                          value={checkInDate}
                          onChange={(e) => setCheckInDate(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="widget-input-group">
                      <span className="widget-label">Check-Out</span>
                      <div className="widget-input-wrapper">
                        <Calendar className="widget-icon" size={16} />
                        <input
                          type="date"
                          className="widget-input"
                          value={checkOutDate}
                          onChange={(e) => setCheckOutDate(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="widget-input-group">
                      <span className="widget-label">Guests</span>
                      <div className="widget-input-wrapper">
                        <Users className="widget-icon" size={16} />
                        <select
                          className="widget-input"
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                        >
                          <option value={1}>1 Guest</option>
                          <option value={2}>2 Guests</option>
                          <option value={3}>3 Guests</option>
                          <option value={4}>4 Guests</option>
                          <option value={6}>6+ Guests</option>
                        </select>
                      </div>
                    </div>

                    <button className="widget-btn" onClick={() => {
                      const section = document.getElementById('resort-section');
                      if (section) section.scrollIntoView({ behavior: 'smooth' });
                    }}>
                      Search Rooms
                    </button>
                  </div>
                </div>
              </motion.div>

              <section className="rooms-section container" id="resort-section">
                <div className="section-header">
                  <h2 className="section-title">Luxury Rooms & Suites</h2>
                  <p className="section-subtitle">
                    Sleek interiors, wooden ceilings, spacious balconies, and private pools overlooking the lush environment.
                  </p>
                </div>

                <motion.div
                  className="rooms-grid"
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                >
                  {ROOMS.map((room) => (
                    <motion.div
                      key={room.id}
                      className="room-card glass-card"
                      variants={cardVariants}
                      whileHover={{ scale: 1.03, y: -5 }}
                    >
                      <div className="room-img-container">
                        <img src={room.image} alt={room.name} className="room-img" />
                        <span className="room-price-badge">₹{room.price} / Night</span>
                      </div>
                      <div className="room-details">
                        <div className="room-meta">
                          <h3 className="room-name">{room.name}</h3>
                          <div className="room-rating">
                            <span style={{ fontWeight: 700 }}>★</span>
                            <span>{room.rating}</span>
                            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>({room.reviews})</span>
                          </div>
                        </div>
                        <p className="room-desc">{room.description}</p>
                        <div className="room-specs">
                          <span className="room-spec-item">{room.beds}</span>
                          <span className="room-spec-item">{room.extraBeds}</span>
                          <span className="room-spec-item">{room.bathrooms} Bathrooms</span>
                          {room.balcony && <span className="room-spec-item">Balcony</span>}
                        </div>
                        <button className="room-btn" onClick={() => handleBookRoom(room)}>
                          Book Stay Now
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </section>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Payment partners */}
      <section className="payment-partners-section">
        <div className="container partners-container">
          <h3 className="partners-title">Accepted Payment Partners</h3>
          <div className="partners-row">
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-muted)', letterSpacing: '1px' }}>UPI</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-muted)' }}>GPay</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-muted)' }}>PhonePe</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-muted)' }}>Paytm</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-muted)' }}>Visa</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-muted)' }}>Mastercard</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-muted)' }}>RuPay</span>
          </div>
        </div>
      </section>
    </div>
  );
};
export default DesktopView;
