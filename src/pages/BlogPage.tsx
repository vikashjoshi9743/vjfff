import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  Search,
  Tag,
  ChevronRight,
  ShieldCheck,
  User,
} from 'lucide-react';
import { BLOG_POSTS, BlogPostItem } from '../data/blogData';
import blogBannerImg from '../assets/images/banner_blog_vedic_1797417184466.webp';

interface BlogPageProps {
  onSelectPost: (slug: string) => void;
  onOpenConsultation: (topic?: string) => void;
  onSelectServiceSlug?: (slug: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  onSelectPost,
  onOpenConsultation,
  onSelectServiceSlug,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'ALL', label: 'सभी लेख (All Articles)' },
    { id: 'LOVE_RELATIONSHIP', label: 'प्रेम संबंध (Love)' },
    { id: 'MARRIAGE', label: 'विवाह व कुंडली मिलान (Marriage)' },
    { id: 'CAREER', label: 'करियर व शिक्षा (Career)' },
    { id: 'BUSINESS', label: 'व्यापार व वित्त (Business)' },
    { id: 'KUNDLI', label: 'कुंडली भाव (Kundli)' },
    { id: 'NUMEROLOGY', label: 'अंक ज्योतिष (Numerology)' },
    { id: 'VASTU', label: 'वास्तु शास्त्र (Vastu)' },
    { id: 'OTHER', label: 'रत्न व मुहूर्त (Other)' },
  ];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === 'ALL' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = BLOG_POSTS[0];

  return (
    <div id="blog-page-root" className="w-full bg-[#FAF8F3] text-[#241B2F] min-h-screen pb-20">
      {/* Header Banner */}
      <section className="relative bg-[#241B2F] text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#D8B45A]/40">
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src={blogBannerImg}
            alt="Vedic Astrology Manuscripts & Diya Banner"
            width={1376}
            height={768}
            className="w-full h-full object-cover object-center brightness-[0.95] contrast-[1.05]"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#241B2F]/92 via-[#241B2F]/78 to-[#241B2F]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/70 via-transparent to-[#241B2F]/40" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D8B45A]/20 border border-[#D8B45A]/40 text-[#D8B45A] text-xs font-bold tracking-wide uppercase mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Vedic Knowledge & Guidance Portal</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-vedic text-[#FAF8F3] tracking-tight">
            ज्योतिषीय ज्ञान एवं वैदिक आलेख
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#FAF8F3]/80 max-w-2xl mx-auto leading-relaxed">
            हरिद्वार के वैदिक विद्वान पंडित सरवन जी (30+ वर्ष अनुभव, Ph.D. संस्कृत) द्वारा लिखित प्रमाणिक लेख, जो आपके जीवन को स्पष्टता और सकारात्मक दिशा प्रदान करते हैं।
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <input
              id="blog-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="आलेख खोजें (उदा: प्रेम, विवाह, नौकरी, वास्तु, अंक)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/60 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#D8B45A] focus:bg-white/15 transition-all text-sm sm:text-base"
            />
            <Search className="w-5 h-5 text-[#D8B45A] absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Category Filters */}
        <div className="flex items-center sm:flex-wrap sm:justify-center gap-2 overflow-x-auto pb-4 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer min-h-[42px] flex items-center justify-center ${
                selectedCategory === cat.id
                  ? 'bg-[#5B3FA8] text-white shadow-sm'
                  : 'bg-white text-[#6F6578] border border-[#E7DED0] hover:border-[#5B3FA8]/40 hover:text-[#241B2F]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured Post (Only shown when filter is ALL and no search) */}
        {selectedCategory === 'ALL' && !searchQuery && featuredPost && (
          <section className="mt-6 mb-12">
            <div className="text-xs font-bold text-[#B88A2A] uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>संपादकीय चयन (Featured Article)</span>
            </div>

            <div
              onClick={() => onSelectPost(featuredPost.slug)}
              className="group bg-white rounded-3xl border border-[#E7DED0] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              <div className="lg:col-span-7 h-64 sm:h-80 lg:h-full relative overflow-hidden bg-[#FAF8F3]">
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.imageAlt}
                  width={720}
                  height={538}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#241B2F]/80 backdrop-blur-md text-[#D8B45A] font-bold text-xs">
                    {featuredPost.categoryLabel}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-xs text-[#8C8295] mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#B88A2A]" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B88A2A]" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-3 text-sm text-[#6F6578] leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E7DED0] flex items-center justify-between">
                  <span className="text-xs font-bold text-[#5B3FA8] group-hover:underline flex items-center gap-1">
                    पूरा आलेख पढ़ें
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-xs text-[#8C8295] flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    पंडित सरवन जी
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Posts Grid */}
        <section className="mt-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F]">
              {selectedCategory === 'ALL'
                ? 'सभी आलेख'
                : categories.find((c) => c.id === selectedCategory)?.label}
            </h2>
            <span className="text-xs font-semibold text-[#8C8295]">
              कुल {filteredPosts.length} आलेख उपलब्ध
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E7DED0] p-12 text-center my-8">
              <BookOpen className="w-12 h-12 text-[#B88A2A] mx-auto mb-3 opacity-60" />
              <h3 className="text-lg font-bold text-[#241B2F]">कोई आलेख नहीं मिला</h3>
              <p className="text-sm text-[#6F6578] mt-1">
                कृपया अन्य खोज शब्द या श्रेणी चुनकर पुनः प्रयास करें।
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSearchQuery('');
                }}
                className="mt-4 px-5 py-2 rounded-xl bg-[#5B3FA8] text-white font-bold text-xs"
              >
                सभी आलेख देखें
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  onClick={() => onSelectPost(post.slug)}
                  className="group bg-white rounded-2xl border border-[#E7DED0] overflow-hidden shadow-sm hover:shadow-lg hover:border-[#5B3FA8]/40 transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#FAF8F3] relative">
                      <img
                        src={post.imageUrl}
                        alt={post.imageAlt}
                        width={720}
                        height={538}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-full bg-[#241B2F]/80 backdrop-blur-md text-[#D8B45A] font-bold text-[11px]">
                          {post.categoryLabel}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-3 text-[11px] text-[#8C8295] mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#B88A2A]" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#B88A2A]" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-base font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="mt-2 text-xs text-[#6F6578] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 mt-2 border-t border-[#E7DED0]/60 flex items-center justify-between text-xs font-bold text-[#5B3FA8]">
                    <span>पढ़ें</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Consultation Callout in Blog */}
        <section className="mt-16 rounded-3xl bg-gradient-to-r from-[#241B2F] to-[#35254A] p-8 sm:p-10 text-white text-center sm:text-left relative overflow-hidden border border-[#D8B45A]/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-[#D8B45A] font-bold text-xs tracking-wider uppercase">
              व्यक्तिगत मार्गदर्शन
            </span>
            <h3 className="text-2xl font-bold font-vedic mt-1 text-[#FAF8F3]">
              क्या आपके जीवन में कोई विशिष्ट असमंजस है?
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF8F3]/80 mt-2 leading-relaxed">
              आलेखों से सामान्य ज्ञान प्राप्त करें और अपनी व्यक्तिगत जन्म कुंडली के आधार पर पंडित सरवन जी (हरिद्वार) से 1-on-1 परामर्श लें।
            </p>
          </div>
          <button
            onClick={() => onOpenConsultation()}
            className="px-6 py-3.5 rounded-xl bg-[#D8B45A] hover:bg-[#B88A2A] text-[#241B2F] font-bold text-sm shadow-md transition-all whitespace-nowrap cursor-pointer"
          >
            परामर्श बुक करें
          </button>
        </section>
      </div>
    </div>
  );
};
