import { Link } from 'react-router-dom';
import { Calendar, Phone } from 'lucide-react';
import { clinicInfo } from '../data/clinicData';

export default function CtaBanner({
  title = 'Ready to move without pain?',
  description = 'Book a one-on-one assessment with our physiotherapists and get a clear recovery plan tailored to your body.',
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-banner">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-secondary">
              <Calendar size={17} />
              Book Appointment
            </Link>
            <a
              href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}
              className="btn btn-outline-light"
            >
              <Phone size={17} />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
