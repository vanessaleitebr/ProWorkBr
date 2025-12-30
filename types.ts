
export enum UserType {
  CLIENT = 'CLIENT',
  PROFESSIONAL = 'PROFESSIONAL',
  ADMIN = 'ADMIN'
}

export enum EntityType {
  PF = 'PF',
  PJ = 'PJ'
}

export type PaymentMethod = 'PIX' | 'CREDIT_CARD';

export interface PaymentDetails {
  method: PaymentMethod;
  cardHolder?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  pixKey?: string;
}

export interface Review {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  type: UserType;
  password?: string;
  isVerified?: boolean;
}

export interface Professional extends User {
  profession: string;
  category: string;
  username: string;
  whatsapp: string;
  entityType: EntityType;
  taxId: string;
  bio: string;
  rating: number;
  reviewCount: number;
  referralsCount: number;
  hiresCount: number;
  isPaid: boolean;
  referrals: string[];
  reviews?: Review[];
  paymentDetails?: PaymentDetails;
}

export interface Hire {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  proId: string;
  proName: string;
  proCategory: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED';
  date: string;
  hasRated: boolean;
  hasReferred: boolean;
  confirmedByClient: boolean;
  confirmedByPro: boolean;
}
