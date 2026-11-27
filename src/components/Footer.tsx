import { Clock, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND, SERVICES } from '../data/content';
import { BookingRoute, PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onStartBooking: (route: BookingRoute, serviceId?: string) => void;
}

export function Footer({ onNavigate, onStartBooking }: FooterProps) {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col-full">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span className="brand-mark" aria-hidden="true">
                SA
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.96rem', letterSpacing: '0.04em' }}>
                  {BRAND.name}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gold-light)' }}>
                  {BRAND.tagline}
                </div>
              </div>
            </div>
            <p style={{ color: 'var(--text-inverse-muted)', fontSize: '0.9rem', margin: '0 0 16px' }}>
              {BRAND.heroLead}
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--gold-light)', margin: '0 0 10px' }}>
              Our Promise: {BRAND.promise}
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted)', margin: 0 }}>
              Serving: {BRAND.serviceAreas}
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => go('home')}>
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('services')}>
                  Our Services (1–7)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('about')}>
                  About Us &amp; Core Values
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onStartBooking('quotation')}>
                  Option A: Request a Quotation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onStartBooking('deposit')}>
                  Option B: Book &amp; Pay a Deposit
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('track')}>
                  Track My Booking
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4>Our Services</h4>
            <ul className="footer-links">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onStartBooking('quotation', svc.id)}
                  >
                    {svc.number}. {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col-full">
            <h4>Moshi, Kilimanjaro Office</h4>
            <ul className="footer-links" style={{ color: 'var(--text-inverse-muted)', fontSize: '0.89rem' }}>
              <li style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MapPin size={16} color="#e5c891" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{BRAND.address}</span>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Phone size={16} color="#e5c891" style={{ flexShrink: 0 }} />
                <span>{BRAND.phone} (Call &amp; WhatsApp)</span>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Mail size={16} color="#e5c891" style={{ flexShrink: 0 }} />
                <span>{BRAND.email}</span>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Clock size={16} color="#e5c891" style={{ flexShrink: 0 }} />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ justifyContent: 'flex-start', gap: 20 }}>
          <span>
            © {new Date().getFullYear()} {BRAND.shortName} · {BRAND.location}. All rights reserved.
          </span>
          <button
            type="button"
            className="staff-footer-trigger"
            onClick={() => go('staff')}
          >
            <Lock size={13} />
            Staff Login
          </button>
        </div>
      </div>
    </footer>
  );
}
