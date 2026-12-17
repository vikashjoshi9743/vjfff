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

export interface ServicesPageCopy {
  breadcrumb: string;
  trust1: string;
  trust2: string;
  trust3: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerDesc: string;
  featuredBadge: string;
  featuredHeading: string;
  askBtn: string;
  catalogBadge: string;
  catalogHeading: string;
  catalogDesc: string;
  searchPlaceholder: string;
  allCategoriesBtn: string;
  consultCatBtn: string;
  readMoreBtn: string;
  bookNowBtn: string;
  topicsHeading: string;
  topicsSub: string;
  showingLabel: string;
  noResultsTitle: string;
  noResultsReset: string;
  viewDetailsBtn: string;
  customHeading: string;
  customDesc: string;
  customBtn: string;
  waBtn: string;
  stepsBadge: string;
  stepsHeading: string;
  stepsDesc: string;
  steps: { title: string; desc: string }[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  ctaBadge: string;
  ctaHeading: string;
  ctaDesc: string;
  ctaFormBtn: string;
  ctaWaBtn: string;
  disclaimer: string;
}

export const SERVICES_PAGE_COPY: Record<Language, ServicesPageCopy> = {
  en: {
    breadcrumb: 'Services',
    trust1: 'Personal Attention',
    trust2: 'Confidential Enquiry',
    trust3: '30+ Years Experience',
    bannerTitle: 'Vedic Astrology Services',
    bannerSubtitle: 'Complete Guidance for Love, Marriage, Career, Business & Vastu',
    bannerDesc: 'Explore 20+ traditional consultation topics guided by Pandit Sarwan Ji (Haridwar) with calm, practical Vedic remedies.',
    featuredBadge: 'FEATURED CONSULTATION TOPICS',
    featuredHeading: 'Most Requested Consultation Areas',
    askBtn: 'Ask on This Topic',
    catalogBadge: 'Main Astrology Categories • Full Catalog',
    catalogHeading: 'All Astrology Consultation Categories',
    catalogDesc: 'Choose the right consultation for your life area. Every reading is personally studied by Pandit Sarwan Ji (Haridwar).',
    searchPlaceholder: 'Search service (e.g., love marriage, visa, career, vastu)...',
    allCategoriesBtn: 'All Categories',
    consultCatBtn: 'Book in This Category',
    readMoreBtn: 'Read Details',
    bookNowBtn: 'Book Now',
    topicsHeading: 'Guidance Across 20 Topics',
    topicsSub: '20 Consultation Topics • Available Areas',
    showingLabel: 'Showing services:',
    noResultsTitle: 'No matching service found',
    noResultsReset: 'Reset Filters',
    viewDetailsBtn: 'Read Details',
    customHeading: 'Don’t See Your Question Listed?',
    customDesc: 'No problem. Share your concern directly and start a private consultation tailored to your situation.',
    customBtn: 'Share Your Question →',
    waBtn: 'Ask on WhatsApp',
    stepsBadge: 'HOW IT WORKS',
    stepsHeading: 'Consultation Process (6 Simple Steps)',
    stepsDesc: 'Receive authentic Janam Kundli guidance from anywhere in India, Punjab, or abroad. Consultation fees and availability will be shared after your enquiry.',
    steps: [
      { title: 'Select Category', desc: 'Choose love, marriage, career, business, Kundli, or Vastu guidance.' },
      { title: 'Enter Birth Details', desc: 'Provide date, time (or unknown), place, country, and your question.' },
      { title: 'Confirm on WhatsApp', desc: 'Review your prepared message and send it via WhatsApp.' },
      { title: 'Fees & Availability', desc: 'Consultation fees and availability will be shared after your enquiry.' },
      { title: '1-on-1 Session', desc: 'Speak personally with Pandit Ji via call or WhatsApp.' },
      { title: 'Chart Guidance', desc: 'Receive chart insights and calm, sattvic Vedic remedies.' },
    ],
    faqHeading: 'Frequently Asked Questions (FAQs)',
    faqs: [
      {
        q: 'What details are needed for a consultation?',
        a: 'Your name, date of birth, time of birth, and place of birth. If exact birth time is unknown, Pandit Ji can also guide through Prashna Kundli.',
      },
      {
        q: 'Is my consultation kept confidential?',
        a: 'Yes, strict privacy is maintained. Your chart and conversation remain confidential between you and Pandit Sarwan Ji.',
      },
      {
        q: 'Which languages are available for consultation?',
        a: 'Consultations are available comfortably in Hindi, Punjabi, and English via phone or WhatsApp call.',
      },
      {
        q: 'Can NRIs from Canada, UK, USA, Australia or Dubai consult online?',
        a: 'Yes! WhatsApp Audio/Video calls are available worldwide with no ISD charges (8 AM – 10 PM IST).',
      },
    ],
    ctaBadge: 'DIRECT ASTROLOGY GUIDANCE',
    ctaHeading: 'Ready to Find Clarity on Your Problem?',
    ctaDesc: 'Personal Janam Kundli study and honest Vedic guidance by Pandit Sarwan Ji from Haridwar.',
    ctaFormBtn: 'Fill Consultation Form',
    ctaWaBtn: 'Consult on WhatsApp →',
    disclaimer: 'Astrological consultation is for personal and spiritual guidance. No guaranteed outcomes are claimed.',
  },
  hi: {
    breadcrumb: 'ज्योतिषीय सेवाएँ (Services)',
    trust1: 'व्यक्तिगत ध्यान',
    trust2: 'गोपनीय परामर्श',
    trust3: '30+ वर्षों का अनुभव',
    bannerTitle: 'ज्योतिषीय परामर्श सेवाएँ',
    bannerSubtitle: 'प्रेम, विवाह, करियर, व्यापार एवं वास्तु हेतु संपूर्ण मार्गदर्शन',
    bannerDesc: 'पंडित सरवन जी (हरिद्वार) द्वारा 20+ पारंपरिक विषयों पर सरल, सात्विक और व्यावहारिक वैदिक परामर्श।',
    featuredBadge: 'FEATURED CONSULTATION TOPICS',
    featuredHeading: 'प्रमुख एवं सर्वाधिक पूछे जाने वाले विषय',
    askBtn: 'इस विषय पर पूछें',
    catalogBadge: 'प्रमुख ज्योतिषीय श्रेणियां • Full Service Catalog',
    catalogHeading: 'सभी ज्योतिषीय परामर्श श्रेणियां',
    catalogDesc: 'अपने जीवन के विषय अनुसार उपयुक्त सेवा चुनें। प्रत्येक सेवा में हरिद्वार के वैदिक विद्वान पंडित सरवन जी द्वारा व्यक्तिगत विश्लेषण प्राप्त होता है।',
    searchPlaceholder: 'सेवा खोजें (उदा: लव मैरिज, प्रमोशन, वीज़ा, वास्तु)...',
    allCategoriesBtn: 'सभी श्रेणियां',
    consultCatBtn: 'इस श्रेणी में परामर्श लें',
    readMoreBtn: 'विस्तार से पढ़ें',
    bookNowBtn: 'Book Now',
    topicsHeading: '20 विषयों पर मार्गदर्शन',
    topicsSub: '20 Consultation Topics • उपलब्ध परामर्श श्रेणियां',
    showingLabel: 'दिखाई जा रही सेवाएं:',
    noResultsTitle: 'कोई सेवा नहीं मिली',
    noResultsReset: 'सभी सेवाएं देखें (Reset)',
    viewDetailsBtn: 'विवरण पढ़ें',
    customHeading: 'आपका विषय इनमें नहीं है?',
    customDesc: 'कोई समस्या नहीं। अपना प्रश्न सीधे साझा करें और व्यक्तिगत परामर्श की शुरुआत करें।',
    customBtn: 'अपना प्रश्न साझा करें →',
    waBtn: 'WhatsApp पर पूछें',
    stepsBadge: 'HOW IT WORKS',
    stepsHeading: 'परामर्श प्रक्रिया (6 सरल चरण)',
    stepsDesc: 'भारत, पंजाब या विदेश से घर बैठे जन्म कुंडली परामर्श प्राप्त करें। परामर्श शुल्क और उपलब्ध समय की जानकारी आपकी पूछताछ (Enquiry) के बाद साझा की जाएगी।',
    steps: [
      { title: 'विषय चुनें', desc: 'प्रेम, विवाह, करियर, व्यापार, कुंडली या वास्तु श्रेणी चुनें।' },
      { title: 'जन्म विवरण भरें', desc: 'जन्म तिथि, समय (या अज्ञात विकल्प), स्थान, देश व प्रश्न लिखें।' },
      { title: 'WhatsApp पर पुष्टि', desc: 'तैयार संदेश जांचें और WhatsApp बटन से स्वयं भेजें।' },
      { title: 'शुल्क व उपलब्ध समय', desc: 'पूछताछ के बाद परामर्श शुल्क एवं उपलब्ध समय साझा किया जाएगा।' },
      { title: '1-on-1 व्यक्तिगत चर्चा', desc: 'कॉल या WhatsApp के माध्यम से पंडित जी से व्यक्तिगत परामर्श करें।' },
      { title: 'कुंडली सारांश व उपाय', desc: 'सरल, सात्विक एवं व्यावहारिक वैदिक मार्गदर्शन प्राप्त करें।' },
    ],
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न (FAQs)',
    faqs: [
      {
        q: 'परामर्श के लिए क्या जानकारी देना आवश्यक है?',
        a: 'आपका नाम, जन्म तिथि, जन्म समय और जन्म स्थान आवश्यक है। यदि समय ज्ञात न हो, तो प्रश्न कुंडली पद्धति से भी मार्गदर्शन संभव है।',
      },
      {
        q: 'क्या परामर्श पूर्णतः गोपनीय रहता है?',
        a: 'हाँ, गोपनीयता का पूरा ध्यान रखा जाता है। आपकी जानकारी केवल परामर्श के उद्देश्य से सुरक्षित रखी जाती है।',
      },
      {
        q: 'परामर्श किस भाषा में उपलब्ध है?',
        a: 'आप हिंदी, पंजाबी या इंग्लिश में सहज रूप से फोन या WhatsApp कॉल पर बात कर सकते हैं।',
      },
      {
        q: 'क्या विदेश (Canada, UK, USA, Australia, Dubai) से परामर्श हो सकता है?',
        a: 'हाँ, दुनिया भर से WhatsApp ऑडियो / वीडियो कॉल द्वारा बिना ISD शुल्क परामर्श उपलब्ध है (8 AM – 10 PM IST)।',
      },
    ],
    ctaBadge: 'DIRECT ASTROLOGY GUIDANCE',
    ctaHeading: 'क्या आप अपनी समस्या के समाधान के लिए तैयार हैं?',
    ctaDesc: 'हरिद्वार से पंडित सरवन जी द्वारा व्यक्तिगत रूप से आपकी जन्म कुंडली का अध्ययन और मार्गदर्शन।',
    ctaFormBtn: 'परामर्श फॉर्म भरें (Book Now)',
    ctaWaBtn: 'WhatsApp पर Consultation करें →',
    disclaimer: 'ज्योतिषीय परामर्श व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की गारंटी नहीं दी जाती।',
  },
  pa: {
    breadcrumb: 'ਜੋਤਿਸ਼ ਸੇਵਾਵਾਂ (Services)',
    trust1: 'ਨਿੱਜੀ ਧਿਆਨ',
    trust2: 'ਗੁਪਤ ਸਲਾਹ',
    trust3: '30+ ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ',
    bannerTitle: 'ਵੈਦਿਕ ਜੋਤਿਸ਼ ਸੇਵਾਵਾਂ',
    bannerSubtitle: 'ਪਿਆਰ, ਵਿਆਹ, ਕਰੀਅਰ, ਵਪਾਰ ਅਤੇ ਵਾਸਤੂ ਲਈ ਪੂਰਾ ਮਾਰਗਦਰਸ਼ਨ',
    bannerDesc: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ) ਵੱਲੋਂ 20+ ਪਰੰਪਰਾਗਤ ਵਿਸ਼ਿਆਂ ਤੇ ਸੌਖੀ, ਸਾਤਵਿਕ ਅਤੇ ਸਹੀ ਵੈਦਿਕ ਸਲਾਹ।',
    featuredBadge: 'ਪ੍ਰਮੁੱਖ ਸਲਾਹ ਵਿਸ਼ੇ',
    featuredHeading: 'ਸਭ ਤੋਂ ਵੱਧ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਵਿਸ਼ੇ',
    askBtn: 'ਇਸ ਵਿਸ਼ੇ ਤੇ ਪੁੱਛੋ',
    catalogBadge: 'ਮੁੱਖ ਜੋਤਿਸ਼ ਸ਼੍ਰੇਣੀਆਂ • Full Catalog',
    catalogHeading: 'ਸਾਰੀਆਂ ਜੋਤਿਸ਼ ਸਲਾਹ ਸ਼੍ਰੇਣੀਆਂ',
    catalogDesc: 'ਆਪਣੇ ਵਿਸ਼ੇ ਅਨੁਸਾਰ ਸਹੀ ਸੇਵਾ ਚੁਣੋ। ਹਰ ਸੇਵਾ ਵਿੱਚ ਹਰਿਦੁਆਰ ਦੇ ਵਿਦਵਾਨ ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਵੱਲੋਂ ਨਿੱਜੀ ਵਿਸ਼ਲੇਸ਼ਣ ਮਿਲਦਾ ਹੈ।',
    searchPlaceholder: 'ਸੇਵਾ ਖੋਜੋ (ਜਿਵੇਂ: ਲਵ ਮੈਰਿਜ, ਵੀਜ਼ਾ, ਕਰੀਅਰ, ਵਾਸਤੂ)...',
    allCategoriesBtn: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ',
    consultCatBtn: 'ਇਸ ਸ਼੍ਰੇਣੀ ਵਿੱਚ ਸਲਾਹ ਲਓ',
    readMoreBtn: 'ਵਿਸਥਾਰ ਨਾਲ ਪੜ੍ਹੋ',
    bookNowBtn: 'ਸਲਾਹ ਲਓ',
    topicsHeading: '20 ਵਿਸ਼ਿਆਂ ਤੇ ਮਾਰਗਦਰਸ਼ਨ',
    topicsSub: '20 ਸਲਾਹ ਵਿਸ਼ੇ • ਉਪਲਬਧ ਸ਼੍ਰੇਣੀਆਂ',
    showingLabel: 'ਦਿਖਾਈਆਂ ਜਾ ਰਹੀਆਂ ਸੇਵਾਵਾਂ:',
    noResultsTitle: 'ਕੋਈ ਸੇਵਾ ਨਹੀਂ ਮਿਲੀ',
    noResultsReset: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ (Reset)',
    viewDetailsBtn: 'ਵੇਰਵਾ ਵੇਖੋ',
    customHeading: 'ਕੀ ਤੁਹਾਡਾ ਸਵਾਲ ਇੱਥੇ ਨਹੀਂ ਹੈ?',
    customDesc: 'ਕੋਈ ਗੱਲ ਨਹੀਂ। ਆਪਣਾ ਸਵਾਲ ਸਿੱਧਾ ਸਾਂਝਾ ਕਰੋ ਅਤੇ ਨਿੱਜੀ ਸਲਾਹ ਸ਼ੁਰੂ ਕਰੋ।',
    customBtn: 'ਆਪਣਾ ਸਵਾਲ ਸਾਂਝਾ ਕਰੋ →',
    waBtn: 'WhatsApp ਤੇ ਪੁੱਛੋ',
    stepsBadge: 'ਸਲਾਹ ਪ੍ਰਕਿਰਿਆ',
    stepsHeading: 'ਸਲਾਹ ਕਿਵੇਂ ਸ਼ੁਰੂ ਕਰੀਏ (6 ਸੌਖੇ ਕਦਮ)',
    stepsDesc: 'ਭਾਰਤ, ਪੰਜਾਬ ਜਾਂ ਵਿਦੇਸ਼ ਤੋਂ ਘਰ ਬੈਠੇ ਆਪਣੀ ਜਨਮ ਕੁੰਡਲੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਪ੍ਰਾਪਤ ਕਰੋ। ਸਲਾਹ ਫੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮੇਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਤੋਂ ਬਾਅਦ ਸਾਂਝੀ ਕੀਤੀ ਜਾਵੇਗੀ।',
    steps: [
      { title: 'ਵਿਸ਼ਾ ਚੁਣੋ', desc: 'ਪਿਆਰ, ਵਿਆਹ, ਕਰੀਅਰ, ਵਪਾਰ, ਕੁੰਡਲੀ ਜਾਂ ਵਾਸਤੂ ਚੁਣੋ।' },
      { title: 'ਜਨਮ ਵੇਰਵੇ ਭਰੋ', desc: 'ਜਨਮ ਮਿਤੀ, ਸਮਾਂ (ਜਾਂ ਅਣਜਾਣ ਵਿਕਲਪ), ਸਥਾਨ, ਦੇਸ਼ ਤੇ ਸਵਾਲ ਲਿਖੋ।' },
      { title: 'WhatsApp ਤੇ ਭੇਜੋ', desc: 'ਤਿਆਰ ਸੁਨੇਹਾ ਜਾਂਚੋ ਅਤੇ WhatsApp ਰਾਹੀਂ ਭੇਜੋ।' },
      { title: 'ਫ਼ੀਸ ਤੇ ਸਮਾਂ ਜਾਣਕਾਰੀ', desc: 'ਪੁੱਛਗਿੱਛ ਤੋਂ ਬਾਅਦ ਸਲਾਹ ਫ਼ੀਸ ਤੇ ਉਪਲਬਧ ਸਮਾਂ ਦੱਸਿਆ ਜਾਵੇਗਾ।' },
      { title: '1-on-1 ਨਿੱਜੀ ਗੱਲਬਾਤ', desc: 'ਫ਼ੋਨ ਜਾਂ WhatsApp ਤੇ ਪੰਡਿਤ ਜੀ ਨਾਲ ਨਿੱਜੀ ਸਲਾਹ ਲਓ।' },
      { title: 'ਮਾਰਗਦਰਸ਼ਨ ਤੇ ਉਪਾਅ', desc: 'ਸੌਖੇ, ਸਾਤਵਿਕ ਅਤੇ ਵਿਹਾਰਕ ਵੈਦਿਕ ਉਪਾਅ ਪ੍ਰਾਪਤ ਕਰੋ।' },
    ],
    faqHeading: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ (FAQs)',
    faqs: [
      {
        q: 'ਸਲਾਹ ਲਈ ਕਿਹੜੀ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ?',
        a: 'ਤੁਹਾਡਾ ਨਾਮ, ਜਨਮ ਮਿਤੀ, ਜਨਮ ਸਮਾਂ ਅਤੇ ਜਨਮ ਸਥਾਨ। ਜੇ ਸਹੀ ਸਮਾਂ ਪਤਾ ਨਾ ਹੋਵੇ ਤਾਂ ਪ੍ਰਸ਼ਨ ਕੁੰਡਲੀ ਨਾਲ ਵੀ ਸਲਾਹ ਮਿਲ ਸਕਦੀ ਹੈ।',
      },
      {
        q: 'ਕੀ ਮੇਰੀ ਸਲਾਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਗੁਪਤ ਰਹੇਗੀ?',
        a: 'ਹਾਂ, ਗੁਪਤਤਾ ਦਾ ਪੂਰਾ ਧਿਆਨ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ। ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਸਲਾਹ ਲਈ ਸੁਰੱਖਿਅਤ ਰੱਖੀ ਜਾਂਦੀ ਹੈ।',
      },
      {
        q: 'ਸਲਾਹ ਕਿਸ ਭਾਸ਼ਾ ਵਿੱਚ ਉਪਲਬਧ ਹੈ?',
        a: 'ਤੁਸੀਂ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਆਰਾਮ ਨਾਲ ਫ਼ੋਨ ਜਾਂ WhatsApp ਕਾਲ ਤੇ ਗੱਲ ਕਰ ਸਕਦੇ ਹੋ।',
      },
      {
        q: 'ਕੀ ਕੈਨੇਡਾ, ਯੂਕੇ, ਯੂਐਸਏ, ਆਸਟ੍ਰੇਲੀਆ ਜਾਂ ਦੁਬਈ ਤੋਂ ਸਲਾਹ ਮਿਲ ਸਕਦੀ ਹੈ?',
        a: 'ਹਾਂ! ਦੁਨੀਆ ਭਰ ਤੋਂ WhatsApp ਆਡੀਓ/ਵੀਡੀਓ ਕਾਲ ਬਿਨਾਂ ISD ਖਰਚ ਉਪਲਬਧ ਹੈ (8 AM – 10 PM IST)।',
      },
    ],
    ctaBadge: 'ਸਿੱਧੀ ਜੋਤਿਸ਼ ਸਲਾਹ',
    ctaHeading: 'ਕੀ ਤੁਸੀਂ ਆਪਣੀ ਸਮੱਸਿਆ ਦੇ ਹੱਲ ਲਈ ਤਿਆਰ ਹੋ?',
    ctaDesc: 'ਹਰਿਦੁਆਰ ਤੋਂ ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਵੱਲੋਂ ਨਿੱਜੀ ਤੌਰ ਤੇ ਤੁਹਾਡੀ ਕੁੰਡਲੀ ਦਾ ਅਧਿਐਨ ਅਤੇ ਸਲਾਹ।',
    ctaFormBtn: 'ਸਲਾਹ ਫਾਰਮ ਭਰੋ',
    ctaWaBtn: 'WhatsApp ਤੇ ਸਲਾਹ ਲਓ →',
    disclaimer: 'ਜੋਤਿਸ਼ ਸਲਾਹ ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ ਲਈ ਹੈ। ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਵਿੱਚ ਪੱਕੇ ਨਤੀਜੇ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ।',
  },
};

