import { ServiceDetailData } from '../types';
import loveRelImg from '../assets/images/service_love_rel.webp';
import marriageImg from '../assets/images/service_marriage.webp';
import loveMarriageImg from '../assets/images/service_love_marriage.webp';
import marriageMatchImg from '../assets/images/service_match_making_1788605967801.webp';
import familyImg from '../assets/images/service_family_life_1788605989398.webp';
import santanImg from '../assets/images/service_santan.webp';
import careerImg from '../assets/images/service_career.webp';
import jobImg from '../assets/images/service_job.webp';
import promotionImg from '../assets/images/service_promotion.webp';
import businessImg from '../assets/images/service_business.webp';
import financeImg from '../assets/images/service_finance.webp';
import foreignTravelImg from '../assets/images/service_foreign_travel.webp';
import visaImg from '../assets/images/service_visa.webp';
import homeVastuImg from '../assets/images/service_home_vastu.webp';
import officeVastuImg from '../assets/images/service_office_vastu.webp';
import kundliChartImg from '../assets/images/service_kundli_chart.webp';
import grahAnalysisImg from '../assets/images/service_grah_analysis.webp';
import lifeGuidanceImg from '../assets/images/service_life_guidance.webp';
import personalConsultImg from '../assets/images/service_personal_consult.webp';
import generalAstroImg from '../assets/images/service_general_astro.webp';

