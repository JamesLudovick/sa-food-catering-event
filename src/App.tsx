import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ServiceModal } from './components/ServiceModal';
import { BRAND, INITIAL_BOOKINGS } from './data/content';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { StaffPortalPage } from './pages/StaffPortalPage';
import { TrackBookingPage } from './pages/TrackBookingPage';
import {
  BookingRequest,
  BookingRoute,
  DepositPaymentInfo,
  PageRoute,
  QuotationDetails,
  ServiceItem,
} from './types';

const STORAGE_KEY = 'sa_food_catering_kilimanjaro_v2';
const STAFF_AUTH_KEY = 'sa_food_staff_auth_v1';

function loadBookings(): BookingRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_BOOKINGS;
    const parsed = JSON.parse(raw) as BookingRequest[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_BOOKINGS;
  } catch {
    return INITIAL_BOOKINGS;
  }
}

function getInitialRoute(): PageRoute {
  if (typeof window !== 'undefined' && window.location.hash === '#/staff') {
    return 'staff';
  }
  return 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [bookingRoute, setBookingRoute] = useState<BookingRoute>('quotation');
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(
    undefined
  );
  const [inspectedService, setInspectedService] = useState<ServiceItem | null>(null);
  const [trackedReference, setTrackedReference] = useState<string | undefined>(undefined);
  const [bookings, setBookings] = useState<BookingRequest[]>(loadBookings);
  const [isStaffAuthenticated, setIsStaffAuthenticated] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(STAFF_AUTH_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/staff') {
        setCurrentPage('staff');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'staff') {
      window.history.replaceState(null, '', '#/staff');
    } else if (window.location.hash === '#/staff') {
      window.history.replaceState(null, '', '#');
    }
  };

  const handleStartBooking = (route: BookingRoute, serviceId?: string) => {
    setBookingRoute(route);
    setPreselectedServiceId(serviceId);
    navigateTo('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitBooking = (newBooking: BookingRequest) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleTrackBooking = (reference: string) => {
    setTrackedReference(reference);
    navigateTo('track');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleIssueQuotation = (bookingId: string, quotation: QuotationDetails) => {
    setBookings((prev) =>
      prev.map((bk) =>
        bk.id === bookingId
          ? { ...bk, status: 'quotation_sent', quotation }
          : bk
      )
    );
  };

  const handleSubmitDeposit = (bookingId: string, payment: DepositPaymentInfo) => {
    setBookings((prev) =>
      prev.map((bk) =>
        bk.id === bookingId
          ? { ...bk, status: 'deposit_submitted', depositPayment: payment }
          : bk
      )
    );
  };

  const handleVerifyAndConfirm = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((bk) =>
        bk.id === bookingId
          ? {
              ...bk,
              status: 'confirmed',
              depositPayment: bk.depositPayment
                ? { ...bk.depositPayment, verifiedAt: new Date().toISOString() }
                : undefined,
            }
          : bk
      )
    );
  };

  const handleStaffLogin = () => {
    setIsStaffAuthenticated(true);
    try {
      window.sessionStorage.setItem(STAFF_AUTH_KEY, '1');
    } catch {
      // ignore
    }
  };

  const handleStaffLogout = () => {
    setIsStaffAuthenticated(false);
    try {
      window.sessionStorage.removeItem(STAFF_AUTH_KEY);
    } catch {
      // ignore
    }
    navigateTo('home');
  };

  const whatsappUrl = `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(
    'Hello SA Food Catering & Event (Moshi, Kilimanjaro)! I would like to enquire about an upcoming event.'
  )}`;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onStartBooking={handleStartBooking}
      />

      <main style={{ flex: 1 }}>
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onStartBooking={handleStartBooking}
            onInspectService={setInspectedService}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onStartBooking={handleStartBooking}
            onInspectService={setInspectedService}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onStartBooking={handleStartBooking} />
        )}

        {currentPage === 'booking' && (
          <BookingPage
            initialRoute={bookingRoute}
            initialServiceId={preselectedServiceId}
            onSubmitBooking={handleSubmitBooking}
            onTrackBooking={handleTrackBooking}
          />
        )}

        {currentPage === 'track' && (
          <TrackBookingPage
            bookings={bookings}
            initialReference={trackedReference}
            onSubmitDeposit={handleSubmitDeposit}
          />
        )}

        {currentPage === 'staff' && (
          <StaffPortalPage
            bookings={bookings}
            isAuthenticated={isStaffAuthenticated}
            onLoginSuccess={handleStaffLogin}
            onLogout={handleStaffLogout}
            onIssueQuotation={handleIssueQuotation}
            onVerifyAndConfirm={handleVerifyAndConfirm}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} onStartBooking={handleStartBooking} />

      {currentPage !== 'staff' && currentPage !== 'booking' && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-fab"
          aria-label="Chat with SA Food Catering & Event on WhatsApp"
        >
          <MessageCircle size={20} />
          <span>WhatsApp Us</span>
        </a>
      )}

      <ServiceModal
        service={inspectedService}
        onClose={() => setInspectedService(null)}
        onBook={handleStartBooking}
      />
    </div>
  );
}

export default App;