export interface KundliPageCopy {
  breadcrumb: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerDesc: string;
  bookBtn: string;
  waBtn: string;
  checklistBadge: string;
  checklistHeading: string;
  checklistDesc: string;
  checklist: { title: string; desc: string }[];
  pillarsBadge: string;
  pillarsHeading: string;
  pillarsDesc: string;
  pillars: { title: string; titleEn: string; desc: string; tag: string }[];
  pillarFooter: string;
  compareHeading: string;
  compareSub: string;
  autoTitle: string;
  autoPoints: string[];
  panditTitle: string;
  panditPoints: string[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  ctaBadge: string;
  ctaHeading: string;
  ctaDesc: string;
  ctaFormBtn: string;
}

export const KUNDLI_PAGE_COPY: Record<Language, KundliPageCopy> = {
  en: {
    breadcrumb: 'Kundli Analysis',
    bannerTitle: 'Janam Kundli Analysis',
    bannerSubtitle: 'Personal Vedic Birth Chart, Dasha & 36 Guna Milan',
    bannerDesc: 'Get accurate birth chart study, Dosha clarity, and simple remedies directly from Pandit Sarwan Ji (Haridwar).',
    bookBtn: 'Book Kundli Consultation',
    waBtn: 'Send Details on WhatsApp',
    checklistBadge: 'BIRTH DETAILS CHECKLIST',
    checklistHeading: '4 Essential Details for Accurate Kundli Reading',
    checklistDesc: 'In Vedic astrology, exact timing, coordinates, and planetary positions require:',
    checklist: [
      { title: '1. Full Name', desc: 'Your real name for personal chart focus' },
      { title: '2. Date of Birth', desc: 'Day, Month & Year (DD / MM / YYYY)' },
      { title: '3. Time of Birth', desc: 'Exact or approximate time (AM / PM)' },
      { title: '4. Place of Birth', desc: 'City / Town, District & State / Country' },
    ],
    pillarsBadge: 'IN-DEPTH VEDIC STUDY',
    pillarsHeading: 'Pandit Ji’s Kundli Analysis Method',
    pillarsDesc: 'Comprehensive study rooted in traditional Parashari and Jaimini astrology.',
    pillars: [
      { title: 'Lagna & Planetary Alignments', titleEn: '12 Houses Study', desc: 'Deep study of all 12 houses and 9 planets to understand your strengths, nature, and life patterns.', tag: '01 Houses' },
      { title: 'Mahadasha & Antardasha', titleEn: 'Life Timing', desc: 'Know which planetary period is active now and how it affects career, marriage, wealth, and health.', tag: '02 Timing' },
      { title: 'Kundli Milan & Compatibility', titleEn: '36 Guna Matchmaking', desc: 'Detailed Ashtakoot matching, Nadi Dosha check, and long-term marital harmony analysis.', tag: '03 Marriage' },
      { title: 'Dosha Check & Shanti Remedies', titleEn: 'Manglik & Shani Study', desc: 'Honest assessment of Manglik, Kaal Sarp, or Shani Sade Sati with calm, practical remedies.', tag: '04 Remedies' },
      { title: 'Navamsha (D9) & Divisional Charts', titleEn: 'Micro Chart Reading', desc: 'Examining D9 and key divisional charts for spouse nature, fortune, and career stability.', tag: '05 D9 Chart' },
      { title: 'Simple Sattvic Vedic Remedies', titleEn: 'No Fear Guidance', desc: 'Practical mantras, charity, and lifestyle guidance without unnecessary fear or heavy expenses.', tag: '06 Guidance' },
    ],
    pillarFooter: 'Detailed Guidance',
    compareHeading: 'Computer Software vs Pandit Sarwan Ji’s Personal Reading',
    compareSub: 'Why real human experience matters for accurate astrological clarity.',
    autoTitle: 'Automated Computer Kundli',
    autoPoints: [
      'Generates generic, copy-pasted text paragraphs only.',
      'Cannot understand your real-life situation or background.',
      'Often highlights frightening doshas without balanced context.',
      'No personal conversation or follow-up questions possible.',
    ],
    panditTitle: 'Pandit Sarwan Ji’s Personal Guidance',
    panditPoints: [
      '30+ years of experience studying houses & Dasha combinations.',
      'Focused answers tailored to your specific question and goals.',
      'Calm, sattvic remedies instead of unnecessary fear.',
      'Direct 1-on-1 call in English, Hindi, or Punjabi via WhatsApp.',
    ],
    faqHeading: 'Common Questions About Kundli',
    faqs: [
      { q: 'What if I don’t know my exact birth time?', a: 'An approximate time range works well. Pandit Ji can also guide using Prashna Kundli (question chart).' },
      { q: 'How is a personal reading different from free apps?', a: 'Apps only run formulas. Pandit Ji combines 30+ years of experience, real life context, and Dasha timing.' },
      { q: 'Are remedies shared after reading?', a: 'Yes, simple and sattvic Vedic remedies (mantras, charity, habits) are shared whenever helpful.' },
      { q: 'Can I consult online from abroad?', a: 'Yes! WhatsApp Audio/Video calls work smoothly worldwide (8 AM – 10 PM IST, no ISD charges).' },
    ],
    ctaBadge: 'KUNDLI GUIDANCE • HARIDWAR',
    ctaHeading: 'Get Your Janam Kundli Analyzed Personally',
    ctaDesc: 'Share your birth details for clear, confidential Vedic guidance from Pandit Sarwan Ji.',
    ctaFormBtn: 'Fill Consultation Form',
  },
  hi: {
    breadcrumb: 'कुंडली विश्लेषण (Kundli)',
    bannerTitle: 'जन्म कुंडली विश्लेषण',
    bannerSubtitle: 'व्यक्तिगत वैदिक कुंडली अध्ययन, दशा एवं 36 गुण मिलान',
    bannerDesc: 'पंडित सरवन जी (हरिद्वार) से सटीक जन्म कुंडली, दोष निवारण एवं सरल सात्विक उपाय प्राप्त करें।',
    bookBtn: 'अपनी कुंडली दिखाएं (Book Consultation)',
    waBtn: 'WhatsApp पर विवरण भेजें',
    checklistBadge: 'BIRTH DETAILS CHECKLIST',
    checklistHeading: 'सटीक कुंडली विश्लेषण के लिए 4 मुख्य विवरण',
    checklistDesc: 'वैदिक ज्योतिष में काल, स्थान और ग्रहों की गणना के लिए निम्नलिखित जानकारी आवश्यक है:',
    checklist: [
      { title: '1. पूरा नाम', desc: 'जातक का वास्तविक नाम' },
      { title: '2. जन्म तिथि', desc: 'दिनांक, माह एवं वर्ष (DD / MM / YYYY)' },
      { title: '3. जन्म समय', desc: 'प्रातः / सायं सहित सटीक समय (AM/PM)' },
      { title: '4. जन्म स्थान', desc: 'शहर / गांव, जिला, राज्य व देश' },
    ],
    pillarsBadge: 'IN-DEPTH VEDIC STUDY',
    pillarsHeading: 'पंडित जी की कुंडली विश्लेषण पद्धति',
    pillarsDesc: 'पारंपरिक पराशरीय एवं जैमिनी सिद्धांतों के अनुसार विस्तृत व समग्र अध्ययन।',
    pillars: [
      { title: 'लग्न एवं ग्रह स्थिति विश्लेषण', titleEn: 'Lagna & Planetary Alignments', desc: '12 भावों और 9 ग्रहों की स्थिति का सूक्ष्म अध्ययन कर जीवन के मूल स्वभाव और शक्ति को समझना।', tag: '01 भाव विचार' },
      { title: 'दशा एवं अंतर्दशा काल', titleEn: 'Mahadasha & Antardasha', desc: 'वर्तमान में कौन सी दशा चल रही है और उसका करियर, स्वास्थ्य व परिवार पर क्या प्रभाव है।', tag: '02 समय चक्र' },
      { title: 'कुंडली मिलान (Kundli Milan)', titleEn: 'Matchmaking & Compatibility', desc: 'विवाह के लिए अष्टकूट गुण मिलान, ग्रह मैत्री, नाड़ी दोष और वैवाहिक सुख की जांच।', tag: '03 विवाह मिलान' },
      { title: 'दोष विचार व शांति उपाय', titleEn: 'Manglik & Shani Saadesati', desc: 'मांगलिक दोष, कालसर्प, शनि की साढ़ेसाती का वास्तविक आकलन व सात्विक उपाय।', tag: '04 दोष शांति' },
      { title: 'नवांश (D9) व सूक्ष्म वर्ग चार्ट', titleEn: 'Navamsha & Divisional Charts', desc: 'जीवनसाथी और भाग्य को गहराई से जानने के लिए नवांश कुंडली का अध्ययन।', tag: '05 सूक्ष्म चार्ट' },
      { title: 'सरल एवं सात्विक वैदिक उपाय', titleEn: 'Vedic Remedies', desc: 'बिना किसी भय के मंत्र, दान, व्रत और सकारात्मक जीवनशैली के सुझाव।', tag: '06 शुद्ध उपाय' },
    ],
    pillarFooter: 'विस्तृत मार्गदर्शन',
    compareHeading: 'कंप्यूटर सॉफ्टवेयर बनाम पंडित सरवन जी का व्यक्तिगत मार्गदर्शन',
    compareSub: 'सटीक ज्योतिषीय समाधान के लिए व्यक्तिगत अनुभव क्यों आवश्यक है?',
    autoTitle: 'स्वचालित / कंप्यूटर कुंडली',
    autoPoints: [
      'केवल सामान्य व पूर्व-लिखित टेक्स्ट परिणाम देता है।',
      'व्यक्तिगत परिस्थिति व समय की स्थिति को नहीं समझ सकता।',
      'भय उत्पन्न करने वाले दोष बिना संतुलित संदर्भ बताए जाते हैं।',
      'कोई वास्तविक मानवीय बातचीत या प्रश्नोत्तर संभव नहीं।',
    ],
    panditTitle: 'पंडित सरवन जी द्वारा मार्गदर्शन',
    panditPoints: [
      '30+ वर्षों के अनुभव के साथ व्यक्तिगत भाव व दशा विश्लेषण।',
      'आपकी विशिष्ट समस्या के संदर्भ में केंद्रित उत्तर व दिशा।',
      'अनावश्यक भय के स्थान पर सात्विक, सरल और सकारात्मक उपाय।',
      'WhatsApp या फोन पर हिंदी, पंजाबी या इंग्लिश में सीधा संवाद।',
    ],
    faqHeading: 'कुंडली से संबंधित सामान्य प्रश्न',
    faqs: [
      { q: 'यदि जन्म समय सटीक रूप से ज्ञात न हो तो क्या करें?', a: 'लगभग समय सीमा भी उपयोगी होती है। प्रश्न कुंडली के माध्यम से भी सटीक मार्गदर्शन संभव है।' },
      { q: 'कंप्यूटर कुंडली और पंडित जी के विश्लेषण में क्या अंतर है?', a: 'कंप्यूटर केवल गणना देता है, जबकि पंडित जी 30+ वर्षों के अनुभव से परिस्थिति के अनुसार उत्तर देते हैं।' },
      { q: 'कुंडली देखने के बाद क्या उपाय बताए जाते हैं?', a: 'हाँ, आवश्यकता होने पर सरल, शास्त्रीय और सात्विक उपाय सुझाए जाते हैं।' },
      { q: 'क्या मैं विदेश से भी ऑनलाइन कुंडली दिखा सकता हूँ?', a: 'हाँ, WhatsApp ऑडियो/वीडियो कॉल द्वारा पूरी दुनिया से परामर्श संभव है (8 AM – 10 PM IST)।' },
    ],
    ctaBadge: 'KUNDLI GUIDANCE • HARIDWAR',
    ctaHeading: 'अपनी जन्म कुंडली का अध्ययन करवाएं',
    ctaDesc: 'अपने जन्म विवरण साझा करें और हरिद्वार से पंडित सरवन जी द्वारा व्यक्तिगत मार्गदर्शन प्राप्त करें।',
    ctaFormBtn: 'परामर्श फॉर्म भरें (Consultation Form)',
  },
  pa: {
    breadcrumb: 'ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ',
    bannerTitle: 'ਜਨਮ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ',
    bannerSubtitle: 'ਨਿੱਜੀ ਵੈਦਿਕ ਕੁੰਡਲੀ ਅਧਿਐਨ, ਦਸ਼ਾ ਅਤੇ 36 ਗੁਣ ਮਿਲਾਨ',
    bannerDesc: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ) ਵੱਲੋਂ ਸਟੀਕ ਜਨਮ ਕੁੰਡਲੀ, ਦੋਸ਼ ਸ਼ਾਂਤੀ ਅਤੇ ਸੌਖੇ ਸਾਤਵਿਕ ਉਪਾਅ ਪ੍ਰਾਪਤ ਕਰੋ।',
    bookBtn: 'ਆਪਣੀ ਕੁੰਡਲੀ ਦਿਖਾਓ',
    waBtn: 'WhatsApp ਤੇ ਵੇਰਵੇ ਭੇਜੋ',
    checklistBadge: 'ਜਨਮ ਵੇਰਵੇ ਚੈੱਕਲਿਸਟ',
    checklistHeading: 'ਸਟੀਕ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ 4 ਮੁੱਖ ਵੇਰਵੇ',
    checklistDesc: 'ਵੈਦਿਕ ਜੋਤਿਸ਼ ਵਿੱਚ ਸਹੀ ਗਣਨਾ ਲਈ ਹੇਠ ਲਿਖੀ ਜਾਣਕਾਰੀ ਜ਼ਰੂਰੀ ਹੈ:',
    checklist: [
      { title: '1. ਪੂਰਾ ਨਾਮ', desc: 'ਜਾਤਕ ਦਾ ਅਸਲੀ ਨਾਮ' },
      { title: '2. ਜਨਮ ਮਿਤੀ', desc: 'ਦਿਨ, ਮਹੀਨਾ ਤੇ ਸਾਲ (DD / MM / YYYY)' },
      { title: '3. ਜਨਮ ਸਮਾਂ', desc: 'ਸਵੇਰ / ਸ਼ਾਮ ਸਮੇਤ ਸਹੀ ਜਾਂ ਲਗਭਗ ਸਮਾਂ (AM/PM)' },
      { title: '4. ਜਨਮ ਸਥਾਨ', desc: 'ਸ਼ਹਿਰ / ਪਿੰਡ, ਜ਼ਿਲ੍ਹਾ, ਸੂਬਾ ਅਤੇ ਦੇਸ਼' },
    ],
    pillarsBadge: 'ਗਹਿਰਾ ਵੈਦਿਕ ਅਧਿਐਨ',
    pillarsHeading: 'ਪੰਡਿਤ ਜੀ ਦੀ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ ਵਿਧੀ',
    pillarsDesc: 'ਪਰੰਪਰਾਗਤ ਪਾਰਾਸ਼ਰੀ ਅਤੇ ਜੈਮਿਨੀ ਸਿਧਾਂਤਾਂ ਅਨੁਸਾਰ ਪੂਰਾ ਅਧਿਐਨ।',
    pillars: [
      { title: 'ਲਗਨ ਤੇ ਗ੍ਰਹਿ ਸਥਿਤੀ', titleEn: '12 Houses Study', desc: 'ਕੁੰਡਲੀ ਦੇ 12 ਭਾਵਾਂ ਤੇ 9 ਗ੍ਰਹਿਆਂ ਦਾ ਅਧਿਐਨ ਕਰਕੇ ਸੁਭਾਅ ਅਤੇ ਤਾਕਤ ਨੂੰ ਸਮਝਣਾ।', tag: '01 ਭਾਵ ਵਿਚਾਰ' },
      { title: 'ਦਸ਼ਾ ਤੇ ਅੰਤਰਦਸ਼ਾ ਸਮਾਂ', titleEn: 'Mahadasha Timing', desc: 'ਹੁਣ ਕਿਹੜੀ ਦਸ਼ਾ ਚੱਲ ਰਹੀ ਹੈ ਅਤੇ ਕਰੀਅਰ, ਵਿਆਹ ਤੇ ਸਿਹਤ ਤੇ ਕੀ ਅਸਰ ਹੈ।', tag: '02 ਸਮਾਂ ਚੱਕਰ' },
      { title: 'ਕੁੰਡਲੀ ਮਿਲਾਨ (36 ਗੁਣ)', titleEn: 'Marriage Matchmaking', desc: 'ਵਿਆਹ ਲਈ ਅਸ਼ਟਕੂਟ ਗੁਣ ਮਿਲਾਨ, ਨਾੜੀ ਦੋਸ਼ ਅਤੇ ਵਿਆਹੁਤਾ ਸੁੱਖ ਦੀ ਜਾਂਚ।', tag: '03 ਵਿਆਹ ਮਿਲਾਨ' },
      { title: 'ਦੋਸ਼ ਵਿਚਾਰ ਤੇ ਸ਼ਾਂਤੀ ਉਪਾਅ', titleEn: 'Manglik & Shani Study', desc: 'ਮਾਂਗਲਿਕ ਦੋਸ਼, ਕਾਲਸਰਪ, ਸ਼ਨੀ ਸਾੜ੍ਹਸਤੀ ਦਾ ਅਸਲੀ ਅਸਰ ਅਤੇ ਸਾਤਵਿਕ ਉਪਾਅ।', tag: '04 ਦੋਸ਼ ਸ਼ਾਂਤੀ' },
      { title: 'ਨਵਾਂਸ਼ (D9) ਚਾਰਟ', titleEn: 'Divisional Charts', desc: 'ਜੀਵਨਸਾਥੀ ਅਤੇ ਕਿਸਮਤ ਨੂੰ ਡੂੰਘਾਈ ਨਾਲ ਜਾਣਨ ਲਈ ਨਵਾਂਸ਼ ਕੁੰਡਲੀ ਦਾ ਅਧਿਐਨ।', tag: '05 ਸੂਖਮ ਚਾਰਟ' },
      { title: 'ਸੌਖੇ ਤੇ ਸਾਤਵਿਕ ਉਪਾਅ', titleEn: 'Vedic Remedies', desc: 'ਬਿਨਾਂ ਡਰ ਦੇ ਮੰਤਰ, ਦਾਨ ਅਤੇ ਜੀਵਨਸ਼ੈਲੀ ਵਿੱਚ ਚੰਗੇ ਬਦਲਾਅ ਦੇ ਸੁਝਾਅ।', tag: '06 ਸ਼ੁੱਧ ਉਪਾਅ' },
    ],
    pillarFooter: 'ਵਿਸਤਾਰਤ ਮਾਰਗਦਰਸ਼ਨ',
    compareHeading: 'ਕੰਪਿਊਟਰ ਸਾਫ਼ਟਵੇਅਰ ਬਨਾਮ ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਦੀ ਨਿੱਜੀ ਸਲਾਹ',
    compareSub: 'ਸਟੀਕ ਹੱਲ ਲਈ ਮਨੁੱਖੀ ਤਜਰਬਾ ਕਿਉਂ ਜ਼ਰੂਰੀ ਹੈ?',
    autoTitle: 'ਕੰਪਿਊਟਰ ਕੁੰਡਲੀ',
    autoPoints: [
      'ਸਿਰਫ਼ ਆਮ ਤੇ ਪਹਿਲਾਂ ਤੋਂ ਲਿਖਿਆ ਟੈਕਸਟ ਦਿੰਦੀ ਹੈ।',
      'ਤੁਹਾਡੀ ਅਸਲੀ ਸਥਿਤੀ ਅਤੇ ਸਮੇਂ ਨੂੰ ਨਹੀਂ ਸਮਝ ਸਕਦੀ।',
      'ਬਿਨਾਂ ਸਹੀ ਜਾਣਕਾਰੀ ਦੇ ਡਰਾਉਣ ਵਾਲੇ ਦੋਸ਼ ਦਿਖਾਉਂਦੀ ਹੈ।',
      'ਕੋਈ ਸਿੱਧੀ ਗੱਲਬਾਤ ਜਾਂ ਸਵਾਲ-ਜਵਾਬ ਸੰਭਵ ਨਹੀਂ।',
    ],
    panditTitle: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਦੀ ਨਿੱਜੀ ਸਲਾਹ',
    panditPoints: [
      '30+ ਸਾਲਾਂ ਦੇ ਤਜਰਬੇ ਨਾਲ ਭਾਵ ਤੇ ਦਸ਼ਾ ਦਾ ਗਹਿਰਾ ਵਿਸ਼ਲੇਸ਼ਣ।',
      'ਤੁਹਾਡੀ ਖ਼ਾਸ ਸਮੱਸਿਆ ਅਨੁਸਾਰ ਸਪਸ਼ਟ ਉੱਤਰ ਅਤੇ ਦਿਸ਼ਾ।',
      'ਬੇਲੋੜੇ ਡਰ ਦੀ ਥਾਂ ਸਾਤਵਿਕ, ਸੌਖੇ ਅਤੇ ਚੰਗੇ ਉਪਾਅ।',
      'WhatsApp ਜਾਂ ਫ਼ੋਨ ਤੇ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਿੱਧੀ ਗੱਲਬਾਤ।',
    ],
    faqHeading: 'ਕੁੰਡਲੀ ਨਾਲ ਜੁੜੇ ਆਮ ਸਵਾਲ',
    faqs: [
      { q: 'ਜੇ ਜਨਮ ਸਮਾਂ ਸਹੀ ਪਤਾ ਨਾ ਹੋਵੇ ਤਾਂ ਕੀ ਕਰੀਏ?', a: 'ਲਗਭਗ ਸਮਾਂ ਵੀ ਕਾਫ਼ੀ ਹੁੰਦਾ ਹੈ। ਪ੍ਰਸ਼ਨ ਕੁੰਡਲੀ ਰਾਹੀਂ ਵੀ ਸਟੀਕ ਮਾਰਗਦਰਸ਼ਨ ਮਿਲ ਸਕਦਾ ਹੈ।' },
      { q: 'ਕੰਪਿਊਟਰ ਕੁੰਡਲੀ ਤੇ ਪੰਡਿਤ ਜੀ ਦੀ ਸਲਾਹ ਵਿੱਚ ਕੀ ਫ਼ਰਕ ਹੈ?', a: 'ਕੰਪਿਊਟਰ ਸਿਰਫ਼ ਗਣਨਾ ਕਰਦਾ ਹੈ, ਪਰ ਪੰਡਿਤ ਜੀ 30+ ਸਾਲਾਂ ਦੇ ਤਜਰਬੇ ਨਾਲ ਤੁਹਾਡੀ ਸਥਿਤੀ ਅਨੁਸਾਰ ਹੱਲ ਦੱਸਦੇ ਹਨ।' },
      { q: 'ਕੀ ਕੁੰਡਲੀ ਵੇਖਣ ਤੋਂ ਬਾਅਦ ਉਪਾਅ ਵੀ ਦੱਸੇ ਜਾਂਦੇ ਹਨ?', a: 'ਹਾਂ, ਲੋੜ ਅਨੁਸਾਰ ਸੌਖੇ, ਸ਼ਾਸਤਰੀ ਅਤੇ ਸਾਤਵਿਕ ਉਪਾਅ ਦੱਸੇ ਜਾਂਦੇ ਹਨ।' },
      { q: 'ਕੀ ਮੈਂ ਵਿਦੇਸ਼ ਤੋਂ ਆਨਲਾਈਨ ਕੁੰਡਲੀ ਦਿਖਾ ਸਕਦਾ ਹਾਂ?', a: 'ਹਾਂ! WhatsApp ਆਡੀਓ/ਵੀਡੀਓ ਕਾਲ ਬਿਨਾਂ ISD ਖਰਚ ਪੂਰੀ ਦੁਨੀਆ ਵਿੱਚ ਉਪਲਬਧ ਹੈ (8 AM – 10 PM IST)।' },
    ],
    ctaBadge: 'ਕੁੰਡਲੀ ਮਾਰਗਦਰਸ਼ਨ • ਹਰਿਦੁਆਰ',
    ctaHeading: 'ਆਪਣੀ ਜਨਮ ਕੁੰਡਲੀ ਦਾ ਨਿੱਜੀ ਅਧਿਐਨ ਕਰਵਾਓ',
    ctaDesc: 'ਆਪਣੇ ਜਨਮ ਵੇਰਵੇ ਸਾਂਝੇ ਕਰੋ ਅਤੇ ਹਰਿਦੁਆਰ ਤੋਂ ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਤੋਂ ਗੁਪਤ ਸਲਾਹ ਲਓ।',
    ctaFormBtn: 'ਸਲਾਹ ਫਾਰਮ ਭਰੋ',
  },
};

