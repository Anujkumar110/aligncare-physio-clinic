import { Link } from 'react-router-dom';
import { Activity, Mail, MapPin, Phone } from 'lucide-react';
import { clinicInfo } from '../data/clinicData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand" style={{ marginBottom: '1rem' }}>
              <div className="brand-icon">
                <Activity size={20} />
              </div>
              <div className="brand-text">
                <strong style={{ color: '#ffffff' }}>{clinicInfo.name}</strong>
                <span style={{ color: '#94a3b8' }}>{clinicInfo.tagline}</span>
              </div>
            </Link>
            <p style={{ fontSize: '0.92rem', maxWidth: '300px', color: '#94a3b8' }}>
              Helping people move without pain through personalized physiotherapy, hands-on
              treatment, and practical rehabilitation plans.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Clinic Hours</h4>
            <ul className="footer-links" style={{ color: '#94a3b8' }}>
              {clinicInfo.hours.map((item) => (
                <li key={item.day}>
                  <strong style={{ color: '#e2e8f0' }}>{item.day}:</strong> {item.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact Info</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ marginTop: '3px', flexShrink: 0, color: '#5eead4' }} />
                <span>{clinicInfo.address}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Phone size={16} style={{ flexShrink: 0, color: '#5eead4' }} />
                <a href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}>{clinicInfo.phone}</a>
              </li>
              <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <Mail size={16} style={{ flexShrink: 0, color: '#5eead4' }} />
                <a href={`mailto:${clinicInfo.email}`}>{clinicInfo.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {clinicInfo.name} {clinicInfo.tagline}. All rights reserved.
          </span>
          <span>Made for healthy, pain-free movement.</span>
        </div>
      </div>
    </footer>
  );
}
