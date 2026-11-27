import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Info,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BOOKING_ROUTES,
  calculateIndicativeEstimate,
  EQUIPMENT_ADDONS,
  formatTzs,
  formatUsdApprox,
  SERVICES,
} from '../data/content';
import { BookingRequest, BookingRoute } from '../types';

interface BookingPageProps {
  initialRoute: BookingRoute;
  initialServiceId?: string;
  onSubmitBooking: (booking: BookingRequest) => void;
  onTrackBooking: (reference: string) => void;
}

export function BookingPage({
  initialRoute,
  initialServiceId,
  onSubmitBooking,
  onTrackBooking,
}: BookingPageProps) {
  const [route, setRoute] = useState<BookingRoute>(initialRoute);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [preferredContact, setPreferredContact] = useState<
    'WhatsApp' | 'Phone Call' | 'Email'
  >('WhatsApp');

  const [primaryServiceId, setPrimaryServiceId] = useState(
    initialServiceId || SERVICES[0].id
  );
  const [additionalServiceIds, setAdditionalServiceIds] = useState<string[]>([]);
  const [eventDate, setEventDate] = useState('2026-12-20');
  const [eventTime, setEventTime] = useState('12:00');
  const [guestCount, setGuestCount] = useState(120);
  const [venue, setVenue] = useState('');
  const [addons, setAddons] = useState<string[]>(['chairs-tables']);
  const [specialRequirements, setSpecialRequirements] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submittedBooking, setSubmittedBooking] = useState<BookingRequest | null>(null);

  useEffect(() => {
    setRoute(initialRoute);
  }, [initialRoute]);

  useEffect(() => {
    if (initialServiceId) {
      setPrimaryServiceId(initialServiceId);
      setAdditionalServiceIds((prev) => prev.filter((id) => id !== initialServiceId));
    }
  }, [initialServiceId]);

  const indicativeEstimateTzs = useMemo(
    () =>
      calculateIndicativeEstimate(
        primaryServiceId,
        additionalServiceIds,
        guestCount,
        addons
      ),
    [primaryServiceId, additionalServiceIds, guestCount, addons]
  );

  const indicativeDepositTzs = Math.round((indicativeEstimateTzs * 0.3) / 1000) * 1000;
  const primaryService = SERVICES.find((s) => s.id === primaryServiceId) ?? SERVICES[0];

  const toggleAdditionalService = (id: string) => {
    if (id === primaryServiceId) return;
    setAdditionalServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your full name, phone number, and email address.');
      return;
    }
    if (!eventDate || !venue.trim()) {
      setError('Please provide your preferred event date and venue/location in Tanzania.');
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const reference = `SA-2026-${randomDigits}`;

    const newBooking: BookingRequest = {
      id: `bk-${Date.now()}`,
      reference,
      route,
      status: 'submitted',
      createdAt: new Date().toISOString(),
      customer: {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        organization: organization.trim(),
        preferredContact,
      },
      event: {
        primaryServiceId,
        additionalServiceIds,
        eventDate,
        eventTime,
        guestCount: Math.max(10, guestCount),
        venue: venue.trim(),
        addons,
        specialRequirements: specialRequirements.trim(),
      },
      indicativeEstimateTzs,
    };

    onSubmitBooking(newBooking);
    setSubmittedBooking(newBooking);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submittedBooking) {
    const isDepositRoute = submittedBooking.route === 'deposit';
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="form-card" style={{ textAlign: 'center', padding: '44px 32px' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 999,
                background: 'var(--option-a-bg)',
                color: 'var(--option-a-text)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 18,
              }}
            >
              <CheckCircle2 size={34} />
            </div>

            <span
              className={`route-pill ${isDepositRoute ? 'option-b' : 'option-a'}`}
              style={{ margin: '0 auto 14px' }}
            >
              {isDepositRoute
                ? 'Option B · Booking & Deposit Enquiry Submitted'
                : 'Option A · Quotation Request Submitted'}
            </span>

            <h1 className="serif-title" style={{ fontSize: '2.35rem', marginBottom: 10 }}>
              Thank You, {submittedBooking.customer.fullName}!
            </h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 540, margin: '0 auto 24px' }}>
              Your event request has been received by our Moshi, Kilimanjaro coordination team. Save
              your reference code below to check your quotation status and confirm your booking when
              ready.
            </p>

            <div
              style={{
                display: 'inline-flex',
                flexDirection: 'column',
                padding: '16px 30px',
                borderRadius: 14,
                background: 'var(--bg-canvas)',
                border: '1.5px dashed var(--gold)',
                marginBottom: 26,
              }}
            >
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>
                Booking Reference Number
              </span>
              <strong style={{ fontSize: '1.6rem', letterSpacing: '0.06em', color: 'var(--text-primary)' }}>
                {submittedBooking.reference}
              </strong>
            </div>

            <div
              style={{
                textAlign: 'left',
                background: 'var(--bg-canvas)',
                borderRadius: 14,
                padding: 20,
                border: '1px solid var(--border-subtle)',
                marginBottom: 28,
                fontSize: '0.92rem',
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 8 }}>What Happens Next</div>
              {isDepositRoute ? (
                <ol style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', display: 'grid', gap: 6 }}>
                  <li>Our team reviews your requirements and issues an approved quotation with the agreed deposit.</li>
                  <li>You pay the deposit via M-Pesa, Tigo Pesa, Airtel Money, or Bank Transfer and submit your transaction reference in the Tracker.</li>
                  <li>Your booking becomes officially confirmed after payment verification and our acceptance.</li>
                </ol>
              ) : (
                <ol style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', display: 'grid', gap: 6 }}>
                  <li>Our Moshi event specialists review your guest count, venue, and services.</li>
                  <li>We prepare and send a customized quotation via {submittedBooking.customer.preferredContact}.</li>
                  <li>You can inspect your quotation anytime using your private reference code in Track Booking.</li>
                </ol>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onTrackBooking(submittedBooking.reference)}
              >
                <ClipboardCheck size={17} />
                Track My Booking Status
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setSubmittedBooking(null);
                  setFullName('');
                  setEmail('');
                  setPhone('');
                  setOrganization('');
                  setVenue('');
                  setSpecialRequirements('');
                }}
              >
                Submit Another Event Enquiry
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Header & Route Overview */}
      <section className="section section-warm" style={{ paddingBottom: 48 }}>
        <div className="container">
          <span className="eyebrow">
            <Calendar size={14} />
            Online Booking System
          </span>
          <h1 className="section-heading">Event Enquiry &amp; Online Booking</h1>
          <p className="section-lead" style={{ marginBottom: 30 }}>
            Our website offers two booking routes. Select whether you would like to request a
            customized quotation first or initiate a deposit-confirmed event booking.
          </p>

          <div className="routes-grid booking-header-routes">
            {BOOKING_ROUTES.map((item) => {
              const isA = item.id === 'quotation';
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRoute(item.id)}
                  className={`route-card ${isA ? 'option-a' : 'option-b'}`}
                  style={{
                    textAlign: 'left',
                    cursor: 'pointer',
                    padding: 22,
                    outline: active
                      ? `2px solid ${isA ? 'var(--option-a-text)' : 'var(--option-b-text)'}`
                      : 'none',
                    transform: active ? 'translateY(-2px)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <span className={`route-pill ${isA ? 'option-a' : 'option-b'}`} style={{ marginBottom: 10 }}>
                      {item.badge}
                    </span>
                    {active && (
                      <span style={{ fontSize: '0.78rem', fontWeight: 700, color: isA ? 'var(--option-a-text)' : 'var(--option-b-text)' }}>
                        Selected
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: '1.45rem', marginBottom: 6 }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>{item.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Booking Form + Live Estimate */}
      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="booking-layout">
            <form className="form-card" onSubmit={handleSubmit} noValidate>
              <div style={{ marginBottom: 20 }}>
                <span className="eyebrow">SA Food Catering &amp; Event</span>
                <h2 className="serif-title" style={{ fontSize: '1.95rem', marginTop: 4 }}>
                  Event enquiry and booking
                </h2>
              </div>

              {error && (
                <div
                  role="alert"
                  style={{
                    padding: '12px 16px',
                    borderRadius: 10,
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#991b1b',
                    fontSize: '0.9rem',
                    marginBottom: 20,
                  }}
                >
                  {error}
                </div>
              )}

              {/* Route Selection Radio */}
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 10 }}>
                  Choose Booking Route *
                </div>
                <div className="route-radio-grid">
                  <label
                    className={`route-radio-option ${route === 'quotation' ? 'selected-a' : ''}`}
                  >
                    <input
                      type="radio"
                      name="bookingRoute"
                      value="quotation"
                      checked={route === 'quotation'}
                      onChange={() => setRoute('quotation')}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                        Request a quotation
                      </strong>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Option A · Receive a tailored quotation from our team
                      </span>
                    </div>
                  </label>

                  <label
                    className={`route-radio-option ${route === 'deposit' ? 'selected-b' : ''}`}
                  >
                    <input
                      type="radio"
                      name="bookingRoute"
                      value="deposit"
                      checked={route === 'deposit'}
                      onChange={() => setRoute('deposit')}
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                        Booking and deposit enquiry
                      </strong>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Option B · Approve quote &amp; confirm via deposit verification
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              <hr className="form-divider" />

              {/* Customer Details */}
              <h3 className="form-section-title">1. Customer Details</h3>
              <p className="form-section-sub">
                How our Moshi, Kilimanjaro event coordinators should reach you with your quotation.
              </p>

              <div className="field-grid">
                <div className="field">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="e.g. Amina Kimaro"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="phone">Phone / WhatsApp Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="e.g. +255 754 123 456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="e.g. amina@example.tz"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="organization">Company / Family / Organization (Optional)</label>
                  <input
                    id="organization"
                    type="text"
                    placeholder="e.g. Meru Summit Holdings"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                  />
                </div>

                <div className="field full">
                  <label htmlFor="preferredContact">Preferred Way to Receive Quotation</label>
                  <select
                    id="preferredContact"
                    value={preferredContact}
                    onChange={(e) =>
                      setPreferredContact(e.target.value as 'WhatsApp' | 'Phone Call' | 'Email')
                    }
                  >
                    <option value="WhatsApp">WhatsApp (Fastest response in Moshi &amp; Kilimanjaro)</option>
                    <option value="Email">Email (Formal PDF / organizational quotation)</option>
                    <option value="Phone Call">Phone Call</option>
                  </select>
                </div>
              </div>

              <hr className="form-divider" />

              {/* Event Details */}
              <h3 className="form-section-title">2. Event Details &amp; Services</h3>
              <p className="form-section-sub">
                Tell us what kind of event you are planning and any additional services needed.
              </p>

              <div className="field-grid">
                <div className="field full">
                  <label htmlFor="primaryService">Primary Service Needed *</label>
                  <select
                    id="primaryService"
                    value={primaryServiceId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setPrimaryServiceId(nextId);
                      setAdditionalServiceIds((prev) => prev.filter((id) => id !== nextId));
                    }}
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.number}. {svc.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="eventDate">Event Date *</label>
                  <input
                    id="eventDate"
                    type="date"
                    required
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="eventTime">Start Time</label>
                  <input
                    id="eventTime"
                    type="time"
                    value={eventTime}
                    onChange={(e) => setEventTime(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="guestCount">Expected Guests ({guestCount}) *</label>
                  <input
                    id="guestCount"
                    type="number"
                    min={10}
                    max={5000}
                    step={10}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value) || 0)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="venue">Venue / Location *</label>
                  <input
                    id="venue"
                    type="text"
                    required
                    placeholder="e.g. Shanty Town, Soweto, Rau, Marangu, or Moshi Town"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                  />
                </div>

                {/* Additional Services */}
                <div className="field full">
                  <label>Combine Additional Services (Optional)</label>
                  <div className="checkbox-grid">
                    {SERVICES.filter((s) => s.id !== primaryServiceId).map((svc) => {
                      const checked = additionalServiceIds.includes(svc.id);
                      return (
                        <label
                          key={svc.id}
                          className={`checkbox-card ${checked ? 'checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAdditionalService(svc.id)}
                          />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                              {svc.number}. {svc.title}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Equipment & Setup Add-ons */}
                <div className="field full">
                  <label>Equipment Rentals &amp; Event Setup Add-Ons</label>
                  <div className="checkbox-grid">
                    {EQUIPMENT_ADDONS.map((addon) => {
                      const checked = addons.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`checkbox-card ${checked ? 'checked' : ''}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddon(addon.id)}
                          />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>
                              {addon.label}
                            </div>
                            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                              +{formatTzs(addon.priceTzs)}
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="field full">
                  <label htmlFor="requirements">
                    Menu Preferences, Theme Colors &amp; Special Requirements
                  </label>
                  <textarea
                    id="requirements"
                    placeholder="Share dietary preferences (halal, vegetarian, Swahili buffet), decoration color theme, tent capacity, or corporate schedule details..."
                    value={specialRequirements}
                    onChange={(e) => setSpecialRequirements(e.target.value)}
                  />
                </div>
              </div>

              <div className="mobile-estimate-banner" aria-live="polite">
                <div>
                  <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gold-light)', display: 'block' }}>
                    Indicative Estimate ({guestCount || 0} guests)
                  </span>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: '#ffffff' }}>
                    {formatTzs(indicativeEstimateTzs)}
                  </strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-inverse-muted)', marginLeft: 8 }}>
                    {formatUsdApprox(indicativeEstimateTzs)}
                  </span>
                </div>
                {route === 'deposit' && (
                  <div style={{ fontSize: '0.74rem', color: 'var(--gold-light)', marginTop: 4 }}>
                    Typical 30% deposit after quote approval: <strong>{formatTzs(indicativeDepositTzs)}</strong>
                  </div>
                )}
              </div>

              <div
                style={{
                  marginTop: 22,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  <ShieldCheck size={16} color="#1b6541" />
                  No payment is charged now. Final quotation is reviewed by our team first.
                </span>
                <button type="submit" className="btn btn-primary">
                  {route === 'deposit'
                    ? 'Submit Booking & Deposit Enquiry'
                    : 'Submit Quotation Request'}
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>

            {/* Live Estimate Sidebar */}
            <aside className="estimate-sidebar" aria-label="Indicative Event Estimate">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--gold-light)', fontSize: '0.76rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
                <Sparkles size={14} />
                Live Event Summary
              </div>

              <h3 className="serif-title" style={{ fontSize: '1.65rem', color: '#ffffff', marginBottom: 18 }}>
                {route === 'deposit'
                  ? 'Option B: Booking & Deposit'
                  : 'Option A: Quotation Request'}
              </h3>

              <div className="estimate-line">
                <span>Primary Service</span>
                <strong>{primaryService.title}</strong>
              </div>
              <div className="estimate-line">
                <span>Expected Guests</span>
                <strong>{guestCount || 0} guests</strong>
              </div>
              <div className="estimate-line">
                <span>Additional Services</span>
                <strong>
                  {additionalServiceIds.length > 0
                    ? `${additionalServiceIds.length} added`
                    : 'None'}
                </strong>
              </div>
              <div className="estimate-line">
                <span>Equipment Add-Ons</span>
                <strong>{addons.length} selected</strong>
              </div>
              <div className="estimate-line">
                <span>Event Date</span>
                <strong>{eventDate || 'TBD'}</strong>
              </div>

              <div className="estimate-total">
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted)', marginBottom: 4 }}>
                  Indicative Estimate (Before Team Review)
                </div>
                <div className="estimate-total-amount">
                  {formatTzs(indicativeEstimateTzs)}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-inverse-muted)', marginTop: 4 }}>
                  Approx. {formatUsdApprox(indicativeEstimateTzs)}
                </div>
              </div>

              {route === 'deposit' && (
                <div
                  style={{
                    marginTop: 18,
                    padding: 14,
                    borderRadius: 12,
                    background: 'rgba(229, 200, 145, 0.12)',
                    border: '1px solid rgba(229, 200, 145, 0.28)',
                    fontSize: '0.84rem',
                  }}
                >
                  <div style={{ color: 'var(--gold-light)', fontWeight: 700, marginBottom: 4 }}>
                    Typical 30% Confirmation Deposit
                  </div>
                  <div style={{ fontSize: '1.08rem', fontWeight: 700, color: '#ffffff' }}>
                    {formatTzs(indicativeDepositTzs)}
                  </div>
                  <div style={{ color: 'var(--text-inverse-muted)', marginTop: 4, fontSize: '0.79rem' }}>
                    Payable only after receiving our approved quotation. Verified via M-Pesa, Tigo
                    Pesa, Airtel Money, or Bank Transfer.
                  </div>
                </div>
              )}

              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'flex-start',
                  fontSize: '0.78rem',
                  color: 'var(--text-inverse-muted)',
                }}
              >
                <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  This calculator gives an indicative planning estimate. SA Food Catering &amp;
                  Event always sends a customized official quotation before any deposit is paid.
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
