import React, { useState, useEffect } from 'react';
import './index.css';
import { db } from './firebase';
import { collection, addDoc } from "firebase/firestore";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupArea: '',
    officeLocation: '',
    time: ''
  });

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleStepHover = (e) => {
    document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
    e.currentTarget.classList.add('active');
  };

  const handleModalOpen = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setFormSuccess(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "commute_requests"), {
        ...formData,
        timestamp: new Date()
      });
      setFormSuccess(true);
      setFormData({ name: '', phone: '', pickupArea: '', officeLocation: '', time: '' });
    } catch (error) {
      console.error("Error saving document: ", error);
      alert("Something went wrong, please try again.");
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <nav>
        <div className="nav-logo">Commute<span>Circle</span></div>
        <div className="nav-links">
          <a href="#how">How It Works</a>
          <a href="#routes">Routes</a>
          <a href="#pricing">Pricing</a>
          <a href="#cta" className="nav-cta" onClick={handleModalOpen}>Book Your Seat</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>
        <div className="hero-content">
          <div className="hero-eyebrow">Delhi NCR Fixed Commutes — Launching Now</div>
          <h1 className="hero-headline">
            Stop<br/>
            <span className="outline">Wasting</span><br/>
            <span className="accent">Your Mornings</span>
          </h1>
          <p className="hero-sub">
            A weekly shared commute for Delhi office-goers.
            <strong> Same group. Same time. Same driver.</strong>
            Fixed pickup near your home. No daily booking stress.
          </p>
          <div className="hero-actions">
            <a href="#" className="btn-primary" onClick={handleModalOpen}>
              Book Your Seat →
            </a>
            <a href="#" className="btn-secondary" onClick={handleModalOpen}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.99.576 3.841 1.57 5.405L2 22l4.752-1.546A9.952 9.952 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">3hr</div>
            <div className="stat-label">Avg time lost daily</div>
          </div>
          <div className="stat">
            <div className="stat-num">₹6K</div>
            <div className="stat-label">Monthly cab spend</div>
          </div>
          <div className="stat">
            <div className="stat-num">4–6</div>
            <div className="stat-label">People per ride</div>
          </div>
        </div>

        <div className="route-ticker">
          <div className="ticker-track">
            <span className="ticker-item">Dwarka → Cyber City</span>
            <span className="ticker-item">Noida Sector 62 → Connaught Place</span>
            <span className="ticker-item">Vasant Kunj → Gurugram Sector 44</span>
            <span className="ticker-item">Rohini → Nehru Place</span>
            <span className="ticker-item">Faridabad → Udyog Vihar</span>
            <span className="ticker-item">Dwarka → Cyber City</span>
            <span className="ticker-item">Noida Sector 62 → Connaught Place</span>
            <span className="ticker-item">Vasant Kunj → Gurugram Sector 44</span>
            <span className="ticker-item">Rohini → Nehru Place</span>
            <span className="ticker-item">Faridabad → Udyog Vihar</span>
          </div>
        </div>
      </section>

      <section id="how">
        <div className="section-label">Process</div>
        <h2 className="section-title reveal">How It<br/><span style={{color: 'var(--amber)'}}>Works</span></h2>

        <div className="how-grid">
          <div className="steps">
            <div className="step active reveal" onMouseEnter={handleStepHover}>
              <div className="step-num">01</div>
              <div className="step-content">
                <h3>Book Every Sunday</h3>
                <p>Fill a quick form telling us your pickup area, office location, and preferred time. Takes 60 seconds.</p>
              </div>
            </div>
            <div className="step reveal reveal-delay-1" onMouseEnter={handleStepHover}>
              <div className="step-num">02</div>
              <div className="step-content">
                <h3>We Cluster Your Group</h3>
                <p>We match you with 3–5 people from your neighbourhood going to the same destination. Optimised routes, 3–5 stops max.</p>
              </div>
            </div>
            <div className="step reveal reveal-delay-2" onMouseEnter={handleStepHover}>
              <div className="step-num">03</div>
              <div className="step-content">
                <h3>Sunday Night Confirmation</h3>
                <p>You get a WhatsApp group with your driver, co-riders, exact pickup point, and time. Pay via UPI — seat confirmed.</p>
              </div>
            </div>
            <div className="step reveal reveal-delay-3" onMouseEnter={handleStepHover}>
              <div className="step-num">04</div>
              <div className="step-content">
                <h3>Mon–Fri, Sorted</h3>
                <p>Same pickup, same group, same driver all week. Morning and evening. Zero daily booking.</p>
              </div>
            </div>
          </div>

          <div className="phone-wrap reveal">
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-header">
                  <div className="app-name">COMMUTECIRCLE</div>
                  <div className="week-label">WEEK OF APR 7–11 · CONFIRMED</div>
                </div>
                <div className="phone-body">
                  <div className="ride-card">
                    <div className="ride-route">DWARKA S.10 → CYBER CITY</div>
                    <div className="ride-meta">
                      <span className="ride-time">8:00 AM</span>
                      <span>~52 min</span>
                    </div>
                    <div className="ride-seats">
                      <div className="seat filled"></div>
                      <div className="seat filled"></div>
                      <div className="seat filled"></div>
                      <div className="seat filled"></div>
                      <div className="seat"></div>
                    </div>
                  </div>
                  <div className="ride-card">
                    <div className="ride-route">CYBER CITY → DWARKA S.10</div>
                    <div className="ride-meta">
                      <span className="ride-time">6:30 PM</span>
                      <span>~58 min</span>
                    </div>
                    <div className="ride-seats">
                      <div className="seat filled"></div>
                      <div className="seat filled"></div>
                      <div className="seat filled"></div>
                      <div className="seat filled"></div>
                      <div className="seat"></div>
                    </div>
                  </div>
                  <div className="ride-card">
                    <div className="ride-route">DRIVER · RAMESH K.</div>
                    <div className="ride-meta">
                      <span>Swift Dzire · DL3C</span>
                      <span style={{color: '#25d366'}}>● Live</span>
                    </div>
                  </div>
                </div>
                <div className="whatsapp-bar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.99.576 3.841 1.57 5.405L2 22l4.752-1.546A9.952 9.952 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
                  Group confirmed via WhatsApp
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="routes">
        <div className="routes-intro">
          <div>
            <div className="section-label reveal">Coverage</div>
            <h2 className="section-title reveal">Active<br/><span style={{color: 'var(--amber)'}}>Routes</span></h2>
          </div>
          <p className="reveal" style={{color: 'var(--muted)', maxWidth: '320px', fontSize: '14px', lineHeight: '1.8'}}>
            Starting with Dwarka ↔ Cyber City. New routes added weekly based on demand. Not on the list? Tell us your corridor.
          </p>
        </div>

        <div className="route-list">
          <div className="route-item reveal">
            <div className="route-from">Dwarka</div>
            <div className="route-divider"></div>
            <div className="route-to">Cyber City</div>
            <div className="route-meta">
              <span className="route-time">7:30 · 8:00 · 8:30 AM</span>
              <span className="route-tag live">● Live</span>
            </div>
            <div className="route-arrow">→</div>
          </div>
          <div className="route-item reveal reveal-delay-1">
            <div className="route-from">Noida Sec 62</div>
            <div className="route-divider"></div>
            <div className="route-to">Connaught Place</div>
            <div className="route-meta">
              <span className="route-time">8:00 · 8:30 AM</span>
              <span className="route-tag">Filling Up</span>
            </div>
            <div className="route-arrow">→</div>
          </div>
          <div className="route-item reveal reveal-delay-2">
            <div className="route-from">Vasant Kunj</div>
            <div className="route-divider"></div>
            <div className="route-to">Gurugram Sec 44</div>
            <div className="route-meta">
              <span className="route-time">8:30 AM</span>
              <span className="route-tag">Waitlist</span>
            </div>
            <div className="route-arrow">→</div>
          </div>
          <div className="route-item reveal reveal-delay-3" onClick={handleModalOpen}>
            <div className="route-from">Your Area</div>
            <div className="route-divider"></div>
            <div className="route-to">Your Office</div>
            <div className="route-meta">
              <span className="route-time">Your Timing</span>
              <span className="route-tag">Request It →</span>
            </div>
            <div className="route-arrow">→</div>
          </div>
        </div>
      </section>

      <section id="pricing">
        <div className="section-label reveal">Pricing</div>
        <h2 className="section-title reveal">Simple<br/><span style={{color: 'var(--amber)'}}>Flat Rates</span></h2>

        <div className="pricing-grid">
          <div className="price-card reveal">
            <div className="price-zone">Short Route</div>
            <div className="price-amount">₹<span></span>1,200</div>
            <div className="price-per">per week · both ways</div>
            <ul className="price-features">
              <li>Up to 18 km one way</li>
              <li>Dwarka → Cyber City corridor</li>
              <li>Mon–Fri, AM + PM</li>
              <li>4–6 seater vehicle</li>
              <li>WhatsApp group access</li>
            </ul>
            <a href="#" className="price-cta" onClick={handleModalOpen}>Book This Route</a>
          </div>

          <div className="price-card featured reveal reveal-delay-1">
            <div className="price-zone">Standard Route</div>
            <div className="price-amount">₹<span></span>1,700</div>
            <div className="price-per">per week · both ways</div>
            <ul className="price-features">
              <li>18–30 km one way</li>
              <li>Cross-city corridors</li>
              <li>Mon–Fri, AM + PM</li>
              <li>Priority seat booking</li>
              <li>WhatsApp group access</li>
            </ul>
            <a href="#" className="price-cta" onClick={handleModalOpen}>Book This Route</a>
          </div>

          <div className="price-card reveal reveal-delay-2">
            <div className="price-zone">Long Route</div>
            <div className="price-amount">₹<span></span>2,400</div>
            <div className="price-per">per week · both ways</div>
            <ul className="price-features">
              <li>30+ km one way</li>
              <li>Faridabad · Greater Noida</li>
              <li>Mon–Fri, AM + PM</li>
              <li>Comfort vehicle (Innova)</li>
              <li>WhatsApp group access</li>
            </ul>
            <a href="#" className="price-cta" onClick={handleModalOpen}>Book This Route</a>
          </div>
        </div>
      </section>

      <section id="safety">
        <div className="section-label reveal">Trust</div>
        <h2 className="section-title reveal">Built for<br/><span style={{color: 'var(--amber)'}}>Safety</span></h2>

        <div className="safety-grid">
          <div className="safety-card reveal">
            <div className="safety-icon">🪪</div>
            <h3>Verified Riders & Drivers</h3>
            <p>Every rider and driver is verified before being added to a group. You know exactly who's in your commute before Monday morning.</p>
          </div>
          <div className="safety-card reveal reveal-delay-1">
            <div className="safety-icon">👥</div>
            <h3>Same Group All Week</h3>
            <p>No strangers. Same 4–5 people every day builds trust naturally. Riders report this as the #1 reason they feel safe.</p>
          </div>
          <div className="safety-card reveal reveal-delay-2">
            <div className="safety-icon">📱</div>
            <h3>Full Trip Visibility</h3>
            <p>Live updates via WhatsApp. Driver shares location before pickup. Any delay communicated instantly — no guessing.</p>
          </div>
        </div>
      </section>

      <section id="cta">
        <h2 className="cta-headline reveal">
          Your Seat<br/>
          <span className="accent">Awaits</span>
        </h2>
        <p className="cta-sub reveal">
          Book takes 60 seconds. We confirm your group by Sunday night. Monday morning — just show up.
        </p>
        <div className="cta-actions reveal">
          <a href="#" className="btn-primary" style={{fontSize: '16px', padding: '18px 44px'}} onClick={handleModalOpen}>
            Fill the 60-sec Form →
          </a>
          <a href="#" className="whatsapp-btn" onClick={handleModalOpen}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.99.576 3.841 1.57 5.405L2 22l4.752-1.546A9.952 9.952 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>
            Request via WhatsApp
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-logo">CommuteCircle</div>
        <div className="footer-note">Delhi NCR · Fixed Weekly Commutes · Launching Apr 2026</div>
      </footer>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={handleModalClose}>&times;</button>
            <h2 className="modal-title">Book Your Seat</h2>
            
            {formSuccess ? (
              <div className="form-success">
                <h3>Request Sent Successfully!</h3>
                <p>We'll match you with a group and notify you on WhatsApp by Sunday night.</p>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g. John Doe" />
                </div>
                <div className="form-group">
                  <label>WhatsApp Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="e.g. 9876543210" />
                </div>
                <div className="form-group">
                  <label>Pickup Area</label>
                  <input type="text" name="pickupArea" value={formData.pickupArea} onChange={handleChange} required placeholder="e.g. Dwarka Sec 10" />
                </div>
                <div className="form-group">
                  <label>Office Location</label>
                  <input type="text" name="officeLocation" value={formData.officeLocation} onChange={handleChange} required placeholder="e.g. Cyber City" />
                </div>
                <div className="form-group">
                  <label>Preferred Time</label>
                  <select name="time" value={formData.time} onChange={handleChange} required>
                    <option value="" disabled>Select Time</option>
                    <option value="8:00 AM / 6:00 PM">8:00 AM / 6:00 PM</option>
                    <option value="8:30 AM / 6:30 PM">8:30 AM / 6:30 PM</option>
                    <option value="9:00 AM / 7:00 PM">9:00 AM / 7:00 PM</option>
                    <option value="9:30 AM / 7:30 PM">9:30 AM / 7:30 PM</option>
                    <option value="Other">Other (Custom)</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary" style={{marginTop: '10px'}} disabled={isSubmitting}>
                  {isSubmitting ? 'Sending Request...' : 'Confirm Request →'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
