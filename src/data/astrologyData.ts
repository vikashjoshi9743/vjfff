import { ServiceItem, StepItem, TrustStatItem, WhyChooseItem, InstagramPost, VideoItem } from '../types';
import { PORTRAIT_IMAGES } from './portraitVisuals';

import serviceLoveRelImg from '../assets/images/service_love_rel.webp';
import serviceMarriageImg from '../assets/images/service_marriage.webp';
import serviceLoveMarriageImg from '../assets/images/service_love_marriage.webp';
import serviceMatchMakingImg from '../assets/images/service_match_making_1788605967801.webp';
import serviceFamilyImg from '../assets/images/service_family_life_1788605989398.webp';
import serviceSantanImg from '../assets/images/service_santan.webp';
import serviceCareerImg from '../assets/images/service_career.webp';
import serviceJobImg from '../assets/images/service_job.webp';
import servicePromotionImg from '../assets/images/service_promotion.webp';
import serviceBusinessImg from '../assets/images/service_business.webp';
import serviceFinanceImg from '../assets/images/service_finance.webp';
import serviceForeignTravelImg from '../assets/images/service_foreign_travel.webp';
import serviceVisaImg from '../assets/images/service_visa.webp';
import serviceHomeVastuImg from '../assets/images/service_home_vastu.webp';
import serviceOfficeVastuImg from '../assets/images/service_office_vastu.webp';
import serviceKundliChartImg from '../assets/images/service_kundli_chart.webp';
import serviceGrahAnalysisImg from '../assets/images/service_grah_analysis.webp';
import serviceLifeGuidanceImg from '../assets/images/service_life_guidance.webp';
import servicePersonalConsultImg from '../assets/images/service_personal_consult.webp';
import serviceGeneralAstroImg from '../assets/images/service_general_astro.webp';

export const WEBSITE_INFO = {
  brandName: "Love Astro Guide",
  brandNameUpper: "LOVE ASTRO GUIDE",
  domain: "https://loveastroguide.com",
  tagline: "Love, Marriage, Career & Astrology Guidance",
  taglineSubtitle: "Love • Marriage • Career • Life Guidance",
  copyright: "© 2026 Love Astro Guide. All rights reserved.",
};

export const PANDIT_INFO = {
  name: "पंडित सरवन जी",
  nameEn: "PANDIT SARWAN JI",
  location: "HARIDWAR",
  locationHindi: "हरिद्वार, उत्तराखंड",
  spiritualGreeting: "🙏 ॐ नमः शिवाय 🙏",
  tagline: "Astro-Love, Career & Life Solution",
  taglineCompact: "Astro-Love • Career • Life",
  experienceBadge: "30+ YEARS OF EXPERIENCE",
  experienceHindi: "30+ वर्षों का प्रामाणिक अनुभव",
  phone: "7986877465",
  whatsappUrl: "https://wa.me/917986877465",
  email: "panditsarwan.11@gmail.com",
  instagramHandle: "@pandit.sarwan.11",
  instagramUrl: "https://www.instagram.com/pandit.sarwan.11",
};

