import { FormEvent, useEffect, useState } from 'react';
import {
  BadgeCheck,
  Clock,
  CreditCard,
  FileCheck2,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, formatTzs, formatUsdApprox, SERVICES } from '../data/content';
import { BookingRequest, BookingStatus, DepositPaymentInfo, PaymentMethod } from '../types';

interface TrackBookingPageProps {
  bookings: BookingRequest[];
  initialReference?: string;
  onSubmitDeposit: (bookingId: string, payment: DepositPaymentInfo) => void;
}

const STATUS_META: Record<
  BookingStatus,
  { label: string; stepIndex: number; summary: string }
> = {
  submitted: {
    label: 'Enquiry Received',
    stepIndex: 0,
    summary:
      'Our Moshi coordination team is reviewing your event details and preparing your customized quotation.',
  },
  quotation_sent: {
    label: 'Quotation Approved & Ready',
    stepIndex: 1,
    summary:
      'Your customized quotation is ready below. Pay the agreed deposit and submit your transaction reference to confirm your date.',
  },
  deposit_submitted: {
    label: 'Deposit Under Verification',
    stepIndex: 2,
    summary:
      'Thank you! We have received your payment reference and are verifying it with our accounts team.',
  },
  confirmed: {
    label: 'Booking Confirmed',
    stepIndex: 3,
    summary:
      'Your deposit is verified and accepted. Your event date and SA Food Catering & Event crew are officially reserved!',
  },
};

