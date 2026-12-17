import React, { useState, useEffect } from 'react';
import { Navbar, AppRoute } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { ServicesSection } from './components/ServicesSection';
import { FounderPreview } from './components/FounderPreview';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ConsultationSteps } from './components/ConsultationSteps';
import { TestimonialsPreview } from './components/TestimonialsPreview';
import { BirthDetailsCTA } from './components/BirthDetailsCTA';
import { FaqSection } from './components/FaqSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AnnouncementTicker } from './components/AnnouncementTicker';
import { FloatingActionWidget } from './components/FloatingActionWidget';

// Dedicated Separate Pages (Lazy-loaded for instant initial page loading & optimal performance)
const AboutPage = React.lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const ServiceDetailPage = React.lazy(() => import('./pages/ServiceDetailPage').then(m => ({ default: m.ServiceDetailPage })));
const KundliPage = React.lazy(() => import('./pages/KundliPage').then(m => ({ default: m.KundliPage })));
const RashifalPage = React.lazy(() => import('./pages/RashifalPage').then(m => ({ default: m.RashifalPage })));
const BlogPage = React.lazy(() => import('./pages/BlogPage').then(m => ({ default: m.BlogPage })));
const BlogDetailPage = React.lazy(() => import('./pages/BlogDetailPage').then(m => ({ default: m.BlogDetailPage })));
const TestimonialsPage = React.lazy(() => import('./pages/TestimonialsPage').then(m => ({ default: m.TestimonialsPage })));
const ConsultationPage = React.lazy(() => import('./pages/ConsultationPage').then(m => ({ default: m.ConsultationPage })));
const ContactPage = React.lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const ConsultationSuccessPage = React.lazy(() => import('./pages/ConsultationSuccessPage').then(m => ({ default: m.ConsultationSuccessPage })));
const PrivacyPage = React.lazy(() => import('./pages/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const TermsPage = React.lazy(() => import('./pages/TermsPage').then(m => ({ default: m.TermsPage })));

import { ServiceItem, ConsultationSubmission } from './types';
import { SERVICE_DETAILS_MAP } from './data/serviceDetailsData';
import { updateSEO, STATIC_ROUTE_METADATA, getServiceDetailSEO, getBlogDetailSEO } from './utils/seo';
import { initAnalytics, trackWhatsAppClick, trackPhoneClick } from './utils/analytics';
import { LanguageProvider } from './context/LanguageContext';

const parseLocation = (pathname: string): { route: AppRoute; serviceSlug?: string; blogSlug?: string } => {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/') return { route: 'home' };
  if (normalized === '/about') return { route: 'about' };
  if (normalized === '/services') return { route: 'services' };
  if (normalized.startsWith('/services/')) {
    let slug = normalized.replace(/^\/services\//, '').replace(/\/+$/, '');
    // Consolidate duplicate search intent to primary canonical service
    if (slug === 'promotion') slug = 'career-growth';
    if (slug === 'kundli-matching') slug = 'marriage-match';
    if (slug) {
      return { route: 'service-detail', serviceSlug: slug };
    }
    return { route: 'services' };
  }
  if (normalized === '/kundli') return { route: 'kundli' };
  if (normalized === '/rashifal') return { route: 'rashifal' };
  if (normalized === '/blog') return { route: 'blog' };
  if (normalized.startsWith('/blog/')) {
    const slug = normalized.replace(/^\/blog\//, '').replace(/\/+$/, '');
    if (slug) {
      return { route: 'blog-detail', blogSlug: slug };
    }
    return { route: 'blog' };
  }
  if (normalized === '/testimonials') return { route: 'testimonials' };
  if (normalized === '/consultation') return { route: 'consultation' };
  if (normalized === '/contact') return { route: 'contact' };
  if (normalized === '/privacy') return { route: 'privacy' };
  if (normalized === '/terms') return { route: 'terms' };
  if (normalized === '/consultation-success') return { route: 'consultation-success' };
  return { route: 'not-found' };
};

const routeToPath = (route: AppRoute, serviceSlug?: string, blogSlug?: string): string => {
  switch (route) {
    case 'about':
      return '/about';
    case 'services':
      return '/services';
    case 'service-detail':
      return `/services/${serviceSlug || 'love-relationship'}`;
    case 'kundli':
      return '/kundli';
    case 'rashifal':
      return '/rashifal';
    case 'blog':
      return '/blog';
    case 'blog-detail':
      return `/blog/${blogSlug || 'love-problems-astrological-remedies'}`;
    case 'testimonials':
      return '/testimonials';
    case 'consultation':
      return '/consultation';
    case 'contact':
      return '/contact';
    case 'privacy':
      return '/privacy';
    case 'terms':
      return '/terms';
    case 'consultation-success':
      return '/consultation-success';
    case 'not-found':
      return '/404';
    case 'home':
    default:
      return '/';
  }
};

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const getInitialPath = () =>
    typeof window !== 'undefined' ? window.location.pathname : initialPath || '/';

  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => {
    return parseLocation(getInitialPath()).route;
  });

  const [activeServiceSlug, setActiveServiceSlug] = useState<string>(() => {
    const parsed = parseLocation(getInitialPath());
    return parsed.serviceSlug || 'love-relationship';
  });

  const [activeBlogSlug, setActiveBlogSlug] = useState<string>(() => {
    const parsed = parseLocation(getInitialPath());
    return parsed.blogSlug || 'love-problems-astrological-remedies';
  });

  const [servicesSelectedCategory, setServicesSelectedCategory] = useState<string | undefined>(undefined);
  const [selectedTopic, setSelectedTopic] = useState<string | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<ServiceItem | undefined>(undefined);
  const [lastSubmission] = useState<ConsultationSubmission | null>(null);

  // Sync with browser URL changes and back/forward history buttons
  useEffect(() => {
    const handleLocationChange = () => {
      const parsed = parseLocation(window.location.pathname);
      setCurrentRoute(parsed.route);
      if (parsed.serviceSlug) {
        setActiveServiceSlug(parsed.serviceSlug);
      }
      if (parsed.blogSlug) {
        setActiveBlogSlug(parsed.blogSlug);
      }
      // If user hit an alias URL like /services/promotion or /services/kundli-matching, normalize in browser bar
      const normalizedPath = window.location.pathname.toLowerCase().replace(/\/+$/, '');
      if (normalizedPath === '/services/promotion') {
        window.history.replaceState({ route: 'service-detail', slug: 'career-growth' }, '', '/services/career-growth');
      } else if (normalizedPath === '/services/kundli-matching') {
        window.history.replaceState({ route: 'service-detail', slug: 'marriage-match' }, '', '/services/marriage-match');
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    // Also run on mount to normalize initial landing URL if needed
    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Initialize optional analytics (only activates when VITE_* tracking IDs are configured)
  useEffect(() => {
    initAnalytics();
    const handleOutboundClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.includes('wa.me/')) {
        trackWhatsAppClick(window.location.pathname);
      } else if (href.startsWith('tel:')) {
        trackPhoneClick(window.location.pathname);
      }
    };
    document.addEventListener('click', handleOutboundClick);
    return () => document.removeEventListener('click', handleOutboundClick);
  }, []);

  // Background idle prefetch for main route chunks so nav & CTA clicks open instantaneously
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    const prefetchRoutes = () => {
      void Promise.allSettled([
        import('./pages/ServicesPage'),
        import('./pages/ConsultationPage'),
        import('./pages/KundliPage'),
        import('./pages/AboutPage'),
        import('./pages/ContactPage'),
        import('./pages/RashifalPage'),
        import('./pages/ServiceDetailPage'),
        import('./pages/TestimonialsPage'),
        import('./pages/BlogPage'),
      ]);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(prefetchRoutes, { timeout: 2000 });
      return () => {
        if (typeof win.cancelIdleCallback === 'function') {
          win.cancelIdleCallback(idleId);
        }
      };
    }

    const timer = window.setTimeout(prefetchRoutes, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Dynamic SEO Synchronization across all routes, blog posts, and service details
  useEffect(() => {
    if (currentRoute === 'service-detail') {
      const serviceSEO = getServiceDetailSEO(activeServiceSlug);
      updateSEO(serviceSEO);
    } else if (currentRoute === 'blog-detail') {
      const blogSEO = getBlogDetailSEO(activeBlogSlug);
      updateSEO(blogSEO);
    } else {
      const meta = STATIC_ROUTE_METADATA[currentRoute] || STATIC_ROUTE_METADATA.home;
      updateSEO(meta);
    }
  }, [currentRoute, activeServiceSlug, activeBlogSlug]);

  // Standard safe multi-route navigation updating browser URL & forcing scroll=0
  const navigateTo = (route: AppRoute, topic?: string) => {
    let targetServiceSlug = activeServiceSlug;
    let targetBlogSlug = activeBlogSlug;

    if (route === 'service-detail' && topic) {
      // Normalize duplicate alias slugs
      targetServiceSlug = topic === 'promotion' ? 'career-growth' : topic === 'kundli-matching' ? 'marriage-match' : topic;
      setActiveServiceSlug(targetServiceSlug);
    } else if (route === 'blog-detail' && topic) {
      targetBlogSlug = topic;
      setActiveBlogSlug(targetBlogSlug);
    }

    const url = routeToPath(route, targetServiceSlug, targetBlogSlug);
    if (window.location.pathname !== url) {
      window.history.pushState({ route, slug: targetServiceSlug }, '', url);
    }
    if (topic) {
      setSelectedTopic(topic);
    }
    setCurrentRoute(route);
    // Instant scroll to top ensures no lag or jitter
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const navigateToServiceDetail = (slug: string) => {
    const targetSlug = slug === 'promotion' ? 'career-growth' : slug === 'kundli-matching' ? 'marriage-match' : slug;
    setActiveServiceSlug(targetSlug);
    const url = `/services/${targetSlug}`;
    if (window.location.pathname !== url) {
      window.history.pushState({ route: 'service-detail', slug: targetSlug }, '', url);
    }
    setCurrentRoute('service-detail');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const navigateToBlogDetail = (slug: string) => {
    setActiveBlogSlug(slug);
    const url = `/blog/${slug}`;
    if (window.location.pathname !== url) {
      window.history.pushState({ route: 'blog-detail', slug }, '', url);
    }
    setCurrentRoute('blog-detail');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleOpenConsultation = (topicOrServiceName?: string) => {
    let topicKey = 'love-relationship';
    if (topicOrServiceName) {
      if (topicOrServiceName.includes('विवाह') || topicOrServiceName.includes('Marriage')) {
        topicKey = 'marriage-life';
      } else if (topicOrServiceName.includes('करियर') || topicOrServiceName.includes('Career') || topicOrServiceName.includes('Job')) {
        topicKey = 'career-job';
      } else if (topicOrServiceName.includes('व्यापार') || topicOrServiceName.includes('Business') || topicOrServiceName.includes('Finance')) {
        topicKey = 'business-finance';
      } else if (topicOrServiceName.includes('संतान') || topicOrServiceName.includes('Child')) {
        topicKey = 'child-guidance';
      } else if (topicOrServiceName.includes('विदेश') || topicOrServiceName.includes('Visa') || topicOrServiceName.includes('Foreign')) {
        topicKey = 'foreign-travel';
      } else if (topicOrServiceName.includes('वास्तु') || topicOrServiceName.includes('Vastu')) {
        topicKey = 'vastu-consultation';
      } else if (topicOrServiceName.includes('ग्रह') || topicOrServiceName.includes('दोष') || topicOrServiceName.includes('Kundli')) {
        topicKey = 'kundli-grah-dosh';
      } else {
        topicKey = topicOrServiceName;
      }
    }
    navigateTo('consultation', topicKey);
  };

  const handleSelectServiceFromHome = (service: ServiceItem) => {
    setSelectedService(service);
    navigateToServiceDetail(service.id);
  };

  return (
    <LanguageProvider>
    <div className="min-h-screen w-full max-w-full bg-[#FAF8F3] text-[#241B2F] antialiased selection:bg-[#5B3FA8]/20 selection:text-[#3B246B] flex flex-col justify-between">
      
      {/* 1. Global Reusable Navbar with real route navigation */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={(route, topic) => {
          if (route === 'services' && topic) {
            setServicesSelectedCategory(topic);
          }
          navigateTo(route, topic);
        }}
        onSelectCategory={(catId) => {
          setServicesSelectedCategory(catId);
          navigateTo('services', catId);
        }}
        onSelectServiceSlug={navigateToServiceDetail}
      />

      {/* 2. Global Auto-Scrolling Announcement Ticker */}
      <AnnouncementTicker />

      {/* 3. Route Rendering: Dedicated Pages vs Homepage */}
      <div key={currentRoute} className="page-enter-fade w-full flex-1 flex flex-col">
        <React.Suspense
          fallback={
            <div className="flex-1 min-h-screen flex flex-col items-center justify-center py-24">
              <div className="w-10 h-10 rounded-full border-2 border-[#D8B45A]/30 border-t-[#D8B45A] animate-spin mb-3" />
              <span className="text-xs font-vedic text-[#5B3FA8] font-semibold">मार्गदर्शन लोड हो रहा है...</span>
            </div>
          }
        >
        {currentRoute === 'about' ? (
          /* /about -> Dedicated About Pandit Sarwan Ji Page */
          <AboutPage
            onOpenConsultation={handleOpenConsultation}
            onNavigateHome={() => navigateTo('home')}
          />
        ) : currentRoute === 'services' ? (
          /* /services -> Dedicated All Astrology Services Directory Page */
          <ServicesPage
            initialCategory={servicesSelectedCategory}
            onOpenConsultation={handleOpenConsultation}
            onNavigateHome={() => navigateTo('home')}
            onSelectServiceSlug={navigateToServiceDetail}
          />
        ) : currentRoute === 'service-detail' ? (
          /* /services/:slug -> Dedicated Service Detail Page */
          <ServiceDetailPage
            slug={activeServiceSlug}
            onNavigate={(route, topic) => navigateTo(route, topic)}
            onSelectServiceSlug={navigateToServiceDetail}
            onNavigateToBlog={navigateToBlogDetail}
          />
        ) : currentRoute === 'kundli' ? (
          /* /kundli -> Dedicated Kundli Consultation Page */
          <KundliPage
            onOpenConsultation={handleOpenConsultation}
            onNavigateHome={() => navigateTo('home')}
          />
        ) : currentRoute === 'rashifal' ? (
          /* /rashifal -> Dedicated Vedic Rashifal Page */
          <RashifalPage
            onOpenConsultation={handleOpenConsultation}
            onNavigateHome={() => navigateTo('home')}
          />
        ) : currentRoute === 'blog' ? (
          /* /blog -> Dedicated Blog Listing Page */
          <BlogPage
            onSelectPost={navigateToBlogDetail}
            onOpenConsultation={handleOpenConsultation}
            onSelectServiceSlug={navigateToServiceDetail}
          />
        ) : currentRoute === 'blog-detail' ? (
          /* /blog/:slug -> Dedicated Blog Post Page */
          <BlogDetailPage
            slug={activeBlogSlug}
            onNavigateBack={() => navigateTo('blog')}
            onSelectServiceSlug={navigateToServiceDetail}
            onOpenConsultation={handleOpenConsultation}
          />
        ) : currentRoute === 'testimonials' ? (
          /* /testimonials -> Dedicated Client Testimonials Page */
          <TestimonialsPage
            onOpenConsultation={handleOpenConsultation}
            onSelectServiceSlug={navigateToServiceDetail}
          />
        ) : currentRoute === 'consultation' ? (
          /* /consultation -> Dedicated Consultation Form Page */
          <ConsultationPage
            initialTopic={selectedTopic}
            onNavigateHome={() => navigateTo('home')}
            onNavigateServices={() => navigateTo('services')}
            onNavigatePrivacy={() => navigateTo('privacy')}
          />
        ) : currentRoute === 'contact' ? (
          /* /contact -> Dedicated Contact Page */
          <ContactPage
            onOpenConsultation={handleOpenConsultation}
            onNavigateHome={() => navigateTo('home')}
          />
        ) : currentRoute === 'privacy' ? (
          /* /privacy -> Dedicated Privacy Policy Page */
          <PrivacyPage
            onNavigateHome={() => navigateTo('home')}
            onOpenConsultation={() => navigateTo('consultation')}
          />
        ) : currentRoute === 'terms' ? (
          /* /terms -> Dedicated Terms of Consultation Page */
          <TermsPage
            onNavigateHome={() => navigateTo('home')}
            onOpenConsultation={() => navigateTo('consultation')}
          />
        ) : currentRoute === 'consultation-success' ? (
          /* /consultation-success -> Dedicated Confirmation Page */
          <ConsultationSuccessPage
            submissionData={lastSubmission}
            onNavigateHome={() => navigateTo('home')}
            onNewConsultation={() => navigateTo('consultation')}
          />
        ) : currentRoute === 'not-found' ? (
          /* 404 / Invalid Route Page */
          <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F3EEE4] border border-[#D8B45A] flex items-center justify-center text-2xl mb-6 shadow-sm">
              🕉️
            </div>
            <p className="text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-3">
              404 · Page Not Found
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold font-vedic text-[#241B2F] mb-3">
              यह पेज उपलब्ध नहीं है
            </h1>
            <p className="text-base font-cinzel text-[#5B3FA8] font-semibold mb-2">
              Page Not Found
            </p>
            <p className="text-sm sm:text-base text-[#554961] max-w-md mb-8">
              आप जिस पृष्ठ को ढूंढ रहे हैं वह मौजूद नहीं है या उसका पता बदल दिया गया है।
            </p>
            <button
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              <span>Home पर जाएं →</span>
            </button>
          </main>
        ) : (
          /* / -> Restructured 11-Section Conversion & Trust Homepage (Footer renders directly below as section 11) */
          <main id="main-content" className="flex-1 w-full max-w-full">
            {/* 1. Premium Hero Section */}
            <Hero
              onOpenConsultation={() => navigateTo('consultation')}
              onExploreServices={() => navigateTo('services')}
            />

            {/* 2. Astrologer Introduction and Trust Signals */}
            <TrustStats
              onNavigateAbout={() => navigateTo('about')}
              onNavigateKundli={() => navigateTo('kundli')}
            />

            {/* 3. Six Main Consultation Categories */}
            <ServicesSection
              onSelectService={handleSelectServiceFromHome}
              onNavigateServices={() => navigateTo('services')}
            />

            {/* 4. Meet Pandit Sarwan Ji */}
            <FounderPreview
              onNavigateAbout={() => navigateTo('about')}
              onNavigateServices={() => navigateTo('services')}
            />

            {/* 5. Why Choose Pandit Ji */}
            <WhyChooseUs />

            {/* 6. Six-Step Consultation Process */}
            <ConsultationSteps />

            {/* 7. Genuine Client Testimonials + Google Business Profile Readiness */}
            <TestimonialsPreview onNavigateTestimonials={() => navigateTo('testimonials')} />

            {/* 8. Birth Details Enquiry Form */}
            <BirthDetailsCTA
              selectedServiceName={selectedService?.title}
              onOpenFullConsultation={handleOpenConsultation}
              onNavigatePrivacy={() => navigateTo('privacy')}
            />

            {/* 9. Frequently Asked Questions */}
            <FaqSection />

            {/* 10. Final WhatsApp Consultation CTA */}
            <FinalCTA onOpenConsultation={() => navigateTo('consultation')} />
          </main>
        )}
        </React.Suspense>
      </div>

      {/* 3. Global Reusable Footer with real route navigation */}
      <Footer onNavigate={(route, topic) => navigateTo(route, topic)} />

      {/* 4. Luxury Floating Speed-Dial & Mobile Action Dock */}
      <FloatingActionWidget onOpenConsultation={() => navigateTo('consultation')} />

    </div>
    </LanguageProvider>
  );
}