export const TRUST_STATS: TrustStatItem[] = [
  {
    highlight: "30+ YEARS",
    title: "30+ Years",
    subtitle: "Experience in Vedic Sciences",
    iconName: "Award",
  },
  {
    highlight: "VEDIC ASTROLOGY",
    title: "Vedic Astrology",
    subtitle: "Traditional Shastra Expertise",
    iconName: "BookOpen",
  },
  {
    highlight: "KUNDLI",
    title: "Kundli Analysis",
    subtitle: "In-depth Planetary Insights",
    iconName: "Compass",
  },
  {
    highlight: "VASTU",
    title: "Vastu Consultation",
    subtitle: "Residential & Commercial",
    iconName: "Home",
  },
  {
    highlight: "CONFIDENTIAL",
    title: "Confidential Guidance",
    subtitle: "Private & Direct Consultation",
    iconName: "ShieldCheck",
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "love-relationship",
    number: "01",
    icon: "Heart",
    label: "RELATIONSHIP",
    category: "RELATIONSHIP",
    imageUrl: serviceLoveRelImg,
    imageAlt: "Love and relationship consultation",
    title: "प्रेम एवं Relationship",
    titleEn: "Love & Relationship Guidance",
    description: "प्रेम संबंध, emotional connection और relationship से जुड़े प्रश्नों पर व्यक्तिगत मार्गदर्शन।",
    features: [
      "आपसी समझ और भावनात्मक जुड़ाव",
      "कुंडली अनुसार प्रेम योग का विश्लेषण",
      "संवाद और तालमेल सुधारने के उपाय"
    ],
  },
  {
    id: "marriage",
    number: "02",
    icon: "Sparkles",
    label: "MARRIAGE",
    category: "MARRIAGE",
    imageUrl: serviceMarriageImg,
    imageAlt: "Marriage and married life consultation",
    title: "विवाह एवं Married Life",
    titleEn: "Marriage & Married Life",
    description: "विवाह, relationship और married life से जुड़े प्रश्नों पर ज्योतिषीय consultation।",
    features: [
      "गुण मिलान एवं ग्रह मैत्री विश्लेषण",
      "विवाह में विलंब के कारण व विचार",
      "वैवाहिक सुख व स्थिरता हेतु परामर्श"
    ],
  },
  {
    id: "love-marriage",
    number: "03",
    icon: "HeartHandshake",
    label: "MARRIAGE",
    category: "MARRIAGE",
    imageUrl: serviceLoveMarriageImg,
    imageAlt: "Love marriage guidance",
    title: "Love Marriage Guidance",
    titleEn: "Love Marriage Guidance",
    description: "Love marriage से जुड़े व्यक्तिगत प्रश्नों और परिस्थितियों को समझने के लिए consultation।",
    features: [
      "सप्तम एवं पंचम भाव का संबंध",
      "पारिवारिक सहमति व सामाजिक अनुकूलता",
      "रिश्ते में आने वाली चुनौतियों का समाधान"
    ],
  },
  {
    id: "marriage-match",
    number: "04",
    icon: "Users",
    label: "MARRIAGE",
    category: "MARRIAGE",
    imageUrl: serviceMatchMakingImg,
    imageAlt: "Marriage and match guidance",
    title: "विवाह एवं Match Guidance",
    titleEn: "Marriage Match Guidance",
    description: "विवाह से जुड़े निर्णय और relationship compatibility को समझने के लिए consultation।",
    features: [
      "अष्टकूट मिलान एवं मंगल दोष विचार",
      "जीवनसाथी के स्वभाव व ग्रह सामंजस्य",
      "शुभ विवाह मुहूर्त व दिशा निर्देश"
    ],
  },
  {
    id: "family",
    number: "05",
    icon: "Home",
    label: "FAMILY",
    category: "FAMILY",
    imageUrl: serviceFamilyImg,
    imageAlt: "Family and household guidance",
    title: "परिवार एवं गृहस्थ जीवन",
    titleEn: "Family & Home Life",
    description: "परिवार और personal relationships से जुड़े प्रश्नों पर guidance।",
    features: [
      "पारिवारिक सुख व सौहार्द हेतु उपाय",
      "चौथे भाव व चंद्र ग्रह की स्थिति",
      "आपसी मनमुटाव दूर करने के सुझाव"
    ],
  },
  {
    id: "santan",
    number: "06",
    icon: "Baby",
    label: "FAMILY",
    category: "FAMILY",
    imageUrl: serviceSantanImg,
    imageAlt: "Child and santan guidance",
    title: "संतान संबंधी मार्गदर्शन",
    titleEn: "Child / Santan Guidance",
    description: "संतान से जुड़े ज्योतिषीय प्रश्नों पर व्यक्तिगत consultation।",
    features: [
      "पंचम भाव एवं देवगुरु बृहस्पति का अध्ययन",
      "संतान पक्ष से जुड़े प्रश्नों का विचार",
      "बच्चों के स्वभाव और विकास के लिए दिशा"
    ],
  },
  {
    id: "career",
    number: "07",
    icon: "Compass",
    label: "CAREER",
    category: "CAREER",
    imageUrl: serviceCareerImg,
    imageAlt: "Career guidance",
    title: "Career Guidance",
    titleEn: "Career Guidance",
    description: "Career direction, professional growth और future planning से जुड़े प्रश्नों पर guidance।",
    features: [
      "दशम भाव अनुसार सही क्षेत्र का चयन",
      "करियर में स्थिरता व उन्नति की संभावना",
      "भविष्य की योजनाओं के लिए अनुकूल समय"
    ],
  },
  {
    id: "job",
    number: "08",
    icon: "Briefcase",
    label: "CAREER",
    category: "CAREER",
    imageUrl: serviceJobImg,
    imageAlt: "Job and employment guidance",
    title: "Job एवं नौकरी",
    titleEn: "Job Consultation",
    description: "नौकरी और professional life से जुड़े प्रश्नों पर ज्योतिषीय consultation।",
    features: [
      "जॉब प्राप्ति व बदलाव के ग्रह योग",
      "कार्यस्थल पर सामंजस्य व स्थिरता",
      "अनुकूल इंटरव्यू व बदलाव समय"
    ],
  },
  {
    id: "promotion",
    number: "09",
    icon: "TrendingUp",
    label: "CAREER",
    category: "CAREER",
    imageUrl: servicePromotionImg,
    imageAlt: "Promotion and professional growth",
    title: "Promotion एवं Professional Growth",
    titleEn: "Promotion & Professional Growth",
    description: "Career growth और promotion से जुड़े प्रश्नों पर guidance।",
    features: [
      "पदोन्नति व पद प्रतिष्ठा के योग",
      "वरिष्ठ अधिकारियों से तालमेल",
      "करियर में अवरोध दूर करने के उपाय"
    ],
  },
  {
    id: "business",
    number: "10",
    icon: "Building",
    label: "BUSINESS",
    category: "BUSINESS",
    imageUrl: serviceBusinessImg,
    imageAlt: "Business consultation",
    title: "Business Consultation",
    titleEn: "Business Consultation",
    description: "व्यापार और business decisions से जुड़े प्रश्नों को ज्योतिषीय दृष्टिकोण से समझने के लिए consultation।",
    features: [
      "नए व्यापार व साझेदारी के ग्रह योग",
      "सप्तम व एकादश भाव का विश्लेषण",
      "व्यापारिक विस्तार का उचित समय"
    ],
  },
  {
    id: "finance",
    number: "11",
    icon: "Coins",
    label: "BUSINESS",
    category: "BUSINESS",
    imageUrl: serviceFinanceImg,
    imageAlt: "Financial guidance",
    title: "धन एवं Financial Guidance",
    titleEn: "Finance Guidance",
    description: "आर्थिक आदतों, financial decisions और money-related questions पर ज्योतिषीय consultation।",
    features: [
      "द्वितीय व एकादश भाव से धन योग विचार",
      "आर्थिक आदतों व संतुलन के लिए मार्गदर्शन",
      "दीर्घकालिक निर्णयों में ज्योतिषीय दृष्टिकोण"
    ],
  },
  {
    id: "foreign-travel",
    number: "12",
    icon: "Plane",
    label: "TRAVEL",
    category: "TRAVEL",
    imageUrl: serviceForeignTravelImg,
    imageAlt: "Foreign travel guidance",
    title: "विदेश यात्रा",
    titleEn: "Foreign Travel",
    description: "Foreign travel और विदेश जाने से जुड़े प्रश्नों पर guidance।",
    features: [
      "नवम व द्वादश भाव के विदेश योग",
      "यात्रा के लिए अनुकूल ग्रह दशा",
      "विदेश यात्रा से जुड़े प्रश्नों का विचार"
    ],
  },
  {
    id: "visa-relocation",
    number: "13",
    icon: "Globe",
    label: "TRAVEL",
    category: "TRAVEL",
    imageUrl: serviceVisaImg,
    imageAlt: "Visa and relocation guidance",
    title: "Visa एवं विदेश Relocation",
    titleEn: "Visa & Relocation",
    description: "विदेश relocation और visa से जुड़े प्रश्नों पर consultation।",
    features: [
      "विदेश में अध्ययन व निवास के ग्रह योग",
      "आवेदन व निर्णय के लिए अनुकूल समय",
      "स्थान परिवर्तन की ग्रह संभावना"
    ],
  },
  {
    id: "home-vastu",
    number: "14",
    icon: "Home",
    label: "VASTU",
    category: "VASTU",
    imageUrl: serviceHomeVastuImg,
    imageAlt: "Home vastu consultation",
    title: "Home Vastu",
    titleEn: "Home Vastu",
    description: "घर और living space से जुड़े वास्तु consultation।",
    features: [
      "गृह ऊर्जा संतुलन व दिशा शुद्धि",
      "मुख्य द्वार, रसोई व शयनकक्ष व्यवस्था",
      "बिना तोड़फोड़ सरल वैदिक वास्तु उपाय"
    ],
  },
  {
    id: "office-vastu",
    number: "15",
    icon: "Building2",
    label: "VASTU",
    category: "VASTU",
    imageUrl: serviceOfficeVastuImg,
    imageAlt: "Office and business vastu",
    title: "Office एवं Business Vastu",
    titleEn: "Office & Business Vastu",
    description: "Office और business space से जुड़े वास्तु consultation।",
    features: [
      "कार्यस्थल में सकारात्मक ऊर्जा प्रवाह",
      "बैठने की दिशा व रिसेप्शन व्यवस्था",
      "दुकान व कमर्शियल स्पेस वास्तु"
    ],
  },
  {
    id: "kundli-analysis",
    number: "16",
    icon: "BookMarked",
    label: "KUNDLI",
    category: "KUNDLI",
    imageUrl: serviceKundliChartImg,
    imageAlt: "Kundli analysis",
    title: "Kundli Analysis",
    titleEn: "Kundli Analysis",
    description: "जन्म कुंडली और ग्रहों की स्थिति को समझने के लिए detailed consultation।",
    features: [
      "12 भावों एवं 9 ग्रहों का समग्र अध्ययन",
      "दशा, अंतर्दशा व महादशा विश्लेषण",
      "जीवन के विभिन्न पहलुओं पर स्पष्ट मार्गदर्शन"
    ],
  },
  {
    id: "grah-analysis",
    number: "17",
    icon: "Sun",
    label: "KUNDLI",
    category: "KUNDLI",
    imageUrl: serviceGrahAnalysisImg,
    imageAlt: "Planetary and grah analysis",
    title: "ग्रह एवं ज्योतिषीय Analysis",
    titleEn: "Grah Analysis",
    description: "जन्म कुंडली में ग्रहों की स्थिति को समझने के लिए consultation।",
    features: [
      "शनि साढ़ेसाती, ढैय्या व राहु-केतु प्रभाव",
      "मांगलिक दोष व कालसर्प योग विचार",
      "सात्विक मंत्र, दान एवं ग्रह शांति परामर्श"
    ],
  },
  {
    id: "life-guidance",
    number: "18",
    icon: "SunMedium",
    label: "LIFE",
    category: "LIFE",
    imageUrl: serviceLifeGuidanceImg,
    imageAlt: "Life guidance",
    title: "Life Guidance",
    titleEn: "Life Guidance",
    description: "जीवन से जुड़े महत्वपूर्ण प्रश्नों और decisions को समझने के लिए personal guidance।",
    features: [
      "महत्वपूर्ण निर्णयों पर ज्योतिषीय दृष्टि",
      "मानसिक स्पष्टता व आंतरिक शांति हेतु सलाह",
      "समय व ग्रह दशा अनुसार जीवन दिशा"
    ],
  },
  {
    id: "personal-consultation",
    number: "19",
    icon: "User",
    label: "GENERAL",
    category: "GENERAL",
    imageUrl: servicePersonalConsultImg,
    imageAlt: "Personal consultation",
    title: "Personal Consultation",
    titleEn: "Personal Consultation",
    description: "यदि आपका प्रश्न किसी एक category में नहीं आता, तो आप अपना प्रश्न सीधे साझा कर सकते हैं।",
    features: [
      "व्यक्तिगत एवं विशेष प्रश्नों पर चर्चा",
      "पंडित जी द्वारा एकांत व समर्पित समय",
      "गोपनीय एवं संवेदनशील मार्गदर्शन"
    ],
  },
  {
    id: "general-astrology",
    number: "20",
    icon: "BookOpen",
    label: "GENERAL",
    category: "GENERAL",
    imageUrl: serviceGeneralAstroImg,
    imageAlt: "General astrology consultation",
    title: "General Astrology Consultation",
    titleEn: "General Astrology",
    description: "ज्योतिष से जुड़े सामान्य प्रश्नों और जीवन के विभिन्न विषयों पर consultation।",
    features: [
      "शुभ मुहूर्त, नामकरण व तिथि विचार",
      "वैदिक पंचांग एवं धार्मिक अनुष्ठान",
      "दैनिक जीवन में सकारात्मक वैदिक दिशा"
    ],
  },
];

