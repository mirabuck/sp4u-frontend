// User Types
export interface User {
  id: string;
  email: string;
  firstname?: string;
  lastname?: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

// Donation Types
export interface DonationIntent {
  id: string;
  amount: number;
  currency: string;
  donationType: DonationType;
  donorEmail?: string;
  donorName?: string;
  isAnonymous: boolean;
  message?: string;
  stripePaymentIntentId?: string;
  status: DonationStatus;
  createdAt: Date;
  updatedAt: Date;
}

export enum DonationType {
  ONE_TIME = 'ONE_TIME',
  MONTHLY = 'MONTHLY',
  MILES = 'MILES'
}

export enum DonationStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}

// Contact Types
export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  type?: ContactType;
}

export enum ContactType {
  GENERAL = 'GENERAL',
  VOLUNTEER = 'VOLUNTEER',
  PARTNERSHIP = 'PARTNERSHIP',
  MEDIA = 'MEDIA',
  HELP_REQUEST = 'HELP_REQUEST'
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Payment Types
export interface PaymentIntentRequest {
  amount: number;
  currency?: string;
  donationType: DonationType;
  donorEmail?: string;
  donorName?: string;
  isAnonymous?: boolean;
  message?: string;
}

export interface PaymentConfirmation {
  paymentIntentId: string;
  donationId?: string;
}

// Auth Types
export interface LoginInput {
  email: string;
  password: string;
}

export interface SignupInput {
  email: string;
  password: string;
  firstname?: string;
  lastname?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}