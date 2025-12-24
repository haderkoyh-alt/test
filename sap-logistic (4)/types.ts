import { LucideIcon } from 'lucide-react';

export interface Material {
  id: string;
  name: string;
  subTypes?: string[];
  description: string;
  imageUrl: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FaqItem {
  question: string;
  answer: string;
}