export const CONSULTATION_STEPS: StepItem[] = [
  {
    step: "01",
    title: "विषय या श्रेणी चुनें",
    description: "प्रेम, विवाह, करियर, व्यापार, कुंडली या वास्तु में से अपना मुख्य विषय चुनें।",
    iconName: "Compass",
  },
  {
    step: "02",
    title: "जन्म विवरण भरें",
    description: "नाम, जन्म तिथि, जन्म समय (या अज्ञात होने का विकल्प), स्थान, देश व अपनी समस्या लिखें।",
    iconName: "FileText",
  },
  {
    step: "03",
    title: "WhatsApp पर संदेश भेजें",
    description: "तैयार किए गए संदेश की समीक्षा करें और स्वयं WhatsApp पर भेजें बटन से प्रेषित करें।",
    iconName: "Send",
  },
  {
    step: "04",
    title: "परामर्श शुल्क व समय की जानकारी",
    description: "आपके प्रश्न के अनुसार परामर्श शुल्क और उपलब्ध समय (Availability) की जानकारी साझा की जाएगी।",
    iconName: "Clock",
  },
  {
    step: "05",
    title: "व्यक्तिगत 1-on-1 परामर्श",
    description: "निश्चित समय पर फोन, कॉल या WhatsApp के माध्यम से पंडित जी से व्यक्तिगत चर्चा करें।",
    iconName: "MessageCircle",
  },
  {
    step: "06",
    title: "कुंडली निष्कर्ष व सात्विक उपाय",
    description: "कुंडली विश्लेषण का स्पष्ट सारांश और सरल, सात्विक वैदिक मार्गदर्शन प्राप्त करें।",
    iconName: "CheckCircle2",
  },
];