export interface ContactPageCopy {
  breadcrumb: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerDesc: string;
  waBadge: string;
  waTitle: string;
  waDesc: string;
  waBtn: string;
  callBadge: string;
  callTitle: string;
  callDesc: string;
  callBtn: string;
  emailBadge: string;
  emailTitle: string;
  emailDesc: string;
  emailBtn: string;
  locBadge: string;
  locTitle: string;
  locDesc: string;
  instaBtn: string;
  formBadge: string;
  formHeading: string;
  formDesc: string;
  formSuccess: string;
  formSendWa: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  msgLabel: string;
  msgPlaceholder: string;
  submitBtn: string;
  hoursTitle: string;
  hoursSub: string;
  morningLabel: string;
  eveningLabel: string;
  wa24Label: string;
  wa24Val: string;
  privacyTitle: string;
  privacyDesc: string;
  detailedFormBtn: string;
}

export const CONTACT_PAGE_COPY: Record<Language, ContactPageCopy> = {
  en: {
    breadcrumb: 'Contact',
    bannerTitle: 'Contact Pandit Sarwan Ji',
    bannerSubtitle: 'Direct Haridwar Peeth Support · India, Punjab & Worldwide',
    bannerDesc: 'Reach out comfortably via WhatsApp, phone, or email for confidential astrology guidance.',
    waBadge: 'INSTANT WHATSAPP',
    waTitle: 'WhatsApp Chat & Call',
    waDesc: 'Send birth details or call free via WhatsApp Audio/Video worldwide.',
    waBtn: 'Message on WhatsApp',
    callBadge: 'DIRECT CALL',
    callTitle: 'Phone Consultation',
    callDesc: 'Speak directly during consultation hours (8 AM – 10 PM IST).',
    callBtn: 'Call Now',
    emailBadge: 'EMAIL INQUIRY',
    emailTitle: 'Email Consultation',
    emailDesc: 'Send detailed Kundli documents or lengthy queries by email.',
    emailBtn: 'Send Email',
    locBadge: 'SACRED LOCATION',
    locTitle: 'Haridwar Ashram',
    locDesc: 'Authentic Vedic guidance from the sacred banks of Maa Ganga.',
    instaBtn: 'Instagram Profile',
    formBadge: 'QUICK INQUIRY',
    formHeading: 'Send a Direct Message',
    formDesc: 'Write your name and question below to prepare your WhatsApp message.',
    formSuccess: 'Your enquiry message is ready below. Click Send on WhatsApp to open WhatsApp and deliver it:',
    formSendWa: 'Send on WhatsApp',
    nameLabel: 'Your Name *',
    namePlaceholder: 'e.g. Rahul Sharma / Harpreet Singh',
    phoneLabel: 'WhatsApp / Mobile Number (Optional)',
    phonePlaceholder: 'e.g. +91 98XXXXXXXX or +1 647XXXXXXX',
    msgLabel: 'Your Question / Message',
    msgPlaceholder: 'Briefly write the topic or problem you need guidance on...',
    submitBtn: 'Prepare WhatsApp Message',
    hoursTitle: 'Consultation Hours (IST)',
    hoursSub: 'Monday to Sunday (7 Days)',
    morningLabel: 'Morning Session:',
    eveningLabel: 'Evening Session:',
    wa24Label: 'WhatsApp Messages:',
    wa24Val: 'Send Anytime',
    privacyTitle: 'Strict Privacy Notice',
    privacyDesc: 'Your Kundli details, personal questions, and calls are treated confidentially for consultation purposes only.',
    detailedFormBtn: 'Fill Detailed Consultation Form',
  },
  hi: {
    breadcrumb: 'संपर्क (Contact)',
    bannerTitle: 'संपर्क एवं हरिद्वार कार्यालय',
    bannerSubtitle: 'भारत, पंजाब एवं विदेश (NRI) हेतु सीधा संपर्क',
    bannerDesc: 'गोपनीय वैदिक परामर्श हेतु WhatsApp, फोन या ईमेल द्वारा सीधे संपर्क करें।',
    waBadge: 'INSTANT WHATSAPP',
    waTitle: 'WhatsApp चैट व कॉल',
    waDesc: 'जन्म विवरण भेजें या विदेश से बिना ISD शुल्क ऑडियो/वीडियो कॉल करें।',
    waBtn: 'WhatsApp पर मैसेज करें',
    callBadge: 'DIRECT CALL',
    callTitle: 'फोन संपर्क',
    callDesc: 'परामर्श समय अनुसार सीधे कॉल पर बात करें (8 AM – 10 PM IST)।',
    callBtn: 'कॉल करें (Call Now)',
    emailBadge: 'EMAIL INQUIRY',
    emailTitle: 'ईमेल परामर्श',
    emailDesc: 'विस्तृत प्रश्न व कुंडली विवरण ईमेल द्वारा भेजें।',
    emailBtn: 'ईमेल भेजें',
    locBadge: 'SACRED LOCATION',
    locTitle: 'हरिद्वार केंद्र',
    locDesc: 'पवित्र मां गंगा के पावन तट से आध्यात्मिक व वैदिक सेवाएं।',
    instaBtn: 'Instagram Profile',
    formBadge: 'QUICK INQUIRY',
    formHeading: 'सीधा संदेश भेजें',
    formDesc: 'अपना नाम व संदेश लिखें। नीचे WhatsApp पर भेजने हेतु संदेश तैयार हो जाएगा।',
    formSuccess: 'आपका संदेश नीचे तैयार है। कृपया इसे प्रेषित करने के लिए WhatsApp बटन दबाएं:',
    formSendWa: 'WhatsApp पर भेजें',
    nameLabel: 'आपका नाम *',
    namePlaceholder: 'उदा. राहुल शर्मा',
    phoneLabel: 'WhatsApp नंबर (वैकल्पिक)',
    phonePlaceholder: 'उदा. +91 98XXXXXXXX',
    msgLabel: 'आपका प्रश्न / संदेश',
    msgPlaceholder: 'जिस विषय या समस्या पर मार्गदर्शन चाहिए, संक्षेप में लिखें...',
    submitBtn: 'WhatsApp संदेश तैयार करें',
    hoursTitle: 'परामर्श समय (IST)',
    hoursSub: 'सोमवार से रविवार (7 Days)',
    morningLabel: 'प्रातः कालीन सत्र:',
    eveningLabel: 'सायं कालीन सत्र:',
    wa24Label: 'WhatsApp संदेश:',
    wa24Val: 'कभी भी संदेश भेजें',
    privacyTitle: 'गोपनीयता का ध्यान',
    privacyDesc: 'आपकी जन्म कुंडली, व्यक्तिगत प्रश्न और सभी बातचीत पूर्ण रूप से निजी व गोपनीय रखी जाती है।',
    detailedFormBtn: 'विस्तृत परामर्श फॉर्म भरें',
  },
  pa: {
    breadcrumb: 'ਸੰਪਰਕ (Contact)',
    bannerTitle: 'ਸੰਪਰਕ ਅਤੇ ਹਰਿਦੁਆਰ ਦਫ਼ਤਰ',
    bannerSubtitle: 'ਭਾਰਤ, ਪੰਜਾਬ ਅਤੇ ਵਿਦੇਸ਼ (NRI) ਲਈ ਸਿੱਧਾ ਸੰਪਰਕ',
    bannerDesc: 'ਗੁਪਤ ਵੈਦਿਕ ਸਲਾਹ ਲਈ WhatsApp, ਫ਼ੋਨ ਜਾਂ ਈਮੇਲ ਰਾਹੀਂ ਸਿੱਧਾ ਸੰਪਰਕ ਕਰੋ।',
    waBadge: 'ਤੁਰੰਤ WHATSAPP',
    waTitle: 'WhatsApp ਚੈਟ ਤੇ ਕਾਲ',
    waDesc: 'ਜਨਮ ਵੇਰਵੇ ਭੇਜੋ ਜਾਂ ਵਿਦੇਸ਼ ਤੋਂ ਬਿਨਾਂ ISD ਖਰਚ ਆਡੀਓ/ਵੀਡੀਓ ਕਾਲ ਕਰੋ।',
    waBtn: 'WhatsApp ਤੇ ਸੁਨੇਹਾ ਭੇਜੋ',
    callBadge: 'ਸਿੱਧੀ ਕਾਲ',
    callTitle: 'ਫ਼ੋਨ ਸੰਪਰਕ',
    callDesc: 'ਸਲਾਹ ਸਮੇਂ ਅਨੁਸਾਰ ਸਿੱਧੀ ਕਾਲ ਕਰੋ (8 AM – 10 PM IST)।',
    callBtn: 'ਕਾਲ ਕਰੋ (Call Now)',
    emailBadge: 'ਈਮੇਲ ਸਲਾਹ',
    emailTitle: 'ਈਮੇਲ ਸੰਪਰਕ',
    emailDesc: 'ਵਿਸਥਾਰਤ ਸਵਾਲ ਤੇ ਕੁੰਡਲੀ ਵੇਰਵੇ ਈਮੇਲ ਰਾਹੀਂ ਭੇਜੋ।',
    emailBtn: 'ਈਮੇਲ ਭੇਜੋ',
    locBadge: 'ਪਵਿੱਤਰ ਸਥਾਨ',
    locTitle: 'ਹਰਿਦੁਆਰ ਆਸ਼ਰਮ',
    locDesc: 'ਪਵਿੱਤਰ ਮਾਂ ਗੰਗਾ ਦੇ ਤਟ ਤੋਂ ਆਧਿਆਤਮਿਕ ਅਤੇ ਵੈਦਿਕ ਸੇਵਾਵਾਂ।',
    instaBtn: 'Instagram ਪ੍ਰੋਫਾਈਲ',
    formBadge: 'ਤੁਰੰਤ ਸੁਨੇਹਾ',
    formHeading: 'ਸਿੱਧਾ ਸੁਨੇਹਾ ਭੇਜੋ',
    formDesc: 'ਆਪਣਾ ਨਾਮ ਅਤੇ ਸੁਨੇਹਾ ਲਿਖੋ। ਹੇਠਾਂ WhatsApp ਤੇ ਭੇਜਣ ਲਈ ਸੁਨੇਹਾ ਤਿਆਰ ਹੋ ਜਾਵੇਗਾ।',
    formSuccess: 'ਤੁਹਾਡਾ ਸੁਨੇਹਾ ਹੇਠਾਂ ਤਿਆਰ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ WhatsApp ਤੇ ਭੇਜਣ ਲਈ ਬਟਨ ਦਬਾਓ:',
    formSendWa: 'WhatsApp ਤੇ ਭੇਜੋ',
    nameLabel: 'ਤੁਹਾਡਾ ਨਾਮ *',
    namePlaceholder: 'ਜਿਵੇਂ: ਹਰਪ੍ਰੀਤ ਸਿੰਘ / ਰਾਹੁਲ ਸ਼ਰਮਾ',
    phoneLabel: 'WhatsApp ਨੰਬਰ (ਚੋਣਵਾਂ)',
    phonePlaceholder: 'ਜਿਵੇਂ: +91 98XXXXXXXX ਜਾਂ +1 647XXXXXXX',
    msgLabel: 'ਤੁਹਾਡਾ ਸਵਾਲ / ਸੁਨੇਹਾ',
    msgPlaceholder: 'ਜਿਸ ਵਿਸ਼ੇ ਜਾਂ ਸਮੱਸਿਆ ਬਾਰੇ ਸਲਾਹ ਚਾਹੀਦੀ ਹੈ, ਸੰਖੇਪ ਵਿੱਚ ਲਿਖੋ...',
    submitBtn: 'WhatsApp ਸੁਨੇਹਾ ਤਿਆਰ ਕਰੋ',
    hoursTitle: 'ਸਲਾਹ ਸਮਾਂ (IST)',
    hoursSub: 'ਸੋਮਵਾਰ ਤੋਂ ਐਤਵਾਰ (7 ਦਿਨ)',
    morningLabel: 'ਸਵੇਰ ਦਾ ਸਮਾਂ:',
    eveningLabel: 'ਸ਼ਾਮ ਦਾ ਸਮਾਂ:',
    wa24Label: 'WhatsApp ਸੁਨੇਹੇ:',
    wa24Val: 'ਕਦੇ ਵੀ ਭੇਜੋ',
    privacyTitle: 'ਗੁਪਤਤਾ ਦਾ ਭਰੋਸਾ',
    privacyDesc: 'ਤੁਹਾਡੀ ਕੁੰਡਲੀ, ਨਿੱਜੀ ਸਵਾਲ ਅਤੇ ਸਾਰੀ ਗੱਲਬਾਤ ਗੁਪਤ ਤੇ ਸੁਰੱਖਿਅਤ ਰੱਖੀ ਜਾਂਦੀ ਹੈ।',
    detailedFormBtn: 'ਪੂਰਾ ਸਲਾਹ ਫਾਰਮ ਭਰੋ',
  },
};

