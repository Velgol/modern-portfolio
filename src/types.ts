export interface StatItem {
  id: string;
  value: string;
  label: string;
  suffix?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  category: "residential" | "commercial" | "kitchen" | "living";
  image: string;
  beforeImage?: string;
  description: string;
  details: {
    area: string;
    duration: string;
    style: string;
  };
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  project: string;
  comment: string;
  rating: number;
  image: string;
}

export interface ProcessItem {
  id: string;
  step: string;
  title: string;
  description: string;
  duration: string;
}
