export type PageRoute = 'home' | 'services' | 'about' | 'booking' | 'track' | 'staff';

export type BookingRoute = 'quotation' | 'deposit';

export type BookingStatus =
  | 'submitted'
  | 'quotation_sent'
  | 'deposit_submitted'
  | 'confirmed';

export type PaymentMethod =
  | 'M-Pesa'
  | 'Tigo Pesa'
  | 'Airtel Money'
  | 'Bank Transfer (CRDB / NMB)';

export interface ServiceItem {
  id: string;
  number: number;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  category: 'Catering' | 'Celebrations' | 'Corporate & Outdoor' | 'Rentals & Styling';
  image: string;
  inclusions: string[];
  baseRateTzs: number;
  perGuestRateTzs: number;
  typicalGuests: string;
}

export interface EquipmentAddon {
  id: string;
  label: string;
  description: string;
  priceTzs: number;
}

export interface SignatureMenu {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  dishes: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  eventType: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface QuotationDetails {
  totalTzs: number;
  depositPercent: number;
  depositAmountTzs: number;
  notes: string;
  issuedAt: string;
}

export interface DepositPaymentInfo {
  method: PaymentMethod;
  transactionRef: string;
  amountPaidTzs: number;
  payerPhoneOrAccount: string;
  submittedAt: string;
  verifiedAt?: string;
}

export interface BookingRequest {
  id: string;
  reference: string;
  route: BookingRoute;
  status: BookingStatus;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    organization: string;
    preferredContact: 'WhatsApp' | 'Phone Call' | 'Email';
  };
  event: {
    primaryServiceId: string;
    additionalServiceIds: string[];
    eventDate: string;
    eventTime: string;
    guestCount: number;
    venue: string;
    addons: string[];
    specialRequirements: string;
  };
  indicativeEstimateTzs: number;
  quotation?: QuotationDetails;
  depositPayment?: DepositPaymentInfo;
}