export const WHY_CHOOSE_POINTS: WhyChooseItem[] = [
  {
    title: "VEDIC EXPERIENCE",
    tag: "Haridwar Tradition",
    description: "पारंपरिक वैदिक ज्योतिष एवं पाराशरी पद्धति पर आधारित अनुभवी मार्गदर्शन।",
    iconName: "Clock",
  },
  {
    title: "PERSONALIZED STUDY",
    tag: "1-on-1 Focus",
    description: "प्रत्येक जातक की स्थिति, दशा और प्रश्न के अनुसार व्यक्तिगत अध्ययन।",
    iconName: "UserCheck",
  },
  {
    title: "ETHICAL VEDIC GUIDANCE",
    tag: "No False Claims",
    description: "बिना भय, अंधविश्वास या किसी अवास्तविक गारंटी के स्पष्ट और सात्विक सलाह।",
    iconName: "BookOpen",
  },
  {
    title: "STRICT CONFIDENTIALITY",
    tag: "Private Handling",
    description: "आपकी जन्म जानकारी एवं व्यक्तिगत विषय केवल परामर्श हेतु गोपनीय रखे जाते हैं।",
    iconName: "Lock",
  },
  {
    title: "MULTILINGUAL CLARITY",
    tag: "EN · HI · PA",
    description: "अंग्रेज़ी, हिंदी एवं पंजाबी भाषा में सहज और स्पष्ट संवाद सुविधा।",
    iconName: "MessageCircle",
  },
];

