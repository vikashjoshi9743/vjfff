import { SERVICE_DETAILS_MAP } from '../data/serviceDetailsData';
import { BLOG_POSTS_MAP } from '../data/blogData';

export interface SEOMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  structuredData?: Record<string, any> | Array<Record<string, any>>;
}

export const BASE_URL = 'https://loveastroguide.com';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/images/og-image.jpg`;

export const STATIC_ROUTE_METADATA: Record<string, SEOMeta> = {
  home: {
    title: 'Love Astro Guide | Vedic Astrologer Haridwar & India',
    description:
      'Consult Pandit Sarwan Ji (Haridwar, 30+ Yrs Exp, PhD Sanskrit) for Love Marriage, Kundli Matching, Career, Business & Vastu. Call: +91 7986877465.',
    canonicalUrl: `${BASE_URL}/`,
    keywords:
      'Best Astrologer in India, Famous Astrologer in Haridwar, Love Problem Solution Astrologer, Love Marriage Specialist Astrologer, Best Vedic Astrologer, Kundli Analysis Online, Kundli Matching for Marriage, Janam Kundli, Shani Sade Sati Remedies, Manglik Dosh Nivaran, Pandit Sarwan Ji, Career Astrology, Vastu Consultant Haridwar, सर्वश्रेष्ठ ज्योतिषी, हरिद्वार के प्रसिद्ध ज्योतिषी, प्रेम विवाह समस्या समाधान, कुंडली मिलान, पंडित सरवन जी',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How are consultation fees and available timings shared?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We do not publish invented fees or automated calendar slots. Consultation fees and availability will be shared after your enquiry is reviewed.',
          },
        },
        {
          '@type': 'Question',
          name: 'What if I do not know my exact time of birth?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can select "I do not know my exact birth time" in the enquiry form. Pandit Ji can guide you using an approximate window or Prashna Kundli.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens after I submit the Birth Details Enquiry Form?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Your details are formatted locally into a clean, structured WhatsApp enquiry preview. You review the message and click "Send on WhatsApp" yourself — no hidden forms or fake submissions.',
          },
        },
        {
          '@type': 'Question',
          name: 'How is my personal and birth data protected?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Your name, contact details, birth chart data, and questions are never sold or shared with third parties and are used exclusively for your consultation.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which languages can I consult in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Consultations are available comfortably in English, Hindi, and Punjabi via phone or WhatsApp call.',
          },
        },
      ],
    },
  },
  about: {
    title: 'About Pandit Sarwan Ji | Vedic Astrologer in Haridwar',
    description:
      'Meet Pandit Sarwan Ji, traditional Vedic astrologer (PhD Sanskrit, 30+ yrs exp) in Haridwar offering personal guidance across India and abroad.',
    canonicalUrl: `${BASE_URL}/about`,
    keywords:
      'About Pandit Sarwan Ji, Best Astrologer in Haridwar, Famous Vedic Astrologer India, PhD in Sanskrit Astrologer, Haridwar Peeth Lineage, Pandit Sarwan Ji Contact, 30 Years Experience Astrologer, पंडित सरवन जी परिचय, हरिद्वार ज्योतिषी',
    ogImage: `${BASE_URL}/images/pandit-sarwan-ji.jpg`,
    ogType: 'website',
    noindex: false,
  },
  services: {
    title: 'Vedic Astrology Services | Love, Career & Vastu',
    description:
      'Explore 40+ Vedic astrology consultations for love, intercaste marriage, career, business, Kundli, numerology, and Vastu by Pandit Sarwan Ji.',
    canonicalUrl: `${BASE_URL}/services`,
    keywords:
      'Astrology Services, Love Problem Solution, Kundli Consultation, Marriage Astrology, Career Guidance, Vastu Consultation, Janam Kundli Analysis, Business Astrology, ज्योतिषीय सेवाएं, कुंडली मिलान, वास्तु परामर्श',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
  },
  kundli: {
    title: 'Janam Kundli Analysis & 36 Guna Milan | Pandit Sarwan Ji',
    description:
      'Get accurate Janam Kundli analysis, Lagna reading, Manglik & Kaal Sarp Dosh remedies, and 36 Guna marriage matching by Pandit Sarwan Ji.',
    canonicalUrl: `${BASE_URL}/kundli`,
    keywords:
      'Online Janam Kundli, Kundli Matching for Marriage, 36 Guna Milan by Date of Birth, Lagna Chart Reading, Grah Dosh Nivaran, Manglik Dosh Shanti, Shani Sade Sati, Kaal Sarp Dosh Haridwar, जन्म कुंडली, कुंडली मिलान, गुण मिलान',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
  },
  rashifal: {
    title: 'Vedic Rashifal 2026 | 12 Zodiac Signs | Pandit Sarwan Ji',
    description:
      'Read Vedic Rashifal 2026 predictions for all 12 Rashis (Mesh to Meen) with ruling planets, lucky remedies, and guidance by Pandit Sarwan Ji.',
    canonicalUrl: `${BASE_URL}/rashifal`,
    keywords:
      'Rashifal 2026, Vedic Horoscope, 12 Rashis, Daily Rashifal, Monthly Horoscope, Zodiac Signs Astrology, आज का राशिफल, मेष, वृषभ, मिथुन, कर्क, सिंह, कन्या, तुला, वृश्चिक, धनु, मकर, कुंभ, मीन, ग्रह गोचर',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
  },
  consultation: {
    title: 'Book Online Astrology Consultation | Pandit Sarwan Ji',
    description:
      'Book a confidential Vedic astrology consultation with Pandit Sarwan Ji on Phone/WhatsApp for love, marriage, career, and family guidance.',
    canonicalUrl: `${BASE_URL}/consultation`,
    keywords:
      'Book Astrology Consultation, Online Astrologer Consultation, Talk to Astrologer Online, Pandit Sarwan Ji Appointment, Kundli Consultation Online, ज्योतिष परामर्श बुकिंग, ऑनलाइन ज्योतिषी सलाह',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
  },
  contact: {
    title: 'Contact Pandit Sarwan Ji | Haridwar Phone & WhatsApp',
    description:
      'Contact Pandit Sarwan Ji for online & Haridwar astrology consultation. Call/WhatsApp: +91 7986877465 or email panditsarwan.11@gmail.com.',
    canonicalUrl: `${BASE_URL}/contact`,
    keywords:
      'Contact Pandit Sarwan Ji, Astrologer Haridwar Phone Number, WhatsApp Astrology Consultation, Haridwar Astrologer Address, Love Astro Guide Contact, ज्योतिषी फोन नंबर, पंडित सरवन जी संपर्क',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
  },
  blog: {
    title: 'Vedic Astrology Blog & Remedies | Love Astro Guide',
    description:
      'Read authentic articles on Vedic astrology, love marriage remedies, Kundli houses, numerology, and Vastu Shastra by Pandit Sarwan Ji.',
    canonicalUrl: `${BASE_URL}/blog`,
    keywords:
      'Astrology Blog, Vedic Astrology Articles, Kundli Guide, Vastu Tips, Love Marriage Solution Remedies, Shani Sade Sati Shanti, नवग्रह शांति, ज्योतिष ज्ञान, वास्तु टिप्स ब्लॉग',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
  },
  testimonials: {
    title: 'Client Reviews & Experiences | Pandit Sarwan Ji Haridwar',
    description:
      'Read client reviews and real experiences from people across India and abroad who consulted Pandit Sarwan Ji for Vedic astrology guidance.',
    canonicalUrl: `${BASE_URL}/testimonials`,
    keywords:
      'Pandit Sarwan Ji Reviews, Love Astro Guide Testimonials, Genuine Astrologer Feedback, Real Client Experiences Haridwar, Astrologer Rating, जातक समीक्षाएं, ज्योतिष अनुभव',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    noindex: false,
  },
  privacy: {
    title: 'Privacy Policy & Confidentiality | Love Astro Guide',
    description:
      'Privacy policy, data protection, and strict confidentiality terms for personal astrology consultations on Love Astro Guide by Pandit Sarwan Ji.',
    canonicalUrl: `${BASE_URL}/privacy`,
    ogType: 'website',
    noindex: false,
  },
  terms: {
    title: 'Terms of Service & Guidelines | Love Astro Guide',
    description:
      'Terms of service, guidelines, and legal disclaimer for Vedic astrology guidance with Pandit Sarwan Ji on Love Astro Guide.',
    canonicalUrl: `${BASE_URL}/terms`,
    ogType: 'website',
    noindex: false,
  },
  'consultation-success': {
    title: 'Consultation Confirmation | Love Astro Guide',
    description:
      'आपकी consultation request प्राप्त हो चुकी है। Love Astro Guide की ओर से पंडित सरवन जी द्वारा शीघ्र संपर्क किया जाएगा।',
    canonicalUrl: `${BASE_URL}/consultation-success`,
    noindex: true,
  },
  'not-found': {
    title: 'Page Not Found (404) | Love Astro Guide',
    description: 'The requested page was not found on Love Astro Guide.',
    canonicalUrl: `${BASE_URL}/404`,
    noindex: true,
  },
};

/**
 * Returns structured metadata for individual service detail pages
 */
export function getServiceDetailSEO(slug: string): SEOMeta {
  let canonicalSlug = slug;
  if (slug === 'promotion') canonicalSlug = 'career-growth';
  if (slug === 'kundli-matching') canonicalSlug = 'marriage-match';

  const service = SERVICE_DETAILS_MAP[slug] || SERVICE_DETAILS_MAP[canonicalSlug];
  if (!service) {
    return {
      title: 'Vedic Astrology Consultation | Pandit Sarwan Ji',
      description:
        'Authentic Vedic astrology, Kundli analysis, and personalized consultation by Pandit Sarwan Ji (Haridwar). Call/WhatsApp: +91 7986877465.',
      canonicalUrl: `${BASE_URL}/services/${slug}`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website',
      noindex: false,
    };
  }

  const truncateAtWord = (text: string, maxLen: number): string => {
    if (text.length <= maxLen) return text;
    const cut = text.slice(0, maxLen).replace(/\s+\S*$/, '').replace(/[&,\-–|:]+$/, '').trim();
    return cut || text.slice(0, maxLen).trim();
  };

  // Clean, concise, high-CTR title (<= 68 chars, no nested brackets or mid-word cuts)
  const cleanName = (service.titleEn || service.title).replace(/\s*\([^)]*\)/g, '').trim();
  const baseTitle = `${cleanName} | Pandit Sarwan Ji`;
  const title =
    baseTitle.length <= 68
      ? baseTitle
      : `${truncateAtWord(cleanName, 48)} | Love Astro Guide`;
  const rawDesc = `${service.heroDescription} Call/WhatsApp: +91 7986877465.`;
  const description = rawDesc.length <= 160 ? rawDesc : `${truncateAtWord(service.heroDescription, 130)}... +91 7986877465`;
  const canonicalUrl = `${BASE_URL}/services/${canonicalSlug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.titleEn} - ${service.title}`,
    serviceType: 'Vedic Astrology Consultation',
    category: service.category,
    provider: {
      '@type': 'ProfessionalService',
      name: 'Love Astro Guide',
      telephone: '+91 7986877465',
      email: 'panditsarwan.11@gmail.com',
      url: BASE_URL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Haridwar',
        addressRegion: 'Uttarakhand',
        addressCountry: 'IN',
      },
    },
    description: service.heroDescription,
    url: canonicalUrl,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: service.titleEn || service.title, item: canonicalUrl },
    ],
  };

  return {
    title,
    description,
    canonicalUrl,
    keywords: `${service.titleEn}, ${service.title}, ${service.category}, Best Astrologer in India, Pandit Sarwan Ji Haridwar, Vedic Astrology Remedy, ज्योतिष परामर्श, समाधान`,
    ogImage: service.imageUrl || DEFAULT_OG_IMAGE,
    ogType: 'article',
    noindex: false,
    structuredData: [structuredData, breadcrumbSchema],
  };
}

/**
 * Returns structured metadata for individual blog article pages
 */
export function getBlogDetailSEO(slug: string): SEOMeta {
  const post = BLOG_POSTS_MAP[slug];
  if (!post) {
    return {
      title: 'Astrology Article | Love Astro Guide',
      description: 'Vedic astrology insights and guidance by Pandit Sarwan Ji on Love Astro Guide.',
      canonicalUrl: `${BASE_URL}/blog/${slug}`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'article',
      noindex: false,
    };
  }

  const truncateAtWord = (text: string, maxLen: number): string => {
    if (text.length <= maxLen) return text;
    const cut = text.slice(0, maxLen).replace(/\s+\S*$/, '').replace(/[&,\-–|:]+$/, '').trim();
    return cut || text.slice(0, maxLen).trim();
  };

  const SHORT_BLOG_TITLES: Record<string, string> = {
    'love-problems-astrological-remedies': 'Love Relationship Astrology Remedies | Love Astro Guide',
    'kundli-matching-36-gunas-manglik-truth': '36 Guna Milan & Manglik Dosha Truth | Love Astro Guide',
    'career-growth-tenth-house-astrology': '10th House in Career & Job Growth | Love Astro Guide',
    'business-growth-partnership-astrology-guide': 'Business Profit & Partnership Guide | Love Astro Guide',
    'understanding-12-houses-janam-kundli': '12 Houses of Janam Kundli Guide | Love Astro Guide',
    'numerology-mulank-bhagyank-name-vibration': 'Mulank, Bhagyank & Name Numerology | Love Astro Guide',
    'home-vastu-positive-energy-remedies': 'Vastu Tips for Home & Shop Energy | Love Astro Guide',
    'gemstones-astrological-rules-wearing': 'Gemstone Wearing Rules & Muhurat | Love Astro Guide',
  };

  const cleanBlogName = (post.titleEn || post.title).trim();
  const blogTitleCandidate = `${cleanBlogName} | Love Astro Guide`;
  const title =
    SHORT_BLOG_TITLES[slug] ||
    (blogTitleCandidate.length <= 60
      ? blogTitleCandidate
      : `${truncateAtWord(cleanBlogName, 40)} | Love Astro Guide`);
  const rawBlogDesc = `${post.excerpt} By Pandit Sarwan Ji (Haridwar).`;
  const description =
    rawBlogDesc.length <= 160 ? rawBlogDesc : `${truncateAtWord(post.excerpt, 152)}...`;
  const canonicalUrl = `${BASE_URL}/blog/${slug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: '2026-08-01',
    dateModified: '2026-12-16',
    author: {
      '@type': 'Person',
      name: 'Pandit Sarwan Ji',
      jobTitle: 'Vedic Astrologer (Ph.D. Sanskrit)',
      url: `${BASE_URL}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Love Astro Guide',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.png`,
      },
    },
    image: post.imageUrl || DEFAULT_OG_IMAGE,
    mainEntityOfPage: canonicalUrl,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.titleEn || post.title, item: canonicalUrl },
    ],
  };

  return {
    title,
    description,
    canonicalUrl,
    keywords: `${post.titleEn}, ${post.categoryLabel}, Pandit Sarwan Ji Haridwar, Vedic Astrology Blog, Kundli Remedies, ज्योतिष लेख, उपाय`,
    ogImage: post.imageUrl || DEFAULT_OG_IMAGE,
    ogType: 'article',
    noindex: false,
    structuredData: [structuredData, breadcrumbSchema],
  };
}

