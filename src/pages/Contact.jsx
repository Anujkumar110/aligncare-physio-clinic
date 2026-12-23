import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { clinicInfo } from '../data/clinicData';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  enquiryType: 'appointment',
  preferredDate: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = formData.phone.replace(/\D/g, '');

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Book an appointment, ask a question about our treatments, or visit our center in
            Indiranagar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          {/* Contact Details */}
          <div>
            <span className="eyebrow">Get In Touch</span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.1rem)', marginBottom: '0.6rem' }}>
              We&rsquo;re here to help you recover
            </h2>
            <p>
              Reach out by phone, email, or use the enquiry form. Our front desk usually responds
              within a few working hours.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="icon-box" style={{ marginBottom: 0 }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <strong>Clinic Address</strong>
                  <span>{clinicInfo.address}</span>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon-box" style={{ marginBottom: 0 }}>
                  <Phone size={20} />
                </div>
                <div>
                  <strong>Phone Number</strong>
                  <a href={`tel:${clinicInfo.phone.replace(/\s+/g, '')}`}>{clinicInfo.phone}</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon-box" style={{ marginBottom: 0 }}>
                  <Mail size={20} />
                </div>
                <div>
                  <strong>Email Address</strong>
                  <a href={`mailto:${clinicInfo.email}`}>{clinicInfo.email}</a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="icon-box" style={{ marginBottom: 0 }}>
                  <Clock size={20} />
                </div>
                <div>
                  <strong>Working Hours</strong>
                  <ul style={{ listStyle: 'none', fontSize: '0.92rem' }}>
                    {clinicInfo.hours.map((item) => (
                      <li key={item.day}>
                        {item.day}: {item.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <strong style={{ color: 'var(--text-dark)', fontSize: '0.95rem' }}>
                Follow Us
              </strong>
              <div className="social-row">
                <a
                  href={clinicInfo.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="Instagram"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={clinicInfo.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="Facebook"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href={clinicInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href={clinicInfo.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                  aria-label="YouTube"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="form-card">
            {submitted ? (
              <div className="success-box">
                <CheckCircle2 size={46} color="#0f766e" style={{ margin: '0 auto' }} />
                <h3>Thank you, {formData.name}!</h3>
                <p style={{ marginBottom: '1.25rem' }}>
                  Your {formData.enquiryType === 'appointment' ? 'appointment request' : 'enquiry'}{' '}
                  has been received. Our team will contact you at{' '}
                  <strong>{formData.phone}</strong> shortly to confirm.
                </p>
                <button type="button" className="btn btn-primary" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 style={{ marginBottom: '0.3rem', fontSize: '1.35rem' }}>
                  Send an Enquiry or Book a Visit
                </h3>
                <p style={{ marginBottom: '1.5rem', fontSize: '0.94rem' }}>
                  Fill in the details below and we&rsquo;ll get back to you promptly.
                </p>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="e.g., Rahul Sharma"
                      className={`form-control ${errors.name ? 'has-error' : ''}`}
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="e.g., 9876543210"
                      className={`form-control ${errors.phone ? 'has-error' : ''}`}
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className={`form-control ${errors.email ? 'has-error' : ''}`}
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="enquiryType">Enquiry Type</label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      className="form-control"
                      value={formData.enquiryType}
                      onChange={handleChange}
                    >
                      <option value="appointment">Book an Appointment</option>
                      <option value="general">General Enquiry</option>
                      <option value="home-visit">Home Physiotherapy Visit</option>
                      <option value="follow-up">Follow-up Consultation</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="preferredDate">Preferred Date (Optional)</label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      className="form-control"
                      value={formData.preferredDate}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message / Symptoms *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell us briefly about your pain, injury, or question..."
                    className={`form-control ${errors.message ? 'has-error' : ''}`}
                    value={formData.message}
                    onChange={handleChange}
                  />
                  {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  {formData.enquiryType === 'appointment'
                    ? 'Request Appointment'
                    : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
