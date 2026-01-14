
export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  OFFICE_ADMIN = 'OFFICE_ADMIN',
  DISTRICT_COORDINATOR = 'DISTRICT_COORDINATOR',
  MEMBER = 'MEMBER',
  PUBLIC = 'PUBLIC'
}

export enum BusinessType {
  MANUFACTURER = 'MANUFACTURER',
  DEALER = 'DEALER',
  DISTRIBUTOR = 'DISTRIBUTOR',
  SERVICE_PROVIDER = 'SERVICE_PROVIDER',
  CALIBRATION_EXPERT = 'CALIBRATION_EXPERT'
}

export enum MembershipStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  EXPIRING_SOON = 'EXPIRING_SOON',
  EXPIRED = 'EXPIRED',
  SUSPENDED = 'SUSPENDED'
}

export interface Member {
  id: string;
  businessName: string;
  ownerName: string;
  mobile: string;
  email: string;
  district: string;
  type: BusinessType;
  status: MembershipStatus;
  expiryDate: string;
  membershipId: string;
  gst?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  type: 'Meeting' | 'Exhibition' | 'Training' | 'Webinar';
  location: string;
  description: string;
  image?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  priority: boolean;
  date: string;
}
