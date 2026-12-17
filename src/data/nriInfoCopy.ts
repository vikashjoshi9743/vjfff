import { Language } from '../context/LanguageContext';

export interface NriInfoCopy {
  badge: string;
  timingLabel: string;
  timingValue: string;
  callLabel: string;
  callValue: string;
  paymentLabel: string;
  paymentValue: string;
  regions: string;
}

export const NRI_INFO_COPY: Record<Language, NriInfoCopy> = {
  en: {
    badge: 'India · Punjab · Worldwide NRI Support',
    timingLabel: 'Consultation Hours',
    timingValue: '8:00 AM – 10:00 PM IST (India Time)',
    callLabel: 'Worldwide Calling',
    callValue: 'WhatsApp Audio & Video Call (No ISD Charges)',
    paymentLabel: 'Payment Options',
    paymentValue: 'UPI / GPay / Bank Transfer (India) · Wise / Remitly / Intl. Transfer (NRI)',
    regions: 'Serving India, Punjab, Canada, UK, USA, Australia & Dubai',
  },
  hi: {
    badge: 'भारत · पंजाब · विदेश (NRI) सहायता',
    timingLabel: 'परामर्श समय',
    timingValue: '8:00 AM – 10:00 PM IST (भारतीय समय)',
    callLabel: 'विदेश से कॉल सुविधा',
    callValue: 'WhatsApp ऑडियो / वीडियो कॉल (बिना ISD शुल्क)',
    paymentLabel: 'भुगतान माध्यम',
    paymentValue: 'UPI / GPay / बैंक ट्रांसफर (भारत) · Wise / Remitly / इंटरनेशनल ट्रांसफर (NRI)',
    regions: 'भारत, पंजाब, कनाडा, यूके, यूएसए, ऑस्ट्रेलिया एवं दुबई में सेवा उपलब्ध',
  },
  pa: {
    badge: 'ਭਾਰਤ · ਪੰਜਾਬ · ਵਿਦੇਸ਼ (NRI) ਸਹਾਇਤਾ',
    timingLabel: 'ਸਲਾਹ ਸਮਾਂ',
    timingValue: '8:00 AM – 10:00 PM IST (ਭਾਰਤੀ ਸਮਾਂ)',
    callLabel: 'ਵਿਦੇਸ਼ ਤੋਂ ਕਾਲ ਸਹੂਲਤ',
    callValue: 'WhatsApp ਆਡੀਓ / ਵੀਡੀਓ ਕਾਲ (ਬਿਨਾਂ ISD ਖਰਚ)',
    paymentLabel: 'ਭੁਗਤਾਨ ਵਿਕਲਪ',
    paymentValue: 'UPI / GPay / ਬੈਂਕ ਟ੍ਰਾਂਸਫਰ (ਭਾਰਤ) · Wise / Remitly / ਇੰਟਰਨੈਸ਼ਨਲ ਟ੍ਰਾਂਸਫਰ (NRI)',
    regions: 'ਭਾਰਤ, ਪੰਜਾਬ, ਕੈਨੇਡਾ, ਯੂਕੇ, ਯੂਐਸਏ, ਆਸਟ੍ਰੇਲੀਆ ਅਤੇ ਦੁਬਈ ਵਿੱਚ ਸੇਵਾ',
  },
};
