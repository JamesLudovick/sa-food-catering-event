import { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, UtensilsCrossed } from 'lucide-react';
import { ServiceCard } from '../components/ServiceCard';
import { EQUIPMENT_ADDONS, formatTzs, SERVICES, SIGNATURE_MENUS } from '../data/content';
import { BookingRoute, ServiceItem } from '../types';

interface ServicesPageProps {
  onStartBooking: (route: BookingRoute, serviceId?: string) => void;
  onInspectService: (service: ServiceItem) => void;
}

const CATEGORIES = [
  'All',
  'Catering',
  'Celebrations',
  'Corporate & Outdoor',
  'Rentals & Styling',
] as const;

export function ServicesPage({ onStartBooking, onInspectService }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((svc) => svc.category === selectedCategory);

  return (
    <>
      <section className="section section-warm" style={{ paddingBottom: 48 }}>
        <div className="container">
          <span className="eyebrow">
            <Sparkles size={14} />
            Our Services (1 – 7)
          </span>
          <h1 className="section-heading">Tailored Catering &amp; Event Services in Kilimanjaro</h1>
          <p className="section-lead">
            Every event in Moshi and across the Kilimanjaro region can combine multiple
            services—such as Catering &amp; Buffet paired with Equipment Rentals and Decoration
            &amp; Stage Setup—under one coordinated team.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter services by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
                {category === 'All' ? ` (${SERVICES.length})` : ''}
              </button>
            ))}
          </div>

          <div className="services-grid">
            {filteredServices.map((service) => (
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

      {/* Signature Menus */}
      <section className="section section-warm">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">
                <UtensilsCrossed size={14} />
                Sample Menu Inspiration
              </span>
              <h2 className="section-heading">Popular Buffet &amp; Catering Packages</h2>
              <p className="section-lead">
                Our kitchen crafts custom menus for weddings, corporate summits, and family
                celebrations across Moshi.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => onStartBooking('quotation', 'catering-buffet')}
            >
              Request Custom Menu Quote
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
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Add-On Showcase */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="eyebrow">Modular Setup &amp; Rentals</span>
              <h2 className="section-heading">Popular Equipment &amp; Event Add-Ons</h2>
              <p className="section-lead">
                Add any of these items directly inside our online booking form to receive an
                instant indicative estimate before our team sends your tailored quotation.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onStartBooking('quotation')}
            >
              Build Your Event Package
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="values-grid">
            {EQUIPMENT_ADDONS.map((addon) => (
              <div key={addon.id} className="value-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10,
                    alignItems: 'baseline',
                    marginBottom: 8,
                  }}
                >
                  <h4 style={{ margin: 0 }}>{addon.label}</h4>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--gold)' }}>
                    {formatTzs(addon.priceTzs)}
                  </span>
                </div>
                <p>{addon.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
