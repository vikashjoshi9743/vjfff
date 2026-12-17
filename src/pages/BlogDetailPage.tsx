import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Share2,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { BLOG_POSTS_MAP, BlogPostItem } from '../data/blogData';
import { SERVICE_DETAILS_MAP } from '../data/serviceDetailsData';
import { PANDIT_INFO } from '../data/astrologyData';

interface BlogDetailPageProps {
  slug: string;
  onNavigateBack: () => void;
  onSelectServiceSlug: (serviceSlug: string) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({
  slug,
  onNavigateBack,
  onSelectServiceSlug,
  onOpenConsultation,
}) => {
  const post: BlogPostItem | undefined = BLOG_POSTS_MAP[slug];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold font-vedic text-[#241B2F]">आलेख नहीं मिला</h2>
        <p className="text-sm text-[#6F6578] mt-2">
          यह आलेख उपलब्ध नहीं है या इसका पता बदल गया है।
        </p>
        <button
          onClick={onNavigateBack}
          className="mt-6 px-6 py-2.5 rounded-xl bg-[#5B3FA8] text-white font-bold text-sm inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ब्लॉग सूची पर वापस जाएं</span>
        </button>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `नमस्ते पंडित जी, मैंने आपकी वेबसाइट पर "${post.title}" लेख पढ़ा। मुझे इस विषय पर व्यक्तिगत परामर्श चाहिए।`
  );

  return (
    <div id="blog-detail-root" className="w-full bg-[#FAF8F3] text-[#241B2F] pb-20">
      {/* Breadcrumb & Navigation Topbar */}
      <div className="border-b border-[#E7DED0] bg-white sticky top-[68px] sm:top-[76px] z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between text-xs">
          <button
            onClick={onNavigateBack}
            className="inline-flex items-center gap-1.5 font-bold text-[#5B3FA8] hover:text-[#241B2F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>सभी आलेख (Blog)</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline px-3 py-1 rounded-full bg-[#FAF8F3] text-[#B88A2A] font-bold border border-[#E7DED0]">
              {post.categoryLabel}
            </span>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#E7DED0] text-[#6F6578] hover:text-[#241B2F] font-semibold text-xs transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? 'लिंक कॉपी हो गया!' : 'शेयर करें'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Integrated Full-Width Article Hero Banner */}
      <header className="relative w-full overflow-hidden bg-[#241B2F] text-white border-b border-[#D8B45A]/35 mb-10">
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src={post.imageUrl}
            alt={post.imageAlt}
            width={1200}
            height={670}
            className="w-full h-full object-cover object-center brightness-[0.9] contrast-[1.05]"
            referrerPolicy="no-referrer"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#241B2F]/95 via-[#241B2F]/82 to-[#241B2F]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/85 via-transparent to-[#241B2F]/45" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#3B246B]/85 backdrop-blur-md border border-[#D8B45A]/60 text-[#FFDE82] font-bold text-xs uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{post.categoryLabel}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-vedic text-white leading-tight tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)] max-w-3xl">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#FAF8F3]/90">
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <User className="w-4 h-4 text-[#FFDE82]" />
              {post.author}
            </span>
            <span className="text-[#D8B45A]/60">•</span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#FFDE82]" />
              {post.date}
            </span>
            <span className="text-[#D8B45A]/60">•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#FFDE82]" />
              पठन समय: {post.readTime}
            </span>
          </div>
        </div>
      </header>

      {/* Main Article Body */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Key Takeaways Box */}
        {post.keyTakeaways && post.keyTakeaways.length > 0 && (
          <div className="mb-10 p-6 rounded-2xl bg-[#5B3FA8]/5 border border-[#5B3FA8]/20">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#5B3FA8] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>मुख्य बिंदु (Key Takeaways)</span>
            </h2>
            <ul className="space-y-2">
              {post.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#241B2F]">
                  <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Content Sections */}
        <div className="space-y-8 text-[#241B2F]">
          {post.contentSections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F] leading-snug">
                {sec.heading}
              </h2>

              <p className="text-base sm:text-lg text-[#4E4458] leading-relaxed">
                {sec.text}
              </p>

              {sec.subheadings && sec.subheadings.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {sec.subheadings.map((sub, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-xl bg-white border border-[#E7DED0] shadow-2xs"
                    >
                      <h3 className="text-sm font-bold text-[#5B3FA8]">{sub.title}</h3>
                      <p className="text-xs text-[#6F6578] mt-1.5 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Related Services Links Section */}
        {post.relatedServiceSlugs && post.relatedServiceSlugs.length > 0 && (
          <section className="mt-14 pt-8 border-t border-[#E7DED0]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F]">
                संबंधित ज्योतिषीय सेवाएं (Related Services)
              </h2>
              <span className="text-xs text-[#8C8295]">व्यक्तिगत मार्गदर्शन</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {post.relatedServiceSlugs.map((slug) => {
                const srv = SERVICE_DETAILS_MAP[slug];
                if (!srv) return null;
                return (
                  <div
                    key={slug}
                    onClick={() => onSelectServiceSlug(slug)}
                    className="group p-4 rounded-2xl bg-white border border-[#E7DED0] hover:border-[#5B3FA8] shadow-2xs hover:shadow-md transition-all cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-[#B88A2A] uppercase tracking-wider">
                        {srv.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors mt-0.5">
                        {srv.title}
                      </h3>
                      <p className="text-xs text-[#6F6578] line-clamp-1 mt-0.5">
                        {srv.heroDescription}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#5B3FA8] group-hover:translate-x-1 transition-transform shrink-0 ml-3" />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* FAQ Accordion for the Blog Post */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="mt-14 pt-8 border-t border-[#E7DED0]">
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="w-5 h-5 text-[#B88A2A]" />
              <h2 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F]">
                अक्सर पूछे जाने वाले प्रश्न (FAQs)
              </h2>
            </div>

            <div className="space-y-3">
              {post.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#E7DED0] bg-white overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 cursor-pointer min-h-[48px]"
                    >
                      <span className="font-bold text-sm text-[#241B2F]">{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#5B3FA8] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#8C8295] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#6F6578] leading-relaxed border-t border-[#FAF8F3] pt-2">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Final CTA Box */}
        <section className="mt-14 rounded-3xl bg-gradient-to-br from-[#241B2F] to-[#35254A] p-8 sm:p-10 text-white text-center shadow-lg border border-[#D8B45A]/40">
          <div className="w-12 h-12 rounded-xl bg-[#D8B45A]/20 border border-[#D8B45A]/40 flex items-center justify-center mx-auto text-[#D8B45A] mb-4">
            <Sparkles className="w-6 h-6" />
          </div>

          <h2 className="text-xl sm:text-2xl font-bold font-vedic text-[#FAF8F3]">
            अपनी जन्म कुंडली अनुसार व्यक्तिगत परामर्श प्राप्त करें
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#FAF8F3]/80 max-w-lg mx-auto leading-relaxed">
            पंडित सरवन जी (हरिद्वार) से अपनी कुंडली के अनुसार 1-on-1 गोपनीय परामर्श और सात्विक वैदिक उपाय प्राप्त करें।
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onOpenConsultation(post.titleEn)}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#D8B45A] hover:bg-[#B88A2A] text-[#241B2F] font-extrabold text-sm shadow-md transition-all cursor-pointer"
            >
              Consultation Book करें
            </button>
            <a
              href={`${PANDIT_INFO.whatsappUrl}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-all inline-flex items-center justify-center gap-2 min-h-[48px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp पर पूछें</span>
            </a>
          </div>

          <div className="mt-4 text-xs text-[#FAF8F3]/75 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D8B45A]" />
            <span>गोपनीय एवं प्रामाणिक वैदिक मार्गदर्शन</span>
          </div>
        </section>
      </article>
    </div>
  );
};
