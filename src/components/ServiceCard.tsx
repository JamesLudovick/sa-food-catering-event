import { ArrowRight, Users } from 'lucide-react';
import { formatTzs } from '../data/content';
import { BookingRoute, ServiceItem } from '../types';

interface ServiceCardProps {
  service: ServiceItem;
  onInspect: (service: ServiceItem) => void;
  onBook: (route: BookingRoute, serviceId: string) => void;
}

export function ServiceCard({ service, onInspect, onBook }: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-card-media">
        <img src={service.image} alt={service.title} loading="lazy" />
        <span className="service-num-badge">0{service.number}</span>
        <span className="service-cat-badge">{service.category}</span>
      </div>

      <div className="service-card-body">
        <h3 className="service-card-title">
          {service.number}. {service.title}
        </h3>
        <p className="service-card-desc">{service.shortDescription}</p>

        <div className="service-card-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Users size={14} />
            {service.typicalGuests}
          </span>
          <span>From {formatTzs(service.baseRateTzs)}</span>
        </div>

        <div className="service-card-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => onInspect(service)}
          >
            Details
          </button>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => onBook('quotation', service.id)}
          >
            Get Quote
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
