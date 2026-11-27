import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/content';
import { BookingRoute } from '../types';

interface AboutPageProps {
  onStartBooking: (route: BookingRoute) => void;
}

const VALUE_ICONS = [
  ShieldCheck,
  Award,
  Lightbulb,
  CheckCircle2,
  HeartHandshake,
  Users,
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Concept & Consultation',
    detail: 'Share your event date, guest count, preferred cuisine, and venue styling goals.',
  },
  {
    step: '02',
    title: 'Customized Quotation',
    detail: 'Our Moshi team reviews your requirements and prepares an itemized quotation.',
  },
  {
    step: '03',
    title: 'Verified Booking & Prep',
    detail: 'Confirm your date via agreed deposit verification while we schedule kitchen & logistics.',
  },
  {
    step: '04',
    title: 'Flawless Execution',
    detail: 'On-time tenting, decoration, buffet service, and smooth coordination from start to finish.',
  },
];

export function AboutPage({ onStartBooking }: AboutPageProps) {
  return (
    <>
      <section className="section section-warm" style={{ paddingBottom: 56 }}>
        <div className="container">
          <span className="eyebrow">
            <MapPin size={14} />
            About Us · {BRAND.location}
          </span>
          <h1 className="section-heading">{ABOUT_CONTENT.heading}</h1>
          <p className="section-lead">{BRAND.heroLead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-prose">
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-heading">Concept to Execution – Event Management</h2>
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div
                style={{
                  marginTop: 22,
                  padding: '18px 20px',
                  borderRadius: 14,
                  background: 'var(--gold-soft)',
                  borderLeft: '4px solid var(--gold)',
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                  Our Promise
                </div>
                <p style={{ margin: '4px 0 0', color: 'var(--text-primary)', fontWeight: 600 }}>
                  {BRAND.promise}
                </p>
              </div>
            </div>

            <div
              style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <img
                src="images/service-wedding.jpg"
                alt="SA Food Catering & Event reception styling in Moshi, Kilimanjaro"
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
              />
              <div style={{ padding: 22, background: 'var(--bg-surface)' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold)' }}>
                  Based in Moshi, Kilimanjaro
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  Proudly serving private families, corporate institutions, Kilimanjaro marathons,
                  and memorial gatherings across {BRAND.serviceAreas}.
                </p>
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="vm-grid">
            <div className="vm-card">
              <div className="value-icon">
                <Compass size={22} />
              </div>
              <span className="eyebrow">Our Vision</span>
              <h3>A Trusted Leader in Tanzania</h3>
              <p>{ABOUT_CONTENT.vision}</p>
            </div>
            <div className="vm-card">
              <div className="value-icon">
                <Target size={22} />
              </div>
              <span className="eyebrow">Our Mission</span>
              <h3>Quality Catering &amp; Event Solutions</h3>
              <p>{ABOUT_CONTENT.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section-warm">
        <div className="container">
          <span className="eyebrow">What Guides Every Event</span>
          <h2 className="section-heading">Our Core Values</h2>
          <p className="section-lead">
            Six principles that shape how we cook, style venues, coordinate timelines, and welcome
            your guests across Kilimanjaro.
          </p>

          <div className="values-grid">
            {ABOUT_CONTENT.coreValues.map((value, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div key={value.title} className="value-card">
                  <div className="value-icon">
                    <Icon size={20} />
                  </div>
                  <h4>{value.title}</h4>
                  <p>{value.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Concept to Execution Steps */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">How We Work</span>
              <h2 className="section-heading">From Concept to Execution</h2>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onStartBooking('quotation')}
            >
              Request Your Event Quotation
              <ArrowRight size={16} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: 20,
            }}
          >
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="value-card">
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'var(--gold)',
                    lineHeight: 1,
                    marginBottom: 12,
                  }}
                >
                  {item.step}
                </div>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
