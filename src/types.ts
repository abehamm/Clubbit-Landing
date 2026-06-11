export interface Integration {
  id: string;
  name: string;
  icon: string;
  color: string;
  connected: boolean;
  type: 'drive' | 'discord' | 'calendar' | 'email' | 'notes';
}

export interface DemoQuery {
  id: string;
  question: string;
  summary: string;
  citations: {
    source: string;
    type: 'drive' | 'discord' | 'calendar' | 'email';
    title: string;
    snippet: string;
    time: string;
  }[];
}

export interface FeatureBlock {
  title: string;
  outcome: string;
  description: string;
  badge: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  org: string;
  avatarSeed: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
