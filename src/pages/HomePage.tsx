import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  MapPin,
  Sparkles,
  Star,
  UtensilsCrossed,
} from 'lucide-react';
import { ServiceCard } from '../components/ServiceCard';
import {
  ABOUT_CONTENT,
  BOOKING_ROUTES,
  BRAND,
  FAQ_ITEMS,
  SERVICES,
  SIGNATURE_MENUS,
  TESTIMONIALS,
} from '../data/content';
import { BookingRoute, PageRoute, ServiceItem } from '../types';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onStartBooking: (route: BookingRoute, serviceId?: string) => void;
  onInspectService: (service: ServiceItem) => void;
}

export function HomePage({
  onNavigate,
  onStartBooking,
  onInspectService,
}: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <img
          src="images/hero-event.jpg"
          alt="Luxury evening banquet and marquee event setup in Moshi, Kilimanjaro"
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div>
            <div className="hero-pill">
              <MapPin size={14} />
              {BRAND.location} · Catering &amp; Event Management
            </div>
            <h1 className="hero-title">{BRAND.name}</h1>
            <p className="hero-tagline">{BRAND.tagline}</p>
            <p className="hero-lead">{BRAND.heroLead}</p>
            <p className="hero-subcopy">
              {BRAND.welcome} {BRAND.overview}
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onStartBooking('quotation')}
              >
                <FileText size={17} />
                Request a Quotation
              </button>
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => onStartBooking('deposit')}
              >
                <CalendarCheck size={17} />
                Book &amp; Pay a Deposit
              </button>
            </div>
          </div>

          <aside className="hero-aside-card" aria-label="Company Promise">
            <div className="hero-aside-label">Our Promise</div>
            <p className="hero-aside-quote">&ldquo;{BRAND.promise}&rdquo;</p>
            <p style={{ margin: '0 0 18px', fontSize: '0.88rem', color: 'var(--text-inverse-muted)' }}>
              {BRAND.ctaLine}
            </p>
            <div className="hero-aside-metrics">
              <div>
                <div className="metric-val">7</div>
                <div className="metric-lbl">Full-Spectrum Event Services</div>
              </div>
              <div>
                <div className="metric-val">Kilimanjaro</div>
                <div className="metric-lbl">Moshi &amp; Regional Coverage</div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Promise Strip */}
      <section className="promise-band" aria-label="Our Promise">
        <div className="container promise-grid">
          <div className="promise-icon">
            <Award size={26} />
          </div>
          <div>
            <div className="promise-label">Our Promise</div>
            <p className="promise-text">{BRAND.promise}</p>
          </div>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => onStartBooking('quotation')}
          >
            Get Your Event Quotation
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Our Services (1-7) */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">
                <Sparkles size={14} />
                Our Services
              </span>
              <h2 className="section-heading">Complete Catering &amp; Event Solutions</h2>
              <p className="section-lead">
                From intimate celebrations in Shanty Town and Marangu to corporate conferences and
                Kilimanjaro marathons, we bring every event vision to life.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                onNavigate('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Explore All 7 Services
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="services-grid">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onInspect={onInspectService}
                onBook={onStartBooking}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Signature Catering Menus */}
      <section className="section section-warm">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">
                <UtensilsCrossed size={14} />
                Culinary Highlights
              </span>
              <h2 className="section-heading">Signature Catering &amp; Buffet Menus</h2>
              <p className="section-lead">
                Every menu is freshly prepared and fully customizable for your guests&apos; tastes,
                cultural traditions, and dietary preferences.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => onStartBooking('quotation', 'catering-buffet')}
            >
              Customize Your Menu
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="menu-grid">
            {SIGNATURE_MENUS.map((menu) => (
              <article key={menu.id} className="menu-card">
                <span className="menu-card-badge">{menu.badge}</span>
                <h3>{menu.name}</h3>
                <p className="menu-card-sub">{menu.subtitle}</p>
                <ul className="menu-dish-list">
                  {menu.dishes.map((dish) => (
                    <li key={dish}>
                      <CheckCircle2 size={16} color="#b8863b" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onStartBooking('quotation', 'catering-buffet')}
                >
                  Request Menu Quote
                  <ArrowRight size={14} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Online Booking System Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Online Booking System</span>
              <h2 className="section-heading">Two Simple Ways to Book Your Event</h2>
              <p className="section-lead">
                Choose the booking route that matches where you are in planning—either request a
                customized quotation first or move smoothly toward a deposit-confirmed reservation.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                onNavigate('track');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Track My Booking
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="routes-grid">
            {BOOKING_ROUTES.map((route) => {
              const isA = route.id === 'quotation';
              return (
                <div
                  key={route.id}
                  className={`route-card ${isA ? 'option-a' : 'option-b'}`}
                >
                  <span className={`route-pill ${isA ? 'option-a' : 'option-b'}`}>
                    {route.badge}
                  </span>
                  <h3>{route.title}</h3>
                  <p>{route.description}</p>
                  <ul className="route-steps">
                    {route.steps.map((step) => (
                      <li key={step}>
                        <CheckCircle2
                          size={17}
                          color={isA ? '#1b6541' : '#224694'}
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`btn ${isA ? 'btn-primary' : 'btn-dark'}`}
                    onClick={() => onStartBooking(route.id)}
                  >
                    {route.ctaLabel}
                    <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-warm">
        <div className="container">
          <div style={{ marginBottom: 38 }}>
            <span className="eyebrow">Client Stories</span>
            <h2 className="section-heading">Trusted by Families &amp; Organizations in Kilimanjaro</h2>
            <p className="section-lead">
              Real peace of mind from hosts across Moshi, Shanty Town, and Marangu.
            </p>
          </div>

          <div className="testimonial-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.id} className="testimonial-card">
                <div className="testimonial-stars" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} size={15} fill="#b8863b" color="#b8863b" />
                  ))}
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>
                    {item.author}
                  </strong>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {item.eventType} · {item.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview & FAQ */}
      <section className="section">
        <div className="container">
          <div className="about-split">
            <div className="about-prose">
              <span className="eyebrow">About Us</span>
              <h2 className="section-heading">{ABOUT_CONTENT.heading}</h2>
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => {
                    onNavigate('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Read Our Vision, Mission &amp; Values
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 18 }}>
              <div className="vm-card">
                <span className="eyebrow">Our Vision</span>
                <h3>Trusted Across Tanzania</h3>
                <p>{ABOUT_CONTENT.vision}</p>
              </div>
              <div className="vm-card">
                <span className="eyebrow">Our Mission</span>
                <h3>Creativity &amp; Reliable Execution</h3>
                <p>{ABOUT_CONTENT.mission}</p>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div style={{ marginTop: 72 }}>
            <span className="eyebrow">Planning Questions</span>
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <div className="faq-list" style={{ marginTop: 24 }}>
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.question}</span>
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                    {isOpen && <p className="faq-answer">{item.answer}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section section-dark" style={{ padding: '64px 0' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <span className="eyebrow" style={{ color: 'var(--gold-light)' }}>
              {BRAND.location}
            </span>
            <h2 className="serif-title" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', marginTop: 8 }}>
              {BRAND.ctaLine}
            </h2>
            <p style={{ color: 'var(--text-inverse-muted)', margin: '8px 0 0', maxWidth: 560 }}>
              Tell us about your guest count, preferred date, and services needed anywhere in Moshi
              or Kilimanjaro. Our team will prepare a customized quotation promptly.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onStartBooking('quotation')}
            >
              Request a Quotation
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={() => onStartBooking('deposit')}
            >
              Book &amp; Pay a Deposit
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
