
export enum ProjectStatus {
  RUNNING = 'Running',
  UPCOMING = 'Upcoming',
  COMPLETED = 'Completed'
}

export enum ProjectType {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  MIXED = 'Mixed-Use'
}

export interface PaymentPlan {
  title: string;
  description: string;
  installments: string;
}

export interface Project {
  id: string;
  name: string;
  location: string;
  status: ProjectStatus;
  type: ProjectType;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  plotSizes: string[];
  paymentPlan?: PaymentPlan;
  highlights: string[];
}

export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
}
