import { useEffect } from 'react';
import { CalendarCheck, CheckCircle2, FileText, Users, X } from 'lucide-react';
import { formatTzs } from '../data/content';
import { BookingRoute, ServiceItem } from '../types';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBook: (route: BookingRoute, serviceId: string) => void;
}

export function ServiceModal({ service, onClose, onBook }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close service details"
        >
          <X size={20} />
        </button>

        <div style={{ aspectRatio: '16 / 9', overflow: 'hidden', position: 'relative' }}>
          <img
            src={service.image}
            alt={service.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <span className="service-num-badge" style={{ top: 18, left: 18 }}>
            Service 0{service.number} · {service.category}
          </span>
        </div>

        <div style={{ padding: '28px 30px 32px' }}>
          <h2 id="service-modal-title" className="serif-title" style={{ fontSize: '2rem', marginBottom: 10 }}>
            {service.number}. {service.title}
          </h2>
          <p style={{ color: 'var(--text-secondary)', margin: '0 0 18px' }}>
            {service.detailedDescription}
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 12,
              background: 'var(--bg-canvas)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 12,
              padding: 16,
              marginBottom: 20,
              fontSize: '0.88rem',
            }}
          >
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.76rem' }}>
                Typical Capacity
              </span>
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                <Users size={15} color="#b8863b" />
                {service.typicalGuests}
              </strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.76rem' }}>
                Indicative Base Setup + Per-Guest
              </span>
              <strong style={{ display: 'block', marginTop: 2 }}>
                {formatTzs(service.baseRateTzs)} + {formatTzs(service.perGuestRateTzs)}/guest
              </strong>
            </div>
          </div>

          <h3 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold)', margin: '0 0 12px' }}>
            What&apos;s Included
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 26px', display: 'grid', gap: 9 }}>
            {service.inclusions.map((inc) => (
              <li
                key={inc}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.93rem' }}
              >
                <CheckCircle2 size={17} color="#1b6541" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{inc}</span>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => {
                onClose();
                onBook('quotation', service.id);
              }}
            >
              <FileText size={16} />
              Option A: Request a Quotation
            </button>
            <button
              type="button"
              className="btn btn-dark"
              style={{ flex: 1 }}
              onClick={() => {
                onClose();
                onBook('deposit', service.id);
              }}
            >
              <CalendarCheck size={16} />
              Option B: Book &amp; Deposit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