export interface ConsultationPageCopy {
  breadcrumb: string;
  bannerTitle: string;
  bannerSubtitle: string;
  bannerDesc: string;
  formHeading: string;
  formDesc: string;
  labels: {
    name: string;
    mobile: string;
    email: string;
    dob: string;
    birthTime: string;
    birthPlace: string;
    topic: string;
    question: string;
    shareKundli: string;
    yes: string;
    no: string;
    noUploadNote: string;
    privacyText: string;
    consentText: string;
  };
  placeholders: {
    name: string;
    mobile: string;
    dob: string;
    birthTime: string;
    birthPlace: string;
    question: string;
  };
  submitBtn: string;
  backBtn: string;
  sidebarTitle: string;
  sidebarDesc: string;
  sidebarQuote: string;
  stepsTitle: string;
  directContactTitle: string;
  disclaimer: string;
  statusOpening: string;
}

export const CONSULTATION_PAGE_COPY: Record<Language, ConsultationPageCopy> = {
  en: {
    breadcrumb: 'Consultation',
    bannerTitle: 'Book Your Personal Consultation',
    bannerSubtitle: 'Share Birth Details for Private Vedic Guidance',
    bannerDesc: 'Connect with Pandit Sarwan Ji (Haridwar) via WhatsApp chat, audio, or video call. Consultation fees and availability will be shared after your enquiry.',
    formHeading: 'Share Your Details',
    formDesc: 'Fields marked * are required for accurate Vedic birth chart study.',
    labels: {
      name: '1. Full Name',
      mobile: '2. Mobile / WhatsApp Number (India or Intl.)',
      email: '3. Email (Optional)',
      dob: '4. Date of Birth',
      birthTime: '5. Birth Time',
      birthPlace: '6. Birth Place (City / State)',
      topic: '7. Consultation Category',
      question: '8. Your Question / Problem',
      shareKundli: 'Would you like to share extra Kundli chart info?',
      yes: 'Yes',
      no: 'No',
      noUploadNote: '(For information only — no file upload required.)',
      privacyText: 'Information you share is used strictly for your personal consultation.',
      consentText: 'I agree to share these details for consultation and have read the Privacy Policy.',
    },
    placeholders: {
      name: 'Enter your full name',
      mobile: 'e.g. 9876543210 or +1 6475551234',
      dob: 'DD/MM/YYYY (e.g. 15/08/1992)',
      birthTime: 'e.g. 02:45 PM or Approximate',
      birthPlace: 'e.g. Ludhiana, Haridwar, Brampton, London',
      question: 'Describe your question or situation clearly...',
    },
    submitBtn: 'Prepare WhatsApp Enquiry →',
    backBtn: '← Back to Services',
    sidebarTitle: 'What to Share?',
    sidebarDesc: 'Helpful details for a clear Vedic consultation:',
    sidebarQuote: '“Consultation fees and availability will be shared after your enquiry.”',
    stepsTitle: 'Consultation Process (6 Steps)',
    directContactTitle: 'Direct Contact',
    disclaimer: 'Astrological guidance is for personal & spiritual insight. Guaranteed results are not claimed.',
    statusOpening: 'Your enquiry summary is ready below. Review your details and click Send on WhatsApp to start your chat.',
  },
  hi: {
    breadcrumb: 'परामर्श (Consultation)',
    bannerTitle: 'व्यक्तिगत परामर्श बुक करें',
    bannerSubtitle: 'गोपनीय वैदिक मार्गदर्शन के लिए जन्म विवरण साझा करें',
    bannerDesc: 'भारत, पंजाब या विदेश से सीधे पंडित सरवन जी (हरिद्वार) से WhatsApp चैट या कॉल पर जुड़ें। परामर्श शुल्क और उपलब्ध समय की जानकारी आपकी पूछताछ के बाद साझा की जाएगी।',
    formHeading: 'अपनी जानकारी साझा करें',
    formDesc: '* अंकित सभी जानकारी भरना अनिवार्य है ताकि सटीक परामर्श दिया जा सके।',
    labels: {
      name: '1. पूरा नाम (Full Name)',
      mobile: '2. मोबाइल / WhatsApp नंबर (भारत या विदेश)',
      email: '3. ईमेल (वैकल्पिक)',
      dob: '4. जन्म तिथि (Date of Birth)',
      birthTime: '5. जन्म समय (Birth Time)',
      birthPlace: '6. जन्म स्थान (शहर / राज्य)',
      topic: '7. परामर्श श्रेणी (Category)',
      question: '8. आपका प्रश्न या समस्या',
      shareKundli: 'क्या आप कुंडली से संबंधित अतिरिक्त जानकारी साझा करना चाहते हैं?',
      yes: 'हाँ (Yes)',
      no: 'नहीं (No)',
      noUploadNote: '(यह विकल्प केवल जानकारी के लिए है। किसी फाइल अपलोड की आवश्यकता नहीं।)',
      privacyText: 'आपके द्वारा साझा की गई जानकारी केवल परामर्श के उद्देश्य से उपयोग की जाएगी।',
      consentText: 'मैंने गोपनीयता नीति पढ़ी है और परामर्श हेतु अपनी जानकारी साझा करने की अनुमति देता/देती हूँ।',
    },
    placeholders: {
      name: 'अपना नाम लिखें',
      mobile: 'उदा. 9876543210 या +1 6475551234',
      dob: 'DD/MM/YYYY (उदा. 15/08/1992)',
      birthTime: 'उदा. 02:45 PM या सुबह',
      birthPlace: 'उदा. हरिद्वार, दिल्ली, लुधियाना',
      question: 'अपना प्रश्न या समस्या विस्तार से लिखें...',
    },
    submitBtn: 'WhatsApp संदेश तैयार करें →',
    backBtn: '← वापस Services',
    sidebarTitle: 'परामर्श में क्या साझा करें?',
    sidebarDesc: 'वैदिक परामर्श हेतु निम्नलिखित विवरण उपयोगी हैं:',
    sidebarQuote: '“परामर्श शुल्क और उपलब्ध समय की जानकारी आपकी पूछताछ के बाद साझा की जाएगी।”',
    stepsTitle: 'परामर्श प्रक्रिया (6 सरल चरण)',
    directContactTitle: 'सीधा संपर्क सूत्र',
    disclaimer: 'ज्योतिषीय परामर्श व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की गारंटी नहीं दी जाती।',
    statusOpening: 'आपका संदेश नीचे तैयार है। कृपया विवरण जांचें और WhatsApp पर भेजें बटन पर क्लिक करें।',
  },
  pa: {
    breadcrumb: 'ਸਲਾਹ (Consultation)',
    bannerTitle: 'ਨਿੱਜੀ ਸਲਾਹ ਬੁੱਕ ਕਰੋ',
    bannerSubtitle: 'ਗੁਪਤ ਵੈਦਿਕ ਮਾਰਗਦਰਸ਼ਨ ਲਈ ਜਨਮ ਵੇਰਵੇ ਸਾਂਝੇ ਕਰੋ',
    bannerDesc: 'ਭਾਰਤ, ਪੰਜਾਬ ਜਾਂ ਵਿਦੇਸ਼ ਤੋਂ ਸਿੱਧੇ ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ) ਨਾਲ ਜੁੜੋ। ਸਲਾਹ ਫ਼ੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮੇਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਤੋਂ ਬਾਅਦ ਸਾਂਝੀ ਕੀਤੀ ਜਾਵੇਗੀ।',
    formHeading: 'ਆਪਣੀ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰੋ',
    formDesc: '* ਨਿਸ਼ਾਨ ਵਾਲੀ ਜਾਣਕਾਰੀ ਸਹੀ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਜ਼ਰੂਰੀ ਹੈ।',
    labels: {
      name: '1. ਪੂਰਾ ਨਾਮ (Full Name)',
      mobile: '2. ਮੋਬਾਈਲ / WhatsApp ਨੰਬਰ (ਭਾਰਤ ਜਾਂ ਵਿਦੇਸ਼)',
      email: '3. ਈਮੇਲ (ਚੋਣਵਾਂ)',
      dob: '4. ਜਨਮ ਮਿਤੀ (Date of Birth)',
      birthTime: '5. ਜਨਮ ਸਮਾਂ (Birth Time)',
      birthPlace: '6. ਜਨਮ ਸਥਾਨ (ਸ਼ਹਿਰ / ਸੂਬਾ)',
      topic: '7. ਸਲਾਹ ਸ਼੍ਰੇਣੀ (Category)',
      question: '8. ਤੁਹਾਡਾ ਸਵਾਲ ਜਾਂ ਸਮੱਸਿਆ',
      shareKundli: 'ਕੀ ਤੁਸੀਂ ਕੁੰਡਲੀ ਨਾਲ ਜੁੜੀ ਹੋਰ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਨੀ ਚਾਹੁੰਦੇ ਹੋ?',
      yes: 'ਹਾਂ (Yes)',
      no: 'ਨਹੀਂ (No)',
      noUploadNote: '(ਇਹ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਲਈ ਹੈ। ਕੋਈ ਫਾਈਲ ਅਪਲੋਡ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।)',
      privacyText: 'ਤੁਹਾਡੀ ਦਿੱਤੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਤੁਹਾਡੀ ਸਲਾਹ ਲਈ ਹੀ ਵਰਤੀ ਜਾਵੇਗੀ।',
      consentText: 'ਮੈਂ ਗੁਪਤਤਾ ਨੀਤੀ ਪੜ੍ਹ ਲਈ ਹੈ ਅਤੇ ਸਲਾਹ ਲਈ ਆਪਣੀ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਨ ਦੀ ਸਹਿਮਤੀ ਦਿੰਦਾ/ਦਿੰਦੀ ਹਾਂ।',
    },
    placeholders: {
      name: 'ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਲਿਖੋ',
      mobile: 'ਜਿਵੇਂ: 9876543210 ਜਾਂ +1 6475551234',
      dob: 'DD/MM/YYYY (ਜਿਵੇਂ: 15/08/1992)',
      birthTime: 'ਜਿਵੇਂ: 02:45 PM ਜਾਂ ਸਵੇਰੇ',
      birthPlace: 'ਜਿਵੇਂ: ਲੁਧਿਆਣਾ, ਅੰਮ੍ਰਿਤਸਰ, ਹਰਿਦੁਆਰ',
      question: 'ਆਪਣਾ ਸਵਾਲ ਜਾਂ ਸਮੱਸਿਆ ਵਿਸਥਾਰ ਨਾਲ ਲਿਖੋ...',
    },
    submitBtn: 'WhatsApp ਸੁਨੇਹਾ ਤਿਆਰ ਕਰੋ →',
    backBtn: '← ਵਾਪਸ ਸੇਵਾਵਾਂ',
    sidebarTitle: 'ਸਲਾਹ ਵਿੱਚ ਕੀ ਸਾਂਝਾ ਕਰੀਏ?',
    sidebarDesc: 'ਸਹੀ ਵੈਦਿਕ ਸਲਾਹ ਲਈ ਇਹ ਵੇਰਵੇ ਜ਼ਰੂਰੀ ਹਨ:',
    sidebarQuote: '“ਸਲਾਹ ਫ਼ੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮਾਂ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਤੋਂ ਬਾਅਦ ਸਾਂਝਾ ਕੀਤਾ ਜਾਵੇਗਾ।”',
    stepsTitle: 'ਸਲਾਹ ਪ੍ਰਕਿਰਿਆ (6 ਸੌਖੇ ਕਦਮ)',
    directContactTitle: 'ਸਿੱਧਾ ਸੰਪਰਕ ਸੂਤਰ',
    disclaimer: 'ਜੋਤਿਸ਼ ਸਲਾਹ ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ ਲਈ ਹੈ। ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਵਿੱਚ ਪੱਕੇ ਨਤੀਜੇ ਦੀ ਗਾਰੰਟੀ ਨਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ।',
    statusOpening: 'ਤੁਹਾਡਾ ਸੁਨੇਹਾ ਹੇਠਾਂ ਤਿਆਰ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਵੇਰਵੇ ਜਾਂਚ ਕੇ WhatsApp ਤੇ ਭੇਜੋ ਦਬਾਓ।',
  },
};
