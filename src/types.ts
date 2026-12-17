export interface ServiceItem {
  id: string;
  number: string;
  icon: string;
  label: string;
  category?: string;
  imageUrl: string;
  imageAlt: string;
  title: string;
  titleEn: string;
  description: string;
  features: string[];
}

export interface ServiceTopicPoint {
  icon?: string;
  title: string;
  description: string;
}

export interface ServiceDetailData {
  slug: string;
  number: string;
  title: string;
  titleEn: string;
  category: string;
  heroDescription: string;
  imageUrl: string;
  imageAlt: string;
  aboutText: string;
  aboutHighlights?: string[];
  topics: ServiceTopicPoint[];
  whoShouldConsider: string[];
  infoRequired: string[];
  relatedSlugs: string[];
  faqs?: { question: string; answer: string }[];
  relatedBlogSlugs?: string[];
  disclaimer?: string;
}

export interface VideoItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  visualDesc: string;
  videoUrl?: string;
  thumbnailUrl: string;
  duration: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
  iconName: string;
}

export interface TrustStatItem {
  title: string;
  subtitle: string;
  highlight: string;
  iconName: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  tag: string;
  iconName: string;
}

export interface InstagramPost {
  id: string;
  topic: string;
  title: string;
  snippet: string;
  tag: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ConsultationFormData {
  name: string;
  fullName?: string;
  gender: string;
  dateOfBirth: string;
  dob?: string;
  birthTime: string;
  tob?: string;
  birthTimeUnknown?: boolean;
  isTobApprox: boolean;
  birthPlace: string;
  pob?: string;
  country?: string;
  whatsapp: string;
  email: string;
  consultationTopic: string;
  topic?: string;
  question: string;
  contactPreference: string;
  contactModes?: string[];
  preferredLanguage: string;
}

export interface ConsultationSubmission {
  name?: string;
  fullName?: string;
  gender?: string;
  dateOfBirth?: string;
  dob?: string;
  birthTime?: string;
  tob?: string;
  birthTimeUnknown?: boolean;
  isTobApprox?: boolean;
  birthPlace?: string;
  pob?: string;
  country?: string;
  whatsapp?: string;
  mobileNumber?: string;
  email?: string;
  question?: string;
  consultationTopic?: string;
  topic?: string;
  shareKundliInfo?: 'Yes' | 'No';
  contactPreference?: string;
  contactModes?: string[];
  preferredLanguage?: string;
  submittedAt: string;
  whatsappUrl?: string;
  messageText?: string;
}