export const MOCK_INSTAGRAM_POSTS: InstagramPost[] = [];

export const ASTROLOGY_VIDEOS: VideoItem[] = [
  {
    id: "video-1",
    number: "01",
    title: "वैदिक ज्योतिष",
    subtitle: "ज्ञान • परंपरा • मार्गदर्शन",
    category: "VEDIC KNOWLEDGE",
    description: "प्राचीन वैदिक ज्योतिष, नक्षत्र और ब्रह्मांडीय ऊर्जा का गहरा परिप्रेक्ष्य।",
    visualDesc: "Representation visual beside a traditional Kundli chart.",
    thumbnailUrl: PORTRAIT_IMAGES.vedicAstrology,
    duration: "Visual Story",
  },
  {
    id: "video-2",
    number: "02",
    title: "कुंडली विश्लेषण",
    subtitle: "अपनी जन्म कुंडली को समझें",
    category: "KUNDLI",
    description: "12 भाव, 9 ग्रह और नक्षत्रों के प्रभाव का वैदिक दृष्टिकोण से अध्ययन।",
    visualDesc: "Representation visual of Kundli consultation study.",
    thumbnailUrl: PORTRAIT_IMAGES.kundliConsult,
    duration: "Visual Story",
  },
  {
    id: "video-3",
    number: "03",
    title: "वास्तु परामर्श",
    subtitle: "घर और कार्यस्थल के लिए मार्गदर्शन",
    category: "VASTU",
    description: "पंचतत्व और दिशाओं के संतुलन से सकारात्मक ऊर्जा का संचार।",
    visualDesc: "Representation visual of Vastu balance principles.",
    thumbnailUrl: PORTRAIT_IMAGES.vastuExpert,
    duration: "Visual Story",
  },
  {
    id: "video-4",
    number: "04",
    title: "राशि और ग्रह",
    subtitle: "ज्योतिषीय दृष्टिकोण से समझें",
    category: "GRAH & RASHI",
    description: "12 राशियों और नवग्रहों की चाल व उनका मानवीय जीवन पर प्रभाव।",
    visualDesc: "Representation visual of Sanskrit manuscripts and planetary study.",
    thumbnailUrl: PORTRAIT_IMAGES.spiritualScholar,
    duration: "Visual Story",
  },
  {
    id: "video-5",
    number: "05",
    title: "विवाह एवं Relationship",
    subtitle: "रिश्तों को समझने की एक नई दृष्टि",
    category: "RELATIONSHIP",
    description: "आपसी तालमेल, गुण मिलान और वैवाहिक जीवन में संतुलन का ज्योतिषीय अवलोकन।",
    visualDesc: "Representation visual of marriage compatibility guidance.",
    thumbnailUrl: PORTRAIT_IMAGES.relationshipConsult,
    duration: "Visual Story",
  },
  {
    id: "video-6",
    number: "06",
    title: "जीवन मार्गदर्शन",
    subtitle: "ज्ञान और अनुभव से एक व्यापक दृष्टिकोण",
    category: "LIFE GUIDANCE",
    description: "शास्त्रीय ज्ञान और अनुभव के संगम से जीवन के महत्वपूर्ण निर्णयों में स्पष्टता।",
    visualDesc: "Representation visual of life decision consultation.",
    thumbnailUrl: PORTRAIT_IMAGES.lifeGuidance,
    duration: "Visual Story",
  },
];

