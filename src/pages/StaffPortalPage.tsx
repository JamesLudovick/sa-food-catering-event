import { FormEvent, useMemo, useState } from 'react';
import {
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  KeyRound,
  Lock,
  LogOut,
  Search,
} from 'lucide-react';
import { formatTzs, formatUsdApprox, SERVICES, STAFF_PASSCODE } from '../data/content';
import { BookingRequest, BookingStatus, QuotationDetails } from '../types';

interface StaffPortalPageProps {
  bookings: BookingRequest[];
  isAuthenticated: boolean;
  onLoginSuccess: () => void;
  onLogout: () => void;
  onIssueQuotation: (bookingId: string, quotation: QuotationDetails) => void;
  onVerifyAndConfirm: (bookingId: string) => void;
}

const STATUS_META: Record<BookingStatus, { label: string; stepIndex: number }> = {
  submitted: { label: 'Needs Quotation', stepIndex: 0 },
  quotation_sent: { label: 'Quotation Sent', stepIndex: 1 },
  deposit_submitted: { label: 'Verify Deposit', stepIndex: 2 },
  confirmed: { label: 'Confirmed', stepIndex: 3 },
};

export function StaffPortalPage({
  bookings,
  isAuthenticated,
  onLoginSuccess,
  onLogout,
  onIssueQuotation,
  onVerifyAndConfirm,
}: StaffPortalPageProps) {
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(bookings[0]?.id || '');

  const [quoteTotal, setQuoteTotal] = useState<string>(
    String(bookings[0]?.quotation?.totalTzs ?? bookings[0]?.indicativeEstimateTzs ?? '')
  );
  const [quoteDepositPct, setQuoteDepositPct] = useState<number>(
    bookings[0]?.quotation?.depositPercent ?? 30
  );
  const [quoteNotes, setQuoteNotes] = useState<string>(
    bookings[0]?.quotation?.notes ??
      'Customized quotation prepared based on guest count, menu plan, and Moshi / Kilimanjaro venue logistics.'
  );
  const [staffFeedback, setStaffFeedback] = useState<string | null>(null);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (passcode.trim().toUpperCase() === STAFF_PASSCODE) {
      setAuthError(null);
      setPasscode('');
      onLoginSuccess();
    } else {
      setAuthError('Incorrect staff passcode. Please try again.');
    }
  };

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
      const matchesQuery =
        !q ||
        b.reference.toLowerCase().includes(q) ||
        b.customer.fullName.toLowerCase().includes(q) ||
        b.event.venue.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, statusFilter, searchQuery]);

  const selectedBooking =
    bookings.find((b) => b.id === selectedId) ?? filteredBookings[0] ?? null;

  const selectBooking = (booking: BookingRequest) => {
    setSelectedId(booking.id);
    setStaffFeedback(null);
    setQuoteTotal(String(booking.quotation?.totalTzs ?? booking.indicativeEstimateTzs));
    setQuoteDepositPct(booking.quotation?.depositPercent ?? 30);
    setQuoteNotes(
      booking.quotation?.notes ??
        'Customized quotation prepared based on guest count, menu plan, and Moshi / Kilimanjaro venue logistics.'
    );
  };

  const getServiceTitle = (id: string) =>
    SERVICES.find((s) => s.id === id)?.title ?? id;

  const handleSendQuotation = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedBooking) return;
    const total = Math.max(100000, Number(quoteTotal) || selectedBooking.indicativeEstimateTzs);
    const depositAmount = Math.round((total * (quoteDepositPct / 100)) / 1000) * 1000;

    onIssueQuotation(selectedBooking.id, {
      totalTzs: total,
      depositPercent: quoteDepositPct,
      depositAmountTzs: depositAmount,
      notes:
        quoteNotes.trim() ||
        'Approved quotation ready for customer review and deposit confirmation.',
      issuedAt: new Date().toISOString(),
    });
    setStaffFeedback(
      `Approved quotation (${formatTzs(total)}) issued for ${selectedBooking.reference}.`
    );
  };

  if (!isAuthenticated) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 480 }}>
          <div className="form-card" style={{ padding: '38px 30px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'var(--bg-obsidian)',
                  color: 'var(--gold-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Lock size={26} />
              </div>
            </div>

            <span className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>
              Staff Only · Internal Management
            </span>
            <h1 className="serif-title" style={{ fontSize: '2rem', margin: '8px 0 8px' }}>
              SA Team Portal Sign In
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0 0 24px' }}>
              Restricted to SA Food Catering &amp; Event staff for reviewing incoming enquiries,
              approving quotations, and verifying deposit payments.
            </p>

            {authError && (
              <div
                role="alert"
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  background: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#991b1b',
                  fontSize: '0.86rem',
                  marginBottom: 16,
                }}
              >
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ textAlign: 'left', display: 'grid', gap: 14 }}>
              <div className="field">
                <label htmlFor="staffPasscode">Staff Access Passcode</label>
                <input
                  id="staffPasscode"
                  type="password"
                  required
                  placeholder="Enter staff passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-dark" style={{ width: '100%' }}>
                <KeyRound size={16} />
                Unlock Staff Dashboard
              </button>
            </form>

            <p style={{ marginTop: 20, marginBottom: 0, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Demo owner passcode: <strong>{STAFF_PASSCODE}</strong>
            </p>
          </div>
        </div>
      </section>
    );
  }

  const pendingQuotesCount = bookings.filter((b) => b.status === 'submitted').length;
  const pendingVerifyCount = bookings.filter((b) => b.status === 'deposit_submitted').length;
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const confirmedRevenueTzs = confirmedBookings.reduce(
    (sum, b) => sum + (b.quotation?.totalTzs ?? b.indicativeEstimateTzs),
    0
  );

  return (
    <>
      <section className="section section-dark" style={{ padding: '44px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <span className="eyebrow" style={{ color: 'var(--gold-light)' }}>
                <Briefcase size={14} />
                Staff Only · Moshi Operations Dashboard
              </span>
              <h1 className="serif-title" style={{ fontSize: '2.3rem', marginTop: 6, color: '#ffffff' }}>
                SA Food Catering &amp; Event — Admin Portal
              </h1>
            </div>
            <button type="button" className="btn btn-outline-light btn-sm" onClick={onLogout}>
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 36 }}>
        <div className="container">
          {/* Executive KPIs */}
          <div className="kpi-grid">
            <div className="kpi-card">
              <div className="kpi-label">Total Enquiries</div>
              <div className="kpi-value">{bookings.length}</div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Needs Quotation</div>
              <div className="kpi-value" style={{ color: 'var(--status-amber-text)' }}>
                {pendingQuotesCount}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Deposits To Verify</div>
              <div className="kpi-value" style={{ color: '#6b21a8' }}>
                {pendingVerifyCount}
              </div>
            </div>
            <div className="kpi-card">
              <div className="kpi-label">Confirmed Revenue</div>
              <div className="kpi-value" style={{ color: 'var(--option-a-text)', fontSize: '1.5rem' }}>
                {formatTzs(confirmedRevenueTzs)}
              </div>
            </div>
          </div>

          {/* Status Filters */}
          <div className="filter-bar" role="tablist" aria-label="Filter bookings by status">
            {(
              [
                ['all', `All (${bookings.length})`],
                ['submitted', `Needs Quotation (${pendingQuotesCount})`],
                ['quotation_sent', 'Quotation Sent'],
                ['deposit_submitted', `Verify Deposit (${pendingVerifyCount})`],
                ['confirmed', `Confirmed (${confirmedBookings.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={statusFilter === key}
                className={`filter-chip ${statusFilter === key ? 'active' : ''}`}
                onClick={() => setStatusFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(280px, 0.85fr) minmax(0, 1.55fr)',
              gap: 28,
              alignItems: 'start',
            }}
            className="booking-layout"
          >
            {/* Queue */}
            <div className="form-card" style={{ padding: 20 }}>
              <div style={{ position: 'relative', marginBottom: 14 }}>
                <Search
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 13,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--text-muted)',
                  }}
                />
                <input
                  type="text"
                  aria-label="Search staff bookings"
                  placeholder="Search client, venue, or reference..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px 10px 38px',
                    borderRadius: 10,
                    border: '1.5px solid var(--border-subtle)',
                    fontSize: '0.88rem',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                {filteredBookings.length === 0 && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', textAlign: 'center', padding: '18px 0' }}>
                    No bookings in this view.
                  </p>
                )}

                {filteredBookings.map((bk) => {
                  const isSelected = selectedBooking?.id === bk.id;
                  return (
                    <button
                      key={bk.id}
                      type="button"
                      onClick={() => selectBooking(bk)}
                      style={{
                        textAlign: 'left',
                        padding: 14,
                        borderRadius: 14,
                        border: isSelected
                          ? '1.5px solid var(--gold)'
                          : '1px solid var(--border-subtle)',
                        background: isSelected ? 'var(--gold-soft)' : 'var(--bg-canvas)',
                        cursor: 'pointer',
                        display: 'grid',
                        gap: 5,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                        <strong style={{ fontSize: '0.9rem' }}>{bk.reference}</strong>
                        <span
                          className={`status-pill status-${bk.status}`}
                          style={{ fontSize: '0.7rem', padding: '3px 9px' }}
                        >
                          {STATUS_META[bk.status].label}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                        {bk.customer.fullName}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {getServiceTitle(bk.event.primaryServiceId)} · {bk.event.guestCount} guests
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {bk.event.eventDate} · {bk.event.venue}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detail & Staff Controls */}
            {selectedBooking ? (
              <div className="form-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 8 }}>
                  <span
                    className={`route-pill ${
                      selectedBooking.route === 'deposit' ? 'option-b' : 'option-a'
                    }`}
                    style={{ marginBottom: 0 }}
                  >
                    {selectedBooking.route === 'deposit'
                      ? 'Option B · Deposit Route'
                      : 'Option A · Quotation Route'}
                  </span>
                  <span className={`status-pill status-${selectedBooking.status}`}>
                    {STATUS_META[selectedBooking.status].label}
                  </span>
                </div>

                <h2 className="serif-title" style={{ fontSize: '1.95rem', marginBottom: 14 }}>
                  {selectedBooking.reference} — {selectedBooking.customer.fullName}
                </h2>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: 14,
                    padding: 16,
                    background: 'var(--bg-canvas)',
                    borderRadius: 14,
                    border: '1px solid var(--border-subtle)',
                    marginBottom: 20,
                    fontSize: '0.88rem',
                  }}
                >
                  <div>
                    <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Phone &amp; Preference
                    </span>
                    <strong>
                      {selectedBooking.customer.phone} ({selectedBooking.customer.preferredContact})
                    </strong>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Email
                    </span>
                    <strong>{selectedBooking.customer.email}</strong>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Event &amp; Guests
                    </span>
                    <strong>
                      {getServiceTitle(selectedBooking.event.primaryServiceId)} ({selectedBooking.event.guestCount})
                    </strong>
                  </div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      Date &amp; Venue
                    </span>
                    <strong>
                      {selectedBooking.event.eventDate} · {selectedBooking.event.venue}
                    </strong>
                  </div>
                </div>

                {selectedBooking.event.specialRequirements && (
                  <div style={{ marginBottom: 20, fontSize: '0.9rem' }}>
                    <strong style={{ display: 'block', marginBottom: 4 }}>Client Notes</strong>
                    <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                      {selectedBooking.event.specialRequirements}
                    </p>
                  </div>
                )}

                {staffFeedback && (
                  <div
                    style={{
                      padding: '11px 15px',
                      borderRadius: 10,
                      background: 'var(--option-a-bg)',
                      color: 'var(--option-a-text)',
                      fontSize: '0.88rem',
                      marginBottom: 18,
                    }}
                  >
                    {staffFeedback}
                  </div>
                )}

                {(selectedBooking.status === 'submitted' ||
                  selectedBooking.status === 'quotation_sent') && (
                  <form
                    onSubmit={handleSendQuotation}
                    style={{
                      padding: 20,
                      borderRadius: 14,
                      background: 'var(--bg-canvas)',
                      border: '1.5px solid var(--border-strong)',
                    }}
                  >
                    <h3 className="serif-title" style={{ fontSize: '1.45rem', marginBottom: 6 }}>
                      Prepare &amp; Approve Client Quotation
                    </h3>
                    <p style={{ margin: '0 0 16px', fontSize: '0.87rem', color: 'var(--text-secondary)' }}>
                      Indicative auto-estimate:{' '}
                      <strong>
                        {formatTzs(selectedBooking.indicativeEstimateTzs)} (
                        {formatUsdApprox(selectedBooking.indicativeEstimateTzs)})
                      </strong>
                    </p>
                    <div className="field-grid">
                      <div className="field">
                        <label htmlFor="staffQuoteTotal">Final Quotation Total (TZS)</label>
                        <input
                          id="staffQuoteTotal"
                          type="number"
                          step={10000}
                          min={100000}
                          value={quoteTotal}
                          onChange={(e) => setQuoteTotal(e.target.value)}
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="staffQuotePct">Agreed Deposit (%)</label>
                        <select
                          id="staffQuotePct"
                          value={quoteDepositPct}
                          onChange={(e) => setQuoteDepositPct(Number(e.target.value))}
                        >
                          <option value={25}>25% Deposit</option>
                          <option value={30}>30% Deposit (Standard)</option>
                          <option value={40}>40% Deposit</option>
                          <option value={50}>50% Deposit (Large Events)</option>
                        </select>
                      </div>
                      <div className="field full">
                        <label htmlFor="staffQuoteNotes">Quotation Inclusions &amp; Terms</label>
                        <textarea
                          id="staffQuoteNotes"
                          value={quoteNotes}
                          onChange={(e) => setQuoteNotes(e.target.value)}
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ marginTop: 16 }}>
                      <FileCheck2 size={16} />
                      {selectedBooking.status === 'quotation_sent'
                        ? 'Update Approved Quotation'
                        : 'Approve & Send Quotation'}
                    </button>
                  </form>
                )}

                {selectedBooking.status === 'deposit_submitted' && selectedBooking.depositPayment && (
                  <div
                    style={{
                      padding: 20,
                      borderRadius: 14,
                      background: '#f8f5ff',
                      border: '1.5px solid #d8b4fe',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#6b21a8', marginBottom: 10 }}>
                      <Clock size={18} />
                      Customer Deposit Awaiting Verification
                    </div>
                    <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      Verify that{' '}
                      <strong>{formatTzs(selectedBooking.depositPayment.amountPaidTzs)}</strong> via{' '}
                      <strong>{selectedBooking.depositPayment.method}</strong> (Ref:{' '}
                      <strong>{selectedBooking.depositPayment.transactionRef}</strong>) has arrived,
                      then accept and confirm this event.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        onVerifyAndConfirm(selectedBooking.id);
                        setStaffFeedback(
                          `Payment verified! Booking ${selectedBooking.reference} is now CONFIRMED.`
                        );
                      }}
                    >
                      <CheckCircle2 size={17} />
                      Verify Payment &amp; Confirm Booking
                    </button>
                  </div>
                )}

                {selectedBooking.status === 'confirmed' && (
                  <div
                    style={{
                      padding: 18,
                      borderRadius: 14,
                      background: 'var(--option-a-bg)',
                      border: '1px solid var(--option-a-border)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      color: 'var(--option-a-text)',
                      fontWeight: 600,
                    }}
                  >
                    <BadgeCheck size={20} />
                    Verified &amp; Confirmed — Deposit Ref:{' '}
                    {selectedBooking.depositPayment?.transactionRef ?? 'Recorded'} (
                    {formatTzs(
                      selectedBooking.quotation?.totalTzs ??
                        selectedBooking.indicativeEstimateTzs
                    )}
                    )
                  </div>
                )}
              </div>
            ) : (
              <div className="form-card" style={{ textAlign: 'center', padding: 40 }}>
                <p style={{ color: 'var(--text-muted)' }}>Select an enquiry on the left to manage.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
