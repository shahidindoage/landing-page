export interface Persona {
  id: string;
  name: string;
  movieReference: string; // e.g. "Inspired by Mad Men"
  title: string;
  quote: string;
  description: string;
  image: string;
  color: string; // Tailwind color class helper
  gradient: string;
  iconName: 'briefcase' | 'coffee' | 'camera' | 'zap';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: 'trending-up' | 'users' | 'search' | 'pen-tool';
}

export interface AdRequest {
  productName: string;
  targetAudience: string;
  personaId: string;
}

export interface AdResponse {
  content: string;
  personaId: string;
}