/**
 * Global Base JSON-LD Structured Data
 */
export function getGlobalStructuredData() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Love Astro Guide',
      alternateName: ['Love Astro Guide', 'LoveAstroGuide', 'Pandit Sarwan Ji Astrology'],
      url: BASE_URL,
      description:
        'Best Astrologer in India & Haridwar — Love Astro Guide provides authentic Vedic Astrology, Kundli Analysis & Vastu Consultation guided by Pandit Sarwan Ji with 30+ years experience and PhD in Sanskrit.',
      inLanguage: ['hi', 'en', 'pa'],
      potentialAction: {
        '@type': 'SearchAction',
        target: `${BASE_URL}/services?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'Love Astro Guide - Pandit Sarwan Ji',
      image: `${BASE_URL}/images/pandit-sarwan-ji.jpg`,
      url: BASE_URL,
      telephone: '+91 7986877465',
      email: 'panditsarwan.11@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Haridwar Peeth Marg',
        addressLocality: 'Haridwar',
        addressRegion: 'Uttarakhand',
        postalCode: '249401',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '29.9457',
        longitude: '78.1642',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '08:00',
          closes: '22:00',
        },
      ],
      description:
        'Authentic Vedic Astrology, Kundli Analysis, Love Marriage Problem Solution, Career Guidance and Vastu Consultation by Pandit Sarwan Ji (30+ Years Experience, PhD in Sanskrit).',
      employee: {
        '@type': 'Person',
        name: 'Pandit Sarwan Ji',
        jobTitle: 'Chief Vedic Astrologer & Sanskrit Scholar',
      },
      knowsAbout: [
        'Vedic Astrology',
        'Kundli Analysis & Horoscope Matching',
        'Love & Relationship Guidance',
        'Intercaste Marriage Solution',
        'Career & Business Astrology',
        'Vastu Consultation',
        'Grah Dosh Shanti & Navagraha Remedies',
        'Manglik Dosh & Shani Sade Sati Nivaran',
      ],
      areaServed: [
        {
          '@type': 'Country',
          name: 'India',
        },
        {
          '@type': 'AdministrativeArea',
          name: 'Worldwide (Online Consultation via Phone/WhatsApp)',
        },
      ],
    },
  ];
}

/**
 * Helper to update/create meta and link tags dynamically in document.head
 */
function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let element = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setLinkTag(rel: string, href: string) {
  let element = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Applies dynamic SEO metadata & JSON-LD to document head
 */
export function updateSEO(meta: SEOMeta) {
  if (typeof document === 'undefined') return;

  // 1. Title
  document.title = meta.title;

  // 2. Primary Meta Tags
  setMetaTag('name', 'description', meta.description);
  if (meta.keywords) {
    setMetaTag('name', 'keywords', meta.keywords);
  }

  // 3. Robots (noindex if specified)
  const robotsContent = meta.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  setMetaTag('name', 'robots', robotsContent);

  // 4. Canonical URL
  setLinkTag('canonical', meta.canonicalUrl);

  // 5. Open Graph Meta Tags
  const absoluteOgImage = meta.ogImage
    ? meta.ogImage.startsWith('http://') || meta.ogImage.startsWith('https://')
      ? meta.ogImage
      : `${BASE_URL}${meta.ogImage.startsWith('/') ? '' : '/'}${meta.ogImage}`
    : DEFAULT_OG_IMAGE;

  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', meta.canonicalUrl);
  setMetaTag('property', 'og:type', meta.ogType || 'website');
  setMetaTag('property', 'og:site_name', 'Love Astro Guide');
  setMetaTag('property', 'og:locale', 'en_IN');
  setMetaTag('property', 'og:image', absoluteOgImage);

  // 6. Twitter Card Meta Tags
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', absoluteOgImage);

  // 7. Inject Structured Data (JSON-LD)
  let scriptEl = document.getElementById('structured-data-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'structured-data-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  const baseData = getGlobalStructuredData();
  const pageSpecificData = meta.structuredData ? [meta.structuredData].flat() : [];
  const fullJsonLd = [...baseData, ...pageSpecificData];

  scriptEl.textContent = JSON.stringify(fullJsonLd, null, 2);
}
