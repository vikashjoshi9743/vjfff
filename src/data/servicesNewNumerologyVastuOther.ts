import { ServiceDetailData } from '../types';
import numerologyImg from '../assets/images/service_numerology.webp';
import nameNumerologyImg from '../assets/images/numerology_mystic_numbers_1788599799524.webp';
import mobileNumerologyImg from '../assets/images/banner_mobile_numerology_1797417203105.webp';
import luckyNumbersImg from '../assets/images/banner_lucky_numbers_1797417221297.webp';
import shopVastuImg from '../assets/images/banner_shop_vastu_1797417202901.webp';
import vastuConsultationImg from '../assets/images/vastu_home_architecture_1788599752951.webp';
import palmReadingImg from '../assets/images/service_palm_reading.webp';
import tarotReadingImg from '../assets/images/service_tarot_reading.webp';
import gemstoneConsultImg from '../assets/images/service_gemstone_consult.webp';
import muhuratConsultImg from '../assets/images/banner_muhurat_auspicious_1797417205261.webp';

export const NEW_NUMEROLOGY_VASTU_OTHER_SERVICES: ServiceDetailData[] = [
  // 16. Numerology Consultation
  {
    slug: 'numerology',
    number: '36',
    title: 'Numerology Consultation (अंक ज्योतिष परामर्श)',
    titleEn: 'Numerology Consultation',
    category: 'NUMEROLOGY',
    heroDescription:
      'मूलांक (Root Number), भाग्यांक (Destiny Number) और नामांक (Name Number) के माध्यम से अपने जीवन की दिशा, अनुकूल वर्ष और छिपी क्षमताओं की पहचान।',
    imageUrl: numerologyImg,
    imageAlt: 'Numerology consultation Mulank Bhagyank Pandit Sarwan Ji',
    aboutText:
      'ब्रह्मांड की प्रत्येक शक्ति और ग्रह एक निश्चित संख्यात्मक कंपन (Frequency) से जुड़ा हुआ है। अंक ज्योतिष में व्यक्ति की जन्म तिथि का योग (मूलांक व भाग्यांक) उसके मूल चरित्र, जीवन की मुख्य घटनाओं और भाग्यशाली अवसरों को प्रकट करता है। यदि आपके नाम या रोजमर्रा में उपयोग होने वाले अंकों का जोड़ आपके मूल अंकों के शत्रु अंक पर पड़ता है, तो निरंतर संघर्ष बना रहता है। पंडित सरवन जी काल्डियन और पाइथागोरियन अंक प्रणालियों के आधार पर आपके जीवन में अंकों का ऐसा सामंजस्य स्थापित करते हैं जिससे आपके प्रयास सहजता से सफल होने लगें।',
    aboutHighlights: [
      'मूलांक एवं भाग्यांक का संपूर्ण जीवन चार्ट विश्लेषण',
      'अनुकूल वर्ष, महीने, शुभ दिन और अनुकूल रंगों का निर्धारण',
      'अंकों की नकारात्मक ऊर्जा को संतुलित करने के सरल उपाय',
    ],
    topics: [
      {
        icon: 'Hash',
        title: 'Core Numbers Breakdown',
        description: 'मूलांक (1 से 9), भाग्यांक और आत्मांक की विस्तृत व्याख्या।',
      },
      {
        icon: 'Sparkles',
        title: 'Compatibility Matrix',
        description: 'मित्र अंक, सम अंक और शत्रु अंकों की पहचान कर विवादों से बचाव।',
      },
      {
        icon: 'Calendar',
        title: 'Personal Year Forecast',
        description: 'वर्तमान वर्ष किस अंक की ऊर्जा पर है और इसमें क्या करना श्रेयस्कर रहेगा।',
      },
      {
        icon: 'Sun',
        title: 'Remedies for Unfavorable Numbers',
        description: 'विरोधी अंकों के प्रभाव को शांत करने के सात्विक मंत्र और आचरण।',
      },
    ],
    whoShouldConsider: [
      'सटीक जन्म समय ज्ञात न हो और अंक विज्ञान से भविष्य का मार्गदर्शन चाहते हों',
      'जीवन के महत्वपूर्ण निर्णयों के लिए अपने लकी नंबर और दिन जानना चाहते हों',
      'मेहनत का पूरा श्रेय न मिल रहा हो और भाग्य में अवरोध महसूस हो रहा हो',
    ],
    infoRequired: [
      'पूर्ण नाम (Full Name as used in documents)',
      'जन्म तिथि (Date of Birth: Day, Month, Year)',
      'मुख्य प्रश्न या जीवन का क्षेत्र',
    ],
    relatedSlugs: ['name-numerology', 'mobile-number-numerology', 'lucky-number-guidance'],
    faqs: [
      {
        question: 'क्या अंक ज्योतिष के लिए जन्म समय की आवश्यकता होती है?',
        answer:
          'नहीं। अंक ज्योतिष पूरी तरह से जन्म तिथि (Date of Birth) और नाम के अक्षरों पर आधारित है, इसलिए जन्म समय ज्ञात न होने पर भी यह अत्यंत प्रभावी होता है।',
      },
    ],
    relatedBlogSlugs: ['numerology-mulank-bhagyank-name-vibration'],
    disclaimer:
      'अंक ज्योतिष जीवन की ऊर्जा को संतुलित करने का विज्ञान है। कर्म और पुरुषार्थ सदैव प्रमुख रहता है।',
  },

  // 17. Name Numerology
  {
    slug: 'name-numerology',
    number: '37',
    title: 'Name Numerology (नाम अंक ज्योतिष एवं स्पेलिंग सुधार)',
    titleEn: 'Name Numerology',
    category: 'NUMEROLOGY',
    heroDescription:
      'अपने नाम की स्पेलिंग में सूक्ष्म सुधार (Name Spelling Correction) द्वारा सकारात्मक ऊर्जा, प्रसिद्धि और व्यापार में ब्रांड की प्रतिष्ठा में वृद्धि।',
    imageUrl: nameNumerologyImg,
    imageAlt: 'Name numerology correction and spelling optimization',
    aboutText:
      'नाम केवल पहचान नहीं है, बल्कि यह वह ध्वनि है जिसे आप और अन्य लोग जीवन भर बार-बार उच्चारित करते हैं। प्रत्येक अक्षर का एक ग्रह और अंक होता है। यदि नाम का कुल अंक (Compound Name Number) 4, 8 या किसी अशांत अंक पर आ रहा हो तो व्यक्ति को बिना बात के बदनामी, अड़चनें और आर्थिक तंगी झेलनी पड़ सकती है। पंडित सरवन जी आपके नाम में एक या दो अक्षरों का ऐसा सूक्ष्म समायोजन करते हैं कि आपको सरकारी दस्तावेजों में नाम बदले बिना भी दैनिक जीवन, हस्ताक्षर और सोशल मीडिया पर उपयोग करने से सकारात्मक सामंजस्य और स्पष्टता का अनुभव होता है।',
    aboutHighlights: [
      'व्यक्तिगत नाम एवं उपनाम की स्पेलिंग का संख्यात्मक परीक्षण',
      'नवजात शिशु के लिए शुभ अक्षरों और अंकों पर आधारित नामकरण',
      'कंपनी, दुकान या ब्रांड नाम का भाग्यशाली संख्या पर सामंजस्य',
    ],
    topics: [
      {
        icon: 'Type',
        title: 'Spelling Fine-Tuning',
        description: 'नाम में एक अतिरिक्त अक्षर जोड़कर या हटाकर सकारात्मक कंपन बनाना।',
      },
      {
        icon: 'Baby',
        title: 'Newborn Baby Naming',
        description: 'कुंडली के नक्षत्र और अंक शास्त्र के सामंजस्य से बच्चे का तेजस्वी नामकरण।',
      },
      {
        icon: 'Briefcase',
        title: 'Brand & Business Naming',
        description: 'व्यापारिक प्रतिष्ठान का नाम ऐसे अंक पर रखना जो धन और ग्राहकों को आकर्षित करे।',
      },
      {
        icon: 'PenTool',
        title: 'Signature Analysis',
        description: 'हस्ताक्षर (Signature) की दिशा और शैली में सुधार कर आत्मविश्वास बढ़ाना।',
      },
    ],
    whoShouldConsider: [
      'सब कुछ सही होने पर भी अंत समय में काम बिगड़ जाता हो',
      'अपने बच्चे के लिए एक अर्थपूर्ण, आधुनिक और भाग्यशाली नाम चुनना चाहते हों',
      'अपनी नई कंपनी या स्टार्टअप के लिए एक शुभ और फलदायी नाम तय करना हो',
    ],
    infoRequired: [
      'वर्तमान नाम (Current Spelling)',
      'जन्म तिथि (DOB)',
      'यदि व्यापार का नाम हो तो व्यापार का प्रकार और प्रस्तावित नाम',
    ],
    relatedSlugs: ['numerology', 'lucky-number-guidance', 'mobile-number-numerology'],
    faqs: [
      {
        question: 'क्या नाम स्पेलिंग बदलने पर पासपोर्ट या आधार कार्ड बदलना होगा?',
        answer:
          'बिल्कुल नहीं। दैनिक जीवन, व्यावसायिक कार्ड, ईमेल, सोशल मीडिया प्रोफाइल और हस्ताक्षर में बदली हुई स्पेलिंग का प्रयोग करने से ही आवश्यक ऊर्जा परिवर्तन सक्रिय हो जाता है।',
      },
    ],
    relatedBlogSlugs: ['numerology-mulank-bhagyank-name-vibration'],
    disclaimer:
      'यह परामर्श नाम की ध्वनि और अंक कंपन को संतुलित करने के लिए है।',
  },

  // 18. Mobile Number Numerology
  {
    slug: 'mobile-number-numerology',
    number: '38',
    title: 'Mobile Number Numerology (मोबाइल नंबर अंक चयन)',
    titleEn: 'Mobile Number Numerology',
    category: 'NUMEROLOGY',
    heroDescription:
      'आपके मोबाइल नंबर के अंकों का कुल योग, अंकों का क्रम और आपके भाग्यांक के साथ उसका सामंजस्य—सही नंबर से संपर्क और व्यापार में वृद्धि।',
    imageUrl: mobileNumerologyImg,
    imageAlt: 'Mobile number numerology lucky phone number guidance',
    aboutText:
      'आज के युग में मोबाइल फोन केवल बात करने का साधन नहीं, बल्कि हमारे व्यवसाय, बैंक खातों, व्यक्तिगत संबंधों और जीवन का अभिन्न हिस्सा है। मोबाइल नंबर में मौजूद 10 अंकों का कुल योग और उसमें बार-बार आने वाले अंक आपकी दैनिक ऊर्जा को प्रभावित करते हैं। कुछ नंबर निरंतर तनाव, अनावश्यक खर्चे या गलतफहमियां बढ़ाते हैं, जबकि शुभ अंक व्यावसायिक अवसरों और मान-सम्मान को आकर्षित करते हैं। पंडित सरवन जी आपके वर्तमान मोबाइल नंबर का परीक्षण कर बताते हैं कि क्या यह आपके लिए अनुकूल है, अथवा नया नंबर लेते समय किन अंकों का चयन करना चाहिए।',
    aboutHighlights: [
      'मौजूदा मोबाइल नंबर का अंक ज्योतिषीय ऑडिट',
      'व्यवसाय (Business) व व्यक्तिगत उपयोग के लिए अनुकूल अंकों का निर्धारण',
      'नंबर में विरोधी अंकों (Anti-numbers) की श्रृंखला से बचाव',
    ],
    topics: [
      {
        icon: 'PhoneCall',
        title: 'Current Number Audit',
        description: 'क्या आपका वर्तमान नंबर आपके जन्म अंकों के अनुकूल है या बाधा उत्पन्न कर रहा है।',
      },
      {
        icon: 'Coins',
        title: 'Business Calling Number',
        description: 'व्यापारिक बिक्री और कस्टमर ट्रस्ट बढ़ाने वाले नंबरों का चयन।',
      },
      {
        icon: 'ShieldCheck',
        title: 'Number Sequencing & Pairs',
        description: 'नंबर में अनुकूल जोड़ों (Combinations) और अंतिम अंकों का महत्व।',
      },
      {
        icon: 'Hash',
        title: 'Vehicle & Bank Account Numbers',
        description: 'गाड़ी का नंबर और बैंक खाता संख्या का भाग्यांक से तालमेल।',
      },
    ],
    whoShouldConsider: [
      'नया मोबाइल सिम कार्ड लेने जा रहे हों और सबसे भाग्यशाली नंबर चुनना चाहते हों',
      'मोबाइल नंबर बदलने के बाद से काम में अड़चनें या तनाव बढ़ गया हो',
      'व्यावसायिक हेल्पलाइन या सेल्स टीम के लिए अनुकूल नंबर चाहिए हो',
    ],
    infoRequired: [
      'नाम व जन्म तिथि',
      'वर्तमान मोबाइल नंबर',
      'यदि नए नंबर के विकल्प हों तो उनकी सूची',
    ],
    relatedSlugs: ['numerology', 'name-numerology', 'lucky-number-guidance'],
    faqs: [
      {
        question: 'क्या मोबाइल नंबर बदलने से भाग्य बदल सकता है?',
        answer:
          'नंबर बदलना केवल संपर्क ऊर्जा को अनुकूल करता है। यह अनावश्यक कलह और रुकावटों को कम करके संवाद में सकारात्मकता लाता है।',
      },
    ],
    relatedBlogSlugs: ['numerology-mulank-bhagyank-name-vibration'],
    disclaimer:
      'मोबाइल अंक विज्ञान संचार की ऊर्जा को अनुकूल बनाने के लिए है।',
  },

  // 19. Lucky Number Guidance
  {
    slug: 'lucky-number-guidance',
    number: '39',
    title: 'Lucky Number Guidance (भाग्यशाली अंक एवं रंग परामर्श)',
    titleEn: 'Lucky Number Guidance',
    category: 'NUMEROLOGY',
    heroDescription:
      'आपके जन्म अंकों के आधार पर सबसे अनुकूल लकी नंबर्स, शुभ वार, अनुकूल दिशाएं और भाग्यवर्धक रंगों की संपूर्ण व्यक्तिगत मार्गदर्शिका।',
    imageUrl: luckyNumbersImg,
    imageAlt: 'Lucky number and color guidance astrology',
    aboutText:
      'प्रत्येक व्यक्ति का जन्म एक विशिष्ट नक्षत्र और अंक के प्रभाव में होता है। यदि आप अपने शुभ अंकों और रंगों की जानकारी रखते हैं, तो महत्वपूर्ण मीटिंग्स, परीक्षा, साक्षात्कार, नया घर या वाहन खरीदने के दिन का चयन आपके पक्ष में हो जाता है। विपरीत अंकों (जैसे 1 के लिए 8, या 3 के लिए 6) के दिनों में महत्वपूर्ण निर्णय लेने से अनावश्यक संघर्ष होता है। पंडित सरवन जी आपकी जन्म कुंडली और अंक चार्ट का समन्वय करके आपकी व्यक्तिगत लकी किट (Lucky Numbers, Days, Colors & Gems) तैयार करते हैं।',
    aboutHighlights: [
      'मूलांक और भाग्यांक आधारित प्राथमिक व द्वितीयक लकी नंबर',
      'महत्वपूर्ण कार्यों और साक्षात्कारों के लिए शुभ तिथियां',
      'भाग्यशाली रंग (Lucky Colors) जो आत्मविश्वास को बढ़ाते हैं',
    ],
    topics: [
      {
        icon: 'Sparkles',
        title: 'Primary & Secondary Lucky Numbers',
        description: 'आपके जीवन के सबसे शक्तिशाली और फलदायी अंकों की पहचान।',
      },
      {
        icon: 'Palette',
        title: 'Favorable Colors & Wardrobe',
        description: 'साक्षात्कार और महत्वपूर्ण बैठकों में किस रंग के वस्त्र पहनना शुभ रहेगा।',
      },
      {
        icon: 'Calendar',
        title: 'Fortunate Dates of Month',
        description: 'प्रत्येक महीने की वे तिथियां जब आपका भाग्य सर्वाधिक सक्रिय रहता है।',
      },
      {
        icon: 'AlertCircle',
        title: 'Dates & Numbers to Avoid',
        description: 'किन अंकों और तिथियों पर बड़े अनुबंध या जोखिम लेने से बचना चाहिए।',
      },
    ],
    whoShouldConsider: [
      'मकान, फ्लैट, प्लॉट या वाहन का नंबर तय करना चाहते हों',
      'लॉटरी, शेयर बाजार या निवेश के लिए अनुकूल दिनों की समझ चाहते हों',
      'दैनिक जीवन में आत्मविश्वास और सकारात्मकता बढ़ाने के उपाय चाहते हों',
    ],
    infoRequired: [
      'नाम व जन्म तिथि',
      'जिस कार्य हेतु लकी नंबर चाहिए उसका विवरण',
    ],
    relatedSlugs: ['numerology', 'name-numerology', 'mobile-number-numerology'],
    faqs: [
      {
        question: 'क्या लकी नंबर जुए या सट्टे में जीत की गारंटी देता है?',
        answer:
          'कदापि नहीं। सात्विक वैदिक ज्योतिष एवं अंक शास्त्र किसी भी प्रकार के जुए, सट्टे या शॉर्टकट का समर्थन नहीं करता। लकी नंबर जीवन के वैध व शुभ कार्यों में ऊर्जा संतुलन के लिए हैं।',
      },
    ],
    relatedBlogSlugs: ['numerology-mulank-bhagyank-name-vibration'],
    disclaimer:
      'भाग्यशाली अंक आपके आत्मविश्वास और समय चयन के लिए हैं।',
  },

  // 20. Shop Vastu
  {
    slug: 'shop-vastu',
    number: '40',
    title: 'Shop & Commercial Vastu (दुकान एवं शोरूम वास्तु)',
    titleEn: 'Shop Vastu Guidance',
    category: 'VASTU',
    heroDescription:
      'दुकान, शोरूम, रिटेल स्टोर और कमर्शियल स्पेस में ग्राहकों की आवाजाही, गल्ले (Cash Counter) की सही दिशा और बिक्री बढ़ाने हेतु वास्तु समाधान।',
    imageUrl: shopVastuImg,
    imageAlt: 'Shop and retail commercial Vastu consultation',
    aboutText:
      'एक ही बाजार में दो दुकानें होती हैं—एक पर ग्राहकों की भीड़ लगी रहती है और दूसरी पर सन्नाटा रहता है। अक्सर इसका कारण दुकान का आंतरिक वास्तु दोष होता है। यदि दुकान का कैश काउंटर गलत दिशा में हो, मालिक के बैठने की जगह नैऋत्य कोण में न होकर वायव्य में हो, या ईशान कोण में भारी सामान का ढेर हो, तो ग्राहक आते हैं और बिना कुछ खरीदे लौट जाते हैं। पंडित सरवन जी बिना किसी तोड़-फोड़ के दुकान का नक्शा देखकर गल्ला, मालिक की बैठक, सामान की रैक और प्रवेश द्वार को संतुलित करने के व्यावहारिक वास्तु उपाय बताते हैं।',
    aboutHighlights: [
      'गल्ले (Cash Box) और मालिक के बैठने की सही दिशा',
      'दुकान के मुख्य द्वार और डिस्प्ले रैक का वास्तु अनुसार संयोजन',
      'बिना तोड़-फोड़ के रंगों, रोशनी और पिरामिड द्वारा वास्तु सुधार',
    ],
    topics: [
      {
        icon: 'Coins',
        title: 'Cash Counter & Tijori Placement',
        description: 'गल्ला उत्तर या पूर्व की ओर खुलने से धन की निरंतर आवक बनी रहती है।',
      },
      {
        icon: 'User',
        title: 'Owner Seating Direction',
        description: 'दुकानदार का मुख किस दिशा में होना चाहिए ताकि ग्राहकों पर सकारात्मक प्रभाव पड़े।',
      },
      {
        icon: 'ShoppingBag',
        title: 'Goods & Inventory Layout',
        description: 'भारी सामान नैऋत्य में और जल्दी बिकने वाला हल्का सामान वायव्य कोण में रखना।',
      },
      {
        icon: 'Sparkles',
        title: 'North-East (Ishanya) Sanctity',
        description: 'दुकान के उत्तर-पूर्व कोने को दोषमुक्त और प्रकाशमान रखकर बरकत बढ़ाना।',
      },
    ],
    whoShouldConsider: [
      'दुकान में ग्राहकों की आमद कम हो गई हो या बिक्री घट रही हो',
      'नई दुकान या शोरूम का इंटीरियर डिजाइन शुरू करने वाले हों',
      'दुकान पर बैठने पर मन में अकारण बेचैनी या आलस्य रहता हो',
    ],
    infoRequired: [
      'दुकानदार का नाम एवं जन्म विवरण',
      'दुकान का रफ नक्शा (Layout Sketch) जिसमें मुख्य दिशाएं अंकित हों',
      'सामने की सड़क की दिशा और वर्तमान बैठने की व्यवस्था',
    ],
    relatedSlugs: ['office-vastu', 'home-vastu', 'vastu-consultation', 'business-problem-guidance'],
    faqs: [
      {
        question: 'क्या किराए की दुकान में भी वास्तु सुधार किया जा सकता है?',
        answer:
          'हाँ, बिना किसी संरचनात्मक तोड़-फोड़ के केवल काउंटर की दिशा, बैठने का स्थान और ऊर्जा पिरामिड बदलकर किराए की दुकान में भी पूर्ण लाभ लिया जा सकता है।',
      },
    ],
    relatedBlogSlugs: ['home-vastu-positive-energy-remedies'],
    disclaimer:
      'वास्तु उपाय प्रतिष्ठान के सकारात्मक वातावरण और ऊर्जा प्रवाह को अनुकूल बनाने के लिए हैं।',
  },

  // 21. Vastu Consultation (Overview)
  {
    slug: 'vastu-consultation',
    number: '41',
    title: 'Comprehensive Vastu Consultation (समग्र वास्तु परामर्श)',
    titleEn: 'Vastu Consultation',
    category: 'VASTU',
    heroDescription:
      'आवासीय, व्यावसायिक और औद्योगिक संपत्तियों के लिए प्रामाणिक वैदिक वास्तु शास्त्र परामर्श—बिना तोड़-फोड़ के पंचतत्वों का संतुलन।',
    imageUrl: vastuConsultationImg,
    imageAlt: 'Comprehensive Vedic Vastu consultation Pandit Sarwan Ji Haridwar',
    aboutText:
      'वास्तु शास्त्र उस स्थान की जैविक और चुंबकीय ऊर्जा का विज्ञान है जिसमें हम सांस लेते हैं और कार्य करते हैं। जल, अग्नि, पृथ्वी, वायु और आकाश—इन पंचमहाभूतों का असंतुलन परिवार में अकारण बीमारियां, कलह, आर्थिक तंगी और मानसिक तनाव उत्पन्न करता है। हरिद्वार के सुप्रसिद्ध वैदिक विद्वान पंडित सरवन जी भूमि परीक्षण, भवन निर्माण से पूर्व नक्शा जांच और बने हुए मकान/फैक्ट्री के आंतरिक ऊर्जा संतुलन के लिए व्यक्तिगत परामर्श प्रदान करते हैं। उनका विशेष जोर प्राचीन मयमतम् और मानसार ग्रंथों के आधार पर बिना निर्माण गिराए उपचारात्मक वास्तु पर होता है।',
    aboutHighlights: [
      'घर, दुकान, कार्यालय और फैक्ट्री के लिए संपूर्ण वास्तु ऑडिट',
      'बिना किसी तोड़-फोड़ के वैज्ञानिक एवं शास्त्रीय ऊर्जा संतुलन',
      'दिशा, रंग, प्रकाश और धातु आधारित सात्विक वास्तु उपाय',
    ],
    topics: [
      {
        icon: 'Compass',
        title: '16 Vastu Zones Analysis',
        description: 'सोलह दिशाओं और 45 ऊर्जा देवताओं का सूक्ष्म ग्रिड बनाकर दोषों की पहचान।',
      },
      {
        icon: 'Home',
        title: 'Residential & Villa Vastu',
        description: 'बेडरूम, किचन, पूजा घर, सीढ़ियां और पानी की टंकी का सटीक स्थान निर्धारण।',
      },
      {
        icon: 'Building2',
        title: 'Factory & Industrial Vastu',
        description: 'मशीनरी, बॉयलर, कच्चा माल और तैयार माल के लिए उपयुक्त दिशाएं।',
      },
      {
        icon: 'Sparkles',
        title: 'Geopathic Stress & Energy Cleansing',
        description: 'भूमिगत नकारात्मक ऊर्जाओं और वास्तु दोषों का प्रभावी निष्कासन।',
      },
    ],
    whoShouldConsider: [
      'नया घर बनाने के लिए प्लॉट खरीद रहे हों या नक्शा बनवा रहे हों',
      'घर या कार्यस्थल में प्रवेश के बाद से लगातार परेशानियां बढ़ रही हों',
      'बिना तोड़-फोड़ के अपने भवन की ऊर्जा को सकारात्मक बनाना चाहते हों',
    ],
    infoRequired: [
      'भवन/भूखंड का विस्तृत नक्शा (Floor Plan with North Direction)',
      'गृहस्वामी का नाम एवं जन्म विवरण',
      'मुख्य समस्याओं की सूची (स्वास्थ्य, धन, संबंध इत्यादि)',
    ],
    relatedSlugs: ['home-vastu', 'office-vastu', 'shop-vastu'],
    faqs: [
      {
        question: 'क्या ऑनलाइन नक्शा भेजकर वास्तु परामर्श लिया जा सकता है?',
        answer:
          'हाँ, यदि नक्शे में उत्तर दिशा (Compass North) सही रूप से अंकित हो, तो ऑनलाइन वीडियो या फोन कॉल के माध्यम से भी संपूर्ण वास्तु ऑडिट और उपाय संभव हैं।',
      },
    ],
    relatedBlogSlugs: ['home-vastu-positive-energy-remedies'],
    disclaimer:
      'वास्तु परामर्श भवन के सकारात्मक ऊर्जा संतुलन के लिए है।',
  },

  // 22. Palm Reading (हस्तरेखा)
  {
    slug: 'palm-reading',
    number: '42',
    title: 'Palm Reading Consultation (हस्तरेखा शास्त्र परामर्श)',
    titleEn: 'Palm Reading Consultation',
    category: 'OTHER',
    heroDescription:
      'हथेली की रेखाओं (जीवन, मस्तिष्क, हृदय, भाग्य रेखा) और पर्वत क्षेत्रों के सूक्ष्म अध्ययन द्वारा जन्म समय न होने पर भी सटीक भविष्य दर्शन।',
    imageUrl: palmReadingImg,
    imageAlt: 'Palm reading Samudrik Shastra consultation Haridwar',
    aboutText:
      'सामुद्रिक शास्त्र के अनुसार हथेली की रेखाएं मनुष्य के कर्मों, विचारों और अंतर्मन का आईना होती हैं। जिन लोगों के पास अपनी जन्म कुंडली नहीं होती या जिनका जन्म समय अज्ञात होता है, उनके लिए हस्तरेखा विज्ञान एक अत्यंत उपयोगी शास्त्र है। हथेली की जीवन रेखा, मस्तिष्क रेखा, हृदय रेखा, भाग्य रेखा, सूर्य रेखा और हथेली के नौ ग्रहों के पर्वत (गुरु, शनि, सूर्य, बुध आदि) जीवन की दिशा और प्रमुख प्रवृत्तियों को दर्शाते हैं। पंडित सरवन जी दोनों हथेलियों की स्पष्ट तस्वीरों का परीक्षण कर जातक के स्वास्थ्य, धन, विवाह और करियर का प्रामाणिक मार्गदर्शन करते हैं।',
    aboutHighlights: [
      'सटीक जन्म विवरण न होने पर भी प्रामाणिक भविष्य मार्गदर्शन',
      'भाग्य रेखा, सूर्य रेखा और विवाह रेखा का गहन सूक्ष्म अध्ययन',
      'हथेली के शुभ-अशुभ चिह्नों (मत्स्य, त्रिशूल, क्रॉस, स्टार) का विश्लेषण',
    ],
    topics: [
      {
        icon: 'Hand',
        title: 'Fate & Fortune Lines (भाग्य रेखा)',
        description: 'करियर में स्थिरता, अचानक धन लाभ और जीवन में सफलता का समय।',
      },
      {
        icon: 'Heart',
        title: 'Heart & Marriage Lines (हृदय व विवाह रेखा)',
        description: 'वैवाहिक सुख, प्रेम संबंध और भावनात्मक संतुष्टि का विश्लेषण।',
      },
      {
        icon: 'Brain',
        title: 'Head Line (मस्तिष्क रेखा)',
        description: 'मानसिक क्षमता, निर्णय लेने की शक्ति, तनाव और बौद्धिक दिशा।',
      },
      {
        icon: 'Activity',
        title: 'Life Line & Vitality (जीवन रेखा)',
        description: 'स्वास्थ्य, जीवन शक्ति, दीर्घायु और विदेश यात्रा के योग।',
      },
    ],
    whoShouldConsider: [
      'जन्म समय अथवा जन्म तिथि ज्ञात न हो और मार्गदर्शन चाहिए हो',
      'कुंडली के फलादेश का हथेली की रेखाओं से दोहरा सत्यापन करना चाहते हों',
      'हथेली पर बने विशेष चिह्नों (शंख, चक्र, पद्म) का अर्थ जानना चाहते हों',
    ],
    infoRequired: [
      'नाम व वर्तमान आयु',
      'दोनों हाथों की हथेलियों की साफ और स्पष्ट तस्वीरें (दिन के प्रकाश में ली गई)',
      'मुख्य प्रश्न जो आप पूछना चाहते हैं',
    ],
    relatedSlugs: ['personal-consultation', 'kundli-analysis', 'tarot-reading'],
    faqs: [
      {
        question: 'क्या हाथ की रेखाएं समय के साथ बदलती हैं?',
        answer:
          'हाँ, व्यक्ति के कर्म, सात्विक साधना और विचारों में परिवर्तन के साथ हथेली की सूक्ष्म रेखाएं और पर्वत 6 माह से 2 वर्ष के अंतराल में बदलते हैं।',
      },
    ],
    relatedBlogSlugs: ['understanding-12-houses-janam-kundli'],
    disclaimer:
      'हस्तरेखा परामर्श सामुद्रिक शास्त्र के शास्त्रीय नियमों पर आधारित है।',
  },

  // 23. Tarot Reading
  {
    slug: 'tarot-reading',
    number: '43',
    title: 'Tarot Card Reading Guidance (टैरो कार्ड परामर्श)',
    titleEn: 'Tarot Reading Guidance',
    category: 'OTHER',
    heroDescription:
      'तात्कालिक प्रश्नों, वर्तमान ऊर्जा और द्विविधायुक्त निर्णयों (Yes/No Choices) के लिए सहज और स्पष्ट टैरो कार्ड इंट्यूटिव गाइडेंस।',
    imageUrl: tarotReadingImg,
    imageAlt: 'Tarot card intuitive reading consultation Haridwar',
    aboutText:
      'टैरो कार्ड्स ब्रह्मांडीय ऊर्जा और व्यक्ति के अवचेतन मन का एक प्रतीकात्मक प्रतिबिंब हैं। जब कोई व्यक्ति किसी तात्कालिक असमंजस में हो—जैसे "क्या मुझे यह ऑफर स्वीकार करना चाहिए?", "सामने वाले व्यक्ति की वर्तमान मंशा क्या है?", या "अगले तीन महीनों में मेरी स्थिति क्या होगी?"—तब टैरो कार्ड स्प्रेड वर्तमान ऊर्जा को तुरंत स्पष्ट कर देता है। पंडित सरवन जी वैदिक अंतर्दृष्टि के साथ टैरो के मेजर और माइनर आर्काना कार्ड्स का संयोजन करके आपके मन के संशय को शांत करते हैं और सही निर्णय लेने में मार्गदर्शन प्रदान करते हैं।',
    aboutHighlights: [
      'तात्कालिक और विशिष्ट प्रश्नों के लिए त्वरित और स्पष्ट अंतर्दृष्टि',
      'रिश्तों, करियर और व्यक्तिगत निर्णयों में वर्तमान ऊर्जा का आकलन',
      'आगामी 3 से 6 महीनों की ऊर्जा का परिदृश्य और सचेत रहने के संकेत',
    ],
    topics: [
      {
        icon: 'Layers',
        title: 'Crossroad Decision Guidance',
        description: 'दो विकल्पों के बीच उलझे होने पर कौन सा मार्ग आपके हित में रहेगा।',
      },
      {
        icon: 'Heart',
        title: 'Partner Energy & Intentions',
        description: 'वर्तमान समय में पार्टनर की मानसिक स्थिति और रिश्ते की दिशा।',
      },
      {
        icon: 'Briefcase',
        title: 'Job Offer & Deal Verification',
        description: 'क्या किसी नई नौकरी, प्रोजेक्ट या साझेदारी में कदम रखना सुरक्षित है।',
      },
      {
        icon: 'Clock',
        title: '3-Month Energy Forecast',
        description: 'निकट भविष्य में आने वाले अवसरों और चुनौतियों के पूर्व संकेत।',
      },
    ],
    whoShouldConsider: [
      'जीवन के किसी मोड़ पर तुरंत स्पष्टता और दिशा चाहिए हो',
      'कुंडली न होने पर तात्कालिक निर्णय में असमंजस हो',
      'यह जानना चाहते हों कि वर्तमान परिस्थिति में कौन सी ऊर्जा काम कर रही है',
    ],
    infoRequired: [
      'नाम व वर्तमान आयु',
      '1 से 3 विशिष्ट और स्पष्ट प्रश्न (Specific Questions)',
    ],
    relatedSlugs: ['palm-reading', 'personal-consultation', 'love-relationship'],
    faqs: [
      {
        question: 'टैरो और वैदिक ज्योतिष में क्या अंतर है?',
        answer:
          'वैदिक ज्योतिष जीवन की दीर्घकालिक योजनाओं और दशाओं को बताता है, जबकि टैरो वर्तमान समय की ऊर्जा और तात्कालिक फैसलों के लिए सटीक मार्गदर्शन देता है।',
      },
    ],
    relatedBlogSlugs: ['understanding-12-houses-janam-kundli'],
    disclaimer:
      'टैरो रीडिंग तात्कालिक ऊर्जा और सहज ज्ञान पर आधारित मार्गदर्शन है।',
  },

  // 24. Gemstone Consultation (रत्न परामर्श)
  {
    slug: 'gemstone-consultation',
    number: '44',
    title: 'Gemstone Consultation (शास्त्रीय रत्न परामर्श एवं प्राण प्रतिष्ठा)',
    titleEn: 'Gemstone Consultation',
    category: 'OTHER',
    heroDescription:
      'आपकी जन्म कुंडली के अनुसार अनुकूल रत्न (माणिक्य, मोती, पुखराज, पन्ना, नीलम आदि), सही धातु, उंगली, धारण विधि और हरिद्वार गंगा तट पर प्राण प्रतिष्ठा।',
    imageUrl: gemstoneConsultImg,
    imageAlt: 'Vedic gemstone consultation and Pran Pratishtha Haridwar',
    aboutText:
      'रत्न केवल आभूषण नहीं बल्कि ग्रहों की सूक्ष्म ब्रह्मांडीय किरणों (Cosmic Rays) को ग्रहण कर शरीर में प्रवाहित करने वाले दिव्य ट्रांसमीटर हैं। गलत रत्न पहनना जीवन में भारी विपत्तियां ला सकता है, जबकि सही रत्न रंक को राजा बना सकता है। वैदिक ज्योतिष के अनुसार केवल लग्न, पंचम और नवम भाव (त्रिकोण भाव) के शुभ ग्रहों के ही रत्न धारण किए जाने चाहिए। मारक या बाधक ग्रहों का रत्न कभी नहीं पहनना चाहिए। पंडित सरवन जी (Ph.D. संस्कृत) शास्त्रों के नियमों के अनुसार आपकी कुंडली का परीक्षण कर सर्वथा सुरक्षित व फलदायी रत्न सुझाते हैं और हरिद्वार में गंगाजल से उसका वैदिक शुद्धिकरण व मंत्र-जाप कराते हैं।',
    aboutHighlights: [
      'कुंडली के योगकारक और अनुकूल ग्रहों के आधार पर सटीक रत्न चयन',
      'रत्न का भार (रत्ती/कैरेट), सही धातु (स्वर्ण/चांदी/पंचधातु) और उंगली का निर्धारण',
      'हरिद्वार गंगा तट पर अभिमंत्रित और प्राण-प्रतिष्ठित करने का शास्त्रीय विधान',
    ],
    topics: [
      {
        icon: 'Sparkles',
        title: 'Tri-Kon Gemstones (त्रिकोण रत्न)',
        description: 'भाग्य, बुद्धि और स्वास्थ्य को बल देने वाले प्राथमिक रत्नों की पहचान।',
      },
      {
        icon: 'ShieldAlert',
        title: 'Avoid Harmful Stones',
        description: 'मारक व नीच ग्रहों के रत्नों से बचना ताकि जीवन में कोई अनिष्ट न हो।',
      },
      {
        icon: 'Clock',
        title: 'Shubh Muhurat & Metal',
        description: 'रत्न को किस दिन, किस नक्षत्र और किस धातु में धारण करना चाहिए।',
      },
      {
        icon: 'Flame',
        title: 'Pran Pratishtha & Mantra Japa',
        description: '108 बार ग्रह बीज मंत्रों से अभिमंत्रित कर रत्न को चैतन्य करना।',
      },
    ],
    whoShouldConsider: [
      'कोई नया रत्न पहनने की सोच रहे हों और सही मार्गदर्शन चाहते हों',
      'पहले से पहने हुए रत्न से लाभ न हो रहा हो या उलटा असर महसूस हो रहा हो',
      'अपने करियर, व्यापार या स्वास्थ्य को चमकाने हेतु उपयुक्त रत्न जानना चाहते हों',
    ],
    infoRequired: [
      'नाम एवं संपूर्ण जन्म विवरण (DOB, Time, Place)',
      'यदि पहले से कोई रत्न पहन रखा हो तो उसका विवरण',
    ],
    relatedSlugs: ['grah-analysis', 'kundli-analysis', 'muhurat-consultation'],
    faqs: [
      {
        question: 'क्या राशि देखकर रत्न पहनना सही है?',
        answer:
          'कदापि नहीं। केवल नाम राशि या सूर्य राशि देखकर रत्न पहनना अत्यंत हानिकारक हो सकता है। रत्न हमेशा जन्म लग्न कुंडली के आधार पर ही धारण करना चाहिए।',
      },
    ],
    relatedBlogSlugs: ['gemstones-astrological-rules-wearing'],
    disclaimer:
      'रत्न ग्रह ऊर्जा को संकेंद्रित करते हैं। इन्हें धारण करने से पूर्व प्रामाणिक कुंडली विश्लेषण अनिवार्य है।',
  },

  // 25. Muhurat Consultation (शुभ मुहूर्त)
  {
    slug: 'muhurat-consultation',
    number: '45',
    title: 'Shubh Muhurat Consultation (शुभ मुहूर्त निर्धारण)',
    titleEn: 'Muhurat Consultation',
    category: 'OTHER',
    heroDescription:
      'विवाह, गृह प्रवेश, भूमि पूजन, नया व्यापार, वाहन क्रय और नामकरण हेतु पंचांग शुद्धि (तिथि, वार, नक्षत्र, योग, करण) आधारित सर्वश्रेष्ठ शुभ मुहूर्त।',
    imageUrl: muhuratConsultImg,
    imageAlt: 'Shubh Muhurat consultation Vedic Panchang Haridwar',
    aboutText:
      'काल ही सब कुछ है। किसी भी शुभ कार्य को यदि प्रकृति और ग्रहों के अनुकूल समय पर आरंभ किया जाए, तो उसमें आने वाली बाधाएं स्वतः समाप्त हो जाती हैं। वैदिक ज्योतिष में मुहूर्त चिंतामणि और निर्णय सिंधु ग्रंथों के आधार पर पंचांग के पांचों अंगों—तिथि, वार, नक्षत्र, योग और करण का शोधन किया जाता है। साथ ही भद्रा, राहुकाल और जातक के चंद्र बल का परीक्षण अनिवार्य होता है। पंडित सरवन जी विवाह, गृह प्रवेश (Griha Pravesh), नया प्रतिष्ठान, वाहन क्रय और शल्य चिकित्सा (Surgery) के लिए सर्वाधिक कल्याणकारी लग्न व चौघड़िया मुहूर्त निर्धारित करते हैं।',
    aboutHighlights: [
      'विवाह, गृह प्रवेश और मुंडन के लिए त्रिबल शुद्ध शुभ मुहूर्त',
      'दुकान, फैक्ट्री, शोरूम और कंपनी उद्घाटन हेतु स्थिर लग्न मुहूर्त',
      'भद्रा, राहुकाल, यमगंड और अशुभ योगों का पूर्ण परिहार',
    ],
    topics: [
      {
        icon: 'Calendar',
        title: 'Marriage & Engagement Muhurat',
        description: 'वर-वधु के चंद्र बल और गुरु-शुक्र के अस्त काल से रहित पवित्र विवाह लग्न।',
      },
      {
        icon: 'Home',
        title: 'Griha Pravesh & Bhumi Pujan',
        description: 'नए घर में प्रवेश, वास्तु शांति और नींव पूजन का अत्यंत शुभ समय।',
      },
      {
        icon: 'Briefcase',
        title: 'Business Launch & Contract Signing',
        description: 'नया व्यापार शुरू करने और महत्वपूर्ण अनुबंधों पर हस्ताक्षर का मुहूर्त।',
      },
      {
        icon: 'Truck',
        title: 'Vehicle & Property Purchase',
        description: 'नया वाहन, सोना या संपत्ति खरीदने के लिए अमृत व शुभ चौघड़िया।',
      },
    ],
    whoShouldConsider: [
      'घर का निर्माण, गृह प्रवेश या विवाह की तिथि तय करने वाले हों',
      'नया व्यापार, दुकान या स्टार्टअप शुरू करने की योजना बना रहे हों',
      'महत्वपूर्ण कार्य बिना किसी विघ्न के संपन्न करना चाहते हों',
    ],
    infoRequired: [
      'कार्य का प्रकार (Type of Occasion)',
      'मुख्य व्यक्ति/दंपति के नाम व जन्म विवरण',
      'संभावित समयावधि या महीना (Preferred Month/Range)',
    ],
    relatedSlugs: ['marriage-timing', 'new-business-guidance', 'gemstone-consultation'],
    faqs: [
      {
        question: 'यदि सुझाई गई तिथि पर कोई सुविधा न हो तो क्या विकल्प मिलता है?',
        answer:
          'पंडित जी हमेशा 2 से 3 श्रेष्ठ वैकल्पिक मुहूर्त प्रदान करते हैं ताकि आप अपनी सुविधा और व्यवस्था के अनुसार चयन कर सकें।',
      },
    ],
    relatedBlogSlugs: ['gemstones-astrological-rules-wearing', 'kundli-matching-36-gunas-manglik-truth'],
    disclaimer:
      'शुभ मुहूर्त पंचांग के शास्त्रीय नियमों और व्यक्तिगत ग्रह अनुकूलता पर आधारित है।',
  },
];
