import { useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { BRAND } from '../data/content';
import { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onStartBooking: (route: 'quotation' | 'deposit', serviceId?: string) => void;
}

export function Navbar({
  currentPage,
  onNavigate,
  onStartBooking,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'booking', label: 'Online Booking' },
    { id: 'track', label: 'Track Booking' },
  ];

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="brand-lockup"
          onClick={() => handleNav('home')}
          aria-label="Go to SA Food Catering & Event Home"
        >
          <span className="brand-mark" aria-hidden="true">
            SA
          </span>
          <span className="brand-text">
            <span className="brand-name">{BRAND.name}</span>
            <span className="brand-sub">{BRAND.shortLocation} · Concept to Execution</span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
              aria-current={currentPage === item.id ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              onStartBooking('quotation');
              setMobileOpen(false);
            }}
          >
            <CalendarCheck size={16} />
            Request a Quotation
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              <span>{item.label}</span>
            </button>
          ))}
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 8, width: '100%' }}
            onClick={() => {
              onStartBooking('quotation');
              setMobileOpen(false);
            }}
          >
            <CalendarCheck size={16} />
            Request a Quotation
          </button>
        </div>
      </div>
    </header>
  );
}
