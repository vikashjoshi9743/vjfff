// Credentials & Certificates Verification Slots
// Authentic certificates, degree scans, and recognition photos will be uploaded here once verified.

export interface HonourMedalItem {
  id: string;
  type: 'certificate' | 'portrait';
  titleHi: string;
  titleEn: string;
  badge: string;
  description: string;
  descriptionEn: string;
  statusLabel: string;
  statusLabelEn: string;
  photoUrl?: string | null;
  photoAlt?: string;
}

export const HONOURS_DATA: HonourMedalItem[] = [
  {
    id: 'academic-credentials-slot',
    type: 'certificate',
    titleHi: 'शैक्षणिक एवं शास्त्रीय प्रमाणपत्र (Verification Pending)',
    titleEn: 'Academic & Scriptural Credentials (Verification Pending)',
    badge: 'VERIFICATION PENDING',
    description: 'संस्कृत एवं वैदिक ज्योतिष से संबंधित मूल प्रमाणपत्रों की सत्यापित प्रति यहाँ अपलोड के लिए आरक्षित है।',
    descriptionEn: 'Reserved slot for uploading verified scans of original academic certificates and scriptural credentials.',
    statusLabel: 'सत्यापन लंबित · मूल प्रति अपलोड प्रतीक्षित',
    statusLabelEn: 'Verification Pending · Upload Slot Ready',
    photoUrl: null,
    photoAlt: 'Certificate verification upload placeholder',
  },
  {
    id: 'practice-portrait-slot',
    type: 'portrait',
    titleHi: 'वास्तविक फोटोग्राफ एवं परिचय अभिलेख (Verification Pending)',
    titleEn: 'Authentic Photograph & Practice Record (Verification Pending)',
    badge: 'AUTHENTIC PHOTO SLOT',
    description: 'हरिद्वार आश्रम व परामर्श कक्ष के वास्तविक फोटोग्राफ और पहचान अभिलेख अपलोड करने हेतु सुरक्षित स्थान।',
    descriptionEn: 'Prepared upload slot for verified in-person photographs of Pandit Sarwan Ji and the Haridwar consultation space.',
    statusLabel: 'सत्यापन लंबित · वास्तविक फोटो प्रतीक्षित',
    statusLabelEn: 'Verification Pending · Authentic Photo Slot',
    photoUrl: null,
    photoAlt: 'Authentic photograph upload placeholder',
  },
];
