import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  approaches,
  doctors,
  facilities,
  services,
  testimonials,
} from '../data/clinicData';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';
import TestimonialCard from '../components/TestimonialCard';
import CtaBanner from '../components/CtaBanner';
import Reveal from '../components/Reveal';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">Trusted Physiotherapy &amp; Rehab Center</span>
            <h1>Move Better. Recover Faster. Live Pain-Free.</h1>
            <p>
              Personalized physiotherapy and rehabilitation designed around your body, your goals,
              and your daily routine—delivered in calm, one-on-one sessions.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                <Calendar size={17} />
                Book an Appointment
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Explore Our Care
                <ArrowRight size={17} />
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <CheckCircle2 size={16} color="#0f766e" /> Licensed Therapists
              </span>
              <span>
                <CheckCircle2 size={16} color="#0f766e" /> 1-on-1 Sessions
              </span>
              <span>
                <CheckCircle2 size={16} color="#0f766e" /> Modern Rehab Studio
              </span>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
              alt="Physiotherapist guiding a patient during a session"
              className="hero-image"
            />
            <div className="hero-floating-card">
              <div className="hero-floating-icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <strong>8,500+ Patients</strong>
                <span>Successfully rehabilitated</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brief Introduction */}
      <section className="section">
        <div className="container split-grid">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80"
              alt="Patient doing guided mobility exercises"
              className="split-image"
              loading="lazy"
            />
          </Reveal>
          <Reveal>
            <span className="eyebrow">Welcome to AlignCare</span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.2rem)', marginBottom: '0.9rem' }}>
              Hands-on care focused on the root cause of pain
            </h2>
            <p>
              Whether you are recovering from a sports injury, managing chronic back pain, or
              rebuilding strength after surgery, we take the time to listen, assess thoroughly, and
              build a plan that actually fits your life.
            </p>
            <ul className="check-list">
              <li>
                <CheckCircle2 size={18} color="#0f766e" />
                <span>45-minute initial assessment with a senior physiotherapist</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#0f766e" />
                <span>Clear recovery milestones and simple home exercise guides</span>
              </li>
              <li>
                <CheckCircle2 size={18} color="#0f766e" />
                <span>Clean private treatment bays and active rehab equipment</span>
              </li>
            </ul>
            <Link to="/about" className="btn btn-secondary">
              More About Our Center
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Our Services"
            title="Physiotherapy treatments tailored to you"
            subtitle="From everyday neck and back pain to post-operative recovery, we combine hands-on therapy with targeted movement training."
            align="center"
          />
          <Reveal>
            <div className="grid-3">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Treatment Approaches */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="How We Work"
            title="A clear four-step path to recovery"
            subtitle="We keep your treatment simple, transparent, and focused on lasting results."
            align="center"
          />
          <Reveal>
            <div className="grid-4">
              {approaches.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.step} className="card">
                    <span className="step-number">Step {item.step}</span>
                    <div className="icon-box">
                      <Icon size={21} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Meet Our Experts */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Meet Our Experts"
            title="Experienced, certified physiotherapists"
            subtitle="Our team brings years of clinical experience across orthopedic, sports, and neurological rehabilitation."
            align="center"
          />
          <Reveal>
            <div className="grid-3">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Facilities Highlights */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Our Facilities"
            title="Designed for comfort and active recovery"
            subtitle="A calm, modern clinic equipped with private bays, electrotherapy tools, and a dedicated rehab studio."
            align="center"
          />
          <Reveal>
            <div className="grid-3">
              {facilities.map((facility) => (
                <article key={facility.title} className="card facility-card">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="facility-image"
                    loading="lazy"
                  />
                  <div className="facility-body">
                    <h3>{facility.title}</h3>
                    <p>{facility.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Patient Stories"
            title="What our patients say"
            subtitle="Real experiences from people who got back to moving comfortably."
            align="center"
          />
          <Reveal>
            <div className="grid-3">
              {testimonials.map((item) => (
                <TestimonialCard key={item.id} testimonial={item} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA Banner */}
      <CtaBanner />
    </>
  );
}
