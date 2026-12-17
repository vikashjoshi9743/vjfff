import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

export type Language = 'hi' | 'en' | 'pa';

export const LANGUAGE_OPTIONS: { code: Language; shortLabel: string; nativeLabel: string; ariaLabel: string }[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', ariaLabel: 'Read in English' },
  { code: 'hi', shortLabel: 'हिं', nativeLabel: 'हिंदी', ariaLabel: 'हिंदी में पढ़ें' },
  { code: 'pa', shortLabel: 'ਪੰ', nativeLabel: 'ਪੰਜਾਬੀ', ariaLabel: 'ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ' },
];

export interface TickerCopyItem {
  icon: string;
  badge: string;
  title: string;
  desc: string;
}

export interface ProblemCardTranslation {
  title: string;
  tag: string;
  description: string;
  symptoms: [string, string, string];
}

export interface Translations {
  utilityBar: {
    ashram: string;
    hours: string;
    confidential: string;
    switchLangAria: string;
  };
  nav: {
    home: string;
    services: string;
    kundli: string;
    rashifal: string;
    about: string;
    blog: string;
    contact: string;
    consultBtn: string;
    consultBtnMobile: string;
    dropdownTitle: string;
    dropdownViewAll: string;
    allServicesMobile: string;
    whatsappMobile: string;
    readLangLabel: string;
  };
  ticker: {
    label: string;
    regionAria: string;
    hoverHint: string;
    pause: string;
    play: string;
    pauseAria: string;
    playAria: string;
    items: TickerCopyItem[];
  };
  hero: {
    ashramTag: string;
    headingLine1: string;
    headingHighlight: string;
    subtitle: string;
    description: string;
    primaryCta: string;
    whatsappCta: string;
    whatsappReply: string;
    trust: {
      ratingTitle: string;
      ratingSub: string;
      expTitle: string;
      expSub: string;
      phdTitle: string;
      phdSub: string;
      privTitle: string;
      privSub: string;
    };
  };
  marquee: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    viewDetails: string;
  };
  gunaMilan: {
    badge: string;
    quickPreview: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    disclaimer: string;
    boyLabel: string;
    boySub: string;
    girlLabel: string;
    girlSub: string;
    placeholder: string;
    submitBtn: string;
    resetBtn: string;
    modalBadge: string;
    modalNote: string;
    modalWaBtn: string;
    highRating: string;
    goodRating: string;
    balancedRating: string;
  };
  problems: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    subtext: string;
    trustSecret: string;
    trustFast: string;
    trustHappy: string;
    tabs: {
      all: string;
      love: string;
      dispute: string;
      career: string;
      spiritual: string;
    };
    confidentialBadge: string;
    symptomsHeading: string;
    waBtn: string;
    callBtn: string;
    detailsBtn: string;
    helplineBadge: string;
    helplineHeading: string;
    helplineDesc: string;
    helplineWa: string;
    cards: Record<string, ProblemCardTranslation>;
  };
  trustStats: {
    badge: string;
    heading: string;
    subtitle: string;
    serviceTag: string;
    viewDetails: string;
    verifiedTradition: string;
  };
  servicesSection: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    subtext: string;
    feeNotice: string;
    viewAllBtn: string;
    bannerTitle: string;
    bannerDesc: string;
    waBtn: string;
  };
  founder: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    para1: string;
    para2: string;
    photoNotice: string;
    credSlotTitle: string;
    credSlotDesc: string;
    vedicAuth: string;
    f1Title: string;
    f1Desc: string;
    f2Title: string;
    f2Desc: string;
    f3Title: string;
    f3Desc: string;
    f4Title: string;
    f4Desc: string;
    readMoreBtn: string;
    viewServicesBtn: string;
  };
  steps: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    feeBanner: string;
  };
  whyUs: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    verifiedLabel: string;
  };
  testimonialsPreview: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    gbpTitle: string;
    gbpDesc: string;
    viewAllBtn: string;
  };
  faq: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  birthForm: {
    badge: string;
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    feeNotice: string;
    nameLabel: string;
    namePlaceholder: string;
    dobLabel: string;
    tobLabel: string;
    tobUnknownLabel: string;
    pobLabel: string;
    pobPlaceholder: string;
    countryLabel: string;
    countryPlaceholder: string;
    categoryLabel: string;
    concernLabel: string;
    concernPlaceholder: string;
    contactMethodLabel: string;
    contactMethods: { whatsapp: string; phone: string; email: string };
    contactDetailLabelPhone: string;
    contactDetailLabelEmail: string;
    contactDetailPlaceholderPhone: string;
    contactDetailPlaceholderEmail: string;
    consentPrefix: string;
    privacyPolicyLink: string;
    consentSuffix: string;
    privacyNote: string;
    submitBtn: string;
    preparingBtn: string;
    directWa: string;
    submittedTitle: string;
    submittedDesc: string;
    previewLabel: string;
    copyBtn: string;
    copiedBtn: string;
    sendWaBtn: string;
    refillBtn: string;
    errors: {
      name: string;
      dob: string;
      tob: string;
      pob: string;
      country: string;
      category: string;
      concern: string;
      contactPhone: string;
      contactEmail: string;
      consent: string;
    };
  };
  contactSection: {
    badge: string;
    heading: string;
    subtitle: string;
    waDesc: string;
    waBtn: string;
    emailDesc: string;
    emailBtn: string;
    locDesc: string;
    locBtn: string;
    instaDesc: string;
    instaBtn: string;
    bannerKicker: string;
    bannerTitle: string;
    bannerDesc: string;
    contactPageBtn: string;
  };
  privacyBanner: {
    label: string;
    text: string;
  };
  finalCta: {
    headingStart: string;
    headingHighlight: string;
    subtitle: string;
    primaryBtn: string;
    waBtn: string;
    pill1: string;
    pill2: string;
    pill3: string;
  };
  footer: {
    bio: string;
    quickLinksHeading: string;
    servicesHeading: string;
    contactHeading: string;
    followInsta: string;
    disclaimerLabel: string;
    disclaimerText: string;
    rights: string;
    privacyPolicy: string;
    terms: string;
    links: {
      home: string;
      about: string;
      services: string;
      kundli: string;
      rashifal: string;
      blog: string;
      testimonials: string;
      consultation: string;
      contact: string;
    };
  };
  floating: {
    widgetTitle: string;
    panditName: string;
    panditSub: string;
    privacy: string;
    waBtn: string;
    callBtn: string;
    formLink: string;
    triggerTitle: string;
    triggerSub: string;
    mobileCall: string;
    mobileWa: string;
    mobileForm: string;
  };
  loadingText: string;
}