export const SERVICE_DETAILS: ServiceDetailData[] = [
  // 01: Love & Relationship
  {
    slug: 'love-relationship',
    number: '01',
    title: 'प्रेम एवं Relationship Guidance',
    titleEn: 'Love & Relationship',
    category: 'RELATIONSHIP',
    heroDescription: 'प्रेम संबंध, emotional connection और relationship से जुड़े प्रश्नों पर कुंडली अनुसार व्यक्तिगत मार्गदर्शन।',
    imageUrl: loveRelImg,
    imageAlt: 'Love and relationship consultation Pandit Sarwan Ji',
    aboutText: 'प्रेम एवं वैयक्तिक संबंध मानव जीवन के सबसे महत्वपूर्ण और संवेदनशील पहलुओं में से एक हैं। वैदिक ज्योतिष में पंचम भाव (प्रेम, भावनाएं), सप्तम भाव (साझेदारी, जीवनसाथी) और शुक्र ग्रह (प्रेम व आकर्षण का कारक) के माध्यम से संबंधों की ऊर्जा, भावनात्मक तालमेल और संभावित चुनौतियों का सूक्ष्म विश्लेषण किया जाता है। पंडित सरवन जी द्वारा कुंडली के ग्रह योगों का अध्ययन करके आपके संबंध में समझ, संवाद और स्पष्टता लाने के लिए मार्गदर्शन दिया जाता है।',
    aboutHighlights: [
      'शुक्र, गुरु व पंचमेश की स्थिति का विश्लेषण',
      'भावनात्मक सामंजस्य व संवाद में सुधार',
      'संबंधों में आने वाले उतार-चढ़ाव की समझ'
    ],
    topics: [
      {
        icon: 'Heart',
        title: 'Relationship Understanding',
        description: 'Relationship से जुड़े प्रश्नों और आपसी समझ को गहराई से समझने के लिए consultation।'
      },
      {
        icon: 'MessageCircle',
        title: 'Communication & Dynamics',
        description: 'आपसी संवाद में स्पष्टता और relationship dynamics से जुड़े व्यक्तिगत प्रश्न।'
      },
      {
        icon: 'Sparkles',
        title: 'Marriage Possibility',
        description: 'Relationship और आगे विवाह की संभावनाओं से जुड़े ज्योतिषीय ग्रह योग।'
      },
      {
        icon: 'Compass',
        title: 'Personal Guidance',
        description: 'आपकी व्यक्तिगत परिस्थिति और मानसिक शांति को ध्यान में रखकर सात्विक सलाह।'
      }
    ],
    whoShouldConsider: [
      'Relationship को लेकर मन में संशय या असमंजस हो',
      'आपसी संवाद और समझ में बार-बार तनाव आ रहा हो',
      'रिश्ते के भविष्य और दिशा को समझना चाहते हों',
      'व्यक्तिगत जीवन में कोई महत्वपूर्ण निर्णय लेने से पहले ज्योतिषीय दृष्टिकोण चाहिए हो'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact or Approx Birth Time)',
      'जन्म स्थान (City & State of Birth)',
      'मुख्य प्रश्न (Specific Relationship Question)'
    ],
    relatedSlugs: ['marriage', 'love-marriage', 'personal-consultation'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 02: Marriage
  {
    slug: 'marriage',
    number: '02',
    title: 'विवाह एवं Married Life Guidance',
    titleEn: 'Marriage',
    category: 'MARRIAGE',
    heroDescription: 'विवाह समय, जीवनसाथी विचार और वैवाहिक जीवन में सुख व स्थिरता के लिए वैदिक परामर्श।',
    imageUrl: marriageImg,
    imageAlt: 'Marriage consultation Pandit Sarwan Ji',
    aboutText: 'वैदिक परंपरा में विवाह एक पवित्र संस्कार है। जन्म कुंडली में सप्तम भाव (विवाह भाव), अष्टम भाव (मांगलिक सुख) और देवगुरु बृहस्पति व शुक्र की स्थिति वैवाहिक सुख की नींव तय करती है। विवाह में विलंब, जीवनसाथी का स्वभाव, ग्रह मैत्री तथा दांपत्य जीवन के तालमेल से जुड़े प्रश्नों पर पंडित सरवन जी 30+ वर्षों के अनुभव और संस्कृत वैदिक शास्त्रों के आधार पर स्पष्ट व व्यावहारिक परामर्श प्रदान करते हैं।',
    aboutHighlights: [
      'सप्तम भाव, सप्तमेश व कारक ग्रहों की स्थिति',
      'विवाह में विलंब के ज्योतिषीय कारणों की पहचान',
      'दांपत्य जीवन में सौहार्द व शांति के सुझाव'
    ],
    topics: [
      {
        icon: 'Sparkles',
        title: 'Marriage Timing & Prospects',
        description: 'विवाह के अनुकूल समय, ग्रह दशा और योगों का विस्तृत अध्ययन।'
      },
      {
        icon: 'Users',
        title: 'Life Partner Compatibility',
        description: 'जीवनसाथी के संभावित स्वभाव, ग्रह सामंजस्य और अनुकूलता का विचार।'
      },
      {
        icon: 'Home',
        title: 'Married Life Harmony',
        description: 'विवाह के उपरांत पारिवारिक सुख, सामंजस्य और स्थिरता के लिए मार्गदर्शन।'
      },
      {
        icon: 'Compass',
        title: 'Marital Challenges Guidance',
        description: 'दांपत्य जीवन में आने वाली उलझनों पर सात्विक व संवेदनशील परामर्श।'
      }
    ],
    whoShouldConsider: [
      'विवाह के लिए उपयुक्त समय व ग्रह दशा जानना चाहते हों',
      'विवाह के निर्णयों में ग्रह अनुकूलता का विचार करना हो',
      'वैवाहिक जीवन में बेहतर तालमेल और शांति के इच्छुक हों',
      'रिश्ते तय करते समय ज्योतिषीय सलाह लेना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Place of Birth)',
      'विवाह संबंधी मुख्य प्रश्न (Main Question)'
    ],
    relatedSlugs: ['marriage-match', 'love-marriage', 'family'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 03: Love Marriage
  {
    slug: 'love-marriage',
    number: '03',
    title: 'Love Marriage Guidance',
    titleEn: 'Love Marriage',
    category: 'MARRIAGE',
    heroDescription: 'प्रेम विवाह, पारिवारिक सहमति और रिश्ते की स्थिरता से जुड़े ज्योतिषीय पहलुओं का विश्लेषण।',
    imageUrl: loveMarriageImg,
    imageAlt: 'Love marriage guidance Pandit Sarwan Ji',
    aboutText: 'प्रेम विवाह में पंचम भाव (प्रेम) और सप्तम भाव (विवाह) के पारस्परिक संबंध की मुख्य भूमिका होती है। इसके साथ ही चतुर्थ भाव (परिवार व माता-पिता) तथा नवम भाव (भाग्य व धर्म) का अध्ययन पारिवारिक सहमति और सामाजिक सौहार्द को समझने में सहायक होता है। पंडित सरवन जी दोनों कुंडलियों का निष्पक्ष व प्रामाणिक अध्ययन कर सकारात्मक दिशा और संयमपूर्ण निर्णय लेने के लिए मार्गदर्शन करते हैं।',
    aboutHighlights: [
      'पंचम व सप्तम भाव का संबंध व ग्रह दृष्टि',
      'पारिवारिक सहमति व सामाजिक अनुकूलता का विचार',
      'शांतिपूर्ण संवाद और मानसिक धैर्य हेतु सात्विक उपाय'
    ],
    topics: [
      {
        icon: 'HeartHandshake',
        title: 'Love Marriage Yoga',
        description: 'कुंडली में प्रेम संबंध के विवाह में परिणत होने के ग्रह योगों का विश्लेषण।'
      },
      {
        icon: 'Users',
        title: 'Family Acceptance Dynamics',
        description: 'पारिवारिक सहमति व आपसी संवाद में आने वाली चुनौतियों का ज्योतिषीय अध्ययन।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Long-term Compatibility',
        description: 'विवाह के बाद दोनों व्यक्तियों के बीच स्वभाव व ग्रह तालमेल की परख।'
      },
      {
        icon: 'Compass',
        title: 'Timing & Right Steps',
        description: 'बात आगे बढ़ाने और निर्णय लेने के लिए अनुकूल ग्रह काल की समझ।'
      }
    ],
    whoShouldConsider: [
      'Love marriage को लेकर आगे कदम बढ़ाने से पहले मार्गदर्शन चाहते हों',
      'परिवार में बात रखने के लिए अनुकूल समय और दृष्टिकोण समझना हो',
      'दोनों साथियों की कुंडली में आपसी ग्रह तालमेल देखना हो',
      'विवाह से जुड़े महत्वपूर्ण निर्णय में स्पष्टता चाहिए हो'
    ],
    infoRequired: [
      'आपका व साथी का नाम (Both Names)',
      'दोनों की जन्म तिथि (Birth Dates)',
      'दोनों का जन्म समय (Birth Times)',
      'दोनों का जन्म स्थान (Birth Places)',
      'मुख्य प्रश्न व परिस्थिति (Situation & Query)'
    ],
    relatedSlugs: ['love-relationship', 'marriage', 'marriage-match'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 04: Marriage Match Guidance
  {
    slug: 'marriage-match',
    number: '04',
    title: 'विवाह एवं Match Guidance',
    titleEn: 'Marriage Match Guidance',
    category: 'MARRIAGE',
    heroDescription: 'अष्टकूट गुण मिलान, मांगलिक विचार और जीवनसाथी सामंजस्य का समग्र विश्लेषण।',
    imageUrl: marriageMatchImg,
    imageAlt: 'Kundli matching guidance Pandit Sarwan Ji',
    aboutText: 'वैदिक अष्टकूट मिलान (वर्ण, वश्य, तारा, योनि, ग्रहमैत्री, गण, भकूट और नाड़ी - 36 गुण) केवल अंकों का जोड़ नहीं है, बल्कि दो आत्माओं, परिवारों और मानसिक प्रवृत्तियों का सूक्ष्म मेल है। पंडित सरवन जी केवल अंकों पर सीमित न रहकर ग्रहों के भाव बल, मांगलिक दोष के वास्तविक प्रभाव व परिहार तथा आयु-स्वास्थ्य तालमेल का संपूर्ण विश्लेषण करते हैं।',
    aboutHighlights: [
      '36 गुण अष्टकूट मिलान का शास्त्रीय अध्ययन',
      'मंगल दोष का वास्तविक प्रभाव एवं परिहार विचार',
      'मानसिक, भावनात्मक व स्वास्थ्य अनुकूलता'
    ],
    topics: [
      {
        icon: 'Sparkles',
        title: 'Ashtakoot Guna Analysis',
        description: 'वर्ण से लेकर नाड़ी तक 8 कूटों का विस्तृत व प्रमाणिक अध्ययन।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Manglik Dosha Assessment',
        description: 'मांगलिक स्थिति का निष्पक्ष विश्लेषण व वास्तविक परिहार की समझ।'
      },
      {
        icon: 'Users',
        title: 'Temperament & Health Harmony',
        description: 'जीवनसाथी के स्वभाव, स्वास्थ्य और पारिवारिक सामंजस्य का विचार।'
      },
      {
        icon: 'BookMarked',
        title: 'Muhurat & Auspicious Guidance',
        description: 'विवाह के लिए शुभ लग्न, तिथि व नक्षत्र का चयन।'
      }
    ],
    whoShouldConsider: [
      'विवाह हेतु आए प्रस्तावों में गुण मिलान कराना चाहते हों',
      'मांगलिक दोष को लेकर किसी भ्रम या भय का निवारण करना हो',
      'कुंडली के आधार पर जीवनसाथी की अनुकूलता समझना चाहते हों',
      'विवाह से पूर्व दोनों पक्षों के बीच मानसिक तालमेल का विचार करना हो'
    ],
    infoRequired: [
      'वर व कन्या का नाम (Boy & Girl Names)',
      'दोनों की जन्म तिथियां (Birth Dates)',
      'दोनों का जन्म समय (Birth Times)',
      'दोनों का जन्म स्थान (Birth Places)',
      'विशिष्ट प्रश्न या शंका (Specific Query)'
    ],
    relatedSlugs: ['marriage', 'love-marriage', 'kundli-analysis'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 05: Family & Home Life
  {
    slug: 'family',
    number: '05',
    title: 'परिवार एवं गृहस्थ जीवन',
    titleEn: 'Family & Home Life',
    category: 'FAMILY',
    heroDescription: 'पारिवारिक सौहार्द, गृह क्लेश शांति और घर के सदस्यों के बीच तालमेल के लिए परामर्श।',
    imageUrl: familyImg,
    imageAlt: 'Family and household guidance Pandit Sarwan Ji',
    aboutText: 'चतुर्थ भाव को वैदिक ज्योतिष में सुख भाव, मातृ भाव और गृहस्थ जीवन का केंद्र माना जाता है। चंद्र ग्रह मन और पारिवारिक भावनाओं का कारक है। जब चतुर्थ भाव या चंद्र पर क्रूर ग्रहों का प्रभाव होता है, तो घर में अशांति, मनमुटाव या असंतोष उत्पन्न हो सकता है। पंडित सरवन जी पारिवारिक वातावरण में सकारात्मक ऊर्जा और आपसी समझ बढ़ाने के लिए कुंडली आधारित उपाय सुझाते हैं।',
    aboutHighlights: [
      'चतुर्थ भाव एवं चंद्र ग्रह की स्थिति का अध्ययन',
      'पारिवारिक सदस्यों के बीच आपसी तालमेल',
      'गृह शांति एवं सकारात्मक वातावरण के सरल उपाय'
    ],
    topics: [
      {
        icon: 'Home',
        title: 'Domestic Peace & Harmony',
        description: 'घर में सुख-शांति और सौहार्दपूर्ण वातावरण बनाए रखने के लिए मार्गदर्शन।'
      },
      {
        icon: 'Users',
        title: 'Inter-family Dynamics',
        description: 'माता-पिता, भाई-बहन व परिजनों के साथ संबंधों में सुधार का विचार।'
      },
      {
        icon: 'Sparkles',
        title: 'Stress & Conflict Resolution',
        description: 'पारिवारिक मनमुटाव और तनाव के ज्योतिषीय कारणों को समझना।'
      },
      {
        icon: 'Compass',
        title: 'Vedic Remedies for Home',
        description: 'सात्विक दान, मंत्र व पूजा द्वारा घर में सकारात्मक ऊर्जा का संचार।'
      }
    ],
    whoShouldConsider: [
      'घर में बिना कारण तनाव या कलह का अनुभव हो रहा हो',
      'पारिवारिक सदस्यों के बीच आपसी संवाद में दूरी आ रही हो',
      'गृह सुख और संपत्ति से जुड़े फैसलों में मार्गदर्शन चाहिए हो',
      'घर में सकारात्मक और शांत ऊर्जा स्थापित करना चाहते हों'
    ],
    infoRequired: [
      'प्रमुख परिजन का नाम (Name of Family Head/Applicant)',
      'जन्म विवरण (Birth Date, Time & Place)',
      'पारिवारिक परिस्थिति का संक्षिप्त विवरण',
      'मुख्य प्रश्न (Main Question)'
    ],
    relatedSlugs: ['santan', 'home-vastu', 'personal-consultation'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 06: Child / Santan Guidance
  {
    slug: 'santan',
    number: '06',
    title: 'संतान संबंधी मार्गदर्शन',
    titleEn: 'Child / Santan Guidance',
    category: 'FAMILY',
    heroDescription: 'संतान सुख, बच्चों के स्वभाव, शिक्षा और भविष्य की दिशा के लिए ज्योतिषीय अध्ययन।',
    imageUrl: santanImg,
    imageAlt: 'Child guidance Pandit Sarwan Ji',
    aboutText: 'वैदिक ज्योतिष में पंचम भाव संतान, बुद्धि और पूर्वपुण्य का भाव है। देवगुरु बृहस्पति संतान के नैसर्गिक कारक ग्रह हैं। पति-पत्नी की कुंडलियों में पंचम भाव, पंचमेश और बृहस्पति की स्थिति का सूक्ष्म विश्लेषण संतान पक्ष से जुड़े प्रश्नों, बच्चों की शिक्षा, स्वभाव और एकाग्रता को समझने में अत्यधिक उपयोगी होता है।',
    aboutHighlights: [
      'पंचम भाव, पंचमेश व देवगुरु बृहस्पति का अध्ययन',
      'बच्चों के स्वभाव, रुचि और शिक्षा की दिशा',
      'संतान पक्ष के लिए सात्विक वैदिक उपाय'
    ],
    topics: [
      {
        icon: 'Baby',
        title: 'Santan Yoga Analysis',
        description: 'कुंडली में संतान भाव, ग्रह दशा और शुभ समय का शास्त्रीय विश्लेषण।'
      },
      {
        icon: 'BookOpen',
        title: 'Child Education & Focus',
        description: 'बच्चों की एकाग्रता, विद्या और बौद्धिक विकास के लिए दिशा।'
      },
      {
        icon: 'Compass',
        title: 'Temperament & Strengths',
        description: 'बच्चे के स्वभाव, अंतर्निहित प्रतिभा और अनुकूल क्षेत्रों की समझ।'
      },
      {
        icon: 'Sparkles',
        title: 'Spiritual Well-being',
        description: 'बच्चों के स्वास्थ्य व मानसिक संतुलन हेतु वैदिक मंत्र व दान।'
      }
    ],
    whoShouldConsider: [
      'संतान सुख व ग्रह अनुकूलता से जुड़े प्रश्नों का विचार करना हो',
      'बच्चे की शिक्षा, एकाग्रता या करियर दिशा को समझना चाहते हों',
      'बच्चे के स्वभाव और आदतों में सकारात्मक बदलाव लाना हो',
      'संतान के भविष्य के लिए उचित समय पर सही मार्गदर्शन के इच्छुक हों'
    ],
    infoRequired: [
      'माता-पिता या बच्चे का नाम (Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'संतान संबंधी मुख्य प्रश्न (Main Question)'
    ],
    relatedSlugs: ['family', 'kundli-analysis', 'career'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 07: Career Guidance
  {
    slug: 'career',
    number: '07',
    title: 'Career Guidance',
    titleEn: 'Career Guidance',
    category: 'CAREER',
    heroDescription: 'करियर दिशा, कार्यक्षेत्र का चयन और भविष्य की योजना के लिए जन्म कुंडली अनुसार परामर्श।',
    imageUrl: careerImg,
    imageAlt: 'Career guidance Pandit Sarwan Ji',
    aboutText: 'दशम भाव को कर्म भाव (करियर व प्रतिष्ठा) माना जाता है। इसके साथ ही प्रथम भाव (व्यक्तिगत क्षमता), षष्ठ भाव (नौकरी व सेवा) और एकादश भाव (आय व उपलब्धि) मिलकर व्यक्ति की व्यावसायिक दिशा निर्धारित करते हैं। सूर्य, शनि और बुध ग्रह करियर के मुख्य चालक होते हैं। पंडित सरवन जी आपकी प्राकृतिक प्रतिभा और ग्रह स्थिति के आधार पर उपयुक्त क्षेत्र चुनने में मदद करते हैं।',
    aboutHighlights: [
      'दशम भाव, दशमांश (D10) और कर्मेश का विश्लेषण',
      'नौकरी बनाम व्यवसाय में उपयुक्तता का विचार',
      'करियर में उन्नति के लिए अनुकूल समय चक्र'
    ],
    topics: [
      {
        icon: 'Compass',
        title: 'Career Stream Selection',
        description: 'आपकी प्रतिभा और ग्रह स्थिति के अनुसार सबसे उपयुक्त कार्यक्षेत्र की पहचान।'
      },
      {
        icon: 'TrendingUp',
        title: 'Growth & Advancement',
        description: 'करियर में स्थिरता, सम्मान और पदोन्नति के ज्योतिषीय अवसर।'
      },
      {
        icon: 'Briefcase',
        title: 'Career Switch / Transition',
        description: 'क्षेत्र बदलने या नई शुरुआत करने के लिए अनुकूल ग्रह दशा का विचार।'
      },
      {
        icon: 'Sparkles',
        title: 'Overcoming Obstacles',
        description: 'कार्यक्षेत्र में आने वाली रुकावटों को समझने व दूर करने के उपाय।'
      }
    ],
    whoShouldConsider: [
      'करियर के क्षेत्र या स्ट्रीम के चयन को लेकर दुविधा में हों',
      'नौकरी या व्यवसाय में बदलाव करने का विचार कर रहे हों',
      'वर्तमान कार्यक्षेत्र में संतुष्टि या प्रगति की कमी महसूस हो रही हो',
      'भविष्य की योजनाओं के लिए सही समय और दिशा जानना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'वर्तमान कार्यक्षेत्र व मुख्य प्रश्न (Current Role & Career Question)'
    ],
    relatedSlugs: ['job', 'promotion', 'business'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 08: Job Consultation
  {
    slug: 'job',
    number: '08',
    title: 'Job एवं नौकरी Consultation',
    titleEn: 'Job Consultation',
    category: 'CAREER',
    heroDescription: 'नई नौकरी की प्राप्ति, कार्यस्थल स्थिरता, ट्रांसफर और इंटरव्यू के लिए ज्योतिषीय परामर्श।',
    imageUrl: jobImg,
    imageAlt: 'Job consultation Pandit Sarwan Ji',
    aboutText: 'षष्ठ भाव सेवा और नौकरी का प्रतिनिधित्व करता है, जबकि दशम भाव पद और अधिकार का। शनि ग्रह को कर्मफलदाता और नौकरी का मुख्य कारक माना जाता है। नौकरी मिलने में विलंब, कार्यस्थल पर तनाव या नौकरी बदलने के सही समय को समझने के लिए दशा-अंतर्दशा और गोचर का अध्ययन अत्यंत सहायक होता है।',
    aboutHighlights: [
      'षष्ठ व दशम भाव के ग्रह योगों का विश्लेषण',
      'नौकरी प्राप्ति व बदलाव के लिए अनुकूल गोचर समय',
      'कार्यस्थल पर अधिकारियों व सहकर्मियों से तालमेल'
    ],
    topics: [
      {
        icon: 'Briefcase',
        title: 'New Job Prospects',
        description: 'नई नौकरी के अवसर, आवेदन और इंटरव्यू के लिए अनुकूल समय की पहचान।'
      },
      {
        icon: 'Clock',
        title: 'Job Change Timing',
        description: 'वर्तमान नौकरी छोड़कर नई जगह जाने का सही समय और ग्रह दशा।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Workplace Stability',
        description: 'कार्यस्थल पर स्थिरता, सुरक्षा और तनाव कम करने के लिए परामर्श।'
      },
      {
        icon: 'Compass',
        title: 'Government / Private Sector',
        description: 'सरकारी व निजी क्षेत्र में अवसरों का कुंडली अनुसार आकलन।'
      }
    ],
    whoShouldConsider: [
      'नई नौकरी की तलाश में हों और उपयुक्त समय जानना चाहते हों',
      'वर्तमान जॉब में ट्रांसफर या बदलाव की योजना बना रहे हों',
      'कार्यस्थल पर तनाव या अस्थिरता का सामना कर रहे हों',
      'इंटरव्यू या परीक्षा के लिए अनुकूल समय समझना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'जॉब से जुड़ा विशिष्ट प्रश्न (Job Specific Question)'
    ],
    relatedSlugs: ['career', 'promotion', 'finance'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 09: Promotion & Professional Growth
  {
    slug: 'promotion',
    number: '09',
    title: 'Promotion एवं Professional Growth',
    titleEn: 'Promotion & Professional Growth',
    category: 'CAREER',
    heroDescription: 'पदोन्नति, वेतन वृद्धि, नेतृत्व अवसर और कार्यक्षेत्र में मान-सम्मान के लिए मार्गदर्शन।',
    imageUrl: promotionImg,
    imageAlt: 'Promotion and growth Pandit Sarwan Ji',
    aboutText: 'कार्यक्षेत्र में पदोन्नति और अधिकार सूर्य (सम्मान व नेतृत्व), गुरु (ज्ञान व सलाह) और दशमेश की अनुकूलता पर निर्भर करते हैं। यदि वर्षों की कड़ी मेहनत के बाद भी प्रमोशन या उचित पहचान नहीं मिल पा रही हो, तो कुंडली में सूर्य और दशम भाव पर राहु या शनि के प्रभाव का अध्ययन कर सात्विक उपाय किए जा सकते हैं।',
    aboutHighlights: [
      'सूर्य, गुरु व दशमेश के बल का सूक्ष्म अध्ययन',
      'प्रमोशन व अप्रेजल के लिए अनुकूल ग्रह योग',
      'कार्यक्षेत्र में पहचान और नेतृत्व क्षमता का विकास'
    ],
    topics: [
      {
        icon: 'TrendingUp',
        title: 'Promotion Timing',
        description: 'पदोन्नति और वरिष्ठ पद प्राप्त करने के लिए अनुकूल ग्रह दशा का विश्लेषण।'
      },
      {
        icon: 'Sun',
        title: 'Leadership & Recognition',
        description: 'कार्यस्थल पर नेतृत्व क्षमता, प्रतिष्ठा और मान-सम्मान में वृद्धि के उपाय।'
      },
      {
        icon: 'Coins',
        title: 'Appraisal & Increment',
        description: 'वेतन वृद्धि और वित्तीय लाभ से जुड़े ग्रह योगों की समझ।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Managing Office Politics',
        description: 'वरिष्ठ अधिकारियों और सहकर्मियों के साथ सकारात्मक संबंध बनाए रखना।'
      }
    ],
    whoShouldConsider: [
      'लंबे समय से प्रमोशन या वेतन वृद्धि की प्रतीक्षा कर रहे हों',
      'कार्यस्थल पर अपनी मेहनत का उचित श्रेय प्राप्त करना चाहते हों',
      'उच्च पद या जिम्मेदारी संभालने के लिए सही समय जानना हो',
      'करियर में आ रही रुकावटों को समझना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'प्रमोशन व करियर से जुड़ा प्रश्न (Promotion Question)'
    ],
    relatedSlugs: ['career', 'job', 'business'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 10: Business Consultation
  {
    slug: 'business',
    number: '10',
    title: 'Business Consultation',
    titleEn: 'Business Consultation',
    category: 'BUSINESS',
    heroDescription: 'व्यापारिक निर्णय, नए उद्यम, पार्टनरशिप और व्यवसाय विस्तार के लिए वैदिक मार्गदर्शन।',
    imageUrl: businessImg,
    imageAlt: 'Business consultation Pandit Sarwan Ji',
    aboutText: 'सप्तम भाव (साझेदारी व जनसंपर्क), एकादश भाव (लाभ व नेटवर्क) और बुध ग्रह (व्यापारिक बुद्धि व वाणी) मिलकर व्यापार की सफलता की दिशा तय करते हैं। नया व्यवसाय शुरू करने का शुभ समय, साझेदारी की अनुकूलता, और विस्तार के निर्णयों में ज्योतिषीय दृष्टिकोण जोखिम को कम करने और स्पष्टता लाने में अत्यंत सहायक होता है।',
    aboutHighlights: [
      'सप्तम, एकादश भाव व बुध-गुरु का विस्तृत विश्लेषण',
      'व्यापारिक साझेदारी में कुंडली मिलान व सामंजस्य',
      'नए उत्पाद, विस्तार व निवेश का अनुकूल समय'
    ],
    topics: [
      {
        icon: 'Building',
        title: 'New Venture Feasibility',
        description: 'नए व्यापार की शुरुआत और अनुकूल क्षेत्र के चयन का ज्योतिषीय अध्ययन।'
      },
      {
        icon: 'Users',
        title: 'Partnership Compatibility',
        description: 'बिजनेस पार्टनर के साथ ग्रह सामंजस्य और विश्वास की अनुकूलता।'
      },
      {
        icon: 'TrendingUp',
        title: 'Business Expansion Timing',
        description: 'व्यापार को बड़े स्तर पर ले जाने के लिए उपयुक्त ग्रह दशा चक्र।'
      },
      {
        icon: 'Compass',
        title: 'Strategic Decision Clarity',
        description: 'व्यापारिक चुनौतियों और उतार-चढ़ाव में विवेकपूर्ण मार्गदर्शन।'
      }
    ],
    whoShouldConsider: [
      'नया व्यापार शुरू करने की योजना बना रहे हों',
      'व्यापारिक साझेदारी करने से पहले पार्टनर की अनुकूलता देखना चाहते हों',
      'वर्तमान व्यवसाय में विस्तार या नई शाखा खोलने का विचार हो',
      'व्यापार में उतार-चढ़ाव को समझकर बेहतर योजना बनाना चाहते हों'
    ],
    infoRequired: [
      'नाम व व्यापार का नाम (Name & Business Type)',
      'जन्म विवरण (Birth Date, Time & Place)',
      'पार्टनर का जन्म विवरण (यदि साझेदारी हो)',
      'व्यापार से जुड़ा मुख्य प्रश्न (Business Question)'
    ],
    relatedSlugs: ['finance', 'office-vastu', 'career'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 11: Finance Guidance
  {
    slug: 'finance',
    number: '11',
    title: 'धन एवं Financial Guidance',
    titleEn: 'Finance Guidance',
    category: 'BUSINESS',
    heroDescription: 'धन संचय, आर्थिक संतुलन, निवेश योजना और वित्तीय निर्णयों के लिए ज्योतिषीय विचार।',
    imageUrl: financeImg,
    imageAlt: 'Finance guidance Pandit Sarwan Ji',
    aboutText: 'द्वितीय भाव को धन भाव (संचित धन, पैतृक संपत्ति) और एकादश भाव को आय भाव (नियमित लाभ) कहा जाता है। बृहस्पति धन के नैसर्गिक कारक हैं और शुक्र भौतिक समृद्धि के। कुंडली में धन योग, दरिद्र योग या धन हानि के कारणों का विश्लेषण करके आर्थिक आदतों को संतुलित करने और दीर्घकालिक स्थिरता प्राप्त करने का परामर्श दिया जाता है।',
    aboutHighlights: [
      'द्वितीय व एकादश भाव के धन योगों का अध्ययन',
      'धन के संचय और अपव्यय को संतुलित करने के उपाय',
      'दीर्घकालिक निवेश व आर्थिक निर्णयों में सावधानी'
    ],
    topics: [
      {
        icon: 'Coins',
        title: 'Wealth Accumulation Yoga',
        description: 'कुंडली में संचित धन और संपत्ति वृद्धि के ग्रह योगों का अध्ययन।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Managing Financial Stability',
        description: 'अनावश्यक खर्चों और आर्थिक अस्थिरता को नियंत्रित करने के सुझाव।'
      },
      {
        icon: 'TrendingUp',
        title: 'Investment Timing',
        description: 'दीर्घकालिक निवेश व संपत्ति क्रय के लिए अनुकूल ग्रह काल।'
      },
      {
        icon: 'Compass',
        title: 'Debt & Obligation Relief',
        description: 'ऋण संबंधी उलझनों को समझने और आर्थिक अनुशासन का मार्गदर्शन।'
      }
    ],
    whoShouldConsider: [
      'धन के संचय में कठिनाई या बार-बार आकस्मिक खर्चों से चिंतित हों',
      'संपत्ति या दीर्घकालिक निवेश के लिए सही समय जानना चाहते हों',
      'आर्थिक स्थिति में स्थिरता और अनुशासन लाना चाहते हों',
      'वित्तीय निर्णय लेने से पहले ज्योतिषीय दृष्टिकोण समझना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'वित्तीय प्रश्न व वर्तमान स्थिति (Financial Query)'
    ],
    relatedSlugs: ['business', 'career', 'kundli-analysis'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 12: Foreign Travel
  {
    slug: 'foreign-travel',
    number: '12',
    title: 'विदेश यात्रा Guidance',
    titleEn: 'Foreign Travel',
    category: 'TRAVEL',
    heroDescription: 'विदेश यात्रा, अंतरराष्ट्रीय यात्राओं और विदेश जाने के अनुकूल योगों का विश्लेषण।',
    imageUrl: foreignTravelImg,
    imageAlt: 'Foreign travel guidance Pandit Sarwan Ji',
    aboutText: 'नवम भाव लंबी दूरी की धार्मिक व ज्ञान यात्राओं का प्रतिनिधित्व करता है, जबकि द्वादश भाव विदेश गमन, समुद्र पार यात्रा और दूरस्थ स्थानों का कारक है। राहु और चंद्र ग्रह भी यात्रा और स्थान परिवर्तन के महत्वपूर्ण सूचक हैं। विदेश जाने के योग, अनुकूल समय और यात्रा में सफलता की संभावनाओं का कुंडली आधारित अध्ययन किया जाता है।',
    aboutHighlights: [
      'नवम व द्वादश भाव के विदेश योगों का अध्ययन',
      'विदेश यात्रा के लिए अनुकूल ग्रह दशा और गोचर',
      'यात्रा के दौरान सुरक्षा व सात्विक उपाय'
    ],
    topics: [
      {
        icon: 'Plane',
        title: 'Travel Yoga Analysis',
        description: 'कुंडली में विदेश जाने और अंतरराष्ट्रीय यात्राओं के ग्रह योग।'
      },
      {
        icon: 'Clock',
        title: 'Auspicious Travel Timing',
        description: 'यात्रा की शुरुआत और टिकट/योजना के लिए अनुकूल मुहूर्त व समय।'
      },
      {
        icon: 'Compass',
        title: 'Purpose of Travel (Study/Work)',
        description: 'शिक्षा, नौकरी या पर्यटन हेतु विदेश जाने की संभावनाओं का आकलन।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Smooth Travel Remedies',
        description: 'यात्रा में आने वाली बाधाओं को दूर करने के लिए वैदिक उपाय।'
      }
    ],
    whoShouldConsider: [
      'विदेश जाने की योजना बना रहे हों और सही समय जानना चाहते हों',
      'शिक्षा या नौकरी के उद्देश्य से यात्रा का विचार हो',
      'विदेश यात्रा में बार-बार आ रही रुकावटों को समझना चाहते हों',
      'यात्रा के लिए ग्रह अनुकूलता का विचार करना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'विदेश यात्रा से जुड़ा प्रश्न (Travel Query)'
    ],
    relatedSlugs: ['visa-relocation', 'career', 'personal-consultation'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 13: Visa & Relocation
  {
    slug: 'visa-relocation',
    number: '13',
    title: 'Visa एवं विदेश Relocation',
    titleEn: 'Visa & Relocation',
    category: 'TRAVEL',
    heroDescription: 'विदेश में स्थायी निवास (PR), वीजा आवेदन और विदेश में बसने के ग्रह योगों का अध्ययन।',
    imageUrl: visaImg,
    imageAlt: 'Visa and relocation guidance Pandit Sarwan Ji',
    aboutText: 'जन्म स्थान से दूर बसना या विदेश में स्थायी निवास (Relocation / PR) चतुर्थ भाव (गृह स्थान) और द्वादश भाव (विदेश) के संबंधों पर निर्भर करता है। जब चतुर्थ भाव पर राहु, शनि या द्वादशेश का प्रभाव हो, तो व्यक्ति के जन्मभूमि से दूर सफल होने के योग बनते हैं। वीजा आवेदन का समय और स्थानांतरण की दिशा का ज्योतिषीय अध्ययन किया जाता है।',
    aboutHighlights: [
      'चतुर्थ, नवम व द्वादश भाव का संयुक्त अध्ययन',
      'वीजा आवेदन और निर्णय के लिए अनुकूल समय चक्र',
      'विदेश में निवास और अनुकूलता का विचार'
    ],
    topics: [
      {
        icon: 'Globe',
        title: 'Overseas Settlement Yoga',
        description: 'विदेश में स्थायी रूप से बसने और करियर बनाने के ग्रह योग।'
      },
      {
        icon: 'Clock',
        title: 'Visa Application Timing',
        description: 'वीजा फाइलिंग और इंटरव्यू के लिए सबसे अनुकूल समय का चयन।'
      },
      {
        icon: 'Compass',
        title: 'Direction & Country Alignment',
        description: 'आपकी कुंडली के अनुसार अनुकूल दिशा और क्षेत्र का विचार।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Overcoming Documentation Delays',
        description: 'प्रक्रिया में आने वाले विलंब को समझने और धैर्य बनाए रखने के उपाय।'
      }
    ],
    whoShouldConsider: [
      'विदेश में PR, वर्क परमिट या छात्र वीजा के लिए प्रयासरत हों',
      'वीजा प्रक्रिया में आ रही रुकावटों को समझना चाहते हों',
      'विदेश में बसने के निर्णय को लेकर स्पष्टता चाहते हों',
      'आवेदन करने के लिए शुभ समय और ग्रह दशा जानना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'वीजा/देश व विशिष्ट प्रश्न (Visa & Relocation Question)'
    ],
    relatedSlugs: ['foreign-travel', 'career', 'job'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 14: Home Vastu
  {
    slug: 'home-vastu',
    number: '14',
    title: 'Home Vastu Consultation',
    titleEn: 'Home Vastu',
    category: 'VASTU',
    heroDescription: 'घर में सकारात्मक ऊर्जा, सुख-शांति और स्वास्थ्य के लिए बिना तोड़फोड़ सरल वैदिक वास्तु परामर्श।',
    imageUrl: homeVastuImg,
    imageAlt: 'Home Vastu consultation Pandit Sarwan Ji',
    aboutText: 'वैदिक वास्तु शास्त्र प्रकृति के पंचतत्वों (पृथ्वी, जल, अग्नि, वायु और आकाश) और आठों दिशाओं के संतुलन का विज्ञान है। घर का मुख्य द्वार, ईशान कोण (पूजा स्थल), आग्नेय कोण (रसोई) और नैऋत्य कोण (मास्टर बेडरूम) का सही विन्यास घर में रहने वालों के मानसिक और शारीरिक स्वास्थ्य पर सीधा प्रभाव डालता है। पंडित सरवन जी बिना अनावश्यक तोड़फोड़ के सरल वैदिक वास्तु उपाय प्रदान करते हैं।',
    aboutHighlights: [
      'पंचतत्व संतुलन एवं दिशा ऊर्जा शुद्धि',
      'मुख्य द्वार, रसोई, मंदिर व शयनकक्ष व्यवस्था',
      'बिना तोड़फोड़ सरल सात्विक वास्तु उपाय'
    ],
    topics: [
      {
        icon: 'Home',
        title: 'Residential Energy Flow',
        description: 'घर में सकारात्मक ऊर्जा का प्रवाह और नकारात्मक प्रभावों का शमन।'
      },
      {
        icon: 'Compass',
        title: 'Room Placement & Direction',
        description: 'पूजा घर, रसोई, बेडरूम और अध्ययन कक्ष की सही दिशा का निर्धारण।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Vastu Dosha Remedies',
        description: 'मौजूदा वास्तु दोषों के लिए रंग, धातु व दिशा आधारित सरल उपाय।'
      },
      {
        icon: 'Sparkles',
        title: 'Health & Peace Enhancement',
        description: 'परिवार के सदस्यों के मानसिक स्वास्थ्य व शांति के लिए व्यवस्था।'
      }
    ],
    whoShouldConsider: [
      'नया घर खरीद रहे हों या निर्माण की योजना बना रहे हों',
      'घर में लगातार अशांति, भारीपन या स्वास्थ्य समस्याएं अनुभव हो रही हों',
      'घर के मुख्य कमरों और मंदिर की सही दिशा जानना चाहते हों',
      'बिना किसी तोड़फोड़ के घर के वास्तु को संतुलित करना चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'घर का मुख (Facing Direction: North/East/etc.)',
      'घर का साधारण नक्शा या कमरों की स्थिति',
      'घर में आ रही मुख्य समस्या या प्रश्न'
    ],
    relatedSlugs: ['office-vastu', 'family', 'life-guidance'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 15: Office & Business Vastu
  {
    slug: 'office-vastu',
    number: '15',
    title: 'Office एवं Business Vastu',
    titleEn: 'Office & Business Vastu',
    category: 'VASTU',
    heroDescription: 'दुकान, ऑफिस और फैक्ट्री में ग्राहक आकर्षण, वित्तीय स्थिरता और कार्यकुशलता हेतु वास्तु परामर्श।',
    imageUrl: officeVastuImg,
    imageAlt: 'Office Vastu consultation Pandit Sarwan Ji',
    aboutText: 'व्यापारिक स्थल में वास्तु का मुख्य उद्देश्य सकारात्मक ऊर्जा का प्रवाह, कर्मचारियों की उत्पादकता और ग्राहकों का जुड़ाव बढ़ाना है। मालिक के बैठने की दिशा (नैऋत्य कोण), कैश काउंटर की स्थिति (उत्तर दिशा - कुबेर स्थान), रिसेप्शन और मुख्य प्रवेश द्वार का सही संरेखण व्यापार में स्थिरता और मान-सम्मान प्रदान करता है।',
    aboutHighlights: [
      'कैश काउंटर, मालिक के बैठने की दिशा व तिजोरी स्थान',
      'कर्मचारियों की कार्यक्षमता और सकारात्मक ऊर्जा प्रवाह',
      'दुकान, शोरूम व ऑफिस के लिए व्यावहारिक उपाय'
    ],
    topics: [
      {
        icon: 'Building2',
        title: 'Commercial Space Alignment',
        description: 'ऑफिस, दुकान या फैक्ट्री के लेआउट और दिशाओं का वास्तु विश्लेषण।'
      },
      {
        icon: 'Compass',
        title: 'Owner & Key Personnel Seating',
        description: 'निर्णयकर्ताओं के लिए नेतृत्व और स्थिरता देने वाली दिशा व्यवस्था।'
      },
      {
        icon: 'Coins',
        title: 'Cash Counter & Finance Corner',
        description: 'उत्तर दिशा (कुबेर स्थान) और तिजोरी के लिए शुभ वास्तु विन्यास।'
      },
      {
        icon: 'TrendingUp',
        title: 'Productivity & Growth Flow',
        description: 'कार्यस्थल में तनाव कम करने और टीम वर्क को प्रोत्साहित करने वाले उपाय।'
      }
    ],
    whoShouldConsider: [
      'नया ऑफिस, दुकान या शोरूम शुरू करने जा रहे हों',
      'कार्यस्थल पर कर्मचारियों के बीच असंतोष या उत्पादन में रुकावट हो',
      'दुकान में ग्राहकों की आवाजाही और बिक्री बढ़ाने के उपाय समझना हो',
      'कमर्शियल प्रॉपर्टी में वास्तु अनुकूलता देखना चाहते हों'
    ],
    infoRequired: [
      'नाम व व्यापार का प्रकार (Name & Business Type)',
      'ऑफिस/दुकान की मुख्य दिशा (Main Facing)',
      'बैठने की जगह और कैश काउंटर का साधारण विवरण',
      'व्यापारिक समस्या या विशिष्ट प्रश्न'
    ],
    relatedSlugs: ['home-vastu', 'business', 'finance'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 16: Kundli Analysis
  {
    slug: 'kundli-analysis',
    number: '16',
    title: 'Kundli Analysis (जन्म कुंडली विश्लेषण)',
    titleEn: 'Kundli Analysis',
    category: 'KUNDLI',
    heroDescription: '12 भावों, 9 ग्रहों, लग्न और महादशा चक्र का संपूर्ण वैदिक अध्ययन एवं मार्गदर्शन।',
    imageUrl: kundliChartImg,
    imageAlt: 'Kundli analysis Pandit Sarwan Ji',
    aboutText: 'जन्म कुंडली आपके जन्म के समय आकाश में स्थित ग्रहों का वास्तविक मानचित्र है। यह आपके स्वभाव, क्षमता, जीवन के उद्देश्य, अनुकूल-प्रतिकूल समय और कर्म यात्रा का दर्पण है। पंडित सरवन जी 30+ वर्षों के अनुभव और संस्कृत शास्त्रों के आधार पर लग्न, राशि, नक्षत्र, 12 भावों के स्वामी, वर्तमान महादशा और गोचर का समग्र अध्ययन कर जीवन के सभी क्षेत्रों के लिए स्पष्ट व व्यावहारिक मार्गदर्शन प्रदान करते हैं।',
    aboutHighlights: [
      '12 भावों, लग्न व राशि का समग्र शास्त्रीय अध्ययन',
      'विंशोत्तरी महादशा एवं अंतर्दशा का सटीक विश्लेषण',
      'जीवन के सभी प्रमुख पहलुओं (करियर, विवाह, स्वास्थ्य) पर दृष्टि'
    ],
    topics: [
      {
        icon: 'BookMarked',
        title: 'Complete Chart Breakdown',
        description: 'लग्न, राशि, नक्षत्र और ग्रहों के बलाबल का विस्तृत परिचय।'
      },
      {
        icon: 'Clock',
        title: 'Dasha & Timing Cycles',
        description: 'वर्तमान और आगामी महादशा का जीवन पर पड़ने वाले प्रभाव का विचार।'
      },
      {
        icon: 'Sparkles',
        title: 'Strengths & Hidden Potential',
        description: 'कुंडली में छिपे शुभ योगों और व्यक्तिगत शक्तियों की पहचान।'
      },
      {
        icon: 'Compass',
        title: 'Holistic Life Direction',
        description: 'करियर, परिवार, स्वास्थ्य और व्यक्तिगत निर्णयों में संतुलित मार्गदर्शन।'
      }
    ],
    whoShouldConsider: [
      'अपनी जन्म कुंडली का प्रमाणिक और विस्तृत अध्ययन कराना चाहते हों',
      'वर्तमान में चल रही ग्रह दशा और उसके प्रभाव को समझना चाहते हों',
      'जीवन के महत्वपूर्ण मोड़ पर सही निर्णय लेने के लिए मार्गदर्शन चाहिए हो',
      'अपनी जन्म कुंडली के शुभ-अशुभ योगों की सही जानकारी चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time - Hour, Minute, AM/PM)',
      'जन्म स्थान (City, State, Country)',
      'मुख्य प्रश्न या विषय (Specific Questions for Kundli)'
    ],
    relatedSlugs: ['grah-analysis', 'life-guidance', 'personal-consultation'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 17: Grah Analysis
  {
    slug: 'grah-analysis',
    number: '17',
    title: 'ग्रह एवं ज्योतिषीय Analysis',
    titleEn: 'Grah Analysis',
    category: 'KUNDLI',
    heroDescription: 'शनि साढ़ेसाती, ढैय्या, राहु-केतु, मांगलिक व कालसर्प योग का शास्त्रीय अध्ययन और सात्विक समाधान।',
    imageUrl: grahAnalysisImg,
    imageAlt: 'Planetary and Grah analysis Pandit Sarwan Ji',
    aboutText: 'नवग्रह (सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु) मानव जीवन के विभिन्न क्षेत्रों का संचालन करते हैं। शनि की साढ़ेसाती या ढैय्या, राहु-केतु की स्थिति, या किसी ग्रह की नीच स्थिति को लेकर समाज में कई भ्रांतियां हैं। पंडित सरवन जी भयमुक्त, प्रामाणिक और वैज्ञानिक वैदिक दृष्टिकोण से ग्रहों की स्थिति का विश्लेषण कर सात्विक जप, दान और अनुशासन के उपाय सुझाते हैं।',
    aboutHighlights: [
      'शनि साढ़ेसाती, ढैय्या व महादशा का वास्तविक प्रभाव',
      'राहु-केतु, कालसर्प व मांगलिक विचार का निष्पक्ष अध्ययन',
      'सात्विक वैदिक मंत्र, दान व दिनचर्या सुधार के उपाय'
    ],
    topics: [
      {
        icon: 'Sun',
        title: 'Planetary Strength Assessment',
        description: 'कुंडली में 9 ग्रहों के बल, उच्च-नीच और युति का शास्त्रीय अध्ययन।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Shani Sade Sati / Dhaiya',
        description: 'शनि के गोचर, साढ़ेसाती की अवधि और संयमपूर्ण जीवनशैली का मार्गदर्शन।'
      },
      {
        icon: 'Sparkles',
        title: 'Rahu-Ketu & Shadow Planets',
        description: 'राहु और केतु की स्थिति, भ्रम निवारण और मानसिक स्पष्टता के उपाय।'
      },
      {
        icon: 'BookMarked',
        title: 'Vedic Shanti & Mantras',
        description: 'प्रामाणिक वैदिक मंत्र, ग्रह शांति और सात्विक दान के नियम।'
      }
    ],
    whoShouldConsider: [
      'शनि साढ़ेसाती या ढैय्या के प्रभाव को समझना चाहते हों',
      'राहु, केतु या मंगल ग्रह से जुड़े किसी भय या भ्रम का निवारण करना हो',
      'कुंडली में कमजोर ग्रहों को बल देने के सात्विक उपाय जानना चाहते हों',
      'ग्रह शांति और दैनिक जीवन में सकारात्मक ऊर्जा के इच्छुक हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'ग्रह संबंधी विशिष्ट प्रश्न (Grah Specific Question)'
    ],
    relatedSlugs: ['kundli-analysis', 'life-guidance', 'general-astrology'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 18: Life Guidance
  {
    slug: 'life-guidance',
    number: '18',
    title: 'Life Guidance & Direction',
    titleEn: 'Life Guidance',
    category: 'LIFE',
    heroDescription: 'जीवन के महत्वपूर्ण निर्णयों, मानसिक स्पष्टता, आत्म-पहचान और जीवन दिशा के लिए व्यक्तिगत परामर्श।',
    imageUrl: lifeGuidanceImg,
    imageAlt: 'Life guidance Pandit Sarwan Ji',
    aboutText: 'जीवन में कई बार ऐसा मोड़ आता है जब व्यक्ति दिशाहीनता, असमंजस या अत्यधिक मानसिक तनाव का अनुभव करता है। वैदिक ज्योतिष केवल भविष्यवाणी नहीं, बल्कि जीवन की दिशा (जीवन दर्शन) को समझने का माध्यम है। पंडित सरवन जी आपकी कुंडली के लग्न, नवम भाव (धर्म व भाग्य) और चंद्र की स्थिति को देखकर आपके जीवन की प्राकृतिक लय और आंतरिक शांति के लिए सात्विक मार्गदर्शन प्रदान करते हैं।',
    aboutHighlights: [
      'मानसिक स्पष्टता और आंतरिक शांति के लिए ज्योतिषीय दृष्टि',
      'जीवन के महत्वपूर्ण निर्णयों में विवेकपूर्ण संतुलन',
      'स्वभाव, आत्म-विकास और सकारात्मक दृष्टिकोण का निर्माण'
    ],
    topics: [
      {
        icon: 'SunMedium',
        title: 'Life Decision Clarity',
        description: 'महत्वपूर्ण जीवन निर्णयों के समय सही दृष्टिकोण और स्पष्टता प्राप्त करना।'
      },
      {
        icon: 'Sparkles',
        title: 'Mental Peace & Balance',
        description: 'तनाव और चिंता को कम करने के लिए चंद्र ग्रह और ध्यान आधारित सात्विक सलाह।'
      },
      {
        icon: 'Compass',
        title: 'Life Purpose & Potential',
        description: 'अपनी अंतर्निहित प्रतिभा और जीवन के वास्तविक उद्देश्य की पहचान।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Overcoming Life Transitions',
        description: 'जीवन के कठिन दौर में धैर्य, आत्मबल और सकारात्मकता बनाए रखना।'
      }
    ],
    whoShouldConsider: [
      'जीवन के किसी बड़े निर्णय को लेकर अत्यधिक भ्रम या चिंता में हों',
      'मानसिक शांति और जीवन में नई दिशा की तलाश कर रहे हों',
      'अपने स्वभाव और क्षमताओं को गहराई से समझना चाहते हों',
      'कठिन समय में एक अनुभवी और विद्वान मार्गदर्शक की सलाह चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'वर्तमान परिस्थिति व प्रश्न (Situation Description)'
    ],
    relatedSlugs: ['personal-consultation', 'kundli-analysis', 'general-astrology'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 19: Personal Consultation
  {
    slug: 'personal-consultation',
    number: '19',
    title: 'Personal Consultation (व्यक्तिगत परामर्श)',
    titleEn: 'Personal Consultation',
    category: 'GENERAL',
    heroDescription: 'यदि आपका प्रश्न किसी एक वर्ग में सीमित नहीं है, तो सीधे पंडित जी से 1-on-1 व्यक्तिगत परामर्श लें।',
    imageUrl: personalConsultImg,
    imageAlt: 'Personal consultation Pandit Sarwan Ji',
    aboutText: 'प्रत्येक व्यक्ति की जीवन परिस्थिति अद्वितीय होती है। कई बार प्रश्न कई विषयों (जैसे करियर, विवाह, परिवार और मानसिक स्वास्थ्य) का संयुक्त रूप होते हैं। पर्सनल कंसल्टेशन में पंडित सरवन जी आपकी पूरी परिस्थिति को विस्तार से सुनकर कुंडली के सभी पहलुओं का एकाग्रता से अध्ययन करते हैं और पूर्णतः गोपनीय वातावरण में संवेदनशील मार्गदर्शन प्रदान करते हैं।',
    aboutHighlights: [
      'पंडित सरवन जी द्वारा समर्पित 1-on-1 समय',
      'पूर्णतः गोपनीय, संवेदनशील व सम्मानजनक वातावरण',
      'बहुआयामी और जटिल प्रश्नों पर समग्र विचार'
    ],
    topics: [
      {
        icon: 'User',
        title: 'Direct 1-on-1 Guidance',
        description: 'पंडित जी से अपने व्यक्तिगत प्रश्नों पर एकाग्र और गहन चर्चा।'
      },
      {
        icon: 'ShieldCheck',
        title: 'Complete Confidentiality',
        description: 'आपकी जन्म जानकारी और चर्चा पूरी तरह सुरक्षित और गोपनीय रहती है।'
      },
      {
        icon: 'Compass',
        title: 'Multi-topic Inquiries',
        description: 'करियर, विवाह, परिवार और स्वास्थ्य से जुड़े मिले-जुले प्रश्नों का समाधान।'
      },
      {
        icon: 'Sparkles',
        title: 'Customized Remedies',
        description: 'आपकी परिस्थिति के अनुसार विशेष और सरल सात्विक वैदिक उपाय।'
      }
    ],
    whoShouldConsider: [
      'आपका प्रश्न कई अलग-अलग श्रेणियों में आता हो',
      'सीधे पंडित जी से एकांत में चर्चा करना चाहते हों',
      'अत्यंत संवेदनशील या व्यक्तिगत विषय पर मार्गदर्शन चाहिए हो',
      'विस्तृत और बहुआयामी परामर्श के इच्छुक हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म तिथि (Date of Birth)',
      'जन्म समय (Exact Birth Time)',
      'जन्म स्थान (Birth Place)',
      'अपना मुख्य प्रश्न विस्तार से साझा करें'
    ],
    relatedSlugs: ['kundli-analysis', 'life-guidance', 'general-astrology'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  },

  // 20: General Astrology
  {
    slug: 'general-astrology',
    number: '20',
    title: 'General Astrology Consultation',
    titleEn: 'General Astrology',
    category: 'GENERAL',
    heroDescription: 'शुभ मुहूर्त, नामकरण संस्कार, पंचांग विचार और सामान्य ज्योतिषीय प्रश्नों के लिए परामर्श।',
    imageUrl: generalAstroImg,
    imageAlt: 'General astrology consultation Pandit Sarwan Ji',
    aboutText: 'वैदिक ज्योतिष (वेदांग ज्योतिष) भारतीय सनातन ज्ञान परंपरा का एक अभिन्न अंग है। शुभ कार्यों की शुरुआत के लिए मुहूर्त विचार (गृह प्रवेश, नामकरण, मुंडन, नवीन व्यापार आरंभ), पंचांग के पांच अंगों (तिथि, वार, नक्षत्र, योग, करण) का अध्ययन और दैनिक जीवन में सकारात्मक वैदिक नियमों का पालन करने के लिए पंडित सरवन जी प्रामाणिक मार्गदर्शन प्रदान करते हैं।',
    aboutHighlights: [
      'शुभ मुहूर्त चयन (गृह प्रवेश, व्यापार आरंभ, संस्कार)',
      'नामकरण, नक्षत्र नामाक्षर व पंचांग शुद्धि',
      'दैनिक जीवन में वैदिक नियमों व सात्विकता का समावेश'
    ],
    topics: [
      {
        icon: 'BookOpen',
        title: 'Shubh Muhurat Selection',
        description: 'गृह प्रवेश, भूमि पूजन, विवाह व व्यापार आरंभ के लिए शुभ लग्न व मुहूर्त।'
      },
      {
        icon: 'Sparkles',
        title: 'Naming (Namkaran) Guidance',
        description: 'नवजात शिशु के जन्म नक्षत्र और चरण अनुसार शुभ नामाक्षर का चयन।'
      },
      {
        icon: 'Clock',
        title: 'Panchang & Tithi Consultation',
        description: 'धार्मिक अनुष्ठान, व्रत एवं पर्वों के लिए पंचांग का शास्त्रीय विचार।'
      },
      {
        icon: 'Compass',
        title: 'General Astrological Queries',
        description: 'ज्योतिष और शास्त्रों से जुड़े किसी भी सामान्य प्रश्न पर विद्वतापूर्ण मार्गदर्शन।'
      }
    ],
    whoShouldConsider: [
      'गृह प्रवेश, व्यापार आरंभ या नए कार्य के लिए शुभ मुहूर्त निकालना हो',
      'बच्चे के नामकरण के लिए नक्षत्र और शुभ अक्षर जानना चाहते हों',
      'पंचांग, तिथि या धार्मिक संस्कारों से जुड़ा प्रश्न हो',
      'ज्योतिष के सामान्य नियमों और उपायों की जानकारी चाहते हों'
    ],
    infoRequired: [
      'नाम (Full Name)',
      'जन्म विवरण (यदि लागू हो)',
      'कार्य का प्रकार (गृह प्रवेश, नामकरण, आदि)',
      'प्रस्तावित समयावधि या मुख्य प्रश्न'
    ],
    relatedSlugs: ['kundli-analysis', 'home-vastu', 'personal-consultation'],
    disclaimer: 'ज्योतिषीय consultation व्यक्तिगत मार्गदर्शन के लिए है। किसी भी विषय में निश्चित परिणाम की guarantee नहीं दी जाती।'
  }
];

import { EXPANDED_SERVICE_DETAILS } from './expandedServicesData';

export const ALL_SERVICE_DETAILS: ServiceDetailData[] = [
  ...SERVICE_DETAILS,
  ...EXPANDED_SERVICE_DETAILS,
];

export const SERVICE_DETAILS_MAP: Record<string, ServiceDetailData> = ALL_SERVICE_DETAILS.reduce(
  (acc, service) => {
    acc[service.slug] = service;
    return acc;
  },
  {} as Record<string, ServiceDetailData>
);

// Map common aliases to avoid broken links
if (SERVICE_DETAILS_MAP['career-growth']) {
  SERVICE_DETAILS_MAP['promotion'] = {
    ...SERVICE_DETAILS_MAP['career-growth'],
    slug: 'promotion',
  };
}
if (SERVICE_DETAILS_MAP['marriage-match']) {
  SERVICE_DETAILS_MAP['kundli-matching'] = {
    ...SERVICE_DETAILS_MAP['marriage-match'],
    slug: 'kundli-matching',
  };
}

