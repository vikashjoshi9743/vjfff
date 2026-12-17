import { ServiceDetailData } from '../types';
import careerGrowthImg from '../assets/images/career_astrology_path_1788599737818.webp';
import educationGuidanceImg from '../assets/images/banner_education_guidance_1797417185976.webp';
import foreignEducationImg from '../assets/images/service_foreign_education.webp';
import bizProblemImg from '../assets/images/service_business.webp';
import bizGrowthImg from '../assets/images/business_growth_astro_1788599906384.webp';
import partnershipImg from '../assets/images/banner_business_partnership_1797417185441.webp';
import newBusinessImg from '../assets/images/service_new_business.webp';

export const NEW_CAREER_BUSINESS_SERVICES: ServiceDetailData[] = [
  // 9. Career Growth Guidance (and Promotion)
  {
    slug: 'career-growth',
    number: '29',
    title: 'Career Growth & Promotion Guidance (करियर वृद्धि एवं पदोन्नति)',
    titleEn: 'Career Growth Guidance',
    category: 'CAREER',
    heroDescription:
      'नौकरी में रुकी हुई पदोन्नति (Promotion), वेतन वृद्धि (Appraisal), कार्यस्थल पर सम्मान और उच्च पद प्राप्ति के लिए ज्योतिषीय परामर्श।',
    imageUrl: careerGrowthImg,
    imageAlt: 'Career growth and promotion astrology Pandit Sarwan Ji Haridwar',
    aboutText:
      'कड़ी मेहनत और योग्यता के बावजूद यदि पदोन्नति में बार-बार बाधाएं आ रही हों या सहकर्मियों की तुलना में आपका मूल्यांकन कम आंका जा रहा हो, तो यह दशम भाव (कर्म), एकादश भाव (लाभ) और सूर्य की निर्बलता का संकेत हो सकता है। सूर्य अधिकार, सम्मान और नेतृत्व का कारक है जबकि दशमेश करियर में स्थायित्व देता है। पंडित सरवन जी आपकी जन्म कुंडली और दशमांश (D10) चार्ट का विश्लेषण करके बताते हैं कि कब पदोन्नति का शुभ समय आ रहा है और किन सात्विक उपायों से कार्यक्षेत्र में आपका प्रभाव बढ़ेगा।',
    aboutHighlights: [
      'दशम भाव और दशमांश (D10) का गहन विश्लेषण',
      'सूर्य और गुरु को बली बनाकर उच्चाधिकारियों से अनुकूल संबंध',
      'पदोन्नति और इंक्रीमेंट के सर्वाधिक शुभ समय की जानकारी',
    ],
    topics: [
      {
        icon: 'TrendingUp',
        title: 'Promotion Timing & Cycles',
        description: 'कंपनी में पदोन्नति और नई जिम्मेदारी मिलने का सबसे अनुकूल ग्रह काल।',
      },
      {
        icon: 'Sun',
        title: 'Sun Strengthening for Leadership',
        description: 'अधिकार, सम्मान और अधिकारियों के साथ सकारात्मक तालमेल हेतु सूर्य उपासना।',
      },
      {
        icon: 'ShieldCheck',
        title: 'Office Politics & Rivalry Protection',
        description: 'कार्यस्थल पर ईर्ष्या, षड्यंत्र और नकारात्मकता से सुरक्षा के वैदिक उपाय।',
      },
      {
        icon: 'Briefcase',
        title: 'Switch vs Internal Growth',
        description: 'वर्तमान संस्था में बने रहना लाभकारी होगा या अन्य जगह स्विच करना उत्तम रहेगा।',
      },
    ],
    whoShouldConsider: [
      'वर्षों से पदोन्नति अटकी हुई हो और काम का श्रेय कोई और ले जाता हो',
      'अधिकारियों या बॉस के साथ अकारण अनबन और गलतफहमियां रहती हों',
      'करियर में बड़ा उछाल (Breakthrough) प्राप्त करने की योजना बना रहे हों',
    ],
    infoRequired: [
      'नाम व जन्म विवरण (Name, DOB, Time, Place)',
      'वर्तमान पद, इंडस्ट्री और अनुभव (Current Role & Domain)',
      'पदोन्नति से जुड़ी मुख्य चुनौती',
    ],
    relatedSlugs: ['career', 'job', 'business-growth-guidance', 'education-guidance'],
    faqs: [
      {
        question: 'क्या प्रमोशन के लिए कोई विशिष्ट रत्न धारण किया जा सकता है?',
        answer:
          'यदि कुंडली में सूर्य, गुरु या दशमेश योगकारक हों, तो माणिक्य या पुखराज शुभ मुहूर्त में धारण करने से करियर में तेज गति मिलती है।',
      },
    ],
    relatedBlogSlugs: ['career-growth-tenth-house-astrology'],
    disclaimer:
      'यह परामर्श आपकी योग्यता और कुंडली के योगों को सक्रिय करने के लिए है। व्यक्तिगत प्रयास और कौशल अनिवार्य हैं।',
  },

  // 10. Education Guidance
  {
    slug: 'education-guidance',
    number: '30',
    title: 'Education & Higher Studies Guidance (शिक्षा एवं उच्च अध्ययन)',
    titleEn: 'Education Guidance',
    category: 'CAREER',
    heroDescription:
      'विद्यार्थियों की एकाग्रता, सही विषय चयन (Stream Selection), प्रतियोगी परीक्षाओं (Competitive Exams) और उच्च शिक्षा में सफलता हेतु ज्योतिषीय मार्गदर्शन।',
    imageUrl: educationGuidanceImg,
    imageAlt: 'Education guidance and competitive exams astrology',
    aboutText:
      'विद्यार्थी जीवन मनुष्य के संपूर्ण भविष्य की आधारशिला होता है। कुंडली में पंचम भाव (बुद्धि, विद्या, पूर्वपुण्य), चतुर्थ भाव (प्राथमिक शिक्षा) और नवम भाव (उच्च शिक्षा व गुरु कृपा) का सीधा संबंध पढ़ाई से होता है। बुध ग्रह स्मरण शक्ति और तार्किक बुद्धि देता है, जबकि गुरु ज्ञान और विवेक के स्वामी हैं। यदि कुंडली में राहु का प्रभाव पंचम पर हो तो पढ़ाई में एकाग्रता भंग होती है और भटकाव आता है। पंडित सरवन जी कुंडली के आधार पर बच्चे की स्वाभाविक प्रतिभा की पहचान कर सही करियर स्ट्रीम चुनने और सफलता पाने का मार्ग प्रशस्त करते हैं।',
    aboutHighlights: [
      'पंचम भाव, बुध व गुरु की स्थिति का परीक्षण',
      'साइंस, कॉमर्स, आर्ट्स, लॉ या मेडिकल में से उपयुक्त चयन',
      'परीक्षा पूर्व घबराहट और एकाग्रता की कमी दूर करने के उपाय',
    ],
    topics: [
      {
        icon: 'BookOpen',
        title: 'Subject & Stream Selection',
        description: 'जातक के जन्मजात बौद्धिक रुझान के अनुसार सही विषय और कॉलेज का चयन।',
      },
      {
        icon: 'Award',
        title: 'Competitive Exams & Entrance',
        description: 'UPSC, IIT-JEE, NEET, CA या बैंकिंग परीक्षाओं में सफलता के ग्रह योग।',
      },
      {
        icon: 'Sparkles',
        title: 'Memory & Focus Enhancement',
        description: 'सरस्वती मंत्र, ध्यान और अध्ययन कक्ष के वास्तु अनुसार एकाग्रता वृद्धि।',
      },
      {
        icon: 'Compass',
        title: 'Higher Education Roadblocks',
        description: 'अध्ययन में आ रहे व्यवधान, ड्रॉप या गैप ईयर से बचने के ज्योतिषीय उपाय।',
      },
    ],
    whoShouldConsider: [
      '10वीं या 12वीं के बाद सही विषय या करियर स्ट्रीम चुनने में असमंजस हो',
      'मेहनत करने के बाद भी परीक्षा में अपेक्षित अंक न आ रहे हों',
      'पढ़ाई में मन न लगना और ध्यान बार-बार भटकना',
    ],
    infoRequired: [
      'छात्र का नाम (Student Name)',
      'जन्म तिथि, जन्म समय व जन्म स्थान',
      'वर्तमान कक्षा और रुचि वाले विषय',
    ],
    relatedSlugs: ['career', 'foreign-education', 'career-growth'],
    faqs: [
      {
        question: 'प्रतियोगी परीक्षा में सफलता के लिए कौन से ग्रह जिम्मेदार होते हैं?',
        answer:
          'छठा भाव (प्रतियोगिता), दशम भाव (राज्य सेवा) और लग्न का बली होना अनिवार्य है। मंगल का पराक्रम और सूर्य का तेज प्रतियोगी परीक्षाओं में विजय दिलाता है।',
      },
    ],
    relatedBlogSlugs: ['career-growth-tenth-house-astrology'],
    disclaimer:
      'ज्योतिषीय मार्गदर्शन विद्यार्थी की जन्मजात क्षमताओं को निखारने के लिए है। नियमित अध्ययन और परिश्रम सर्वोपरि है।',
  },

  // 11. Foreign Education Guidance
  {
    slug: 'foreign-education',
    number: '31',
    title: 'Foreign Education Guidance (विदेश में उच्च शिक्षा एवं वीजा)',
    titleEn: 'Foreign Education Guidance',
    category: 'CAREER',
    heroDescription:
      'विदेश में पढ़ाई (Study Abroad), यूनिवर्सिटी चयन, स्कॉलरशिप योग और वीजा प्रक्रिया में आ रही रुकावटों का ज्योतिषीय समाधान।',
    imageUrl: foreignEducationImg,
    imageAlt: 'Foreign education guidance study abroad astrology',
    aboutText:
      'विदेश जाकर उच्च शिक्षा प्राप्त करना कई युवाओं का स्वप्न होता है। जन्म कुंडली में द्वादश भाव (विदेश वास), नवम भाव (लंबी यात्राएं, उच्च अध्ययन) और तृतीय भाव (लघु यात्रा व पासपोर्ट) का जब पंचम या दशम भाव से संबंध बनता है, तब जातक को विदेश में अध्ययन का सुनहरा अवसर मिलता है। राहु को भी विदेश यात्रा और विदेशी भाषा-संस्कृति का प्रबल कारक माना जाता है। पंडित सरवन जी कुंडली देखकर बताते हैं कि क्या आपकी कुंडली में विदेश शिक्षा का योग है, किस देश में जाना आपके लिए शुभ रहेगा और वीजा प्रक्रिया को निर्बाध बनाने के लिए क्या उपाय करें।',
    aboutHighlights: [
      'नवम और द्वादश भाव के विदेश योगों का अध्ययन',
      'वीजा फाइलिंग और इंटरव्यू के लिए सर्वाधिक शुभ मुहूर्त',
      'विदेश में निवास के दौरान अनुकूलता और सफलता के उपाय',
    ],
    topics: [
      {
        icon: 'Plane',
        title: 'Study Abroad Yoga Analysis',
        description: 'क्या आपकी कुंडली में विदेश में उच्च शिक्षा और डिग्री का पक्का योग है?',
      },
      {
        icon: 'Globe',
        title: 'Country & Direction Compatibility',
        description: 'USA, UK, कनाडा, ऑस्ट्रेलिया या यूरोप—किस दिशा का देश आपके अनुकूल है।',
      },
      {
        icon: 'FileText',
        title: 'Visa Approvals & Timing',
        description: 'वीजा आवेदन के समय ग्रह गोचर की स्थिति और अड़चनों को दूर करने के उपाय।',
      },
      {
        icon: 'Coins',
        title: 'Scholarship & Financial Aid',
        description: 'विदेशी विश्वविद्यालयों से आर्थिक सहायता और स्कॉलरशिप मिलने के योग।',
      },
    ],
    whoShouldConsider: [
      'विदेश में मास्टर्स या ग्रेजुएशन की योजना बना रहे हों',
      'वीजा में एक बार रिजेक्शन आ चुका हो और दोबारा आवेदन करना हो',
      'यह जानना चाहते हों कि विदेश जाना करियर के लिए कितना फलदायी रहेगा',
    ],
    infoRequired: [
      'नाम व जन्म विवरण',
      'इच्छित देश और अध्ययन का क्षेत्र',
      'वीजा या आवेदन की वर्तमान स्थिति',
    ],
    relatedSlugs: ['education-guidance', 'foreign-travel', 'visa-relocation', 'career'],
    faqs: [
      {
        question: 'यदि वीजा बार-बार अटक रहा हो तो क्या उपाय करें?',
        answer:
          'द्वादशेश और राहु की अनुकूलता हेतु भैरव आराधना या राहु मंत्र जप और शुभ नक्षत्र में आवेदन पत्र जमा करने से रुकावटें दूर होती हैं।',
      },
    ],
    relatedBlogSlugs: ['career-growth-tenth-house-astrology'],
    disclaimer:
      'यह परामर्श ग्रह अनुकूलता और शुभ मुहूर्त के लिए है। वैध दस्तावेज और यूनिवर्सिटी की शर्तें छात्र द्वारा पूरी की जानी चाहिए।',
  },

  // 12. Business Problem Guidance
  {
    slug: 'business-problem-guidance',
    number: '32',
    title: 'Business Problem Guidance (व्यापार संकट एवं घाटा निवारण)',
    titleEn: 'Business Problem Guidance',
    category: 'BUSINESS',
    heroDescription:
      'व्यापार में लगातार मंदी, ग्राहकों की कमी, अटका हुआ धन (Blocked Money) और व्यवसाय में आ रहे घाटे को दूर करने के लिए वैदिक समाधान।',
    imageUrl: bizProblemImg,
    imageAlt: 'Business problem solution and recovery astrology',
    aboutText:
      'व्यापार में उतार-चढ़ाव स्वाभाविक हैं, परंतु जब महीनों तक लगातार घाटा हो, ग्राहक आकर भी लौट जाएं या भारी मात्रा में धन बाजार में फंस जाए, तो यह केवल आर्थिक नहीं बल्कि ग्रह दोष का भी प्रभाव हो सकता है। कुंडली में सप्तम भाव (व्यापार), एकादश भाव (लाभ) और द्वितीय भाव (धन कोष) जब शनि, राहु या छठे/आठवें भाव के स्वामियों से पीड़ित होते हैं, तो व्यापार की गति थम जाती है। पंडित सरवन जी जातक की कुंडली और व्यापार स्थल के वास्तु का एक साथ विश्लेषण करके धन प्रवाह (Cash Flow) को सुधारने के व्यावहारिक वैदिक उपाय प्रदान करते हैं।',
    aboutHighlights: [
      'सप्तम और एकादश भाव की मंदी के कारणों की पहचान',
      'बाजार में फंसा हुआ धन (Stuck Payments) निकालने के ग्रह उपाय',
      'प्रतिष्ठान के वास्तु दोष और व्यापार वृद्धि यंत्रों की स्थापना',
    ],
    topics: [
      {
        icon: 'TrendingDown',
        title: 'Loss Recovery & Financial Turnaround',
        description: 'लगातार हो रहे नुकसान को रोककर व्यापार को ब्रेक-ईवन और लाभ में लाने के उपाय।',
      },
      {
        icon: 'Coins',
        title: 'Blocked Capital & Debt Relief',
        description: 'उधार में फंसे पैसे को वापस पाने और व्यापारिक ऋण से मुक्ति के शास्त्रीय मंत्र।',
      },
      {
        icon: 'Users',
        title: 'Client Footfall & Sales Revival',
        description: 'ग्राहकों का आकर्षण और बिक्री बढ़ाने हेतु बुध व कुबेर साधना।',
      },
      {
        icon: 'ShieldAlert',
        title: 'Legal & Vendor Disputes',
        description: 'सप्लायर्स, पार्टनर्स या सरकारी विभागों से विवादों को शांतिपूर्ण सुलझाना।',
      },
    ],
    whoShouldConsider: [
      'व्यापार कई महीनों से घाटे में चल रहा हो और मंदी से बाहर न निकल पा रहे हों',
      'बड़ी रकम बाजार में फंसी हो और रिकवरी में भारी अड़चन आ रही हो',
      'अचानक बिना किसी कारण के ग्राहकों का आना बंद हो गया हो',
    ],
    infoRequired: [
      'व्यापारी का नाम व जन्म विवरण',
      'व्यवसाय का प्रकार और कितने वर्षों से संचालित है',
      'वर्तमान वित्तीय संकट और मुख्य समस्या',
    ],
    relatedSlugs: ['business', 'business-growth-guidance', 'finance', 'shop-vastu'],
    faqs: [
      {
        question: 'क्या व्यापार स्थल का वास्तु भी घाटे का कारण हो सकता है?',
        answer:
          'हाँ, यदि दुकान या ऑफिस के ईशान कोण में भारी सामान हो या आग्नेय कोण में पानी हो, तो धन की बरकत रुक जाती है। कुंडली के साथ वास्तु सुधार अत्यंत आवश्यक है।',
      },
    ],
    relatedBlogSlugs: ['business-growth-partnership-astrology-guide'],
    disclaimer:
      'यह परामर्श ग्रह शांति और ऊर्जा संतुलन के लिए है। व्यापारिक निर्णय उद्यमी के विवेक पर आधारित होते हैं।',
  },

  // 13. Business Growth Guidance
  {
    slug: 'business-growth-guidance',
    number: '33',
    title: 'Business Growth Guidance (व्यापार विस्तार एवं समृद्धि)',
    titleEn: 'Business Growth Guidance',
    category: 'BUSINESS',
    heroDescription:
      'व्यापार का विस्तार (Expansion), नई शाखाएं खोलना, ब्रांड निर्माण और मुनाफे को कई गुना बढ़ाने के लिए शुभ ग्रह योग और रणनीतिक परामर्श।',
    imageUrl: bizGrowthImg,
    imageAlt: 'Business growth expansion and wealth astrology',
    aboutText:
      'एक स्थिर व्यापार को बड़े पैमाने पर ले जाने के लिए पूंजी के साथ-साथ सही समय और भाग्य का साथ होना आवश्यक है। जब कुंडली में महाधनी योग, शश योग या मालव्य योग जैसे पंचमहापुरुष राजयोग सक्रिय होते हैं, तब किया गया विस्तार अप्रत्याशित सफलता देता है। बुध वाणी और नेटवर्किंग को बढ़ाता है, देवगुरु बृहस्पति दूरदर्शिता और ज्ञान देते हैं, और शुक्र ब्रांडिंग व विलासिता उत्पादों में लाभ दिलाता है। पंडित सरवन जी विस्तार के लिए अनुकूल ग्रह दशा का चयन कर आपके व्यापार को दीर्घकालिक मजबूती प्रदान करते हैं।',
    aboutHighlights: [
      'व्यापार विस्तार के लिए महादशा और गोचर का शुभ काल',
      'नई शाखा (Branch) या फ्रेंचाइजी खोलने का सही समय',
      'ब्रांड वैल्यू और लाभ मार्जिन बढ़ाने के सात्विक सूत्र',
    ],
    topics: [
      {
        icon: 'TrendingUp',
        title: 'Scaling & Multi-location Expansion',
        description: 'नई शाखाएं खोलने और व्यापार का दायरा अन्य शहरों में बढ़ाने का उपयुक्त समय।',
      },
      {
        icon: 'Sparkles',
        title: 'Brand Presence & Goodwill',
        description: 'मार्केट में साख, विश्वसनीयता और ब्रांड पहचान मजबूत करने के ग्रह उपाय।',
      },
      {
        icon: 'Coins',
        title: 'Profit Maximization (Dhan Yogas)',
        description: 'द्वितीय और ग्यारहवें भाव को सक्रिय कर अधिकतम शुद्ध मुनाफा अर्जित करना।',
      },
      {
        icon: 'Compass',
        title: 'New Product Line Launches',
        description: 'नए उत्पाद या सेवाएं लॉन्च करने के लिए शुभ नक्षत्र व मुहूर्त।',
      },
    ],
    whoShouldConsider: [
      'मौजूदा व्यापार स्थिर है और अब उसे बड़े स्तर पर ले जाना चाहते हैं',
      'नई शाखा, फैक्ट्री या डिजिटल प्लेटफॉर्म शुरू करने की योजना हो',
      'निवेशकों या बैंक से बड़ा फंड जुटाने की तैयारी कर रहे हों',
    ],
    infoRequired: [
      'नाम एवं जन्म विवरण',
      'व्यवसाय का विवरण और वर्तमान वार्षिक टर्नओवर',
      'विस्तार की भावी योजना',
    ],
    relatedSlugs: ['business', 'new-business-guidance', 'finance', 'partnership-compatibility'],
    faqs: [
      {
        question: 'विस्तार के समय कौन सा मुहूर्त देखना चाहिए?',
        answer:
          'व्यापार विस्तार हेतु स्थिर लग्न (वृषभ, सिंह, वृश्चिक, कुंभ) और अमृत/शुभ चौघड़िया में शुभारंभ करना स्थायी सफलता सुनिश्चित करता है।',
      },
    ],
    relatedBlogSlugs: ['business-growth-partnership-astrology-guide'],
    disclaimer:
      'यह परामर्श शुभ काल और ग्रह बल वृद्धि के लिए है। योजना का क्रियान्वयन उद्यमी पर निर्भर करता है।',
  },

  // 14. Partnership Compatibility
  {
    slug: 'partnership-compatibility',
    number: '34',
    title: 'Partnership Compatibility (व्यापारिक साझेदारी अनुकूलता)',
    titleEn: 'Partnership Compatibility',
    category: 'BUSINESS',
    heroDescription:
      'व्यापारिक साझेदारों (Business Partners) की कुंडलियों का मिलान, परस्पर विश्वास, कार्य विभाजन और दीर्घकालिक सफलता का ज्योतिषीय विश्लेषण।',
    imageUrl: partnershipImg,
    imageAlt: 'Business partnership compatibility astrology Pandit Sarwan Ji',
    aboutText:
      'गलत पार्टनर का चयन वर्षों की मेहनत और पूंजी को एक झटके में समाप्त कर सकता है, वहीं सही पार्टनर का साथ शून्य से शिखर तक पहुंचा सकता है। वैदिक ज्योतिष में साझेदारी के लिए दोनों भागीदारों के सप्तम भाव, लग्न स्वभाव, दशम भाव और चंद्र राशि की ग्रहमैत्री का मिलान किया जाता है। यदि दोनों की कुंडलियों में एक-दूसरे के प्रति षडाष्टक (6-8) या द्विर्द्वादश (2-12) योग हो, तो अंततः विवाद और अलगाव तय होता है। पंडित सरवन जी साझेदारी अनुबंध करने से पहले दोनों की कुंडलियों का निष्पक्ष मिलान कर भविष्य के जोखिमों को समाप्त करते हैं।',
    aboutHighlights: [
      'दोनों पार्टनर्स के सप्तम और लाभ भाव का पारस्परिक संबंध',
      'धोखाधड़ी, अविश्वास और वित्तीय अनियमितताओं से बचाव',
      'कार्य विभाजन (Role Division)—किसे क्या जिम्मेदारी संभालनी चाहिए',
    ],
    topics: [
      {
        icon: 'Users',
        title: 'Dual Kundli Matching for Business',
        description: 'दोनों पार्टनर्स के ग्रहों का तालमेल और व्यापारिक अनुकूलता का स्कोर।',
      },
      {
        icon: 'ShieldCheck',
        title: 'Integrity & Financial Honesty',
        description: 'कुंडली में ईमानदारी, पारदर्शिता और लंबे समय तक साथ निभाने के योग।',
      },
      {
        icon: 'Briefcase',
        title: 'Complementary Skills Mapping',
        description: 'किसे सेल्स/मार्केटिंग देखनी चाहिए और किसे फाइनेंस/ऑपरेशंस संभालना चाहिए।',
      },
      {
        icon: 'FileText',
        title: 'Agreement Signing Muhurat',
        description: 'पार्टनरशिप डीड या एमओयू साइन करने का सर्वश्रेष्ठ शुभ समय।',
      },
    ],
    whoShouldConsider: [
      'किसी नए मित्र, रिश्तेदार या निवेशक के साथ पार्टनरशिप करने जा रहे हों',
      'वर्तमान पार्टनरशिप में मनमुटाव शुरू हो गया हो और सही फैसला लेना हो',
      'स्टार्टअप के को-फाउंडर्स के बीच तालमेल और भविष्य की दिशा तय करनी हो',
    ],
    infoRequired: [
      'दोनों साझेदारों के नाम एवं जन्म विवरण',
      'प्रस्तावित व्यापार का प्रकार और दोनों का हिस्सेदारी प्रतिशत (Equity)',
    ],
    relatedSlugs: ['business', 'new-business-guidance', 'business-problem-guidance'],
    faqs: [
      {
        question: 'यदि दो पार्टनर्स के ग्रह विरोधी हों तो क्या कोई समाधान है?',
        answer:
          'यदि बुनियादी ग्रहमैत्री न हो तो पार्टनरशिप से बचना ही बेहतर है। यदि पहले से पार्टनरशिप हो तो कार्यक्षेत्र को पूरी तरह अलग-अलग बांटकर ग्रह शांति की जा सकती है।',
      },
    ],
    relatedBlogSlugs: ['business-growth-partnership-astrology-guide'],
    disclaimer:
      'यह परामर्श दोनों भागीदारों की प्रकृति और ग्रह संयोगों का आकलन करता है। कानूनी अनुबंध हमेशा आवश्यक है।',
  },

  // 15. New Business Guidance
  {
    slug: 'new-business-guidance',
    number: '35',
    title: 'New Business Guidance (नया व्यापार शुभारंभ परामर्श)',
    titleEn: 'New Business Guidance',
    category: 'BUSINESS',
    heroDescription:
      'नया व्यापार शुरू करने से पहले अनुकूल क्षेत्र का चयन (Domain Selection), शुभ मुहूर्त, प्रतिष्ठान का नाम और सफलता के लिए आवश्यक ग्रह योग।',
    imageUrl: newBusinessImg,
    imageAlt: 'New business startup launch astrology guidance',
    aboutText:
      'नया व्यापार शुरू करना जीवन का एक बड़ा मोड़ होता है। कई बार व्यक्ति उस क्षेत्र में कूद पड़ता है जिसमें दूसरों को मुनाफा कमाते देखता है, जबकि उसकी अपनी कुंडली किसी दूसरे उद्योग के लिए बनी होती है। उदाहरणार्थ, यदि मंगल बली है तो रियल एस्टेट, खान-पान, धातु या निर्माण का कार्य फलता है; यदि शुक्र बली है तो फैशन, आभूषण, इंटीरियर, कॉस्मेटिक्स या हॉस्पिटैलिटी अनुकूल रहती है। पंडित सरवन जी आपकी कुंडली देखकर बताते हैं कि आपके लिए कौन सा व्यवसाय सर्वाधिक फलदायी रहेगा, कंपनी का नाम किस अक्षर से रखें और किस दिन प्रतिष्ठान का उद्घाटन करें।',
    aboutHighlights: [
      'कुंडली के अनुसार सर्वथा अनुकूल व्यवसाय क्षेत्र का चयन',
      'कंपनी/दुकान के नामकरण हेतु अंक एवं ध्वनि सामंजस्य',
      'उद्घाटन (Inauguration) एवं पूजा का श्रेष्ठतम शुभ मुहूर्त',
    ],
    topics: [
      {
        icon: 'Compass',
        title: 'Ideal Business Domain Selection',
        description: 'आपकी कुंडली के बली ग्रहों के आधार पर उद्योग व व्यापार श्रेणी का निर्धारण।',
      },
      {
        icon: 'Sparkles',
        title: 'Naming & Brand Phonetics',
        description: 'फर्म, दुकान या ब्रांड का नाम किस स्वर और अंक पर रखने से सफलता मिलेगी।',
      },
      {
        icon: 'Calendar',
        title: 'Inauguration Shubh Muhurat',
        description: 'प्रतिष्ठान के उद्घाटन, पूजन और प्रथम बिक्री के लिए मंगलकारी मुहूर्त।',
      },
      {
        icon: 'Coins',
        title: 'Initial Capital & Investment Timing',
        description: 'पूंजी निवेश और पहला ऑर्डर बुक करने के लिए अनुकूल तिथियां।',
      },
    ],
    whoShouldConsider: [
      'नौकरी छोड़कर अपना स्वतंत्र काम शुरू करने की सोच रहे हों',
      'कई व्यावसायिक विचारों के बीच सही विकल्प न चुन पा रहे हों',
      'नई दुकान, शोरूम, रेस्टोरेंट या फैक्ट्री का उद्घाटन करने वाले हों',
    ],
    infoRequired: [
      'नाम व जन्म विवरण',
      'जिन 2-3 व्यवसायों पर विचार कर रहे हैं उनकी सूची',
      'संभावित बजट और स्थान',
    ],
    relatedSlugs: ['business', 'business-growth-guidance', 'finance', 'shop-vastu'],
    faqs: [
      {
        question: 'क्या नौकरी छोड़कर तुरंत व्यापार में उतरना सही रहता है?',
        answer:
          'कुंडली में जब तक दशमेश या सप्तमेश की अनुकूल दशा सक्रिय न हो, तब तक बिना योजना के नौकरी छोड़ना जोखिम भरा होता है। पंडित जी सही समय की पहचान करते हैं।',
      },
    ],
    relatedBlogSlugs: ['business-growth-partnership-astrology-guide'],
    disclaimer:
      'यह परामर्श आपकी जन्मजात व्यापारिक क्षमता और शुभ मुहूर्त के लिए है। बाजार अनुसंधान और गुणवत्ता अनिवार्य हैं।',
  },
];
