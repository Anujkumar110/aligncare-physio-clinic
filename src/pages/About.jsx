import { CheckCircle2, Eye, Target } from 'lucide-react';
import {
  approaches,
  doctors,
  facilities,
  services,
  stats,
  whyChooseUs,
} from '../data/clinicData';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import DoctorCard from '../components/DoctorCard';
import CtaBanner from '../components/CtaBanner';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';

export default function About() {
  return (
    <>
      {/* Page Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>About AlignCare</h1>
          <p>
            Dedicated to helping individuals recover from pain, injury, and surgery through
            thoughtful, evidence-based physiotherapy.
          </p>
        </div>
      </section>

      {/* Detailed Intro */}
      <section className="section">
        <div className="container split-grid">
          <Reveal>
            <span className="eyebrow">Our Story</span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.2rem)', marginBottom: '0.9rem' }}>
              Over a decade of patient-first rehabilitation
            </h2>
            <p style={{ marginBottom: '1rem' }}>
              Founded in 2014 by Dr. Meera Nair, AlignCare Physiotherapy &amp; Rehab began with a
              simple goal: give every patient unhurried, one-on-one attention instead of rushing
              through generic exercise sheets.
            </p>
            <p>
              Today our multidisciplinary team supports office professionals, athletes, seniors,
              and post-operative patients with modern clinical techniques, clear communication, and
              a warm, encouraging environment.
            </p>
          </Reveal>
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
              alt="Inside AlignCare physiotherapy clinic"
              className="split-image"
              loading="lazy"
            />
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="section section-soft">
        <div className="container">
          <Reveal>
            <div className="stats-grid">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="stat-card">
                    <Icon size={24} className="stat-icon" />
                    <CountUp value={stat.value} />
                    <span>{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="grid-2">
              <article className="card">
                <div className="icon-box">
                  <Target size={23} />
                </div>
                <h3>Our Mission</h3>
                <p>
                  To deliver honest, hands-on, and scientifically grounded physiotherapy that
                  reduces pain, restores natural movement, and gives every patient the confidence
                  to stay active long term.
                </p>
              </article>
              <article className="card">
                <div className="icon-box">
                  <Eye size={23} />
                </div>
                <h3>Our Vision</h3>
                <p>
                  To be the most trusted community rehabilitation center—known for clinical
                  excellence, genuine empathy, and measurable recovery outcomes.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Specializations"
            title="Detailed services &amp; treatments"
            subtitle="Every program is customized based on your diagnosis, comfort level, and personal recovery timeline."
          />
          <Reveal>
            <div className="grid-3">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} detailed />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Rehabilitation Approach */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Treatment Methods"
            title="Our rehabilitation philosophy"
            subtitle="We combine manual skill, clinical technology, and active exercise so recovery is both safe and sustainable."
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

      {/* Team Profiles */}
      <section className="section section-soft">
        <div className="container">
          <SectionHeader
            eyebrow="Our Specialists"
            title="Meet our qualified therapists"
            subtitle="Licensed physiotherapists who regularly train in modern orthopedic, sports, and neurological care."
            align="center"
          />
          <Reveal>
            <div className="grid-3">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} detailed />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="What makes our care different"
            subtitle="Small details in how we treat and communicate make a big difference in how quickly you recover."
          />
          <Reveal>
            <div className="grid-2">
              {whyChooseUs.map((item) => (
                <article key={item.title} className="card" style={{ display: 'flex', gap: '0.9rem' }}>
                  <CheckCircle2 size={22} color="#0f766e" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Facilities */}
      <section className="section section-alt">
        <div className="container">
          <SectionHeader
            eyebrow="Facilities &amp; Care"
            title="Modern equipment in a calm setting"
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

      <CtaBanner
        title="Have questions about a treatment?"
        description="Speak with our team or schedule an initial evaluation to discuss your symptoms and recovery goals."
      />
    </>
  );
}
