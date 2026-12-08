import { asset } from '@/lib/utils';

/** Personal details used across the site. Update here to change them everywhere. */
export const PROFILE = {
  name: 'Juan Daniel Ramirez',
  headline: 'Full-Stack AI Builder · Web Apps & Multi-Agent AI',
  subheadline: 'Rapid Prototyping · Python & TypeScript',
  location: 'Texas, United States · Remote',
  email: 'juandanielramirezjr1@gmail.com',
  phoneDisplay: '+1 (682) 247-0247',
  phoneE164: '+16822470247',
  linkedinUrl: 'https://www.linkedin.com/in/juanramirezai',
  resumeUrl: asset('resume/Juan_Daniel_Ramirez_Resume.pdf'),
  photoUrl: asset('profile.jpg'),
} as const;
