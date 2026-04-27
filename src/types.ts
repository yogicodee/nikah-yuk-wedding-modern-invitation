export interface Invitation {
  id: string;
  ownerId: string;
  slug: string;
  groomName: string;
  brideName: string;
  weddingDate: string;
  weddingLocation: string;
  mapUrl?: string;
  story?: string;
  theme: string;
  musicUrl?: string;
  galleryImages?: string[];
  createdAt: string;
  updatedAt?: string;
}

export interface RSVP {
  id?: string;
  name: string;
  isAttending: boolean;
  guestCount: number;
  message?: string;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  createdAt: string;
}
