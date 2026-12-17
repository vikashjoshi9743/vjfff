export interface ServiceCategoryDef {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  iconName: string;
  badge: string;
  serviceSlugs: string[];
}

export const MASTER_SERVICE_CATEGORIES: ServiceCategoryDef[] = [
  {
    id: 'love-relationship',
    name: 'प्रेम एवं संबंध',
    nameEn: 'Love & Relationship',
    description: 'प्रेम संबंध, आपसी समझ, ब्रेकअप से उबरने और गलतफहमियां दूर करने के लिए वैदिक ज्योतिषीय मार्गदर्शन।',
    iconName: 'Heart',
    badge: '7 Services',
    serviceSlugs: [
      'love-relationship',
      'love-problem-solution',
      'love-marriage',
      'relationship-problem-solution',
      'breakup-guidance',
      'one-sided-love-guidance',
      'husband-wife-problem',
    ],
  },
  {
    id: 'marriage',
    name: 'विवाह एवं दांपत्य',
    nameEn: 'Marriage',
    description: 'विवाह बाधा निवारण, अष्टकूट कुंडली मिलान, मांगलिक दोष विचार और शुभ विवाह काल निर्धारण।',
    iconName: 'HeartHandshake',
    badge: '5 Services',
    serviceSlugs: [
      'marriage',
      'marriage-problem-solution',
      'marriage-match',
      'manglik-dosha',
      'marriage-timing',
    ],
  },
  {
    id: 'career-education',
    name: 'करियर एवं शिक्षा',
    nameEn: 'Career & Education',
    description: 'नौकरी में स्थिरता, पदोन्नति (Promotion), उच्च शिक्षा, प्रतियोगी परीक्षा और विदेश अध्ययन योग।',
    iconName: 'Briefcase',
    badge: '5 Services',
    serviceSlugs: [
      'career',
      'job',
      'career-growth',
      'education-guidance',
      'foreign-education',
    ],
  },
  {
    id: 'business-finance',
    name: 'व्यापार एवं वित्त',
    nameEn: 'Business & Finance',
    description: 'व्यापार वृद्धि, नया व्यवसाय शुभारंभ, साझेदारी अनुकूलता और धन संचय के लिए ज्योतिषीय योग।',
    iconName: 'TrendingUp',
    badge: '6 Services',
    serviceSlugs: [
      'business',
      'business-problem-guidance',
      'business-growth-guidance',
      'partnership-compatibility',
      'new-business-guidance',
      'finance',
    ],
  },
  {
    id: 'kundli-horoscope',
    name: 'कुंडली एवं राशिफल',
    nameEn: 'Kundli & Horoscope',
    description: 'जन्म कुंडली का 12 भावों में सूक्ष्म विश्लेषण, नवग्रह दोष निवारण और 12 राशियों का वैदिक मार्गदर्शन।',
    iconName: 'Sun',
    badge: 'Core Services',
    serviceSlugs: [
      'kundli-analysis',
      'grah-analysis',
    ],
  },
  {
    id: 'numerology',
    name: 'अंक ज्योतिष',
    nameEn: 'Numerology',
    description: 'मूलांक, भाग्यांक, नाम स्पेलिंग में ऊर्जा सुधार, मोबाइल नंबर चयन और भाग्यशाली अंकों की पहचान।',
    iconName: 'Hash',
    badge: '4 Services',
    serviceSlugs: [
      'numerology',
      'name-numerology',
      'mobile-number-numerology',
      'lucky-number-guidance',
    ],
  },
  {
    id: 'vastu',
    name: 'वास्तु शास्त्र',
    nameEn: 'Vastu',
    description: 'घर, दुकान, कार्यालय और व्यावसायिक प्रतिष्ठानों के लिए बिना तोड़-फोड़ के सकारात्मक ऊर्जा वास्तु।',
    iconName: 'Compass',
    badge: '4 Services',
    serviceSlugs: [
      'home-vastu',
      'office-vastu',
      'shop-vastu',
      'vastu-consultation',
    ],
  },
  {
    id: 'other-services',
    name: 'अन्य ज्योतिषीय सेवाएं',
    nameEn: 'Other Astrology Services',
    description: 'हस्तरेखा दर्शन, टैरो कार्ड अंतर्दृष्टि, प्रामाणिक रत्न परामर्श और शुभ मुहूर्त निर्धारण।',
    iconName: 'Sparkles',
    badge: '4+ Services',
    serviceSlugs: [
      'palm-reading',
      'tarot-reading',
      'gemstone-consultation',
      'muhurat-consultation',
      'family',
      'santan',
      'foreign-travel',
      'visa-relocation',
      'life-guidance',
      'personal-consultation',
      'general-astrology',
    ],
  },
];