export function TrackBookingPage({
  bookings,
  initialReference,
  onSubmitDeposit,
}: TrackBookingPageProps) {
  const [referenceInput, setReferenceInput] = useState(initialReference || '');
  const [activeReference, setActiveReference] = useState(initialReference || '');
  const [lookupError, setLookupError] = useState<string | null>(null);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('M-Pesa');
  const [transactionRef, setTransactionRef] = useState('');
  const [payerPhone, setPayerPhone] = useState('');
  const [depositMsg, setDepositMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialReference) {
      setReferenceInput(initialReference);
      setActiveReference(initialReference);
      setLookupError(null);
    }
  }, [initialReference]);

  const matchedBooking = activeReference
    ? bookings.find(
        (b) => b.reference.toLowerCase() === activeReference.trim().toLowerCase()
      ) ?? null
    : null;

  useEffect(() => {
    if (matchedBooking) {
      setPayerPhone(matchedBooking.customer.phone);
    }
  }, [matchedBooking?.id]);

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    setDepositMsg(null);
    const trimmed = referenceInput.trim();
    if (!trimmed) {
      setLookupError('Please enter your booking reference number (for example, SA-2026-1042).');
      return;
    }
    const found = bookings.find(
      (b) => b.reference.toLowerCase() === trimmed.toLowerCase()
    );
    if (!found) {
      setActiveReference('');
      setLookupError(
        `We could not find a booking matching "${trimmed}". Please double-check your reference code or message us on WhatsApp at ${BRAND.phone}.`
      );
      return;
    }
    setLookupError(null);
    setActiveReference(found.reference);
  };

  const handleDepositSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!matchedBooking || !matchedBooking.quotation) return;
    if (!transactionRef.trim()) {
      setDepositMsg('Please enter your M-Pesa, Tigo Pesa, Airtel Money, or Bank transaction reference.');
      return;
    }

    onSubmitDeposit(matchedBooking.id, {
      method: paymentMethod,
      transactionRef: transactionRef.trim().toUpperCase(),
      amountPaidTzs: matchedBooking.quotation.depositAmountTzs,
      payerPhoneOrAccount: payerPhone.trim() || matchedBooking.customer.phone,
      submittedAt: new Date().toISOString(),
    });
    setTransactionRef('');
    setDepositMsg(
      'Deposit reference submitted! Our Moshi accounts team will verify your payment and send your final confirmation shortly.'
    );
  };

  const getServiceTitle = (id: string) =>
    SERVICES.find((s) => s.id === id)?.title ?? id;

  return (
    <>
      <section className="section section-warm" style={{ paddingBottom: 46 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <span className="eyebrow">
            <ShieldCheck size={14} />
            Private Client Lookup
          </span>
          <h1 className="section-heading">Track Your Event Booking</h1>
          <p className="section-lead" style={{ marginBottom: 26 }}>
            Enter your personal booking reference number to check your quotation status, view
            approved pricing, or submit your deposit confirmation.
          </p>

          <form
            onSubmit={handleLookup}
            style={{
              display: 'flex',
              gap: 12,
              flexWrap: 'wrap',
              background: 'var(--bg-surface)',
              padding: 12,
              borderRadius: 16,
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px' }}>
              <Search
                size={17}
                style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                type="text"
                aria-label="Enter booking reference number"
                placeholder="Enter reference code (e.g. SA-2026-1042)"
                value={referenceInput}
                onChange={(e) => setReferenceInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 42px',
                  border: 'none',
                  background: 'transparent',
                  fontSize: '0.96rem',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Check Status
            </button>
          </form>

          <div
            style={{
              marginTop: 12,
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <span>Your booking details are private and only visible with your exact reference code.</span>
            <button
              type="button"
              onClick={() => {
                setReferenceInput('SA-2026-1042');
                setActiveReference('SA-2026-1042');
                setLookupError(null);
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--gold-hover)',
                fontWeight: 600,
                textDecoration: 'underline',
                cursor: 'pointer',
                fontSize: '0.82rem',
              }}
            >
              Preview sample approved quote (SA-2026-1042)
            </button>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 44 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          {lookupError && (
            <div
              role="alert"
              style={{
                padding: '16px 20px',
                borderRadius: 14,
                background: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#991b1b',
                fontSize: '0.93rem',
              }}
            >
              {lookupError}
            </div>
          )}

          {!matchedBooking && !lookupError && (
            <div className="form-card" style={{ textAlign: 'center', padding: '44px 28px' }}>
              <ShieldCheck size={34} color="#b8863b" style={{ margin: '0 auto 12px' }} />
              <h2 className="serif-title" style={{ fontSize: '1.7rem', marginBottom: 8 }}>
                Enter Your Booking Reference Above
              </h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto' }}>
                After submitting an event enquiry or quotation request, we provide a unique
                reference code (like <strong>SA-2026-1042</strong>) so you can securely check your
                quotation and confirm your deposit anytime.
              </p>
            </div>
          )}

          {matchedBooking && (
            <div className="form-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
                <span
                  className={`route-pill ${
                    matchedBooking.route === 'deposit' ? 'option-b' : 'option-a'
                  }`}
                  style={{ marginBottom: 0 }}
                >
                  {matchedBooking.route === 'deposit'
                    ? 'Option B · Book & Pay a Deposit'
                    : 'Option A · Request a Quotation'}
                </span>
                <span className={`status-pill status-${matchedBooking.status}`}>
                  {STATUS_META[matchedBooking.status].label}
                </span>
              </div>

              <h2 className="serif-title" style={{ fontSize: '2rem', marginBottom: 6 }}>
                Booking {matchedBooking.reference}
              </h2>
              <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
                {STATUS_META[matchedBooking.status].summary}
              </p>

              {/* Progress Stepper */}
              <div className="stepper" aria-label="Booking progress">
                {[
                  '1. Submitted',
                  '2. Quotation Ready',
                  '3. Deposit Paid',
                  '4. Confirmed',
                ].map((label, idx) => {
                  const currentIdx = STATUS_META[matchedBooking.status].stepIndex;
                  const cls =
                    idx < currentIdx ? 'done' : idx === currentIdx ? 'current' : '';
                  return (
                    <div key={label} className={`step-node ${cls}`}>
                      {label}
                    </div>
                  );
                })}
              </div>

              {/* Event Summary */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: 14,
                  padding: 18,
                  background: 'var(--bg-canvas)',
                  borderRadius: 14,
                  border: '1px solid var(--border-subtle)',
                  marginBottom: 24,
                  fontSize: '0.88rem',
                }}
              >
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Client Name
                  </span>
                  <strong>{matchedBooking.customer.fullName}</strong>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Primary Service
                  </span>
                  <strong>{getServiceTitle(matchedBooking.event.primaryServiceId)}</strong>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Event Date &amp; Time
                  </span>
                  <strong>
                    {matchedBooking.event.eventDate} at {matchedBooking.event.eventTime}
                  </strong>
                </div>
                <div>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Guests &amp; Venue
                  </span>
                  <strong>
                    {matchedBooking.event.guestCount} guests · {matchedBooking.event.venue}
                  </strong>
                </div>
              </div>

              {/* Approved Quotation */}
              {matchedBooking.quotation && (
                <div
                  style={{
                    padding: 22,
                    borderRadius: 16,
                    background: 'var(--bg-surface-warm)',
                    border: '1.5px solid var(--gold)',
                    marginBottom: 24,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      color: 'var(--gold)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      marginBottom: 10,
                    }}
                  >
                    <FileCheck2 size={16} />
                    Official Approved Quotation
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                      gap: 16,
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>
                        Approved Total
                      </span>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.65rem' }}>
                        {formatTzs(matchedBooking.quotation.totalTzs)}
                      </strong>
                      <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {formatUsdApprox(matchedBooking.quotation.totalTzs)}
                      </span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>
                        Agreed Deposit ({matchedBooking.quotation.depositPercent}%)
                      </span>
                      <strong
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.65rem',
                          color: 'var(--option-b-text)',
                        }}
                      >
                        {formatTzs(matchedBooking.quotation.depositAmountTzs)}
                      </strong>
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <strong>Coordinator Note:</strong> {matchedBooking.quotation.notes}
                  </p>
                </div>
              )}

              {/* Deposit Status Info */}
              {matchedBooking.depositPayment && (
                <div
                  style={{
                    padding: 18,
                    borderRadius: 14,
                    background:
                      matchedBooking.status === 'confirmed'
                        ? 'var(--option-a-bg)'
                        : '#f8f5ff',
                    border: `1px solid ${
                      matchedBooking.status === 'confirmed'
                        ? 'var(--option-a-border)'
                        : '#d8b4fe'
                    }`,
                    marginBottom: 20,
                    fontSize: '0.9rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 8 }}>
                    {matchedBooking.status === 'confirmed' ? (
                      <BadgeCheck size={18} color="#1b6541" />
                    ) : (
                      <Clock size={18} color="#6b21a8" />
                    )}
                    {matchedBooking.status === 'confirmed'
                      ? 'Deposit Verified & Booking Confirmed'
                      : 'Deposit Submitted — Pending Team Verification'}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>
                        Payment Channel
                      </span>
                      <strong>{matchedBooking.depositPayment.method}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>
                        Transaction Reference
                      </span>
                      <strong>{matchedBooking.depositPayment.transactionRef}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.76rem', display: 'block' }}>
                        Deposit Amount
                      </span>
                      <strong>{formatTzs(matchedBooking.depositPayment.amountPaidTzs)}</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Deposit Payment Submission Form (when quotation is ready) */}
              {matchedBooking.status === 'quotation_sent' && matchedBooking.quotation && (
                <form
                  onSubmit={handleDepositSubmit}
                  style={{
                    padding: 22,
                    borderRadius: 16,
                    border: '1.5px solid var(--option-b-border)',
                    background: 'var(--bg-canvas)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <CreditCard size={18} color="#224694" />
                    <h3 className="serif-title" style={{ fontSize: '1.5rem' }}>
                      Pay Agreed Deposit to Confirm Your Date
                    </h3>
                  </div>
                  <p style={{ margin: '0 0 18px', fontSize: '0.89rem', color: 'var(--text-secondary)' }}>
                    Send <strong>{formatTzs(matchedBooking.quotation.depositAmountTzs)}</strong> via
                    Mobile Money or Bank Transfer and enter your transaction code below. Your
                    booking is confirmed once our team verifies the payment.
                  </p>

                  {depositMsg && (
                    <div
                      style={{
                        padding: '10px 14px',
                        borderRadius: 10,
                        background: 'var(--option-a-bg)',
                        color: 'var(--option-a-text)',
                        fontSize: '0.86rem',
                        marginBottom: 14,
                      }}
                    >
                      {depositMsg}
                    </div>
                  )}

                  <div className="field-grid">
                    <div className="field">
                      <label htmlFor="trackPayMethod">Payment Channel</label>
                      <select
                        id="trackPayMethod"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                      >
                        <option value="M-Pesa">M-Pesa (Lipa Namba: 5482910)</option>
                        <option value="Tigo Pesa">Tigo Pesa (Lipa Namba: 8834102)</option>
                        <option value="Airtel Money">Airtel Money (Merchant: SAFOOD)</option>
                        <option value="Bank Transfer (CRDB / NMB)">
                          Bank Transfer (CRDB / NMB Moshi Branch)
                        </option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="trackTxRef">Transaction Reference / Receipt Code *</label>
                      <input
                        id="trackTxRef"
                        type="text"
                        required
                        placeholder="e.g. TZA83M91KP4"
                        value={transactionRef}
                        onChange={(e) => setTransactionRef(e.target.value)}
                      />
                    </div>

                    <div className="field full">
                      <label htmlFor="trackPayerPhone">Payer Phone Number or Account Name</label>
                      <input
                        id="trackPayerPhone"
                        type="text"
                        placeholder="+255 754 ..."
                        value={payerPhone}
                        onChange={(e) => setPayerPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-dark" style={{ marginTop: 18 }}>
                    <Send size={15} />
                    Submit Deposit for Verification
                  </button>
                </form>
              )}

              {depositMsg && matchedBooking.status === 'deposit_submitted' && (
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: 12,
                    background: 'var(--option-a-bg)',
                    color: 'var(--option-a-text)',
                    fontSize: '0.88rem',
                  }}
                >
                  {depositMsg}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
