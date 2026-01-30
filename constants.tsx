
import { Project, ProjectStatus, ProjectType, StatItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'asghar-heights',
    name: 'Asghar Heights',
    location: 'Gulberg Greens, Islamabad',
    status: ProjectStatus.RUNNING,
    type: ProjectType.RESIDENTIAL,
    shortDescription: 'Modern luxury apartments with panoramic city views.',
    description: 'Asghar Heights redefined vertical living with state-of-the-art architecture, featuring smart home integration and sustainable building materials.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1000'
    ],
    plotSizes: ['1 Bed (650 sqft)', '2 Bed (1200 sqft)', '3 Bed (1850 sqft)'],
    paymentPlan: {
      title: 'Easy Installment Plan',
      description: '30% down payment, 36 monthly installments.',
      installments: 'Starting from PKR 45,000/month'
    },
    highlights: ['Rooftop Infinity Pool', '24/7 Smart Security', 'Designated Parking', 'Solar Power Backup']
  },
  {
    id: 'the-grand-avenue',
    name: 'The Grand Avenue',
    location: 'DHA Phase 6, Lahore',
    status: ProjectStatus.UPCOMING,
    type: ProjectType.COMMERCIAL,
    shortDescription: 'The ultimate business hub and luxury shopping destination.',
    description: 'Designed as a futuristic landmark, The Grand Avenue offers premium retail spaces and corporate offices in the heart of Lahore’s most prestigious district.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1000'
    ],
    plotSizes: ['Retail Shop (300 sqft)', 'Executive Office (800 sqft)', 'Corporate Floor (5000 sqft)'],
    highlights: ['High-speed Elevators', 'Glass Facade Design', 'Earthquake Resistant', 'Advanced Fire Safety']
  },
  {
    id: 'asghar-villas',
    name: 'Asghar Villas',
    location: 'Bahria Town, Rawalpindi',
    status: ProjectStatus.RUNNING,
    type: ProjectType.RESIDENTIAL,
    shortDescription: 'Exquisite signature villas for the elite lifestyle.',
    description: 'Each villa is a masterpiece of craftsmanship, combining traditional elegance with futuristic comfort for families seeking peace and luxury.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000'
    ],
    plotSizes: ['5 Marla', '10 Marla', '1 Kanal'],
    paymentPlan: {
      title: 'Construction-Linked Plan',
      description: 'Pay as the structure rises. Transparent and secure.',
      installments: '10 Quarterly Payments'
    },
    highlights: ['Gated Community', 'Landscape Gardens', 'Private Concierge', 'Smart Home Ready']
  }
];

export const STATS: StatItem[] = [
  { label: 'Years of Experience', value: '15', suffix: '+' },
  { label: 'Delivered Projects', value: '42', suffix: '' },
  { label: 'Ongoing Projects', value: '08', suffix: '' },
  { label: 'Trusted Clients', value: '2500', suffix: '+' }
];