const TRANSLATIONS: Record<Language, Translations> = {
  hi: {
    utilityBar: {
      ashram: 'पंडित सरवन जी · हरिद्वार आश्रम',
      hours: 'समय: 8 AM – 10 PM IST',
      confidential: 'गोपनीय परामर्श',
      switchLangAria: 'भाषा चुनें',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      kundli: 'Kundli',
      rashifal: 'Rashifal',
      about: 'About',
      blog: 'Blog',
      contact: 'Contact',
      consultBtn: 'परामर्श लें',
      consultBtnMobile: 'परामर्श लें (Book Consultation)',
      dropdownTitle: 'सभी 8 मुख्य ज्योतिषीय श्रेणियां',
      dropdownViewAll: 'सभी सेवाएं देखें',
      allServicesMobile: 'सभी सेवाएं (All Services)',
      whatsappMobile: 'WhatsApp पर संपर्क करें',
      readLangLabel: 'भाषा चुनें (Language)',
    },
    ticker: {
      label: 'विशेष संदेश',
      regionAria: 'विशेष घोषणा एवं संदेश',
      hoverHint: 'कर्सर रखने पर यह रुक जाएगा ताकि आप आराम से पढ़ सकें',
      pause: 'रोकें',
      play: 'शुरू करें',
      pauseAria: 'संदेश रोकें',
      playAria: 'संदेश शुरू करें',
      items: [
        { icon: '🔱', badge: 'स्वागतम्', title: 'पंडित सरवन जी (हरिद्वार)', desc: 'में आपका हार्दिक स्वागत है। 30+ वर्षों का प्रामाणिक वैदिक अनुभव।' },
        { icon: '❤️', badge: 'प्रेम व विवाह', title: 'लव प्रॉब्लम व विवाह परामर्श', desc: 'रिलेशनशिप मार्गदर्शन, कुंडली मिलान एवं दांपत्य सुख हेतु शास्त्रीय समाधान।' },
        { icon: '💼', badge: 'करियर', title: 'नौकरी, व्यापार व प्रमोशन', desc: 'करियर में आ रही बाधाएं, व्यवसाय में वृद्धि और सही दिशा का ज्ञान।' },
        { icon: '🕉️', badge: 'कुंडली', title: 'संपूर्ण जन्म कुंडली विश्लेषण', desc: 'ग्रह-गोचर, दशा-महादशा, कालसर्प व मांगलिक दोष का सटीक अध्ययन।' },
        { icon: '🏡', badge: 'वास्तु', title: 'गृह एवं व्यापारिक वास्तु', desc: 'बिना तोड़-फोड़ सरल वास्तु उपाय जिससे घर और दुकान में सुख-समृद्धि आए।' },
        { icon: '✈️', badge: 'विदेश योग', title: 'विदेश यात्रा एवं वीज़ा परामर्श', desc: 'कुंडली के 9वें व 12वें भाव के आधार पर विदेश जाने के योग की जांच।' },
        { icon: '👶', badge: 'पारिवारिक सुख', title: 'संतान एवं पारिवारिक मार्गदर्शन', desc: 'संतान प्राप्ति में बाधा निवारण एवं पारिवारिक शांति के विशेष वैदिक उपाय।' },
        { icon: '💰', badge: 'धन-समृद्धि', title: 'आर्थिक स्थिरता एवं धन वृद्धि', desc: 'अटके हुए धन की प्राप्ति और कर्ज मुक्ति के लिए पारंपरिक मार्गदर्शन।' },
      ],
    },
    hero: {
      ashramTag: 'हरिद्वार आश्रम',
      headingLine1: 'आपकी जन्म कुंडली,',
      headingHighlight: 'संतुलित वैदिक मार्गदर्शन',
      subtitle: 'Authentic Vedic Astrology, Kundli & Vastu Guidance',
      description: 'हरिद्वार की पारंपरिक वैदिक ज्योतिष परंपरा एवं संस्कृत शोध (Ph.D.) पर आधारित प्रेम संबंध, विवाह, करियर, व्यापार, कुंडली विश्लेषण व गृह वास्तु हेतु व्यक्तिगत और गोपनीय परामर्श प्राप्त करें।',
      primaryCta: 'मुख्य परामर्श श्रेणियां देखें',
      whatsappCta: 'WhatsApp पर परामर्श करें',
      whatsappReply: '· 8 AM – 10 PM IST',
      trust: {
        ratingTitle: 'व्यक्तिगत कुंडली अध्ययन',
        ratingSub: 'सीधा 1-on-1 परामर्श',
        expTitle: '30+ वर्ष अनुभव',
        expSub: 'हरिद्वार ज्योतिष परंपरा',
        phdTitle: 'Ph.D. संस्कृत',
        phdSub: 'शास्त्रीय अध्ययन व परंपरा',
        privTitle: 'गोपनीय परामर्श',
        privSub: 'व्यक्तिगत जानकारी सुरक्षित',
      },
    },
    marquee: {
      badge: '🔮 Consultation Services',
      headingStart: 'अपने विषय से जुड़ी',
      headingHighlight: 'सेवा चुनें',
      subtitle: 'किसी भी सेवा पर क्लिक करके उसके बारे में पूरी जानकारी देखें।',
      viewDetails: 'विवरण देखें',
    },
    gunaMilan: {
      badge: '36 गुण मिलान',
      quickPreview: 'Quick Preview',
      headingStart: '❤️ रिश्ते की एक',
      headingHighlight: 'छोटी सी झलक',
      subtitle: 'अपने और अपने पार्टनर के नाम दर्ज करें और देखें आपकी जोड़ी की compatibility कैसी दिखती है।',
      disclaimer: '* यह केवल एक quick/demo compatibility preview है। वास्तविक 36 गुण मिलान के लिए जन्म विवरण आवश्यक होते हैं।',
      boyLabel: 'वर का नाम',
      boySub: 'लड़के का नाम',
      girlLabel: 'वधू का नाम',
      girlSub: 'लड़की का नाम',
      placeholder: 'नाम लिखें',
      submitBtn: '💞 गुण मिलान देखें →',
      resetBtn: '↻ फिर से देखें',
      modalBadge: 'Quick Match Result',
      modalNote: 'सटीक 36 गुण मिलान और कुंडली विश्लेषण के लिए सीधे पंडित जी से WhatsApp पर बात करें।',
      modalWaBtn: 'WhatsApp पर आगे बात करें',
      highRating: 'उत्कृष्ट मेल • High Harmony',
      goodRating: 'अनुकूल मेल • Good Bonding',
      balancedRating: 'संतुलित मेल • Balanced Connection',
    },
    problems: {
      badge: 'गोपनीय वैदिक परामर्श • हरिद्वार पीठ',
      headingStart: 'जीवन की चुनौतियों पर',
      headingHighlight: 'स्पष्ट व सात्विक मार्गदर्शन',
      subtitle: 'प्रेम, विवाह, परिवार, नौकरी या व्यापार — अपनी परिस्थिति चुनें और व्यक्तिगत मार्गदर्शन पाएं।',
      subtext: 'पंडित सरवन जी (Ph.D. संस्कृत, हरिद्वार परंपरा) द्वारा प्रत्येक विषय का शांत, निजी एवं शास्त्रोक्त अध्ययन किया जाता है।',
      trustSecret: 'गोपनीय परामर्श प्रक्रिया',
      trustFast: 'सुविधाजनक WhatsApp संवाद',
      trustHappy: 'व्यक्तिगत 1-on-1 अध्ययन',
      tabs: {
        all: 'सभी समस्याएं',
        love: 'प्रेम व विवाह समस्या',
        dispute: 'पति-पत्नी व पारिवारिक क्लेश',
        career: 'करियर, नौकरी व व्यापार',
        spiritual: 'दोष व नज़र निवारण',
      },
      confidentialBadge: 'गोपनीय',
      symptomsHeading: 'मुख्य विषय एवं लक्षण:',
      waBtn: 'WhatsApp पर पूछें',
      callBtn: 'कॉल करें',
      detailsBtn: 'विस्तार देखें',
      helplineBadge: 'प्रत्यक्ष परामर्श • 8 AM – 10 PM IST • भारत व विदेश (NRI)',
      helplineHeading: 'क्या आप किसी रिश्ते या महत्वपूर्ण निर्णय को लेकर उलझन में हैं?',
      helplineDesc: 'बिना किसी भय या भ्रम के सीधे पंडित सरवन जी से व्यक्तिगत चर्चा करें और अपनी कुंडली के अनुसार स्पष्ट मार्गदर्शन प्राप्त करें।',
      helplineWa: 'सीधे WhatsApp पर बात करें',
      cards: {},
    },
    trustStats: {
      badge: 'प्रामाणिक वैदिक परंपरा एवं परिचय',
      heading: 'पंडित सरवन जी — अनुभवी वैदिक मार्गदर्शन',
      subtitle: 'हरिद्वार की पवित्र ज्योतिष परंपरा, पाराशरी कुंडली अध्ययन और वास्तु सिद्धांतों पर आधारित सात्विक, निष्पक्ष एवं व्यक्तिगत परामर्श।',
      serviceTag: 'वैदिक परामर्श',
      viewDetails: 'विस्तार से पढ़ें',
      verifiedTradition: '✓ पारंपरिक वैदिक पद्धति',
    },
    servicesSection: {
      badge: '6 प्रमुख परामर्श श्रेणियां • MAIN CATEGORIES',
      headingStart: '6 प्रमुख ज्योतिषीय',
      headingHighlight: 'परामर्श श्रेणियां',
      subtitle: 'अपनी आवश्यकता के अनुसार नीचे दी गई मुख्य श्रेणी चुनें और विस्तृत जानकारी देखें।',
      subtext: 'पंडित सरवन जी द्वारा कुंडली के ग्रहों, भावों एवं दशा चक्र का व्यक्तिगत विश्लेषण कर व्यावहारिक व सात्विक समाधान प्रदान किया जाता है।',
      feeNotice: 'परामर्श शुल्क और उपलब्ध समय (Availability) की जानकारी आपकी पूछताछ के बाद साझा की जाएगी।',
      viewAllBtn: 'सभी 44 सेवाएं एवं विषय देखें',
      bannerTitle: 'क्या आपकी समस्या किसी विशेष विषय से संबंधित है?',
      bannerDesc: 'सीधे WhatsApp पर अपना प्रश्न भेजें या नीचे दिए गए जन्म विवरण फॉर्म द्वारा परामर्श शुरू करें।',
      waBtn: 'WhatsApp पर पूछें',
    },
    founder: {
      badge: 'पंडित सरवन जी से मिलें • MEET PANDIT JI',
      headingStart: 'जीवन के सवालों को समझने की',
      headingHighlight: 'एक शांत और प्रामाणिक शुरुआत।',
      subtitle: 'हरिद्वार की पारंपरिक वैदिक ज्योतिष परंपरा से व्यक्तिगत मार्गदर्शन।',
      para1: 'हर व्यक्ति के जीवन में ऐसे समय आते हैं जब सही दिशा को लेकर मन में सवाल होते हैं। वैदिक ज्योतिष और कुंडली के माध्यम से अपने जीवन के विभिन्न पहलुओं को समझने के लिए व्यक्तिगत मार्गदर्शन प्राप्त करें।',
      para2: 'हरिद्वार में वर्षों से पंडित सरवन जी द्वारा पारंपरिक पाराशरी पद्धति एवं गृह वास्तु सिद्धांतों के अनुसार बिना किसी भय, अंधविश्वास या अवास्तविक दावे के स्पष्ट एवं सात्विक परामर्श प्रदान किया जाता है।',
      photoNotice: 'प्रतिनिधि चित्र · सत्यापित वास्तविक फोटोग्राफ व प्रमाणपत्र शीघ्र अपडेट किए जाएंगे',
      credSlotTitle: 'प्रमाणपत्र एवं सम्मान अभिलेख (Verification Pending)',
      credSlotDesc: 'संस्कृत शिक्षा, शास्त्रीय प्रमाणपत्र एवं वास्तविक फोटोग्राफ अपलोड हेतु सुरक्षित स्थान — कोई अपुष्ट मेडल या पुरस्कार प्रदर्शित नहीं किया जाता।',
      vedicAuth: 'वैदिक प्रमाणिकता',
      f1Title: 'शुद्ध वैदिक विश्लेषण',
      f1Desc: 'ग्रह दशा व गोचर का सूक्ष्म पाराशरी अध्ययन',
      f2Title: 'Ph.D. संस्कृत पृष्ठभूमि',
      f2Desc: 'शास्त्रों का गहन अध्ययन (प्रमाणपत्र सत्यापन लंबित)',
      f3Title: 'व्यावहारिक एवं सरल उपाय',
      f3Desc: 'सात्विक, सुलभ एवं बिना भय का मार्गदर्शन',
      f4Title: 'पूर्ण गोपनीयता',
      f4Desc: 'आपकी जानकारी केवल परामर्श हेतु सुरक्षित व निजी',
      readMoreBtn: 'पंडित जी के बारे में पढ़ें',
      viewServicesBtn: 'सभी सेवाएं देखें',
    },
    steps: {
      badge: '6-चरणीय परामर्श प्रक्रिया • 6-STEP PROCESS',
      headingStart: 'परामर्श कैसे',
      headingHighlight: 'शुरू करें?',
      subtitle: 'सरल 6 चरणों में अपनी जन्म जानकारी साझा करें और पारदर्शी वैदिक मार्गदर्शन प्राप्त करें।',
      feeBanner: 'परामर्श शुल्क और उपलब्ध समय की जानकारी आपकी पूछताछ (Enquiry) के बाद साझा की जाएगी।',
    },
    whyUs: {
      badge: 'विश्वसनीयता एवं नैतिकता • WHY CHOOSE PANDIT JI',
      headingStart: 'क्यों चुनें',
      headingHighlight: 'पंडित सरवन जी?',
      subtitle: 'सात्विक वैदिक साधना और हरिद्वार की परंपरा पर आधारित पारदर्शी व संवेदनशील मार्गदर्शन।',
      verifiedLabel: 'नैतिक एवं पारदर्शी पद्धति',
    },
    testimonialsPreview: {
      badge: 'जातक अनुभव • CLIENT EXPERIENCES',
      headingStart: 'परामर्श से जुड़े',
      headingHighlight: 'वास्तविक अनुभव',
      subtitle: 'भारत और विदेश से परामर्श लेने वाले जातकों के संकलित अनुभव।',
      gbpTitle: 'Google Business Profile समीक्षाएं — उपलब्ध नहीं (Integration Ready)',
      gbpDesc: 'Google Business Profile समीक्षाएं वर्तमान में सक्रिय नहीं हैं। वेबसाइट पर कोई अपुष्ट स्टार रेटिंग या नकली Google बैज प्रदर्शित नहीं किए जाते।',
      viewAllBtn: 'सभी अनुभव पढ़ें',
    },
    faq: {
      badge: 'अक्सर पूछे जाने वाले प्रश्न • FAQ',
      headingStart: 'परामर्श से जुड़े',
      headingHighlight: 'सामान्य प्रश्न',
      subtitle: 'जन्म समय, शुल्क प्रक्रिया, गोपनीयता और परामर्श विधि से जुड़े मुख्य उत्तर।',
      items: [
        {
          q: 'परामर्श शुल्क (Fees) और उपलब्ध समय (Availability) कैसे पता चलता है?',
          a: 'हम वेबसाइट पर कोई मनमाना शुल्क या खाली स्लॉट नहीं दिखाते। आपकी पूछताछ (Enquiry) प्राप्त होने के बाद परामर्श शुल्क और उपलब्ध समय साझा किया जाएगा।',
        },
        {
          q: 'यदि मुझे अपना सटीक जन्म समय ज्ञात न हो तो क्या परामर्श मिल सकता है?',
          a: 'जी हाँ। आप फॉर्म में "जन्म समय अज्ञात है" विकल्प चुन सकते हैं। ऐसे में लगभग समय या प्रश्न कुंडली (Prashna Kundli) पद्धति से मार्गदर्शन किया जाता है।',
        },
        {
          q: 'फॉर्म भरने के बाद मेरी जानकारी कैसे भेजी जाती है?',
          a: 'फॉर्म आपकी जानकारी को व्यवस्थित WhatsApp संदेश में तैयार करता है। फिर आप स्वयं "WhatsApp पर भेजें" बटन पर क्लिक करके अपना संदेश प्रेषित करते हैं।',
        },
        {
          q: 'क्या मेरी जन्म जानकारी और समस्या गुप्त रखी जाती है?',
          a: 'हाँ। आपकी व्यक्तिगत जानकारी किसी तीसरे पक्ष को नहीं बेची या साझा की जाती और इसका उपयोग केवल आपके परामर्श के लिए किया जाता है।',
        },
        {
          q: 'परामर्श किन भाषाओं में उपलब्ध है?',
          a: 'आप अपनी सुविधा अनुसार अंग्रेज़ी (English), हिंदी (Hindi) या पंजाबी (Punjabi) में संवाद कर सकते हैं।',
        },
      ],
    },
    birthForm: {
      badge: 'जन्म विवरण पूछताछ फॉर्म • ENQUIRY FORM',
      headingStart: 'अपनी जन्म जानकारी',
      headingHighlight: 'साझा करें',
      subtitle: 'सटीक कुंडली अध्ययन के लिए नीचे सभी आवश्यक जन्म विवरण भरें। विवरण जांचकर सीधे WhatsApp पर भेजें।',
      feeNotice: 'परामर्श शुल्क और उपलब्ध समय की जानकारी आपकी पूछताछ के बाद साझा की जाएगी।',
      nameLabel: '1. पूरा नाम (Full Name)',
      namePlaceholder: 'उदा. राहुल शर्मा',
      dobLabel: '2. जन्म तिथि (Date of Birth)',
      tobLabel: '3. जन्म समय (Birth Time)',
      tobUnknownLabel: 'मुझे सटीक जन्म समय ज्ञात नहीं है',
      pobLabel: '4. जन्म स्थान (शहर / जिला / राज्य)',
      pobPlaceholder: 'उदा. हरिद्वार, उत्तराखंड',
      countryLabel: '5. देश (Country)',
      countryPlaceholder: 'देश चुनें (जैसे India, Canada, UK, USA)',
      categoryLabel: '6. परामर्श श्रेणी (Consultation Category)',
      concernLabel: '7. आपकी समस्या / प्रश्न',
      concernPlaceholder: 'अपना प्रश्न स्पष्ट रूप से लिखें (जैसे विवाह, करियर, व्यापार, कुंडली, वास्तु)...',
      contactMethodLabel: '8. संपर्क का पसंदीदा माध्यम (Preferred Contact)',
      contactMethods: {
        whatsapp: 'WhatsApp',
        phone: 'फ़ोन कॉल (Phone Call)',
        email: 'ईमेल (Email)',
      },
      contactDetailLabelPhone: 'WhatsApp / मोबाइल नंबर',
      contactDetailLabelEmail: 'आपका ईमेल पता',
      contactDetailPlaceholderPhone: 'उदा. +91 98XXXXXXXX',
      contactDetailPlaceholderEmail: 'example@email.com',
      consentPrefix: 'मैं अपनी जानकारी परामर्श हेतु साझा करने की सहमति देता/देती हूँ और मैंने',
      privacyPolicyLink: 'गोपनीयता नीति (Privacy Policy)',
      consentSuffix: 'पढ़ ली है।',
      privacyNote: 'आपकी जानकारी केवल आपके परामर्श हेतु सुरक्षित रखी जाती है।',
      submitBtn: 'WhatsApp संदेश तैयार करें →',
      preparingBtn: 'संदेश तैयार किया जा रहा है...',
      directWa: 'या सीधे WhatsApp पर संपर्क करें:',
      submittedTitle: 'आपका संदेश WhatsApp पर भेजने के लिए तैयार है',
      submittedDesc: 'कृपया नीचे दिए गए संदेश की समीक्षा करें और अपनी पूछताछ पूरी करने के लिए "WhatsApp पर भेजें" बटन पर क्लिक करें।',
      previewLabel: 'संदेश पूर्वावलोकन (Message Preview)',
      copyBtn: 'संदेश कॉपी करें',
      copiedBtn: 'कॉपी हो गया ✓',
      sendWaBtn: 'WhatsApp पर भेजें',
      refillBtn: 'विवरण बदलें / फिर से भरें',
      errors: {
        name: 'कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।',
        dob: 'कृपया अपनी जन्म तिथि चुनें।',
        tob: 'कृपया जन्म समय दर्ज करें या "जन्म समय अज्ञात है" विकल्प चुनें।',
        pob: 'कृपया अपना जन्म स्थान (शहर/राज्य) लिखें।',
        country: 'कृपया अपना देश चुनें या लिखें।',
        category: 'कृपया परामर्श श्रेणी चुनें।',
        concern: 'कृपया अपनी समस्या या प्रश्न कम से कम 10 अक्षरों में लिखें।',
        contactPhone: 'कृपया मान्य WhatsApp या मोबाइल नंबर दर्ज करें।',
        contactEmail: 'कृपया मान्य ईमेल पता दर्ज करें।',
        consent: 'आगे बढ़ने के लिए कृपया गोपनीयता सहमति बॉक्स चुनें।',
      },
    },
    contactSection: {
      badge: 'सीधा संपर्क • DIRECT CONTACT',
      heading: 'संपर्क सूत्र एवं कार्यालय',
      subtitle: 'पंडित सरवन जी से परामर्श या जानकारी हेतु नीचे दिए गए माध्यमों से सीधे संपर्क करें।',
      waDesc: 'जन्म विवरण व त्वरित संदेश भेजने के लिए',
      waBtn: 'WhatsApp खोलें',
      emailDesc: 'विस्तृत कुंडली विवरण एवं परामर्श के लिए',
      emailBtn: 'Email भेजें',
      locDesc: 'पवित्र गंगा तट, हरिद्वार (उत्तराखंड)',
      locBtn: 'हरिद्वार धाम',
      instaDesc: 'दैनिक ज्योतिष विचार व नए अपडेट्स',
      instaBtn: 'Instagram देखें',
      bannerKicker: 'DIRECT ASSISTANCE',
      bannerTitle: 'सीधा और विश्वसनीय संपर्क',
      bannerDesc: 'आपकी सुविधा अनुसार किसी भी माध्यम से संदेश भेजें या संपर्क पेज देखें।',
      contactPageBtn: 'संपर्क पेज देखें',
    },
    privacyBanner: {
      label: 'गोपनीयता का भरोसा:',
      text: 'आपकी जानकारी हमारे लिए महत्वपूर्ण है। परामर्श के लिए भेजी गई व्यक्तिगत जानकारी को गोपनीय रखने का विशेष ध्यान रखा जाएगा।',
    },
    finalCta: {
      headingStart: 'क्या आपके मन में',
      headingHighlight: 'कोई सवाल है?',
      subtitle: 'अपनी समस्या साझा करें और परामर्श की शुरुआत करें।',
      primaryBtn: 'परामर्श लें',
      waBtn: 'WhatsApp करें',
      pill1: 'सीधा संपर्क',
      pill2: 'हरिद्वार परंपरा',
      pill3: '30+ वर्ष अनुभव',
    },
    footer: {
      bio: 'वैदिक ज्योतिष, कुंडली विश्लेषण एवं वास्तु परामर्श के माध्यम से जीवन के महत्वपूर्ण विषयों पर पंडित सरवन जी द्वारा प्रामाणिक व्यक्तिगत मार्गदर्शन।',
      quickLinksHeading: 'QUICK LINKS',
      servicesHeading: 'SERVICES',
      contactHeading: 'CONTACT & SOCIAL',
      followInsta: 'Follow on Instagram',
      disclaimerLabel: 'अस्वीकरण (Disclaimer):',
      disclaimerText: 'ज्योतिषीय मार्गदर्शन सूचनात्मक और आध्यात्मिक उद्देश्य के लिए है और यह पेशेवर चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प नहीं है।',
      rights: '© 2026 Love Astro Guide. सर्वाधिकार सुरक्षित। मार्गदर्शन: पंडित सरवन जी (हरिद्वार)।',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      links: {
        home: 'होम (Home)',
        about: 'हमारे बारे में (About)',
        services: 'सेवाएं (Services)',
        kundli: 'कुंडली (Kundli)',
        rashifal: 'राशिफल (Rashifal)',
        blog: 'आलेख (Blog)',
        testimonials: 'अनुभव (Testimonials)',
        consultation: 'परामर्श (Consultation)',
        contact: 'संपर्क (Contact)',
      },
    },
    floating: {
      widgetTitle: 'सीधा परामर्श',
      panditName: 'पंडित सरवन जी (हरिद्वार)',
      panditSub: '30+ वर्ष अनुभव · Ph.D. संस्कृत',
      privacy: 'गोपनीय एवं व्यक्तिगत परामर्श।',
      waBtn: 'WhatsApp पर पूछें',
      callBtn: 'कॉल करें: +91 7986877465',
      formLink: 'ऑनलाइन फॉर्म भरकर कुंडली दिखाएं →',
      triggerTitle: 'पंडित जी से बात करें',
      triggerSub: 'Call · WhatsApp · Kundli',
      mobileCall: 'कॉल करें',
      mobileWa: 'WhatsApp',
      mobileForm: 'फॉर्म',
    },
    loadingText: 'मार्गदर्शन लोड हो रहा है...',
  },

  en: {
    utilityBar: {
      ashram: 'Pandit Sarwan Ji · Haridwar Ashram',
      hours: '8 AM – 10 PM IST (Worldwide)',
      confidential: 'Confidential Guidance',
      switchLangAria: 'Select Language',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      kundli: 'Kundli',
      rashifal: 'Horoscope',
      about: 'About',
      blog: 'Blog',
      contact: 'Contact',
      consultBtn: 'Book Consult',
      consultBtnMobile: 'Book Consultation',
      dropdownTitle: 'All 8 Main Astrology Categories',
      dropdownViewAll: 'View All Services',
      allServicesMobile: 'All Services',
      whatsappMobile: 'Chat on WhatsApp',
      readLangLabel: 'Select Language',
    },
    ticker: {
      label: 'Live Notice',
      regionAria: 'Announcements and updates',
      hoverHint: 'Hover to pause and read comfortably',
      pause: 'Pause',
      play: 'Play',
      pauseAria: 'Pause announcement ticker',
      playAria: 'Play announcement ticker',
      items: [
        { icon: '🔱', badge: 'Welcome', title: 'Pandit Sarwan Ji (Haridwar)', desc: 'Welcomes you. 30+ years of authentic Vedic astrology experience.' },
        { icon: '❤️', badge: 'Love & Marriage', title: 'Love & Marriage Guidance', desc: 'Classical Vedic remedies for relationship harmony, Kundli matching & married life.' },
        { icon: '💼', badge: 'Career', title: 'Job, Business & Promotion', desc: 'Clear direction to overcome career hurdles and grow your business.' },
        { icon: '🕉️', badge: 'Kundli', title: 'Complete Birth Chart Analysis', desc: 'Accurate study of planetary transits, Dasha, Kaal Sarp & Manglik Dosha.' },
        { icon: '🏡', badge: 'Vastu', title: 'Home & Commercial Vastu', desc: 'Simple non-demolition Vastu remedies for peace and prosperity.' },
        { icon: '✈️', badge: 'Abroad Yoga', title: 'Foreign Travel & Visa Guidance', desc: 'Check 9th & 12th house yogas for international travel and settlement.' },
        { icon: '👶', badge: 'Family Peace', title: 'Child & Family Guidance', desc: 'Traditional Vedic guidance for family harmony and childbirth blessings.' },
        { icon: '💰', badge: 'Prosperity', title: 'Financial Stability & Growth', desc: 'Practical Vedic guidance for stuck funds and debt relief.' },
      ],
    },
    hero: {
      ashramTag: 'Haridwar Ashram',
      headingLine1: 'Your Kundli, Your Story,',
      headingHighlight: 'Calm & Ethical Vedic Guidance.',
      subtitle: 'Traditional Vedic Astrology, Kundli & Vastu Consultation',
      description: 'Guided by traditional Haridwar Vedic astrology and Sanskrit scholarship (Ph.D.), receive calm, confidential 1-on-1 guidance for love, marriage, career, business, Kundli analysis, and Vastu.',
      primaryCta: 'Explore Consultation Areas',
      whatsappCta: 'Consult on WhatsApp',
      whatsappReply: '· 8 AM – 10 PM IST',
      trust: {
        ratingTitle: '1-on-1 Chart Study',
        ratingSub: 'Personal Kundli Analysis',
        expTitle: '30+ Years Practice',
        expSub: 'Haridwar Vedic Tradition',
        phdTitle: 'Ph.D. Sanskrit',
        phdSub: 'Scriptural Foundation',
        privTitle: 'Strictly Private',
        privSub: 'Confidential Consultation',
      },
    },
    marquee: {
      badge: '🔮 Consultation Services',
      headingStart: 'Choose Guidance For',
      headingHighlight: 'Your Life Area',
      subtitle: 'Click any service below to explore complete Vedic details and remedies.',
      viewDetails: 'View Details',
    },
    gunaMilan: {
      badge: '36 Guna Matching',
      quickPreview: 'Quick Preview',
      headingStart: '❤️ A Quick Glimpse of',
      headingHighlight: 'Your Compatibility',
      subtitle: 'Enter your name and your partner’s name to preview your relationship harmony score.',
      disclaimer: '* This is only a quick preview. Real 36 Guna Milan requires exact birth date, time & place.',
      boyLabel: 'Groom Name',
      boySub: 'Boy’s Name',
      girlLabel: 'Bride Name',
      girlSub: 'Girl’s Name',
      placeholder: 'Enter name',
      submitBtn: '💞 Check Match Score →',
      resetBtn: '↻ Check Again',
      modalBadge: 'Quick Match Result',
      modalNote: 'For accurate 36 Guna Milan and full Kundli analysis, connect with Pandit Ji directly on WhatsApp.',
      modalWaBtn: 'Continue on WhatsApp',
      highRating: 'Excellent Match • High Harmony',
      goodRating: 'Favourable Match • Good Bonding',
      balancedRating: 'Balanced Match • Growing Connection',
    },
    problems: {
      badge: 'Confidential Vedic Consultation • Haridwar Peeth',
      headingStart: 'Clear & Ethical Guidance For',
      headingHighlight: 'Important Life Questions',
      subtitle: 'Relationship harmony, marriage, family peace, career, or business — select your concern to connect on WhatsApp.',
      subtext: 'Every consultation by Pandit Sarwan Ji (Ph.D. Sanskrit, Haridwar Peeth) is private, respectful, and rooted in classical Vedic scriptures.',
      trustSecret: 'Private & Confidential',
      trustFast: 'Direct WhatsApp Access',
      trustHappy: 'Personal 1-on-1 Attention',
      tabs: {
        all: 'All Problems',
        love: 'Love & Marriage',
        dispute: 'Couple & Family',
        career: 'Career & Business',
        spiritual: 'Dosha & Protection',
      },
      confidentialBadge: 'Private',
      symptomsHeading: 'Key Signs & Concerns:',
      waBtn: 'Ask on WhatsApp',
      callBtn: 'Call Now',
      detailsBtn: 'View Details',
      helplineBadge: 'Direct Vedic Support • 8 AM – 10 PM IST • Worldwide NRI Access',
      helplineHeading: 'Facing Uncertainty in Relationships, Career, or Marriage?',
      helplineDesc: 'Speak calmly 1-on-1 with Pandit Sarwan Ji from Haridwar Peeth for balanced Vedic clarity without fear or pressure.',
      helplineWa: 'Chat Directly on WhatsApp',
      cards: {
        'bring-ex-back': {
          title: 'Lost Love & Reconnection Guidance',
          tag: 'Most Asked • Private',
          description: 'If your partner distanced suddenly, stopped talking, or misunderstandings strained your bond, calm Vedic planetary guidance helps restore clarity.',
          symptoms: ['Partner stopped replying or communication broke down', 'Third-person tension or distance creating strain', 'Guidance toward respectful mutual reconciliation'],
        },
        'love-marriage-approval': {
          title: 'Love Marriage & Family Approval',
          tag: 'Intercaste • Graha Shanti',
          description: 'When parents or relatives hesitate to approve your love marriage, reviewing 5th & 7th house factors supports harmonious understanding.',
          symptoms: ['Parents or relatives opposing love marriage', 'Caste or Kundli matching obstacles', 'Repeated delays in fixing wedding date'],
        },
        'husband-wife-dispute': {
          title: 'Husband–Wife Dispute & Peace',
          tag: 'Marriage Harmony • Peace',
          description: 'Constant arguments, mistrust, outside interference, or separation worries can be addressed through calm, traditional marital guidance.',
          symptoms: ['Daily household conflict and mental stress', 'Frequent anger or walking away from talks', 'Resolving separation strain thoughtfully'],
        },
        'breakup-distance': {
          title: 'Breakup & Sudden Distance',
          tag: 'Relationship Healing',
          description: 'When a long-term bond suddenly turns cold or indifferent, Venus and Moon remedies help restore warmth, trust, and communication.',
          symptoms: ['Partner suddenly turning distant or cold', 'Relationship nearing breakup without clear cause', 'Repeated misunderstandings and low trust'],
        },
        'family-inlaw-conflict': {
          title: 'In-Laws & Family Discord',
          tag: 'Family Harmony • Peace',
          description: 'Frequent clashes with in-laws or tension in a joint family steal mental peace. Sattvic Vedic remedies help restore warmth at home.',
          symptoms: ['Difficulty adjusting with in-laws or relatives', 'Ongoing family arguments draining peace', 'Heavy or tense atmosphere inside the house'],
        },
        'career-job-hurdles': {
          title: 'Career, Job & Promotion Delays',
          tag: 'Sun–Saturn Balance • 10th House',
          description: 'Not landing the right job despite hard work, failing interviews, or stalled promotion? Targeted 10th house analysis clarifies the path.',
          symptoms: ['Hard work not receiving fair position or pay', 'Office politics or friction with seniors', 'Long delays in securing a stable job'],
        },
        'business-financial-loss': {
          title: 'Business Loss & Stuck Money',
          tag: 'Financial Guidance • Vastu',
          description: 'Slow customer flow, repeated losses, stuck payments, or partnership setbacks can be examined through financial Kundli & shop Vastu.',
          symptoms: ['Sudden dip in daily sales or profit', 'Lent money or market payments stuck', 'Vastu imbalance or stress at workplace'],
        },
        'foreign-travel-visa': {
          title: 'Foreign Travel, Visa & PR',
          tag: '12th House Yoga • Travel Clarity',
          description: 'Planning to study or work abroad after visa delays? Analyse 9th & 12th house yogas and favourable Dasha timings.',
          symptoms: ['Repeated visa delays or pending files', 'Questions regarding PR or work permit timing', 'Sudden hurdles in overseas travel plans'],
        },
        'evil-eye-negative-energy': {
          title: 'Negativity & Mental Peace Relief',
          tag: 'Protection • Sattvic Prayers',
          description: 'Recurring unease, stalled plans, or restlessness at home can be eased with traditional Mahamrityunjaya and Vedic prayers.',
          symptoms: ['Unexplained heaviness or restlessness at home', 'Frequent minor setbacks and low energy', 'Tasks stalling close to completion'],
        },
        'manglik-delayed-marriage': {
          title: 'Manglik Dosha & Late Marriage',
          tag: 'Dosha Shanti • Marriage Yoga',
          description: 'Proposals breaking at the last moment due to Manglik or Nadi Dosha worries? Get honest Kundli matching & shanti clarity.',
          symptoms: ['Proposals ending unexpectedly before finalization', 'Horoscopes facing Manglik Dosha questions', 'Persistent delays in marriage yoga'],
        },
        'love-attraction-special': {
          title: 'Restore Affection & Mutual Warmth',
          tag: 'Venus Balance • Respectful Bond',
          description: 'When emotional warmth fades or communication stalls, sattvic Shukra guidance encourages care, patience, and mutual respect.',
          symptoms: ['Feeling disconnected from your partner', 'Declining affection, care, and attention', 'Strengthening long-term mutual devotion'],
        },
        'personal-1on1-consultation': {
          title: '1-on-1 Complete Kundli Reading',
          tag: 'Haridwar Peeth • Personal Study',
          description: 'A detailed personal phone or WhatsApp session covering planetary periods, Dasha timing, and thoughtful life decisions.',
          symptoms: ['Detailed reading of all 12 birth chart houses', 'Multi-year Dasha overview for career & family', 'Balanced guidance without superstition'],
        },
      },
    },
    trustStats: {
      badge: 'Authentic Vedic Experience & Trust',
      heading: 'Pandit Sarwan Ji — Traditional Haridwar Vedic Guidance',
      subtitle: 'Grounded in classical Parashari Kundli analysis and Vastu principles — honest, private, 1-on-1 consultation without exaggerated claims or unrealistic promises.',
      serviceTag: 'Vedic Guidance',
      viewDetails: 'Learn More About Practice',
      verifiedTradition: '✓ Classical Parashari & Vastu Tradition',
    },
    servicesSection: {
      badge: '6 MAIN CONSULTATION CATEGORIES',
      headingStart: 'Six Core Astrology',
      headingHighlight: 'Consultation Categories',
      subtitle: 'Choose the primary life area you wish to discuss and explore dedicated Vedic guidance.',
      subtext: 'Pandit Sarwan Ji studies planetary placements, houses, and Dasha cycles personally to offer clear, practical guidance.',
      feeNotice: 'Consultation fees and availability will be shared after your enquiry.',
      viewAllBtn: 'Explore All 44 Services & Topics',
      bannerTitle: 'Have a Specific or Multi-Faceted Question?',
      bannerDesc: 'Message directly on WhatsApp or submit your birth details in the form below to begin.',
      waBtn: 'Ask on WhatsApp',
    },
    founder: {
      badge: 'MEET PANDIT SARWAN JI • HARIDWAR',
      headingStart: 'Thoughtful Guidance Rooted in',
      headingHighlight: 'Classical Vedic Wisdom.',
      subtitle: 'Personal 1-on-1 consultation from Haridwar without fear or superstition.',
      para1: 'Everyone faces seasons of uncertainty around relationships, marriage timing, career shifts, or family decisions. Traditional Kundli study helps illuminate planetary timing and practical direction.',
      para2: 'Practicing from Haridwar with a Ph.D. in Sanskrit and over 30 years of Vedic study, Pandit Sarwan Ji provides calm, confidential, and honest guidance — without false claims or unrealistic guarantees.',
      photoNotice: 'Representation visual · Verified portrait photographs & certificates pending upload',
      credSlotTitle: 'Credentials & Certificates (Verification Pending)',
      credSlotDesc: 'Prepared slot for verified Sanskrit academic certificates and authentic Haridwar practice photos. No fabricated award badges are displayed.',
      vedicAuth: 'Vedic Authenticity',
      f1Title: 'Pure Vedic Analysis',
      f1Desc: 'Detailed Parashari study of Dasha & transits',
      f2Title: 'Ph.D. in Sanskrit',
      f2Desc: 'Scriptural foundation (certificate upload pending)',
      f3Title: 'Practical Simple Remedies',
      f3Desc: 'Sattvic, calm guidance without fear',
      f4Title: 'Confidential Handling',
      f4Desc: 'Birth details are used solely for your consultation',
      readMoreBtn: 'Read About Pandit Ji',
      viewServicesBtn: 'View All Services',
    },
    steps: {
      badge: '6-STEP CONSULTATION PROCESS',
      headingStart: 'How Your Consultation',
      headingHighlight: 'Works in 6 Steps',
      subtitle: 'Share your birth details, review your WhatsApp message, and receive clear availability details.',
      feeBanner: 'Consultation fees and availability will be shared after your enquiry.',
    },
    whyUs: {
      badge: 'ETHICAL STANDARDS • WHY CHOOSE PANDIT JI',
      headingStart: 'Why Consult',
      headingHighlight: 'Pandit Sarwan Ji?',
      subtitle: 'Calm, honest Vedic astrology guided by tradition, clarity, and strict personal privacy.',
      verifiedLabel: 'Transparent & Ethical Approach',
    },
    testimonialsPreview: {
      badge: 'CLIENT EXPERIENCES',
      headingStart: 'Experiences Shared by',
      headingHighlight: 'Consulted Families',
      subtitle: 'Archived feedback shared by individuals and families across India and abroad.',
      gbpTitle: 'Google Business Profile Reviews — Currently Unavailable (Integration Ready)',
      gbpDesc: 'Google Business Profile reviews are not integrated yet. We do not display unverified aggregate star ratings or fabricated review badges.',
      viewAllBtn: 'Read All Client Experiences',
    },
    faq: {
      badge: 'FREQUENTLY ASKED QUESTIONS',
      headingStart: 'Common Questions About',
      headingHighlight: 'Your Consultation',
      subtitle: 'Clear answers regarding birth time, fees & availability, privacy, and how enquiries work.',
      items: [
        {
          q: 'How are consultation fees and available timings shared?',
          a: 'We do not publish invented fees or automated calendar slots. Consultation fees and availability will be shared after your enquiry is reviewed.',
        },
        {
          q: 'What if I do not know my exact time of birth?',
          a: 'You can select "I do not know my exact birth time" in the enquiry form. Pandit Ji can guide you using an approximate window or Prashna Kundli.',
        },
        {
          q: 'What happens after I submit the Birth Details Enquiry Form?',
          a: 'Your details are formatted locally into a clean, structured WhatsApp enquiry preview. You review the message and click "Send on WhatsApp" yourself — no hidden forms or fake submissions.',
        },
        {
          q: 'How is my personal and birth data protected?',
          a: 'Your name, contact details, birth chart data, and questions are never sold or shared with third parties and are used exclusively for your consultation.',
        },
        {
          q: 'Which languages can I consult in?',
          a: 'Consultations are available comfortably in English, Hindi, and Punjabi via phone or WhatsApp call.',
        },
      ],
    },
    birthForm: {
      badge: 'BIRTH DETAILS ENQUIRY FORM',
      headingStart: 'Share Your',
      headingHighlight: 'Birth Details',
      subtitle: 'Complete the 11-field birth details form below to prepare your structured WhatsApp enquiry for Pandit Sarwan Ji.',
      feeNotice: 'Consultation fees and availability will be shared after your enquiry.',
      nameLabel: '1. Full Name',
      namePlaceholder: 'e.g. Rahul Sharma / Harpreet Singh',
      dobLabel: '2. Date of Birth',
      tobLabel: '3. Time of Birth',
      tobUnknownLabel: 'I do not know my exact birth time',
      pobLabel: '4. Birth Place (City / State)',
      pobPlaceholder: 'e.g. Haridwar, Ludhiana, London',
      countryLabel: '5. Country',
      countryPlaceholder: 'Select or enter your country',
      categoryLabel: '6. Consultation Category',
      concernLabel: '7. Your Question / Concern',
      concernPlaceholder: 'Describe your question clearly (e.g., relationship, marriage, career, business, Kundli, or Vastu)...',
      contactMethodLabel: '8. Preferred Contact Method',
      contactMethods: {
        whatsapp: 'WhatsApp',
        phone: 'Phone Call',
        email: 'Email',
      },
      contactDetailLabelPhone: 'WhatsApp / Phone Number (with country code)',
      contactDetailLabelEmail: 'Your Email Address',
      contactDetailPlaceholderPhone: 'e.g. +91 98XXXXXXXX or +1 6475551234',
      contactDetailPlaceholderEmail: 'example@email.com',
      consentPrefix: 'I agree to share these details for my consultation and have read the',
      privacyPolicyLink: 'Privacy Policy',
      consentSuffix: '.',
      privacyNote: 'Your birth details remain confidential and are used solely for your consultation.',
      submitBtn: 'Prepare WhatsApp Enquiry →',
      preparingBtn: 'Preparing Enquiry Preview...',
      directWa: 'Or contact directly on WhatsApp:',
      submittedTitle: 'Enquiry Ready to Send via WhatsApp',
      submittedDesc: 'Review your formatted enquiry below, then click "Send on WhatsApp" to open WhatsApp and deliver it directly to Pandit Sarwan Ji.',
      previewLabel: 'Formatted Enquiry Preview',
      copyBtn: 'Copy Enquiry Text',
      copiedBtn: 'Copied ✓',
      sendWaBtn: 'Send on WhatsApp',
      refillBtn: 'Edit Details',
      errors: {
        name: 'Please enter your full name (at least 2 characters).',
        dob: 'Please enter or select your date of birth.',
        tob: 'Please enter your birth time or check "I do not know my exact birth time".',
        pob: 'Please enter your birth place (city / state).',
        country: 'Please specify your country.',
        category: 'Please select a consultation category.',
        concern: 'Please describe your question (at least 10 characters).',
        contactPhone: 'Please enter a valid WhatsApp or phone number (7–15 digits).',
        contactEmail: 'Please enter a valid email address.',
        consent: 'Please confirm your Privacy Policy consent to continue.',
      },
    },
    contactSection: {
      badge: 'DIRECT CONTACT',
      heading: 'Contact & Ashram Office',
      subtitle: 'Reach Pandit Sarwan Ji directly through any convenient channel below.',
      waDesc: 'For birth details and instant messages',
      waBtn: 'Open WhatsApp',
      emailDesc: 'For detailed Kundli queries & emails',
      emailBtn: 'Send Email',
      locDesc: 'Sacred Ganga Banks, Haridwar (Uttarakhand)',
      locBtn: 'Haridwar Dham',
      instaDesc: 'Daily astrology thoughts & updates',
      instaBtn: 'Visit Instagram',
      bannerKicker: 'DIRECT ASSISTANCE',
      bannerTitle: 'Direct & Trusted Support',
      bannerDesc: 'Message at your convenience or visit the full contact page.',
      contactPageBtn: 'Open Contact Page',
    },
    privacyBanner: {
      label: 'Privacy Promise:',
      text: 'Your trust matters deeply. Every personal detail shared for consultation is kept strictly confidential.',
    },
    finalCta: {
      headingStart: 'Do You Have',
      headingHighlight: 'a Question on Your Mind?',
      subtitle: 'Share your concern and start your personal consultation today.',
      primaryBtn: 'Book Consultation',
      waBtn: 'WhatsApp Now',
      pill1: 'Direct Contact',
      pill2: 'Haridwar Tradition',
      pill3: '30+ Years Exp.',
    },
    footer: {
      bio: 'Authentic personal guidance in Vedic astrology, Kundli analysis, and Vastu consultation by Pandit Sarwan Ji (Haridwar).',
      quickLinksHeading: 'QUICK LINKS',
      servicesHeading: 'SERVICES',
      contactHeading: 'CONTACT & SOCIAL',
      followInsta: 'Follow on Instagram',
      disclaimerLabel: 'Disclaimer:',
      disclaimerText: 'Astrological guidance is for informational and spiritual purposes and is not a substitute for professional medical, legal, or financial advice.',
      rights: '© 2026 Love Astro Guide. All rights reserved. Guidance by Pandit Sarwan Ji (Haridwar).',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      links: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        kundli: 'Kundli',
        rashifal: 'Rashifal',
        blog: 'Blog',
        testimonials: 'Testimonials',
        consultation: 'Consultation',
        contact: 'Contact',
      },
    },
    floating: {
      widgetTitle: 'Direct Consultation',
      panditName: 'Pandit Sarwan Ji (Haridwar)',
      panditSub: '30+ Yrs Practice · Ph.D. Sanskrit',
      privacy: 'Confidential & personal consultation.',
      waBtn: 'Ask on WhatsApp',
      callBtn: 'Call: +91 7986877465',
      formLink: 'Fill birth details form →',
      triggerTitle: 'Talk to Pandit Ji',
      triggerSub: 'Call · WhatsApp · Kundli',
      mobileCall: 'Call',
      mobileWa: 'WhatsApp',
      mobileForm: 'Form',
    },
    loadingText: 'Loading guidance...',
  },

  pa: {
    utilityBar: {
      ashram: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ · ਹਰਿਦੁਆਰ ਆਸ਼ਰਮ',
      hours: 'ਸਮਾਂ: 8 AM – 10 PM IST',
      confidential: 'ਗੁਪਤ ਸਲਾਹ',
      switchLangAria: 'ਭਾਸ਼ਾ ਚੁਣੋ',
    },
    nav: {
      home: 'ਮੁੱਖ ਪੰਨਾ',
      services: 'ਸੇਵਾਵਾਂ',
      kundli: 'ਕੁੰਡਲੀ',
      rashifal: 'ਰਾਸ਼ੀਫਲ',
      about: 'ਸਾਡੇ ਬਾਰੇ',
      blog: 'ਲੇਖ',
      contact: 'ਸੰਪਰਕ',
      consultBtn: 'ਸਲਾਹ ਲਓ',
      consultBtnMobile: 'ਸਲਾਹ ਲਓ (Book Consultation)',
      dropdownTitle: 'ਸਾਰੀਆਂ 8 ਮੁੱਖ ਜੋਤਿਸ਼ ਸ਼੍ਰੇਣੀਆਂ',
      dropdownViewAll: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ',
      allServicesMobile: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ (All Services)',
      whatsappMobile: 'WhatsApp ਤੇ ਸੰਪਰਕ ਕਰੋ',
      readLangLabel: 'ਭਾਸ਼ਾ ਚੁਣੋ (Language)',
    },
    ticker: {
      label: 'ਖ਼ਾਸ ਸੁਨੇਹਾ',
      regionAria: 'ਖ਼ਾਸ ਸੂਚਨਾਵਾਂ ਅਤੇ ਸੁਨੇਹੇ',
      hoverHint: 'ਪੜ੍ਹਨ ਲਈ ਕਰਸਰ ਰੱਖ ਕੇ ਰੋਕੋ',
      pause: 'ਰੋਕੋ',
      play: 'ਸ਼ੁਰੂ ਕਰੋ',
      pauseAria: 'ਸੁਨੇਹਾ ਰੋਕੋ',
      playAria: 'ਸੁਨੇਹਾ ਸ਼ੁਰੂ ਕਰੋ',
      items: [
        { icon: '🔱', badge: 'ਜੀ ਆਇਆਂ ਨੂੰ', title: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ)', desc: 'ਵੱਲੋਂ ਤੁਹਾਡਾ ਹਾਰਦਿਕ ਸਵਾਗਤ ਹੈ। 30+ ਸਾਲਾਂ ਦਾ ਪ੍ਰਮਾਣਿਕ ਵੈਦਿਕ ਤਜਰਬਾ।' },
        { icon: '❤️', badge: 'ਪਿਆਰ ਤੇ ਵਿਆਹ', title: 'ਲਵ ਪ੍ਰੌਬਲਮ ਅਤੇ ਵਿਆਹ ਸਲਾਹ', desc: 'ਰਿਸ਼ਤਿਆਂ ਦਾ ਮਾਰਗਦਰਸ਼ਨ, ਕੁੰਡਲੀ ਮਿਲਾਨ ਅਤੇ ਖੁਸ਼ਹਾਲ ਵਿਆਹੁਤਾ ਜੀਵਨ ਦੇ ਉਪਾਅ।' },
        { icon: '💼', badge: 'ਕਰੀਅਰ', title: 'ਨੌਕਰੀ, ਵਪਾਰ ਅਤੇ ਤਰੱਕੀ', desc: 'ਕਰੀਅਰ ਦੀਆਂ ਰੁਕਾਵਟਾਂ ਦੂਰ ਕਰਨ ਅਤੇ ਵਪਾਰਕ ਵਾਧੇ ਲਈ ਸਹੀ ਦਿਸ਼ਾ।' },
        { icon: '🕉️', badge: 'ਕੁੰਡਲੀ', title: 'ਪੂਰੀ ਜਨਮ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ', desc: 'ਗ੍ਰਹਿ-ਗੋਚਰ, ਦਸ਼ਾ-ਮਹਾਦਸ਼ਾ, ਕਾਲਸਰਪ ਅਤੇ ਮਾਂਗਲਿਕ ਦੋਸ਼ ਦਾ ਸਟੀਕ ਅਧਿਐਨ।' },
        { icon: '🏡', badge: 'ਵਾਸਤੂ', title: 'ਘਰ ਅਤੇ ਵਪਾਰਕ ਵਾਸਤੂ', desc: 'ਬਿਨਾਂ ਤੋੜ-ਭੰਨ ਦੇ ਸੌਖੇ ਵਾਸਤੂ ਉਪਾਅ ਨਾਲ ਸੁੱਖ-ਸ਼ਾਂਤੀ ਅਤੇ ਬਰਕਤ।' },
        { icon: '✈️', badge: 'ਵਿਦੇਸ਼ ਯੋਗ', title: 'ਵਿਦੇਸ਼ ਯਾਤਰਾ ਅਤੇ ਵੀਜ਼ਾ ਸਲਾਹ', desc: 'ਕੁੰਡਲੀ ਦੇ 9ਵੇਂ ਤੇ 12ਵੇਂ ਭਾਵ ਅਨੁਸਾਰ ਵਿਦੇਸ਼ ਯਾਤਰਾ ਤੇ ਪੀ.ਆਰ. ਯੋਗ।' },
        { icon: '👶', badge: 'ਪਰਿਵਾਰਕ ਸੁੱਖ', title: 'ਸੰਤਾਨ ਅਤੇ ਪਰਿਵਾਰਕ ਸਲਾਹ', desc: 'ਪਰਿਵਾਰਕ ਸ਼ਾਂਤੀ ਅਤੇ ਸੰਤਾਨ ਸੁੱਖ ਲਈ ਖ਼ਾਸ ਵੈਦਿਕ ਮਾਰਗਦਰਸ਼ਨ।' },
        { icon: '💰', badge: 'ਧਨ-ਬਰਕਤ', title: 'ਆਰਥਿਕ ਸਥਿਰਤਾ ਅਤੇ ਤਰੱਕੀ', desc: 'ਫਸੇ ਹੋਏ ਪੈਸੇ ਦੀ ਪ੍ਰਾਪਤੀ ਅਤੇ ਕਰਜ਼ੇ ਤੋਂ ਰਾਹਤ ਲਈ ਪਰੰਪਰਾਗਤ ਸਲਾਹ।' },
      ],
    },
    hero: {
      ashramTag: 'ਹਰਿਦੁਆਰ ਆਸ਼ਰਮ',
      headingLine1: 'ਤੁਹਾਡੀ ਜਨਮ ਕੁੰਡਲੀ,',
      headingHighlight: 'ਸੰਤੁਲਿਤ ਵੈਦਿਕ ਮਾਰਗਦਰਸ਼ਨ।',
      subtitle: 'Traditional Vedic Astrology, Kundli & Vastu Consultation',
      description: 'ਹਰਿਦੁਆਰ ਦੀ ਪਵਿੱਤਰ ਜੋਤਿਸ਼ ਪਰੰਪਰਾ ਅਤੇ ਸੰਸਕ੍ਰਿਤ ਖੋਜ (Ph.D.) ਦੇ ਆਧਾਰ ਤੇ ਪਿਆਰ, ਵਿਆਹ, ਕਰੀਅਰ, ਵਪਾਰ, ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਘਰ ਵਾਸਤੂ ਦੀ ਪ੍ਰਮਾਣਿਕ ਤੇ ਗੁਪਤ ਸਲਾਹ ਪ੍ਰਾਪਤ ਕਰੋ।',
      primaryCta: 'ਮੁੱਖ ਸਲਾਹ ਸ਼੍ਰੇਣੀਆਂ ਵੇਖੋ',
      whatsappCta: 'WhatsApp ਤੇ ਸਲਾਹ ਲਓ',
      whatsappReply: '· 8 AM – 10 PM IST',
      trust: {
        ratingTitle: 'ਨਿੱਜੀ ਕੁੰਡਲੀ ਅਧਿਐਨ',
        ratingSub: '1-on-1 ਵਿਅਕਤੀਗਤ ਸਲਾਹ',
        expTitle: '30+ ਸਾਲ ਤਜਰਬਾ',
        expSub: 'ਹਰਿਦੁਆਰ ਜੋਤਿਸ਼ ਪਰੰਪਰਾ',
        phdTitle: 'Ph.D. ਸੰਸਕ੍ਰਿਤ',
        phdSub: 'ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ ਤੇ ਪਰੰਪਰਾ',
        privTitle: 'ਗੁਪਤ ਸਲਾਹ',
        privSub: 'ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਸੁਰੱਖਿਅਤ',
      },
    },
    marquee: {
      badge: '🔮 ਸਲਾਹ ਸੇਵਾਵਾਂ',
      headingStart: 'ਆਪਣੇ ਵਿਸ਼ੇ ਨਾਲ ਜੁੜੀ',
      headingHighlight: 'ਸੇਵਾ ਚੁਣੋ',
      subtitle: 'ਕਿਸੇ ਵੀ ਸੇਵਾ ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਉਸ ਬਾਰੇ ਪੂਰੀ ਜਾਣਕਾਰੀ ਵੇਖੋ।',
      viewDetails: 'ਵੇਰਵਾ ਵੇਖੋ',
    },
    gunaMilan: {
      badge: '36 ਗੁਣ ਮਿਲਾਨ',
      quickPreview: 'ਤੁਰੰਤ ਝਲਕ',
      headingStart: '❤️ ਰਿਸ਼ਤੇ ਦੀ ਇੱਕ',
      headingHighlight: 'ਛੋਟੀ ਜਿਹੀ ਝਲਕ',
      subtitle: 'ਆਪਣਾ ਅਤੇ ਆਪਣੇ ਸਾਥੀ ਦਾ ਨਾਮ ਲਿਖ ਕੇ ਆਪਣੀ ਜੋੜੀ ਦੀ ਸਾਂਝ (compatibility) ਵੇਖੋ।',
      disclaimer: '* ਇਹ ਸਿਰਫ਼ ਇੱਕ ਤੁਰੰਤ ਝਲਕ ਹੈ। ਅਸਲੀ 36 ਗੁਣ ਮਿਲਾਨ ਲਈ ਜਨਮ ਵੇਰਵੇ ਜ਼ਰੂਰੀ ਹਨ।',
      boyLabel: 'ਮੁੰਡੇ ਦਾ ਨਾਮ',
      boySub: 'ਵਰ ਦਾ ਨਾਮ',
      girlLabel: 'ਕੁੜੀ ਦਾ ਨਾਮ',
      girlSub: 'ਵਧੂ ਦਾ ਨਾਮ',
      placeholder: 'ਨਾਮ ਲਿਖੋ',
      submitBtn: '💞 ਗੁਣ ਮਿਲਾਨ ਵੇਖੋ →',
      resetBtn: '↻ ਦੁਬਾਰਾ ਵੇਖੋ',
      modalBadge: 'ਤੁਰੰਤ ਮਿਲਾਨ ਨਤੀਜਾ',
      modalNote: 'ਸਟੀਕ 36 ਗੁਣ ਮਿਲਾਨ ਅਤੇ ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਸਿੱਧੇ ਪੰਡਿਤ ਜੀ ਨਾਲ WhatsApp ਤੇ ਗੱਲ ਕਰੋ।',
      modalWaBtn: 'WhatsApp ਤੇ ਅੱਗੇ ਗੱਲ ਕਰੋ',
      highRating: 'ਸ਼ਾਨਦਾਰ ਮੇਲ • High Harmony',
      goodRating: 'ਵਧੀਆ ਮੇਲ • Good Bonding',
      balancedRating: 'ਸੰਤੁਲਿਤ ਮੇਲ • Balanced Connection',
    },
    problems: {
      badge: 'ਗੁਪਤ ਵੈਦਿਕ ਸਲਾਹ • ਹਰਿਦੁਆਰ ਪੀਠ',
      headingStart: 'ਜ਼ਿੰਦਗੀ ਦੀਆਂ ਚੁਣੌਤੀਆਂ ਲਈ',
      headingHighlight: 'ਸਪਸ਼ਟ ਤੇ ਸਾਤਵਿਕ ਮਾਰਗਦਰਸ਼ਨ',
      subtitle: 'ਪਿਆਰ, ਵਿਆਹ, ਪਰਿਵਾਰ, ਨੌਕਰੀ ਜਾਂ ਵਪਾਰ — ਆਪਣਾ ਵਿਸ਼ਾ ਚੁਣੋ ਤੇ ਸਿੱਧੇ WhatsApp ਤੇ ਸਲਾਹ ਲਓ।',
      subtext: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ (Ph.D. ਸੰਸਕ੍ਰਿਤ, ਹਰਿਦੁਆਰ ਪਰੰਪਰਾ) ਵੱਲੋਂ ਹਰ ਵਿਸ਼ੇ ਦਾ ਸ਼ਾਂਤ, ਨਿੱਜੀ ਅਤੇ ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
      trustSecret: 'ਗੁਪਤ ਸਲਾਹ ਪ੍ਰਕਿਰਿਆ',
      trustFast: 'ਸਿੱਧਾ WhatsApp ਸੰਪਰਕ',
      trustHappy: '1-on-1 ਨਿੱਜੀ ਧਿਆਨ',
      tabs: {
        all: 'ਸਾਰੀਆਂ ਸਮੱਸਿਆਵਾਂ',
        love: 'ਪਿਆਰ ਤੇ ਵਿਆਹ',
        dispute: 'ਪਤੀ-ਪਤਨੀ ਤੇ ਪਰਿਵਾਰ',
        career: 'ਕਰੀਅਰ, ਨੌਕਰੀ ਤੇ ਵਪਾਰ',
        spiritual: 'ਦੋਸ਼ ਤੇ ਨਜ਼ਰ ਨਿਵਾਰਣ',
      },
      confidentialBadge: 'ਗੁਪਤ',
      symptomsHeading: 'ਮੁੱਖ ਸਮੱਸਿਆਵਾਂ ਅਤੇ ਲੱਛਣ:',
      waBtn: 'WhatsApp ਤੇ ਪੁੱਛੋ',
      callBtn: 'ਕਾਲ ਕਰੋ',
      detailsBtn: 'ਵਿਸਥਾਰ ਵੇਖੋ',
      helplineBadge: 'ਸਿੱਧੀ ਸਲਾਹ • 8 AM – 10 PM IST • ਭਾਰਤ ਅਤੇ ਵਿਦੇਸ਼ (NRI)',
      helplineHeading: 'ਕੀ ਤੁਸੀਂ ਕਿਸੇ ਰਿਸ਼ਤੇ ਜਾਂ ਮਹੱਤਵਪੂਰਨ ਫੈਸਲੇ ਨੂੰ ਲੈ ਕੇ ਉਲਝਣ ਵਿੱਚ ਹੋ?',
      helplineDesc: 'ਬਿਨਾਂ ਕਿਸੇ ਡਰ ਜਾਂ ਭਰਮ ਦੇ ਹਰਿਦੁਆਰ ਪੀਠ ਤੋਂ ਸਿੱਧੇ ਪੰਡਿਤ ਜੀ ਨਾਲ 1-on-1 ਗੱਲ ਕਰੋ ਅਤੇ ਕੁੰਡਲੀ ਅਨੁਸਾਰ ਸਪਸ਼ਟ ਮਾਰਗਦਰਸ਼ਨ ਪਾਓ।',
      helplineWa: 'ਸਿੱਧੇ WhatsApp ਤੇ ਗੱਲ ਕਰੋ',
      cards: {
        'bring-ex-back': {
          title: 'ਗੁਆਚਿਆ ਪਿਆਰ ਅਤੇ ਰਿਸ਼ਤਾ ਸੁਧਾਰ',
          tag: 'ਸਭ ਤੋਂ ਵੱਧ ਪੁੱਛਿਆ ਜਾਣ ਵਾਲਾ • ਗੁਪਤ',
          description: 'ਜੇ ਤੁਹਾਡਾ ਸਾਥੀ ਦੂਰ ਹੋ ਗਿਆ ਹੈ ਜਾਂ ਗਲਤਫਹਿਮੀ ਕਾਰਨ ਰਿਸ਼ਤੇ ਵਿੱਚ ਦੂਰੀ ਆਈ ਹੈ, ਤਾਂ ਵੈਦਿਕ ਗ੍ਰਹਿ ਸ਼ਾਂਤੀ ਨਾਲ ਸਹੀ ਮਾਰਗਦਰਸ਼ਨ ਲਓ।',
          symptoms: ['ਸਾਥੀ ਨਾਲ ਗੱਲਬਾਤ ਰੁਕ ਗਈ ਜਾਂ ਦੂਰੀ ਵਧ ਗਈ', 'ਤੀਜੇ ਇਨਸਾਨ ਕਾਰਨ ਰਿਸ਼ਤੇ ਵਿੱਚ ਤਣਾਅ', 'ਆਪਸੀ ਸਤਿਕਾਰ ਤੇ ਸ਼ਾਂਤੀ ਨਾਲ ਸਾਂਝ ਵਧਾਉਣਾ'],
        },
        'love-marriage-approval': {
          title: 'ਲਵ ਮੈਰਿਜ ਅਤੇ ਪਰਿਵਾਰ ਨੂੰ ਮਨਾਉਣਾ',
          tag: 'ਅੰਤਰਜਾਤੀ ਵਿਆਹ • ਗ੍ਰਹਿ ਸ਼ਾਂਤੀ',
          description: 'ਜੇ ਤੁਸੀਂ ਕਿਸੇ ਨੂੰ ਸੱਚਾ ਪਿਆਰ ਕਰਦੇ ਹੋ ਪਰ ਮਾਤਾ-ਪਿਤਾ ਜਾਂ ਪਰਿਵਾਰ ਵਿਆਹ ਲਈ ਰਾਜ਼ੀ ਨਹੀਂ ਹਨ, ਤਾਂ 5ਵੇਂ ਤੇ 7ਵੇਂ ਭਾਵ ਦੇ ਦੋਸ਼ ਸ਼ਾਂਤ ਕਰਕੇ ਸਹਿਮਤੀ ਪਾਓ।',
          symptoms: ['ਮਾਤਾ-ਪਿਤਾ ਜਾਂ ਰਿਸ਼ਤੇਦਾਰ ਲਵ ਮੈਰਿਜ ਦੇ ਖਿਲਾਫ਼ ਹਨ', 'ਜਾਤ ਜਾਂ ਕੁੰਡਲੀ ਮਿਲਾਨ ਵਿੱਚ ਰੁਕਾਵਟਾਂ', 'ਵਿਆਹ ਦੀ ਤਾਰੀਖ ਪੱਕੀ ਹੋਣ ਵਿੱਚ ਵਾਰ-ਵਾਰ ਦੇਰੀ'],
        },
        'husband-wife-dispute': {
          title: 'ਪਤੀ-ਪਤਨੀ ਵਿੱਚ ਕਲੇਸ਼ ਤੇ ਅਣਬਣ',
          tag: 'ਰਿਸ਼ਤਾ ਬਚਾਓ • ਘਰ ਸ਼ਾਂਤੀ',
          description: 'ਛੋਟੀਆਂ-ਛੋਟੀਆਂ ਗੱਲਾਂ ਤੇ ਝਗੜੇ, ਬੇਭਰੋਸਗੀ ਜਾਂ ਤਣਾਅ ਵਿੱਚ ਦਾਂਪਤਿ ਜੀਵਨ ਵਿੱਚ ਮੁੜ ਪਿਆਰ ਤੇ ਸ਼ਾਂਤੀ ਲਿਆਉਣ ਲਈ ਵੈਦਿਕ ਉਪਾਅ।',
          symptoms: ['ਰੋਜ਼ਾਨਾ ਘਰ ਵਿੱਚ ਤਣਾਅ ਅਤੇ ਮਾਨਸਿਕ ਅਸ਼ਾਂਤੀ', 'ਪਤੀ ਜਾਂ ਪਤਨੀ ਦਾ ਗੱਲ-ਗੱਲ ਤੇ ਨਾਰਾਜ਼ ਹੋਣਾ', 'ਤਣਾਅ ਨੂੰ ਸਮਝਦਾਰੀ ਤੇ ਪਿਆਰ ਨਾਲ ਸੁਲਝਾਉਣਾ'],
        },
        'breakup-distance': {
          title: 'ਬ੍ਰੇਕਅੱਪ ਅਤੇ ਰਿਸ਼ਤੇ ਵਿੱਚ ਦੂਰੀ',
          tag: 'ਰਿਸ਼ਤਾ ਸੰਭਾਲੋ • ਭਾਵਨਾਤਮਕ ਰਾਹਤ',
          description: 'ਜੇ ਪੁਰਾਣਾ ਰਿਸ਼ਤਾ ਅਚਾਨਕ ਠੰਡਾ ਪੈ ਗਿਆ ਹੈ ਅਤੇ ਸਾਥੀ ਦਾ ਰਵੱਈਆ ਬਦਲ ਗਿਆ ਹੈ, ਤਾਂ ਸ਼ੁੱਕਰ ਅਤੇ ਚੰਦਰ ਉਪਾਵਾਂ ਨਾਲ ਮਿਠਾਸ ਵਾਪਸ ਲਿਆਓ।',
          symptoms: ['ਸਾਥੀ ਦਾ ਰਵੱਈਆ ਅਚਾਨਕ ਬੇਰੁਖ਼ਾ ਹੋ ਜਾਣਾ', 'ਬਿਨਾਂ ਵੱਜੇ ਦੇ ਰਿਸ਼ਤਾ ਟੁੱਟਣ ਦੀ ਕਗਾਰ ਤੇ', 'ਭਰੋਸੇ ਦੀ ਕਮੀ ਅਤੇ ਲਗਾਤਾਰ ਗਲਤਫਹਿਮੀਆਂ'],
        },
        'family-inlaw-conflict': {
          title: 'ਸਹੁਰਾ ਘਰ ਤੇ ਪਰਿਵਾਰਕ ਵਿਵਾਦ',
          tag: 'ਪਰਿਵਾਰਕ ਸਾਂਝ • ਸੁੱਖ-ਸ਼ਾਂਤੀ',
          description: 'ਸੱਸ-ਨੂੰਹ ਦੇ ਝਗੜੇ ਜਾਂ ਸਾਂਝੇ ਪਰਿਵਾਰ ਵਿੱਚ ਤਣਾਅ ਕਾਰਨ ਘਰ ਦੀ ਸ਼ਾਂਤੀ ਖੋਹ ਗਈ ਹੋਵੇ ਤਾਂ ਸਾਤਵਿਕ ਵੈਦਿਕ ਉਪਾਵਾਂ ਨਾਲ ਸੌਹਾਰਦ ਵਧਾਓ।',
          symptoms: ['ਸਹੁਰਾ ਪਰਿਵਾਰ ਜਾਂ ਰਿਸ਼ਤੇਦਾਰਾਂ ਨਾਲ ਤਾਲਮੇਲ ਦੀ ਕਮੀ', 'ਘਰੇਲੂ ਕਲੇਸ਼ ਕਾਰਨ ਮਾਨਸਿਕ ਪ੍ਰੇਸ਼ਾਨੀ', 'ਘਰ ਵਿੱਚ ਹਰ ਸਮੇਂ ਤਣਾਅ ਦਾ ਮਾਹੌਲ'],
        },
        'career-job-hurdles': {
          title: 'ਨੌਕਰੀ, ਕਰੀਅਰ ਤੇ ਤਰੱਕੀ ਵਿੱਚ ਰੁਕਾਵਟ',
          tag: 'ਸੂਰਜ-ਸ਼ਨੀ ਸੰਤੁਲਨ • ਦਸਵਾਂ ਭਾਵ',
          description: 'ਮਿਹਨਤ ਦੇ ਬਾਵਜੂਦ ਚੰਗੀ ਨੌਕਰੀ ਨਾ ਮਿਲਣਾ, ਇੰਟਰਵਿਊ ਵਿੱਚ ਅਸਫਲਤਾ ਜਾਂ ਤਰੱਕੀ ਰੁਕਣ ਤੇ ਸਟੀਕ ਦਸਵੇਂ ਭਾਵ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਵਾਓ।',
          symptoms: ['ਸਖ਼ਤ ਮਿਹਨਤ ਦੇ ਬਾਵਜੂਦ ਯੋਗ ਅਹੁਦਾ ਨਾ ਮਿਲਣਾ', 'ਦਫ਼ਤਰ ਵਿੱਚ ਰਾਜਨੀਤੀ ਜਾਂ ਅਫ਼ਸਰਾਂ ਨਾਲ ਅਣਬਣ', 'ਨਵੀਂ ਤੇ ਸਥਿਰ ਨੌਕਰੀ ਮਿਲਣ ਵਿੱਚ ਦੇਰੀ'],
        },
        'business-financial-loss': {
          title: 'ਵਪਾਰ ਵਿੱਚ ਘਾਟਾ ਤੇ ਫਸਿਆ ਪੈਸਾ',
          tag: 'ਲਕਸ਼ਮੀ ਯੋਗ • ਵਪਾਰ ਵਾਧਾ',
          description: 'ਦੁਕਾਨ ਜਾਂ ਕਾਰੋਬਾਰ ਵਿੱਚ ਗਾਹਕ ਘੱਟ ਆਉਣਾ, ਲਗਾਤਾਰ ਘਾਟਾ ਜਾਂ ਉਧਾਰ ਪੈਸਾ ਨਾ ਮਿਲਣ ਤੇ ਵਪਾਰਕ ਕੁੰਡਲੀ ਤੇ ਵਾਸਤੂ ਸਲਾਹ।',
          symptoms: ['ਕਾਰੋਬਾਰ ਦੀ ਵਿਕਰੀ ਅਤੇ ਮੁਨਾਫ਼ੇ ਵਿੱਚ ਗਿਰਾਵਟ', 'ਮਾਰਕੀਟ ਵਿੱਚ ਫਸਿਆ ਹੋਇਆ ਪੈਸਾ ਵਾਪਸ ਨਾ ਆਉਣਾ', 'ਦੁਕਾਨ ਜਾਂ ਦਫ਼ਤਰ ਵਿੱਚ ਵਾਸਤੂ ਜਾਂ ਤਣਾਅ'],
        },
        'foreign-travel-visa': {
          title: 'ਵਿਦੇਸ਼ ਯਾਤਰਾ, ਵੀਜ਼ਾ ਤੇ ਪੀ.ਆਰ.',
          tag: '12ਵਾਂ ਭਾਵ ਯੋਗ • ਵੀਜ਼ਾ ਸਲਾਹ',
          description: 'ਵਿਦੇਸ਼ ਪੜ੍ਹਾਈ ਜਾਂ ਕੰਮ ਕਰਨ ਦਾ ਸੁਪਨਾ ਹੈ ਪਰ ਵਾਰ-ਵਾਰ ਵੀਜ਼ਾ ਦੇਰੀ ਹੋ ਰਹੀ ਹੈ? ਕੁੰਡਲੀ ਦੇ 9ਵੇਂ ਤੇ 12ਵੇਂ ਭਾਵ ਦੇ ਵਿਦੇਸ਼ ਯੋਗ ਜਾਂਚੋ।',
          symptoms: ['ਵਾਰ-ਵਾਰ ਵੀਜ਼ਾ ਦੇਰੀ ਜਾਂ ਫਾਈਲ ਰੁਕਣਾ', 'ਪੀ.ਆਰ. ਜਾਂ ਵਰਕ ਪਰਮਿਟ ਮਿਲਣ ਵਿੱਚ ਰੁਕਾਵਟਾਂ', 'ਵਿਦੇਸ਼ ਜਾਣ ਦੀ ਯੋਜਨਾ ਵਿੱਚ ਅਚਾਨਕ ਅੜਚਨਾਂ'],
        },
        'evil-eye-negative-energy': {
          title: 'ਬੁਰੀ ਨਜ਼ਰ ਤੇ ਨਕਾਰਾਤਮਕ ਊਰਜਾ ਤੋਂ ਰਾਹਤ',
          tag: 'ਨਜ਼ਰ ਦੋਸ਼ • ਵੈਦਿਕ ਸੁਰੱਖਿਆ',
          description: 'ਘਰ ਵਿੱਚ ਬਿਨਾਂ ਕਾਰਨ ਬੇਚੈਨੀ, ਬਣਦੇ ਕੰਮ ਵਿਗੜਨਾ ਜਾਂ ਸਿਹਤ ਢਿੱਲੀ ਰਹਿਣ ਤੇ ਮਹਾਮ੍ਰਿਤੁੰਜਯ ਅਤੇ ਸ਼ੁੱਧ ਵੈਦਿਕ ਰਕਸ਼ਾ ਉਪਾਅ।',
          symptoms: ['ਘਰ ਵਿੱਚ ਬਿਨਾਂ ਵਜ੍ਹਾ ਭਾਰੀਪਨ ਤੇ ਬੇਚੈਨੀ ਰਹਿਣਾ', 'ਬਣਦੇ ਕੰਮ ਆਖਰੀ ਸਮੇਂ ਤੇ ਰੁਕ ਜਾਣਾ', 'ਲਗਾਤਾਰ ਥਕਾਵਟ ਤੇ ਅਣਜਾਣ ਤਣਾਅ'],
        },
        'manglik-delayed-marriage': {
          title: 'ਮਾਂਗਲਿਕ ਦੋਸ਼ ਤੇ ਵਿਆਹ ਵਿੱਚ ਦੇਰੀ',
          tag: 'ਦੋਸ਼ ਸ਼ਾਂਤੀ • ਵਿਆਹ ਯੋਗ',
          description: 'ਰਿਸ਼ਤੇ ਆਉਂਦੇ ਹਨ ਪਰ ਗੱਲ ਆਖਰੀ ਸਮੇਂ ਤੇ ਟੁੱਟ ਜਾਂਦੀ ਹੈ? ਮਾਂਗਲਿਕ, ਕਾਲਸਰਪ ਜਾਂ ਗੁਰੂ ਚੰਡਾਲ ਦੋਸ਼ ਦੀ ਜਾਂਚ ਤੇ ਸ਼ਾਂਤੀ ਉਪਾਅ।',
          symptoms: ['ਚੰਗੇ ਰਿਸ਼ਤੇ ਆਖਰੀ ਸਮੇਂ ਤੇ ਟੁੱਟ ਜਾਣਾ', 'ਮਾਂਗਲਿਕ ਦੋਸ਼ ਕਾਰਨ ਕੁੰਡਲੀ ਨਾ ਮਿਲਣਾ', 'ਵਿਆਹ ਦੇ ਯੋਗ ਵਿੱਚ ਲਗਾਤਾਰ ਦੇਰੀ'],
        },
        'love-attraction-special': {
          title: 'ਰਿਸ਼ਤੇ ਵਿੱਚ ਪਿਆਰ ਤੇ ਸਾਂਝ ਵਧਾਉਣਾ',
          tag: 'ਸ਼ੁੱਕਰ ਸੰਤੁਲਨ • ਮਿੱਠੇ ਰਿਸ਼ਤੇ',
          description: 'ਜੇ ਰਿਸ਼ਤੇ ਵਿੱਚ ਖਿੱਚ ਘੱਟ ਗਈ ਹੈ ਜਾਂ ਸਾਥੀ ਧਿਆਨ ਨਹੀਂ ਦੇ ਰਿਹਾ, ਤਾਂ ਸਾਤਵਿਕ ਵੈਦਿਕ ਉਪਾਵਾਂ ਨਾਲ ਆਪਸੀ ਪਿਆਰ ਮੁੜ ਵਧਾਓ।',
          symptoms: ['ਰਿਸ਼ਤੇ ਵਿੱਚ ਦੂਰੀ ਮਹਿਸੂਸ ਹੋਣਾ', 'ਰਿਸ਼ਤੇ ਵਿੱਚੋਂ ਪਹਿਲਾਂ ਵਰਗਾ ਪਿਆਰ ਤੇ ਪਰਵਾਹ ਘਟਣਾ', 'ਆਪਣੇ ਸਾਥੀ ਨਾਲ ਲੰਬਾ ਤੇ ਮਜ਼ਬੂਤ ਰਿਸ਼ਤਾ ਬਣਾਉਣਾ'],
        },
        'personal-1on1-consultation': {
          title: 'ਪੂਰੀ ਜਨਮ ਕੁੰਡਲੀ ਨਿੱਜੀ ਸਲਾਹ',
          tag: 'ਹਰਿਦੁਆਰ ਪੀਠ • ਨਿੱਜੀ ਅਧਿਐਨ',
          description: 'ਦਸ਼ਾ, ਗ੍ਰਹਿ ਸਥਿਤੀ, ਰਤਨ ਸਲਾਹ ਅਤੇ ਮਹੱਤਵਪੂਰਨ ਫੈਸਲਿਆਂ ਬਾਰੇ ਪੰਡਿਤ ਜੀ ਨਾਲ ਸਿੱਧਾ ਵਿਸ਼ਲੇਸ਼ਣ।',
          symptoms: ['ਜਨਮ ਕੁੰਡਲੀ ਦੇ ਸਾਰੇ 12 ਭਾਵਾਂ ਦਾ ਸਟੀਕ ਅਧਿਐਨ', 'ਆਉਣ ਵਾਲੇ ਸਮੇਂ ਲਈ ਕਰੀਅਰ, ਧਨ ਤੇ ਸਿਹਤ ਦਿਸ਼ਾ', 'ਬਿਨਾਂ ਭਰਮ ਦੇ ਸਪਸ਼ਟ ਵੈਦਿਕ ਮਾਰਗਦਰਸ਼ਨ'],
        },
      },
    },
    trustStats: {
      badge: 'ਪ੍ਰਮਾਣਿਕ ਵੈਦਿਕ ਪਰੰਪਰਾ ਤੇ ਜਾਣ-ਪਛਾਣ',
      heading: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ — ਹਰਿਦੁਆਰ ਤੋਂ ਪਰੰਪਰਾਗਤ ਵੈਦਿਕ ਸਲਾਹ',
      subtitle: 'ਪਾਰਾਸ਼ਰੀ ਕੁੰਡਲੀ ਅਤੇ ਵਾਸਤੂ ਸਿਧਾਂਤਾਂ ਤੇ ਆਧਾਰਿਤ — ਬਿਨਾਂ ਡਰ, ਅੰਧਵਿਸ਼ਵਾਸ ਜਾਂ ਝੂਠੇ ਦਾਅਵਿਆਂ ਦੇ 1-on-1 ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ।',
      serviceTag: 'ਵੈਦਿਕ ਸਲਾਹ',
      viewDetails: 'ਵਿਸਥਾਰ ਨਾਲ ਪੜ੍ਹੋ',
      verifiedTradition: '✓ ਪ੍ਰਮਾਣਿਤ ਵੈਦਿਕ ਪਰੰਪਰਾ',
    },
    servicesSection: {
      badge: '6 ਮੁੱਖ ਸਲਾਹ ਸ਼੍ਰੇਣੀਆਂ • MAIN CATEGORIES',
      headingStart: '6 ਮੁੱਖ ਜੋਤਿਸ਼',
      headingHighlight: 'ਸਲਾਹ ਸ਼੍ਰੇਣੀਆਂ',
      subtitle: 'ਆਪਣੇ ਵਿਸ਼ੇ ਅਨੁਸਾਰ ਮੁੱਖ ਸ਼੍ਰੇਣੀ ਚੁਣੋ ਅਤੇ ਪੂਰੀ ਜਾਣਕਾਰੀ ਵੇਖੋ।',
      subtext: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਵੱਲੋਂ ਕੁੰਡਲੀ ਦੇ ਗ੍ਰਹਿਆਂ, ਭਾਵਾਂ ਅਤੇ ਦਸ਼ਾ ਚੱਕਰ ਦੇ ਅਧਿਐਨ ਨਾਲ ਸਟੀਕ ਤੇ ਸੌਖਾ ਮਾਰਗਦਰਸ਼ਨ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।',
      feeNotice: 'ਸਲਾਹ ਫ਼ੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮੇਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ (Enquiry) ਤੋਂ ਬਾਅਦ ਸਾਂਝੀ ਕੀਤੀ ਜਾਵੇਗੀ।',
      viewAllBtn: 'ਸਾਰੀਆਂ 44 ਸੇਵਾਵਾਂ ਵੇਖੋ',
      bannerTitle: 'ਕੀ ਤੁਹਾਡਾ ਸਵਾਲ ਕਿਸੇ ਖ਼ਾਸ ਵਿਸ਼ੇ ਨਾਲ ਜੁੜਿਆ ਹੈ?',
      bannerDesc: 'ਸਿੱਧੇ WhatsApp ਤੇ ਆਪਣਾ ਸਵਾਲ ਭੇਜੋ ਜਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਜਨਮ ਵੇਰਵਾ ਫਾਰਮ ਭਰੋ।',
      waBtn: 'WhatsApp ਤੇ ਪੁੱਛੋ',
    },
    founder: {
      badge: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਬਾਰੇ • MEET PANDIT JI',
      headingStart: 'ਜ਼ਿੰਦਗੀ ਦੇ ਸਵਾਲਾਂ ਨੂੰ ਸਮਝਣ ਦੀ',
      headingHighlight: 'ਇੱਕ ਸ਼ਾਂਤ ਤੇ ਪ੍ਰਮਾਣਿਕ ਸ਼ੁਰੂਆਤ।',
      subtitle: 'ਹਰਿਦੁਆਰ ਦੀ ਪਰੰਪਰਾਗਤ ਵੈਦਿਕ ਜੋਤਿਸ਼ ਵਿਧੀ ਤੋਂ ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ।',
      para1: 'ਹਰ ਇਨਸਾਨ ਦੇ ਜੀਵਨ ਵਿੱਚ ਐਸੇ ਸਮੇਂ ਆਉਂਦੇ ਹਨ ਜਦੋਂ ਸਹੀ ਦਿਸ਼ਾ ਬਾਰੇ ਮਨ ਵਿੱਚ ਸਵਾਲ ਹੁੰਦੇ ਹਨ। ਵੈਦਿਕ ਜੋਤਿਸ਼ ਅਤੇ ਕੁੰਡਲੀ ਰਾਹੀਂ ਸਪਸ਼ਟ ਮਾਰਗਦਰਸ਼ਨ ਪ੍ਰਾਪਤ ਕਰੋ।',
      para2: 'ਹਰਿਦੁਆਰ ਦੀ ਪਾਵਨ ਧਰਤੀ ਤੇ ਸਾਲਾਂ ਤੋਂ ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਪਰੰਪਰਾਗਤ ਪਾਰਾਸ਼ਰੀ ਵਿਧੀ ਅਤੇ ਵਾਸਤੂ ਸਿਧਾਂਤਾਂ ਨਾਲ ਬਿਨਾਂ ਡਰ, ਭਰਮ ਜਾਂ ਝੂਠੇ ਦਾਅਵਿਆਂ ਦੇ ਸਪਸ਼ਟ ਸਲਾਹ ਦੇ ਰਹੇ ਹਨ।',
      photoNotice: 'ਪ੍ਰਤੀਨਿਧ ਚਿੱਤਰ · ਅਸਲੀ ਫੋਟੋਆਂ ਅਤੇ ਪ੍ਰਮਾਣ ਪੱਤਰ ਜਲਦ ਅਪਲੋਡ ਕੀਤੇ ਜਾਣਗੇ',
      credSlotTitle: 'ਪ੍ਰਮਾਣ ਪੱਤਰ ਤੇ ਸਨਮਾਨ (Verification Pending)',
      credSlotDesc: 'ਸੰਸਕ੍ਰਿਤ ਵਿੱਦਿਆ, ਸ਼ਾਸਤਰੀ ਪ੍ਰਮਾਣ ਪੱਤਰ ਅਤੇ ਅਸਲੀ ਫੋਟੋਆਂ ਅਪਲੋਡ ਕਰਨ ਲਈ ਸੁਰੱਖਿਅਤ ਥਾਂ — ਕੋਈ ਨਕਲੀ ਮੈਡਲ ਜਾਂ ਪੁਰਸਕਾਰ ਨਹੀਂ ਦਿਖਾਏ ਜਾਂਦੇ।',
      vedicAuth: 'ਵੈਦਿਕ ਪ੍ਰਮਾਣਿਕਤਾ',
      f1Title: 'ਸ਼ੁੱਧ ਵੈਦਿਕ ਵਿਸ਼ਲੇਸ਼ਣ',
      f1Desc: 'ਗ੍ਰਹਿ ਦਸ਼ਾ ਤੇ ਗੋਚਰ ਦਾ ਗਹਿਰਾ ਅਧਿਐਨ',
      f2Title: 'Ph.D. ਸੰਸਕ੍ਰਿਤ ਪਿੱਠਭੂਮੀ',
      f2Desc: 'ਸ਼ਾਸਤਰੀ ਅਧਿਐਨ (ਪ੍ਰਮਾਣ ਪੱਤਰ ਅਪਲੋਡ ਬਾਕੀ)',
      f3Title: 'ਸੌਖੇ ਤੇ ਵਿਹਾਰਕ ਉਪਾਅ',
      f3Desc: 'ਸਾਤਵਿਕ, ਸਧਾਰਨ ਤੇ ਬਿਨਾਂ ਡਰ ਮਾਰਗਦਰਸ਼ਨ',
      f4Title: 'ਪੂਰੀ ਗੁਪਤਤਾ',
      f4Desc: 'ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਸਲਾਹ ਲਈ ਸੁਰੱਖਿਅਤ ਤੇ ਨਿੱਜੀ',
      readMoreBtn: 'ਪੰਡਿਤ ਜੀ ਬਾਰੇ ਪੜ੍ਹੋ',
      viewServicesBtn: 'ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਵੇਖੋ',
    },
    steps: {
      badge: '6-ਕਦਮ ਸਲਾਹ ਪ੍ਰਕਿਰਿਆ • 6-STEP PROCESS',
      headingStart: 'ਸਲਾਹ ਕਿਵੇਂ',
      headingHighlight: 'ਸ਼ੁਰੂ ਕਰੀਏ?',
      subtitle: 'ਸੌਖੇ 6 ਕਦਮਾਂ ਵਿੱਚ ਆਪਣੀ ਜਨਮ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਕੇ ਪਾਰਦਰਸ਼ੀ ਵੈਦਿਕ ਮਾਰਗਦਰਸ਼ਨ ਲਓ।',
      feeBanner: 'ਸਲਾਹ ਫ਼ੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮੇਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ (Enquiry) ਤੋਂ ਬਾਅਦ ਸਾਂਝੀ ਕੀਤੀ ਜਾਵੇਗੀ।',
    },
    whyUs: {
      badge: 'ਭਰੋਸਾ ਤੇ ਨੈਤਿਕਤਾ • WHY CHOOSE PANDIT JI',
      headingStart: 'ਕਿਉਂ ਚੁਣੀਏ',
      headingHighlight: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ?',
      subtitle: 'ਸਾਤਵਿਕ ਵੈਦਿਕ ਸਾਧਨਾ ਅਤੇ ਹਰਿਦੁਆਰ ਦੀ ਪਰੰਪਰਾ ਤੇ ਆਧਾਰਿਤ ਪਾਰਦਰਸ਼ੀ ਤੇ ਨਿੱਜੀ ਸਲਾਹ।',
      verifiedLabel: 'ਪਾਰਦਰਸ਼ੀ ਤੇ ਨੈਤਿਕ ਢੰਗ',
    },
    testimonialsPreview: {
      badge: 'ਜਾਤਕ ਤਜਰਬੇ • CLIENT EXPERIENCES',
      headingStart: 'ਸਲਾਹ ਲੈਣ ਵਾਲਿਆਂ ਦੇ',
      headingHighlight: 'ਅਸਲੀ ਤਜਰਬੇ',
      subtitle: 'ਭਾਰਤ ਅਤੇ ਵਿਦੇਸ਼ ਤੋਂ ਸਲਾਹ ਲੈਣ ਵਾਲੇ ਪਰਿਵਾਰਾਂ ਤੇ ਵਿਅਕਤੀਆਂ ਦੇ ਸਾਂਝੇ ਤਜਰਬੇ।',
      gbpTitle: 'Google Business Profile ਸਮੀਖਿਆਵਾਂ — ਫਿਲਹਾਲ ਉਪਲਬਧ ਨਹੀਂ (Integration Ready)',
      gbpDesc: 'Google Business Profile ਸਮੀਖਿਆਵਾਂ ਅਜੇ ਉਪਲਬਧ ਨਹੀਂ ਹਨ। ਅਸੀਂ ਕੋਈ ਨਕਲੀ ਸਟਾਰ ਰੇਟਿੰਗ ਜਾਂ ਝੂਠੇ Google ਬੈਜ ਨਹੀਂ ਦਿਖਾਉਂਦੇ।',
      viewAllBtn: 'ਸਾਰੇ ਤਜਰਬੇ ਪੜ੍ਹੋ',
    },
    faq: {
      badge: 'ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ • FAQ',
      headingStart: 'ਸਲਾਹ ਨਾਲ ਜੁੜੇ',
      headingHighlight: 'ਆਮ ਸਵਾਲ',
      subtitle: 'ਜਨਮ ਸਮਾਂ, ਫ਼ੀਸ ਪ੍ਰਕਿਰਿਆ, ਗੁਪਤਤਾ ਅਤੇ ਸਲਾਹ ਢੰਗ ਬਾਰੇ ਸਪਸ਼ਟ ਜਾਣਕਾਰੀ।',
      items: [
        {
          q: 'ਸਲਾਹ ਫ਼ੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮਾਂ ਕਿਵੇਂ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ?',
          a: 'ਅਸੀਂ ਵੈੱਬਸਾਈਟ ਤੇ ਕੋਈ ਮਨਘੜਤ ਫ਼ੀਸ ਜਾਂ ਖਾਲੀ ਸਲਾਟ ਨਹੀਂ ਦਿਖਾਉਂਦੇ। ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਤੋਂ ਬਾਅਦ ਸਲਾਹ ਫ਼ੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮਾਂ ਸਾਂਝਾ ਕੀਤਾ ਜਾਵੇਗਾ।',
        },
        {
          q: 'ਜੇ ਮੈਨੂੰ ਆਪਣਾ ਸਹੀ ਜਨਮ ਸਮਾਂ ਪਤਾ ਨਾ ਹੋਵੇ ਤਾਂ ਕੀ ਸਲਾਹ ਮਿਲ ਸਕਦੀ ਹੈ?',
          a: 'ਹਾਂ। ਤੁਸੀਂ ਫਾਰਮ ਵਿੱਚ "ਮੈਨੂੰ ਸਹੀ ਜਨਮ ਸਮਾਂ ਪਤਾ ਨਹੀਂ" ਵਿਕਲਪ ਚੁਣ ਸਕਦੇ ਹੋ। ਅਜਿਹੇ ਵਿੱਚ ਲਗਭਗ ਸਮਾਂ ਜਾਂ ਪ੍ਰਸ਼ਨ ਕੁੰਡਲੀ ਰਾਹੀਂ ਮਾਰਗਦਰਸ਼ਨ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।',
        },
        {
          q: 'ਫਾਰਮ ਭਰਨ ਤੋਂ ਬਾਅਦ ਮੇਰੀ ਜਾਣਕਾਰੀ ਕਿਵੇਂ ਭੇਜੀ ਜਾਂਦੀ ਹੈ?',
          a: 'ਫਾਰਮ ਤੁਹਾਡੇ ਵੇਰਵਿਆਂ ਨੂੰ WhatsApp ਸੁਨੇਹੇ ਦੇ ਰੂਪ ਵਿੱਚ ਤਿਆਰ ਕਰਦਾ ਹੈ। ਫਿਰ ਤੁਸੀਂ ਖੁਦ "WhatsApp ਤੇ ਭੇਜੋ" ਬਟਨ ਦਬਾ ਕੇ ਭੇਜਦੇ ਹੋ।',
        },
        {
          q: 'ਕੀ ਮੇਰੇ ਜਨਮ ਵੇਰਵੇ ਅਤੇ ਸਵਾਲ ਗੁਪਤ ਰੱਖੇ ਜਾਂਦੇ ਹਨ?',
          a: 'ਹਾਂ। ਤੁਹਾਡੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਕਿਸੇ ਤੀਜੀ ਧਿਰ ਨੂੰ ਨਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ ਅਤੇ ਸਿਰਫ਼ ਤੁਹਾਡੀ ਸਲਾਹ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।',
        },
        {
          q: 'ਸਲਾਹ ਕਿਹੜੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਉਪਲਬਧ ਹੈ?',
          a: 'ਤੁਸੀਂ ਪੰਜਾਬੀ (Punjabi), ਹਿੰਦੀ (Hindi) ਜਾਂ ਅੰਗਰੇਜ਼ੀ (English) ਵਿੱਚ ਆਰਾਮ ਨਾਲ ਗੱਲਬਾਤ ਕਰ ਸਕਦੇ ਹੋ।',
        },
      ],
    },
    birthForm: {
      badge: 'ਜਨਮ ਵੇਰਵਾ ਪੁੱਛਗਿੱਛ ਫਾਰਮ',
      headingStart: 'ਆਪਣੀ ਜਨਮ ਜਾਣਕਾਰੀ',
      headingHighlight: 'ਸਾਂਝੀ ਕਰੋ',
      subtitle: 'ਸਹੀ ਕੁੰਡਲੀ ਅਧਿਐਨ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਸਾਰੇ ਜਨਮ ਵੇਰਵੇ ਭਰੋ ਅਤੇ WhatsApp ਤੇ ਭੇਜੋ।',
      feeNotice: 'ਸਲਾਹ ਫ਼ੀਸ ਅਤੇ ਉਪਲਬਧ ਸਮੇਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਤੋਂ ਬਾਅਦ ਸਾਂਝੀ ਕੀਤੀ ਜਾਵੇਗੀ।',
      nameLabel: '1. ਪੂਰਾ ਨਾਮ (Full Name)',
      namePlaceholder: 'ਜਿਵੇਂ: ਹਰਪ੍ਰੀਤ ਸਿੰਘ / ਰਾਹੁਲ ਸ਼ਰਮਾ',
      dobLabel: '2. ਜਨਮ ਮਿਤੀ (Date of Birth)',
      tobLabel: '3. ਜਨਮ ਸਮਾਂ (Time of Birth)',
      tobUnknownLabel: 'ਮੈਨੂੰ ਸਹੀ ਜਨਮ ਸਮਾਂ ਪਤਾ ਨਹੀਂ ਹੈ',
      pobLabel: '4. ਜਨਮ ਸਥਾਨ (ਸ਼ਹਿਰ / ਜ਼ਿਲ੍ਹਾ / ਸੂਬਾ)',
      pobPlaceholder: 'ਜਿਵੇਂ: ਅੰਮ੍ਰਿਤਸਰ, ਲੁਧਿਆਣਾ, ਹਰਿਦੁਆਰ',
      countryLabel: '5. ਦੇਸ਼ (Country)',
      countryPlaceholder: 'ਦੇਸ਼ ਚੁਣੋ ਜਾਂ ਲਿਖੋ',
      categoryLabel: '6. ਸਲਾਹ ਸ਼੍ਰੇਣੀ (Consultation Category)',
      concernLabel: '7. ਤੁਹਾਡੀ ਸਮੱਸਿਆ / ਸਵਾਲ',
      concernPlaceholder: 'ਆਪਣਾ ਸਵਾਲ ਸਪਸ਼ਟ ਲਿਖੋ (ਵਿਆਹ, ਕਰੀਅਰ, ਵਪਾਰ, ਕੁੰਡਲੀ, ਵਾਸਤੂ ਆਦਿ)...',
      contactMethodLabel: '8. ਸੰਪਰਕ ਦਾ ਪਸੰਦੀਦਾ ਤਰੀਕਾ',
      contactMethods: {
        whatsapp: 'WhatsApp',
        phone: 'ਫ਼ੋਨ ਕਾਲ (Phone Call)',
        email: 'ਈਮੇਲ (Email)',
      },
      contactDetailLabelPhone: 'WhatsApp / ਮੋਬਾਈਲ ਨੰਬਰ',
      contactDetailLabelEmail: 'ਤੁਹਾਡਾ ਈਮੇਲ ਪਤਾ',
      contactDetailPlaceholderPhone: 'ਜਿਵੇਂ: +91 98XXXXXXXX ਜਾਂ +1 6475551234',
      contactDetailPlaceholderEmail: 'example@email.com',
      consentPrefix: 'ਮੈਂ ਸਲਾਹ ਲਈ ਆਪਣੇ ਵੇਰਵੇ ਸਾਂਝੇ ਕਰਨ ਦੀ ਸਹਿਮਤੀ ਦਿੰਦਾ/ਦਿੰਦੀ ਹਾਂ ਅਤੇ ਮੈਂ',
      privacyPolicyLink: 'ਗੁਪਤਤਾ ਨੀਤੀ (Privacy Policy)',
      consentSuffix: 'ਪੜ੍ਹ ਲਈ ਹੈ।',
      privacyNote: 'ਤੁਹਾਡੀ ਸਾਰੀ ਜਨਮ ਜਾਣਕਾਰੀ ਗੁਪਤ ਰੱਖੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਸਿਰਫ਼ ਸਲਾਹ ਲਈ ਵਰਤੀ ਜਾਂਦੀ ਹੈ।',
      submitBtn: 'WhatsApp ਸੁਨੇਹਾ ਤਿਆਰ ਕਰੋ →',
      preparingBtn: 'ਸੁਨੇਹਾ ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...',
      directWa: 'ਜਾਂ ਸਿੱਧੇ WhatsApp ਤੇ ਸੰਪਰਕ ਕਰੋ:',
      submittedTitle: 'ਤੁਹਾਡਾ ਸੁਨੇਹਾ WhatsApp ਤੇ ਭੇਜਣ ਲਈ ਤਿਆਰ ਹੈ',
      submittedDesc: 'ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਲਿਖੇ ਸੁਨੇਹੇ ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਭੇਜਣ ਲਈ "WhatsApp ਤੇ ਭੇਜੋ" ਬਟਨ ਦਬਾਓ।',
      previewLabel: 'ਸੁਨੇਹਾ ਝਲਕ (Message Preview)',
      copyBtn: 'ਸੁਨੇਹਾ ਕਾਪੀ ਕਰੋ',
      copiedBtn: 'ਕਾਪੀ ਹੋ ਗਿਆ ✓',
      sendWaBtn: 'WhatsApp ਤੇ ਭੇਜੋ',
      refillBtn: 'ਵੇਰਵੇ ਬਦਲੋ',
      errors: {
        name: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਪੂਰਾ ਨਾਮ ਲਿਖੋ (ਘੱਟੋ-ਘੱਟ 2 ਅੱਖਰ)।',
        dob: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੀ ਜਨਮ ਮਿਤੀ ਚੁਣੋ।',
        tob: 'ਕਿਰਪਾ ਕਰਕੇ ਜਨਮ ਸਮਾਂ ਲਿਖੋ ਜਾਂ "ਜਨਮ ਸਮਾਂ ਪਤਾ ਨਹੀਂ" ਚੁਣੋ।',
        pob: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਜਨਮ ਸਥਾਨ ਲਿਖੋ।',
        country: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਦੇਸ਼ ਲਿਖੋ ਜਾਂ ਚੁਣੋ।',
        category: 'ਕਿਰਪਾ ਕਰਕੇ ਸਲਾਹ ਸ਼੍ਰੇਣੀ ਚੁਣੋ।',
        concern: 'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਸਵਾਲ ਘੱਟੋ-ਘੱਟ 10 ਅੱਖਰਾਂ ਵਿੱਚ ਲਿਖੋ।',
        contactPhone: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ WhatsApp ਜਾਂ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।',
        contactEmail: 'ਕਿਰਪਾ ਕਰਕੇ ਸਹੀ ਈਮੇਲ ਪਤਾ ਲਿਖੋ।',
        consent: 'ਅੱਗੇ ਵਧਣ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਗੁਪਤਤਾ ਸਹਿਮਤੀ ਬਾਕਸ ਚੁਣੋ।',
      },
    },
    contactSection: {
      badge: 'ਸਿੱਧਾ ਸੰਪਰਕ • DIRECT CONTACT',
      heading: 'ਸੰਪਰਕ ਸੂਤਰ ਅਤੇ ਦਫ਼ਤਰ',
      subtitle: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਨਾਲ ਸਲਾਹ ਜਾਂ ਜਾਣਕਾਰੀ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਮਾਧਿਅਮਾਂ ਰਾਹੀਂ ਸਿੱਧਾ ਸੰਪਰਕ ਕਰੋ।',
      waDesc: 'ਜਨਮ ਵੇਰਵੇ ਤੇ ਤੁਰੰਤ ਸੁਨੇਹੇ ਭੇਜਣ ਲਈ',
      waBtn: 'WhatsApp ਖੋਲ੍ਹੋ',
      emailDesc: 'ਵਿਸਥਾਰਤ ਕੁੰਡਲੀ ਵੇਰਵੇ ਤੇ ਈਮੇਲ ਲਈ',
      emailBtn: 'Email ਭੇਜੋ',
      locDesc: 'ਪਵਿੱਤਰ ਗੰਗਾ ਤਟ, ਹਰਿਦੁਆਰ (ਉੱਤਰਾਖੰਡ)',
      locBtn: 'ਹਰਿਦੁਆਰ ਧਾਮ',
      instaDesc: 'ਰੋਜ਼ਾਨਾ ਜੋਤਿਸ਼ ਵਿਚਾਰ ਤੇ ਅਪਡੇਟਸ',
      instaBtn: 'Instagram ਵੇਖੋ',
      bannerKicker: 'ਸਿੱਧੀ ਸਹਾਇਤਾ',
      bannerTitle: 'ਸਿੱਧਾ ਅਤੇ ਭਰੋਸੇਮੰਦ ਸੰਪਰਕ',
      bannerDesc: 'ਆਪਣੀ ਸਹੂਲਤ ਅਨੁਸਾਰ ਸੁਨੇਹਾ ਭੇਜੋ ਜਾਂ ਸੰਪਰਕ ਪੰਨਾ ਵੇਖੋ।',
      contactPageBtn: 'ਸੰਪਰਕ ਪੰਨਾ ਵੇਖੋ',
    },
    privacyBanner: {
      label: 'ਗੁਪਤਤਾ ਦਾ ਭਰੋਸਾ:',
      text: 'ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਾਡੇ ਲਈ ਬਹੁਤ ਮਹੱਤਵਪੂਰਨ ਹੈ। ਸਲਾਹ ਲਈ ਭੇਜੀ ਗਈ ਹਰ ਨਿੱਜੀ ਗੱਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਗੁਪਤ ਰੱਖੀ ਜਾਵੇਗੀ।',
    },
    finalCta: {
      headingStart: 'ਕੀ ਤੁਹਾਡੇ ਮਨ ਵਿੱਚ',
      headingHighlight: 'ਕੋਈ ਸਵਾਲ ਹੈ?',
      subtitle: 'ਆਪਣੀ ਸਮੱਸਿਆ ਸਾਂਝੀ ਕਰੋ ਅਤੇ ਅੱਜ ਹੀ ਸਲਾਹ ਸ਼ੁਰੂ ਕਰੋ।',
      primaryBtn: 'ਸਲਾਹ ਲਓ',
      waBtn: 'WhatsApp ਕਰੋ',
      pill1: 'ਸਿੱਧਾ ਸੰਪਰਕ',
      pill2: 'ਹਰਿਦੁਆਰ ਪਰੰਪਰਾ',
      pill3: '30+ ਸਾਲ ਤਜਰਬਾ',
    },
    footer: {
      bio: 'ਵੈਦਿਕ ਜੋਤਿਸ਼, ਕੁੰਡਲੀ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਵਾਸਤੂ ਸਲਾਹ ਰਾਹੀਂ ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ) ਵੱਲੋਂ ਪ੍ਰਮਾਣਿਕ ਨਿੱਜੀ ਮਾਰਗਦਰਸ਼ਨ।',
      quickLinksHeading: 'ਮੁੱਖ ਲਿੰਕ',
      servicesHeading: 'ਸੇਵਾਵਾਂ',
      contactHeading: 'ਸੰਪਰਕ ਤੇ ਸੋਸ਼ਲ',
      followInsta: 'Instagram ਤੇ ਫਾਲੋ ਕਰੋ',
      disclaimerLabel: 'ਨੋਟ (Disclaimer):',
      disclaimerText: 'ਜੋਤਿਸ਼ ਮਾਰਗਦਰਸ਼ਨ ਸਿਰਫ਼ ਜਾਣਕਾਰੀ ਅਤੇ ਆਧਿਆਤਮਿਕ ਉਦੇਸ਼ਾਂ ਲਈ ਹੈ ਅਤੇ ਇਹ ਡਾਕਟਰੀ, ਕਾਨੂੰਨੀ ਜਾਂ ਵਿੱਤੀ ਸਲਾਹ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ।',
      rights: '© 2026 Love Astro Guide. ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ। ਮਾਰਗਦਰਸ਼ਨ: ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ)।',
      privacyPolicy: 'ਗੁਪਤਤਾ ਨੀਤੀ',
      terms: 'ਨਿਯਮ ਤੇ ਸ਼ਰਤਾਂ',
      links: {
        home: 'ਮੁੱਖ ਪੰਨਾ',
        about: 'ਸਾਡੇ ਬਾਰੇ',
        services: 'ਸੇਵਾਵਾਂ',
        kundli: 'ਕੁੰਡਲੀ',
        rashifal: 'ਰਾਸ਼ੀਫਲ',
        blog: 'ਲੇਖ',
        testimonials: 'ਤਜਰਬੇ',
        consultation: 'ਸਲਾਹ',
        contact: 'ਸੰਪਰਕ',
      },
    },
    floating: {
      widgetTitle: 'ਸਿੱਧੀ ਸਲਾਹ',
      panditName: 'ਪੰਡਿਤ ਸਰਵਨ ਜੀ (ਹਰਿਦੁਆਰ)',
      panditSub: '30+ ਸਾਲ ਤਜਰਬਾ · Ph.D. ਸੰਸਕ੍ਰਿਤ',
      privacy: 'ਗੁਪਤ ਅਤੇ ਨਿੱਜੀ ਸਲਾਹ।',
      waBtn: 'WhatsApp ਤੇ ਪੁੱਛੋ',
      callBtn: 'ਕਾਲ ਕਰੋ: +91 7986877465',
      formLink: 'ਆਨਲਾਈਨ ਫਾਰਮ ਭਰਕੇ ਕੁੰਡਲੀ ਦਿਖਾਓ →',
      triggerTitle: 'ਪੰਡਿਤ ਜੀ ਨਾਲ ਗੱਲ ਕਰੋ',
      triggerSub: 'ਕਾਲ · WhatsApp · ਕੁੰਡਲੀ',
      mobileCall: 'ਕਾਲ ਕਰੋ',
      mobileWa: 'WhatsApp',
      mobileForm: 'ਫਾਰਮ',
    },
    loadingText: 'ਮਾਰਗਦਰਸ਼ਨ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
  },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: TRANSLATIONS.en,
});

const STORAGE_KEY = 'lag_lang_v2';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Always start in English ('en') during SSR and first load so every visitor sees English first.
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'hi' || saved === 'en' || saved === 'pa') {
        setLanguageState(saved);
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  };

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: TRANSLATIONS[language],
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextValue => useContext(LanguageContext);
