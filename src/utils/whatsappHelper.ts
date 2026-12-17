import { ConsultationSubmission } from '../types';

export const PANDIT_WHATSAPP_NUMBER = '7986877465';
export const PANDIT_WHATSAPP_BASE_URL = 'https://wa.me/917986877465';

export const TOPIC_LABEL_MAP: Record<string, string> = {
  'love-relationship': 'Love & Relationship (प्रेम एवं संबंध)',
  'marriage': 'Marriage & Kundli Milan (विवाह एवं कुंडली मिलान)',
  'marriage-life': 'Marriage & Kundli Milan (विवाह एवं कुंडली मिलान)',
  'career': 'Career & Job (करियर एवं नौकरी)',
  'career-job': 'Career & Job (करियर एवं नौकरी)',
  'business': 'Business & Finance (व्यापार एवं धन)',
  'business-finance': 'Business & Finance (व्यापार एवं धन)',
  'kundli-analysis': 'Kundli Analysis (कुंडली विश्लेषण)',
  'kundli-grah-dosh': 'Kundli Analysis (कुंडली विश्लेषण)',
  'home-vastu': 'Vastu Consultation (वास्तु परामर्श)',
  'vastu-consultation': 'Vastu Consultation (वास्तु परामर्श)',
  'child-guidance': 'Child & Family Guidance (संतान एवं पारिवारिक मार्गदर्शन)',
  'foreign-travel': 'Foreign Travel & Visa (विदेश यात्रा एवं वीजा)',
  'other': 'Other Personal Inquiry (अन्य व्यक्तिगत प्रश्न)',
};

export function getTopicDisplay(topicIdOrName?: string): string {
  if (!topicIdOrName) return 'General Vedic Consultation (सामान्य ज्योतिषीय परामर्श)';
  return TOPIC_LABEL_MAP[topicIdOrName] || topicIdOrName;
}

/**
 * Builds the structured pre-filled WhatsApp enquiry message for Pandit Sarwan Ji.
 */
export function generateWhatsAppMessage(data: {
  name: string;
  dateOfBirth: string;
  birthTime: string;
  birthTimeUnknown?: boolean;
  birthPlace: string;
  country?: string;
  consultationTopic: string;
  question: string;
  preferredContactMethod?: string;
  whatsapp?: string;
  email?: string;
}): string {
  const sections: string[] = [];

  sections.push('🙏 ॐ नमः शिवाय 🙏\n\nNew Consultation Enquiry — Love Astro Guide\n\n━━━━━━━━━━━━━━━━');

  if (data.name?.trim()) {
    sections.push(`👤 Full Name:\n${data.name.trim()}`);
  }

  if (data.dateOfBirth?.trim()) {
    sections.push(`📅 Date of Birth:\n${data.dateOfBirth.trim()}`);
  }

  if (data.birthTimeUnknown) {
    sections.push('⏰ Time of Birth:\nUnknown / Not Exact (Prashna & Chart Assessment)');
  } else if (data.birthTime?.trim()) {
    sections.push(`⏰ Time of Birth:\n${data.birthTime.trim()}`);
  }

  const placeParts = [data.birthPlace?.trim(), data.country?.trim()].filter(Boolean);
  if (placeParts.length > 0) {
    sections.push(`📍 Birth Place & Country:\n${placeParts.join(', ')}`);
  }

  const topicText = getTopicDisplay(data.consultationTopic);
  if (topicText?.trim()) {
    sections.push(`🔮 Consultation Category:\n${topicText.trim()}`);
  }

  if (data.question?.trim()) {
    sections.push(`📝 Question / Concern:\n${data.question.trim()}`);
  }

  if (data.preferredContactMethod?.trim()) {
    sections.push(`💬 Preferred Contact Method:\n${data.preferredContactMethod.trim()}`);
  }

  const cleanPhone = (data.whatsapp || '').trim();
  if (cleanPhone) {
    sections.push(`📱 WhatsApp / Phone:\n${cleanPhone}`);
  }

  const cleanEmail = (data.email || '').trim();
  if (cleanEmail) {
    sections.push(`📧 Email:\n${cleanEmail}`);
  }

  sections.push(
    '━━━━━━━━━━━━━━━━\nConsultation fees and availability will be shared after your enquiry.\n\nPANDIT SARWAN JI · Haridwar'
  );

  return sections.join('\n\n');
}

/**
 * Generates the full WhatsApp URL with URL-encoded pre-filled text.
 */
export function buildWhatsAppUrl(messageText: string): string {
  const encoded = encodeURIComponent(messageText);
  return `${PANDIT_WHATSAPP_BASE_URL}?text=${encoded}`;
}
