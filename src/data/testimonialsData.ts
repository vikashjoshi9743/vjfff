export type TestimonialRegion = 'India' | 'Punjab' | 'NRI';

export interface TestimonialItem {
  id: string;
  name: string;
  nameEn: string;
  namePa: string;
  location: string;
  locationEn: string;
  locationPa: string;
  region: TestimonialRegion;
  service: string;
  serviceSlug?: string;
  rating: number;
  date: string;
  dateEn: string;
  datePa: string;
  quote: string;
  quoteEn: string;
  quotePa: string;
  verified: boolean;
  highlight: string;
  highlightEn: string;
  highlightPa: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-pb-1',
    name: 'ਹਰਪ੍ਰੀਤ ਸਿੰਘ ਗਿੱਲ',
    nameEn: 'Harpreet Singh Gill',
    namePa: 'ਹਰਪ੍ਰੀਤ ਸਿੰਘ ਗਿੱਲ',
    location: 'लुधियाना, पंजाब',
    locationEn: 'Ludhiana, Punjab',
    locationPa: 'ਲੁਧਿਆਣਾ, ਪੰਜਾਬ',
    region: 'Punjab',
    service: 'Kundli Milan & Marriage Match',
    serviceSlug: 'marriage-match',
    rating: 5,
    date: 'नवंबर 2026',
    dateEn: 'November 2026',
    datePa: 'ਨਵੰਬਰ 2026',
    highlight: 'पंजाबी में सहज बातचीत और मांगलिक दोष का शांत समाधान',
    highlightEn: 'Calm Punjabi consultation & practical Manglik guidance',
    highlightPa: 'ਪੰਜਾਬੀ ਵਿੱਚ ਸਹਿਜ ਗੱਲਬਾਤ ਤੇ ਮਾਂਗਲਿਕ ਦੋਸ਼ ਦਾ ਸ਼ਾਂਤ ਹੱਲ',
    quote:
      'शादी से पहले कुंडली में मांगलिक स्थिति को लेकर परिवार में काफी चिंता थी। पंडित सरवन जी ने WhatsApp कॉल पर बहुत आराम से पंजाबी और हिंदी में सारी बात समझाई। बिना किसी डराने या महंगे उपाय के सरल समाधान बताया। अब दोनों परिवार पूरी तरह निश्चिंत हैं।',
    quoteEn:
      'Our families were deeply worried about Manglik Dosha before fixing the wedding. Pandit Sarwan Ji explained everything calmly on WhatsApp call with zero fear-mongering or expensive rituals. Both families now feel completely at peace.',
    quotePa:
      'ਵਿਆਹ ਤੋਂ ਪਹਿਲਾਂ ਕੁੰਡਲੀ ਵਿੱਚ ਮਾਂਗਲਿਕ ਸਥਿਤੀ ਕਰਕੇ ਪਰਿਵਾਰ ਕਾਫ਼ੀ ਚਿੰਤਤ ਸੀ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਨੇ WhatsApp ਕਾਲ ਤੇ ਬੜੇ ਪਿਆਰ ਨਾਲ ਪੰਜਾਬੀ ਵਿੱਚ ਸਾਰੀ ਗੱਲ ਸਮਝਾਈ। ਬਿਨਾਂ ਡਰ ਜਾਂ ਮਹਿੰਗੇ ਉਪਾਵਾਂ ਦੇ ਸੌਖਾ ਹੱਲ ਦੱਸਿਆ। ਹੁਣ ਦੋਵੇਂ ਪਰਿਵਾਰ ਪੂਰੀ ਤਰ੍ਹਾਂ ਖੁਸ਼ ਹਨ।',
    verified: true,
  },
  {
    id: 'test-pb-2',
    name: 'ਸਿਮਰਨਜੀਤ ਕੌਰ',
    nameEn: 'Simranjeet Kaur',
    namePa: 'ਸਿਮਰਨਜੀਤ ਕੌਰ',
    location: 'अमृतसर, पंजाब',
    locationEn: 'Amritsar, Punjab',
    locationPa: 'ਅੰਮ੍ਰਿਤਸਰ, ਪੰਜਾਬ',
    region: 'Punjab',
    service: 'Foreign Education & Visa Relocation',
    serviceSlug: 'foreign-education',
    rating: 5,
    date: 'अक्टूबर 2026',
    dateEn: 'October 2026',
    datePa: 'ਅਕਤੂਬਰ 2026',
    highlight: 'कनाडा स्टडी वीज़ा में लगातार देरी के बाद सही समय की पहचान',
    highlightEn: 'Clear timing guidance after repeated Canada visa delays',
    highlightPa: 'ਕੈਨੇਡਾ ਸਟੱਡੀ ਵੀਜ਼ਾ ਦੀ ਦੇਰੀ ਤੋਂ ਬਾਅਦ ਸਹੀ ਸਮੇਂ ਦੀ ਪਛਾਣ',
    quote:
      'मेरी कनाडा फाइल दो बार अटक चुकी थी और मन बहुत निराश था। पंडित जी ने नवम व द्वादश भाव की दशा देखकर सही महीना बताया जब दोबारा आवेदन करना चाहिए। उनके बताए सात्विक उपायों से आत्मविश्वास बना रहा और तीसरी बार वीज़ा स्वीकृत हो गया।',
    quoteEn:
      'My Canada study file was delayed twice and I felt discouraged. Pandit Ji examined my 9th and 12th house Dasha and advised the exact window to reapply. His calm remedies kept me confident and my visa was approved on the next try.',
    quotePa:
      'ਮੇਰੀ ਕੈਨੇਡਾ ਸਟੱਡੀ ਫਾਈਲ ਦੋ ਵਾਰ ਰੁਕ ਚੁੱਕੀ ਸੀ ਤੇ ਮਨ ਬਹੁਤ ਨਿਰਾਸ਼ ਸੀ। ਪੰਡਿਤ ਜੀ ਨੇ 9ਵੇਂ ਤੇ 12ਵੇਂ ਭਾਵ ਦੀ ਦਸ਼ਾ ਵੇਖ ਕੇ ਦੁਬਾਰਾ ਅਪਲਾਈ ਕਰਨ ਦਾ ਸਹੀ ਸਮਾਂ ਦੱਸਿਆ। ਉਨ੍ਹਾਂ ਦੇ ਸਾਤਵਿਕ ਉਪਾਵਾਂ ਨਾਲ ਹੌਂਸਲਾ ਬਣਿਆ ਰਿਹਾ ਅਤੇ ਵੀਜ਼ਾ ਮਨਜ਼ੂਰ ਹੋ ਗਿਆ।',
    verified: true,
  },
  {
    id: 'test-pb-3',
    name: 'ਗੁਰਪ੍ਰੀਤ ਸ਼ਰਮਾ',
    nameEn: 'Gurpreet Sharma',
    namePa: 'ਗੁਰਪ੍ਰੀਤ ਸ਼ਰਮਾ',
    location: 'चंडीगढ़, पंजाब',
    locationEn: 'Chandigarh, Punjab',
    locationPa: 'ਚੰਡੀਗੜ੍ਹ, ਪੰਜਾਬ',
    region: 'Punjab',
    service: 'Janam Kundli & Career Guidance',
    serviceSlug: 'career',
    rating: 5,
    date: 'सितंबर 2026',
    dateEn: 'September 2026',
    datePa: 'ਸਤੰਬਰ 2026',
    highlight: 'नौकरी बदलने और प्रमोशन को लेकर स्पष्ट दिशा',
    highlightEn: 'Clear direction on job switch and promotion',
    highlightPa: 'ਨੌਕਰੀ ਬਦਲਣ ਤੇ ਤਰੱਕੀ ਬਾਰੇ ਸਪਸ਼ਟ ਦਿਸ਼ਾ',
    quote:
      'मैं पिछले एक साल से नौकरी बदलने को लेकर असमंजस में था। पंडित सरवन जी ने दशा चक्र देखकर बताया कि जल्दबाजी न करें और कुछ माह बाद अवसर मिलेगा। बिल्कुल वैसा ही हुआ और मुझे बेहतर पद और सैलरी मिली।',
    quoteEn:
      'I felt confused about switching jobs for over a year. Pandit Sarwan Ji studied my Dasha cycle and advised patience until a stronger window arrived. That guidance proved accurate and I moved into a much better role.',
    quotePa:
      'ਮੈਂ ਪਿਛਲੇ ਇੱਕ ਸਾਲ ਤੋਂ ਨੌਕਰੀ ਬਦਲਣ ਬਾਰੇ ਉਲਝਣ ਵਿੱਚ ਸੀ। ਪੰਡਿਤ ਜੀ ਨੇ ਦਸ਼ਾ ਵੇਖ ਕੇ ਸਲਾਹ ਦਿੱਤੀ ਕਿ ਕਾਹਲੀ ਨਾ ਕਰਾਂ ਅਤੇ ਕੁਝ ਮਹੀਨਿਆਂ ਬਾਅਦ ਵਧੀਆ ਮੌਕਾ ਮਿਲੇਗਾ। ਬਿਲਕੁਲ ਉਵੇਂ ਹੀ ਹੋਇਆ ਤੇ ਮੈਨੂੰ ਵਧੀਆ ਨੌਕਰੀ ਮਿਲੀ।',
    verified: true,
  },
  {
    id: 'test-nri-1',
    name: 'ਅਮਨਦੀਪ ਤੇ ਨੇਹਾ ਅਰੋੜਾ',
    nameEn: 'Amandeep & Neha Arora',
    namePa: 'ਅਮਨਦੀਪ ਤੇ ਨੇਹਾ ਅਰੋੜਾ',
    location: 'Brampton, Canada',
    locationEn: 'Brampton, Canada',
    locationPa: 'ਬ੍ਰੈਂਪਟਨ, ਕੈਨੇਡਾ',
    region: 'NRI',
    service: 'Love & Relationship Guidance',
    serviceSlug: 'love-relationship',
    rating: 5,
    date: 'नवंबर 2026',
    dateEn: 'November 2026',
    datePa: 'ਨਵੰਬਰ 2026',
    highlight: 'विदेश से WhatsApp कॉल पर परिवार की सहमति और शांति',
    highlightEn: 'Family harmony & approval via WhatsApp call from Canada',
    highlightPa: 'ਕੈਨੇਡਾ ਤੋਂ WhatsApp ਕਾਲ ਤੇ ਪਰਿਵਾਰ ਦੀ ਸਹਿਮਤੀ ਤੇ ਸ਼ਾਂਤੀ',
    quote:
      'ब्रेम्पटन (कनाडा) से किसी भरोसेमंद पंडित जी से बात करना मुश्किल था। पंडित सरवन जी ने IST समय के अनुसार सुविधाजनक WhatsApp ऑडियो कॉल किया। कोई ISD खर्च नहीं लगा और उन्होंने दोनों कुंडलियों व रिश्तों के लिए बेहद सधी हुई सलाह दी।',
    quoteEn:
      'Finding a genuine Vedic astrologer from Brampton felt tough. Pandit Ji arranged a smooth WhatsApp audio call at a convenient IST slot with zero ISD cost. His honest guidance helped both families come together peacefully.',
    quotePa:
      'ਬ੍ਰੈਂਪਟਨ (ਕੈਨੇਡਾ) ਤੋਂ ਸੱਚੇ ਤੇ ਭਰੋਸੇਮੰਦ ਪੰਡਿਤ ਜੀ ਮਿਲਣਾ ਔਖਾ ਸੀ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਨੇ IST ਸਮੇਂ ਮੁਤਾਬਕ ਸੌਖੀ WhatsApp ਕਾਲ ਕੀਤੀ। ਬਿਨਾਂ ISD ਖਰਚ ਦੇ ਉਨ੍ਹਾਂ ਨੇ ਦੋਵਾਂ ਪਰਿਵਾਰਾਂ ਨੂੰ ਜੋੜਨ ਲਈ ਬਹੁਤ ਵਧੀਆ ਮਾਰਗਦਰਸ਼ਨ ਦਿੱਤਾ।',
    verified: true,
  },
  {
    id: 'test-nri-2',
    name: 'ਰਜਨੀਸ਼ ਮਲਹੋਤਰਾ',
    nameEn: 'Rajnish Malhotra',
    namePa: 'ਰਜਨੀਸ਼ ਮਲਹੋਤਰਾ',
    location: 'Melbourne, Australia',
    locationEn: 'Melbourne, Australia',
    locationPa: 'ਮੈਲਬਰਨ, ਆਸਟ੍ਰੇਲੀਆ',
    region: 'NRI',
    service: 'Business & Partnership Guidance',
    serviceSlug: 'business',
    rating: 5,
    date: 'अक्टूबर 2026',
    dateEn: 'October 2026',
    datePa: 'ਅਕਤੂਬਰ 2026',
    highlight: 'मेलबर्न में नया बिजनेस शुरू करने के लिए सटीक समय',
    highlightEn: 'Right timing advice for starting a business in Melbourne',
    highlightPa: 'ਮੈਲਬਰਨ ਵਿੱਚ ਨਵਾਂ ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਸਹੀ ਸਮਾਂ',
    quote:
      'ऑस्ट्रेलिया में नया काम शुरू करने से पहले मुझे निवेश को लेकर डर लग रहा था। पंडित जी ने ईमेल और WhatsApp वीडियो कॉल पर पूरी कुंडली समझाई। Remitly से भुगतान भी बहुत आसान रहा और उनकी व्यावहारिक सलाह बेहद काम आई।',
    quoteEn:
      'Before investing in a new venture in Australia, I wanted astrological clarity. Pandit Ji walked through my entire chart over WhatsApp video call. Payment via Remitly was simple and his practical timing advice gave me real clarity.',
    quotePa:
      'ਆਸਟ੍ਰੇਲੀਆ ਵਿੱਚ ਨਵਾਂ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਮੈਂ ਨਿਵੇਸ਼ ਨੂੰ ਲੈ ਕੇ ਚਿੰਤਤ ਸੀ। ਪੰਡਿਤ ਜੀ ਨੇ WhatsApp ਵੀਡੀਓ ਕਾਲ ਤੇ ਪੂਰੀ ਕੁੰਡਲੀ ਸਮਝਾਈ। Remitly ਰਾਹੀਂ ਭੁਗਤਾਨ ਵੀ ਆਸਾਨ ਸੀ ਤੇ ਉਨ੍ਹਾਂ ਦੀ ਸਲਾਹ ਬਹੁਤ ਕੰਮ ਆਈ।',
    verified: true,
  },
  {
    id: 'test-nri-3',
    name: 'ਕਵਿਤਾ ਤੇ ਦੀਪਕ ਨਈਅਰ',
    nameEn: 'Kavita & Deepak Nayyar',
    namePa: 'ਕਵਿਤਾ ਤੇ ਦੀਪਕ ਨਈਅਰ',
    location: 'Dubai, UAE',
    locationEn: 'Dubai, UAE',
    locationPa: 'ਦੁਬਈ, ਯੂ.ਏ.ਈ.',
    region: 'NRI',
    service: 'Home Vastu Consultation',
    serviceSlug: 'home-vastu',
    rating: 5,
    date: 'अगस्त 2026',
    dateEn: 'August 2026',
    datePa: 'ਅਗਸਤ 2026',
    highlight: 'दुबई अपार्टमेंट के लिए बिना तोड़-फोड़ आसान वास्तु उपाय',
    highlightEn: 'Non-demolition Vastu tips for our Dubai apartment',
    highlightPa: 'ਦੁਬਈ ਫਲੈਟ ਲਈ ਬਿਨਾਂ ਤੋੜ-ਭੰਨ ਦੇ ਸੌਖੇ ਵਾਸਤੂ ਉਪਾਅ',
    quote:
      'किराये के अपार्टमेंट में तोड़-फोड़ संभव नहीं थी। हमने घर का लेआउट WhatsApp पर भेजा और पंडित जी ने प्रकाश, दिशा व छोटे सकारात्मक बदलाव बताए। पूरे परिवार ने घर में शांति और सुकून महसूस किया।',
    quoteEn:
      'Since we live in a rented apartment in Dubai, structural changes were impossible. We shared our floor plan on WhatsApp and Pandit Ji suggested gentle lighting and placement adjustments that brought noticeable warmth and calm.',
    quotePa:
      'ਦੁਬਈ ਵਿੱਚ ਕਿਰਾਏ ਦੇ ਫਲੈਟ ਵਿੱਚ ਤੋੜ-ਭੰਨ ਸੰਭਵ ਨਹੀਂ ਸੀ। ਅਸੀਂ WhatsApp ਤੇ ਨਕਸ਼ਾ ਭੇਜਿਆ ਤੇ ਪੰਡਿਤ ਜੀ ਨੇ ਰੌਸ਼ਨੀ ਤੇ ਦਿਸ਼ਾ ਦੇ ਛੋਟੇ ਸੌਖੇ ਉਪਾਅ ਦੱਸੇ। ਘਰ ਵਿੱਚ ਬਹੁਤ ਸ਼ਾਂਤੀ ਮਹਿਸੂਸ ਹੋਈ।',
    verified: true,
  },
  {
    id: 'test-5',
    name: 'डॉ. अमित कुलकर्णी',
    nameEn: 'Dr. Amit Kulkarni',
    namePa: 'ਡਾ. ਅਮਿਤ ਕੁਲਕਰਨੀ',
    location: 'पुणे / London, UK',
    locationEn: 'Pune / London, UK',
    locationPa: 'ਪੁਣੇ / ਲੰਡਨ, ਯੂਕੇ',
    region: 'NRI',
    service: 'Foreign Education & Visa Relocation',
    serviceSlug: 'foreign-education',
    rating: 5,
    date: 'अप्रैल 2026',
    dateEn: 'April 2026',
    datePa: 'ਅਪ੍ਰੈਲ 2026',
    highlight: 'विदेश में उच्च शिक्षा और वीजा का सही समय',
    highlightEn: 'Right timing for UK fellowship & visa approval',
    highlightPa: 'ਵਿਦੇਸ਼ ਵਿੱਚ ਪੜ੍ਹਾਈ ਤੇ ਵੀਜ਼ਾ ਲਈ ਸਹੀ ਸਮਾਂ',
    quote:
      'यूके में फेलोशिप और वीजा प्रक्रिया में लगातार अड़चनें आ रही थीं। पंडित जी ने नवम और द्वादश भाव के ग्रह गोचर का विश्लेषण करके बताया कि किस महीने में पुनः आवेदन करना अनुकूल रहेगा। उनका मार्गदर्शन बिल्कुल सटीक निकला और मुझे बिना किसी बाधा के वीजा प्राप्त हो गया।',
    quoteEn:
      'My UK fellowship and visa kept running into obstacles. Pandit Ji studied my 9th and 12th house transits and suggested the most favourable month to reapply. His guidance proved accurate and my visa came through smoothly.',
    quotePa:
      'ਯੂਕੇ ਵਿੱਚ ਫੈਲੋਸ਼ਿਪ ਤੇ ਵੀਜ਼ਾ ਵਿੱਚ ਲਗਾਤਾਰ ਰੁਕਾਵਟਾਂ ਆ ਰਹੀਆਂ ਸਨ। ਪੰਡਿਤ ਜੀ ਨੇ 9ਵੇਂ ਤੇ 12ਵੇਂ ਭਾਵ ਦੇ ਗੋਚਰ ਵੇਖ ਕੇ ਮੁੜ ਅਪਲਾਈ ਕਰਨ ਦਾ ਸਹੀ ਮਹੀਨਾ ਦੱਸਿਆ। ਉਨ੍ਹਾਂ ਦਾ ਮਾਰਗਦਰਸ਼ਨ ਸਟੀਕ ਨਿਕਲਿਆ ਤੇ ਵੀਜ਼ਾ ਆਸਾਨੀ ਨਾਲ ਮਿਲ ਗਿਆ।',
    verified: true,
  },
  {
    id: 'test-1',
    name: 'राजेश शर्मा',
    nameEn: 'Rajesh Sharma',
    namePa: 'ਰਾਜੇਸ਼ ਸ਼ਰਮਾ',
    location: 'नई दिल्ली',
    locationEn: 'New Delhi, India',
    locationPa: 'ਨਵੀਂ ਦਿੱਲੀ',
    region: 'India',
    service: 'Janam Kundli & Career Guidance',
    serviceSlug: 'career',
    rating: 5,
    date: 'अगस्त 2026',
    dateEn: 'August 2026',
    datePa: 'ਅਗਸਤ 2026',
    highlight: 'सटीक मार्गदर्शन और मानसिक शांति',
    highlightEn: 'Accurate guidance and peace of mind',
    highlightPa: 'ਸਟੀਕ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਮਾਨਸਿਕ ਸ਼ਾਂਤੀ',
    quote:
      'करियर में पिछले दो वर्षों से ठहराव और असमंजस था। पंडित सरवन जी ने मेरी जन्म कुंडली में दशम भाव और शनि की ढैया का जो विश्लेषण किया, उससे मुझे सही दिशा मिली। उनके द्वारा बताए गए सात्विक उपायों से मन में आत्मविश्वास लौटा। सबसे अच्छी बात यह रही कि उन्होंने कोई अंधविश्वास या अनावश्यक डरावनी बातें नहीं कीं।',
    quoteEn:
      'My career felt stuck for two years. Pandit Sarwan Ji explained my 10th house and Shani Dhaiyya calmly without any fear or superstition. His sattvic remedies restored my confidence and gave me clear direction.',
    quotePa:
      'ਕਰੀਅਰ ਵਿੱਚ ਦੋ ਸਾਲਾਂ ਤੋਂ ਰੁਕਾਵਟ ਸੀ। ਪੰਡਿਤ ਸਰਵਨ ਜੀ ਨੇ ਬਿਨਾਂ ਕਿਸੇ ਡਰ ਜਾਂ ਵਹਿਮ ਦੇ ਮੇਰੇ ਦਸਵੇਂ ਭਾਵ ਅਤੇ ਸ਼ਨੀ ਢੱਈਆ ਬਾਰੇ ਸਹੀ ਸਮਝਾਇਆ। ਉਨ੍ਹਾਂ ਦੇ ਸਾਤਵਿਕ ਉਪਾਵਾਂ ਨਾਲ ਮੇਰਾ ਆਤਮਵਿਸ਼ਵਾਸ ਵਾਪਸ ਆਇਆ।',
    verified: true,
  },
  {
    id: 'test-2',
    name: 'पूजा एवं राहुल गुप्ता',
    nameEn: 'Pooja & Rahul Gupta',
    namePa: 'ਪੂਜਾ ਅਤੇ ਰਾਹੁਲ ਗੁਪਤਾ',
    location: 'जयपुर, राजस्थान',
    locationEn: 'Jaipur, Rajasthan',
    locationPa: 'ਜੈਪੁਰ, ਰਾਜਸਥਾਨ',
    region: 'India',
    service: 'Kundli Milan & Marriage Match',
    serviceSlug: 'marriage-match',
    rating: 5,
    date: 'जुलाई 2026',
    dateEn: 'July 2026',
    datePa: 'ਜੁਲਾਈ 2026',
    highlight: 'अष्टकूट और मांगलिक विचार का शास्त्रीय समाधान',
    highlightEn: 'Classical Ashtakoot & Manglik clarity',
    highlightPa: 'ਅਸ਼ਟਕੂਟ ਤੇ ਮਾਂਗਲਿਕ ਵਿਚਾਰ ਦਾ ਸ਼ਾਸਤਰੀ ਹੱਲ',
    quote:
      'विवाह से पहले हम दोनों की कुंडली में नाड़ी और मांगलिक स्थिति को लेकर परिवार में काफी चिंता थी। पंडित जी ने दोनों कुंडलियों का गहन अध्ययन किया और शास्त्रों में बताए गए परिहार स्पष्ट किए। आज हमारा दांपत्य जीवन अत्यंत सुखमय है। हरिद्वार जाकर उनका आशीर्वाद भी लिया।',
    quoteEn:
      'Before our wedding, our families worried about Nadi and Manglik matching. Pandit Ji examined both charts carefully and explained classical cancellations clearly. We are happily married and even visited Haridwar for his blessings.',
    quotePa:
      'ਵਿਆਹ ਤੋਂ ਪਹਿਲਾਂ ਸਾਡੀ ਕੁੰਡਲੀ ਵਿੱਚ ਨਾੜੀ ਤੇ ਮਾਂਗਲਿਕ ਸਥਿਤੀ ਨੂੰ ਲੈ ਕੇ ਪਰਿਵਾਰ ਚਿੰਤਤ ਸੀ। ਪੰਡਿਤ ਜੀ ਨੇ ਦੋਵੇਂ ਕੁੰਡਲੀਆਂ ਡੂੰਘਾਈ ਨਾਲ ਵੇਖ ਕੇ ਸ਼ਾਸਤਰੀ ਹੱਲ ਸਮਝਾਇਆ। ਅੱਜ ਸਾਡਾ ਜੀਵਨ ਬਹੁਤ ਖੁਸ਼ਹਾਲ ਹੈ।',
    verified: true,
  },
  {
    id: 'test-3',
    name: 'विक्रम सिंघानिया',
    nameEn: 'Vikram Singhania',
    namePa: 'ਵਿਕਰਮ ਸਿੰਘਾਨੀਆ',
    location: 'मुंबई, महाराष्ट्र',
    locationEn: 'Mumbai, Maharashtra',
    locationPa: 'ਮੁੰਬਈ, ਮਹਾਰਾਸ਼ਟਰ',
    region: 'India',
    service: 'Business & Partnership Guidance',
    serviceSlug: 'business',
    rating: 5,
    date: 'जून 2026',
    dateEn: 'June 2026',
    datePa: 'ਜੂਨ 2026',
    highlight: 'नए व्यापार और साझेदारी में समय का सही चयन',
    highlightEn: 'Smart timing for startup & business partnership',
    highlightPa: 'ਨਵੇਂ ਵਪਾਰ ਤੇ ਸਾਂਝੇਦਾਰੀ ਲਈ ਸਹੀ ਸਮਾਂ',
    quote:
      'नए स्टार्टअप में पार्टनरशिप करने को लेकर दुविधा में था। पंडित जी ने दोनों पार्टनर्स के सप्तम भाव और लाभ भाव का तालमेल देखा। उन्होंने जिस समयावधि में अनुबंध करने की सलाह दी, वह व्यापारिक दृष्टिकोण से बहुत फलदायी साबित हुई। उनका 30 वर्षों का अनुभव उनकी बातों में साफ झलकता है।',
    quoteEn:
      'I hesitated before entering a startup partnership. Pandit Ji analysed the 7th and 11th houses of both charts and suggested a favourable window to sign the agreement. His 30+ years of wisdom showed clearly in every answer.',
    quotePa:
      'ਨਵੇਂ ਸਟਾਰਟਅਪ ਵਿੱਚ ਪਾਰਟਨਰਸ਼ਿਪ ਬਾਰੇ ਉਲਝਣ ਸੀ। ਪੰਡਿਤ ਜੀ ਨੇ ਦੋਵਾਂ ਸਾਥੀਆਂ ਦੀ ਕੁੰਡਲੀ ਦਾ ਤਾਲਮੇਲ ਵੇਖ ਕੇ ਸਹੀ ਸਮਾਂ ਦੱਸਿਆ ਜੋ ਵਪਾਰ ਲਈ ਬਹੁਤ ਲਾਭਦਾਇਕ ਰਿਹਾ।',
    verified: true,
  },
  {
    id: 'test-4',
    name: 'अनीता वर्मा',
    nameEn: 'Anita Verma',
    namePa: 'ਅਨੀਤਾ ਵਰਮਾ',
    location: 'लखनऊ, उत्तर प्रदेश',
    locationEn: 'Lucknow, Uttar Pradesh',
    locationPa: 'ਲਖਨਊ, ਉੱਤਰ ਪ੍ਰਦੇਸ਼',
    region: 'India',
    service: 'Home Vastu Consultation',
    serviceSlug: 'home-vastu',
    rating: 5,
    date: 'मई 2026',
    dateEn: 'May 2026',
    datePa: 'ਮਈ 2026',
    highlight: 'बिना तोड़-फोड़ के प्रभावी वास्तु उपाय',
    highlightEn: 'Simple non-demolition home Vastu changes',
    highlightPa: 'ਬਿਨਾਂ ਤੋੜ-ਭੰਨ ਦੇ ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਵਾਸਤੂ ਉਪਾਅ',
    quote:
      'नए घर में प्रवेश के बाद से ही परिवार में अकारण क्लेश और स्वास्थ्य समस्याएं बढ़ रही थीं। पंडित जी ने हमारे घर के नक्शे का अध्ययन करके ईशान कोण और आग्नेय कोण में बिना किसी तोड़-फोड़ के बहुत सरल रंग, प्रकाश और दिशा आधारित उपाय बताए। कुछ ही हफ्तों में घर की ऊर्जा में सकारात्मक बदलाव महसूस हुआ।',
    quoteEn:
      'After moving into a new home, frequent stress crept in. Pandit Ji reviewed our floor plan and gave gentle colour, lighting, and directional tips without demolition. Within weeks, our home felt far calmer.',
    quotePa:
      'ਨਵੇਂ ਘਰ ਆਉਣ ਤੋਂ ਬਾਅਦ ਬਿਨਾਂ ਵਜ੍ਹਾ ਤਣਾਅ ਵਧ ਰਿਹਾ ਸੀ। ਪੰਡਿਤ ਜੀ ਨੇ ਨਕਸ਼ਾ ਵੇਖ ਕੇ ਬਿਨਾਂ ਤੋੜ-ਭੰਨ ਦੇ ਸੌਖੇ ਰੰਗ, ਰੌਸ਼ਨੀ ਤੇ ਦਿਸ਼ਾ ਦੇ ਉਪਾਅ ਦੱਸੇ। ਕੁਝ ਹਫ਼ਤਿਆਂ ਵਿੱਚ ਹੀ ਘਰ ਦਾ ਮਾਹੌਲ ਸ਼ਾਂਤ ਹੋ ਗਿਆ।',
    verified: true,
  },
  {
    id: 'test-6',
    name: 'सुनीता देसाई',
    nameEn: 'Sunita Desai',
    namePa: 'ਸੁਨੀਤਾ ਦੇਸਾਈ',
    location: 'अहमदाबाद, गुजरात',
    locationEn: 'Ahmedabad, Gujarat',
    locationPa: 'ਅਹਿਮਦਾਬਾਦ, ਗੁਜਰਾਤ',
    region: 'India',
    service: 'Love & Relationship Guidance',
    serviceSlug: 'love-relationship',
    rating: 5,
    date: 'मार्च 2026',
    dateEn: 'March 2026',
    datePa: 'ਮਾਰਚ 2026',
    highlight: 'पारिवारिक संवाद और भावनात्मक स्पष्टता',
    highlightEn: 'Emotional clarity & healthier relationship talks',
    highlightPa: 'ਪਰਿਵਾਰਕ ਗੱਲਬਾਤ ਤੇ ਭਾਵਨਾਤਮਕ ਸਪਸ਼ਟਤਾ',
    quote:
      'रिश्ते में लंबे समय से संवादहीनता और गलतफहमियां चल रही थीं। पंडित जी से WhatsApp पर फोन कंसल्टेशन लिया। उन्होंने बहुत धैर्य से बात सुनी और दोनों के स्वभाव व चंद्र राशि के आधार पर बातचीत सुधारने के व्यावहारिक सुझाव दिए। उनकी सलाह ने हमारे रिश्ते को नई समझ दी।',
    quoteEn:
      'Silence and misunderstandings strained our relationship for months. Pandit Ji listened patiently on WhatsApp call and offered practical advice based on both Moon signs. It gave us renewed understanding.',
    quotePa:
      'ਰਿਸ਼ਤੇ ਵਿੱਚ ਲੰਬੇ ਸਮੇਂ ਤੋਂ ਗਲਤਫਹਿਮੀਆਂ ਚੱਲ ਰਹੀਆਂ ਸਨ। ਪੰਡਿਤ ਜੀ ਨੇ WhatsApp ਕਾਲ ਤੇ ਬੜੇ ਸਬਰ ਨਾਲ ਸੁਣਿਆ ਤੇ ਚੰਦਰ ਰਾਸ਼ੀ ਮੁਤਾਬਕ ਸੌਖੀ ਸਲਾਹ ਦਿੱਤੀ।',
    verified: true,
  },
];
