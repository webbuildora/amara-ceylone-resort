export interface Room {
  id: string;
  name: string;
  category: 'suite' | 'villa' | 'residence';
  sqft: number;
  capacityAdults: number;
  capacityChildren: number;
  bedType: string;
  pricePerNight: number; // in USD base
  rating: number;
  images: string[];
  description: string;
  longDescription: string;
  amenities: string[];
  features: string[];
}

export interface Service {
  id: string;
  iconName: string;
  title: string;
  description: string;
  detailedDescription: string;
  badge?: string;
  imageUrl: string;
}

export interface PremiumFeature {
  id: string;
  iconName: string;
  title: string;
  description: string;
}

export interface Offer {
  id: string;
  title: string;
  discount: string;
  tag: string;
  description: string;
  imageUrl: string;
  promoCode: string;
  expiryHours: number; // for dynamic visual count-down
}

export interface Testimonial {
  id: string;
  author: string;
  country: string;
  flagCode: string; // ISO 2-letter
  rating: number;
  text: string;
  stayDate: string;
  avatarUrl: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'rooms' | 'dining' | 'pool' | 'events';
  title: string;
  description: string;
}

export interface BookingDetails {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomType: string;
  extraRequests: string;
  fullName: string;
  email: string;
  phone: string;
  hasBreakfast: boolean;
  airportPickup: boolean;
}

export interface Currency {
  code: string;
  symbol: string;
  label: string;
  rateToUsd: number;
}

export interface Language {
  code: string;
  label: string;
  flag: string;
}
