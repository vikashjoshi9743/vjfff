import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';
import { PANDIT_INFO, MOCK_INSTAGRAM_POSTS } from '../data/astrologyData';

export const InstagramSection: React.FC = () => {
  return (
    <section id="instagram" className="relative py-8 lg:py-10 bg-[#F3EEE4] border-t border-[#E7DED0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold text-[#8A671F] uppercase tracking-widest mb-2">
            <Instagram className="w-3.5 h-3.5 text-[#B88A2A]" />
            <span>OFFICIAL INSTAGRAM HANDLE</span>
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-vedic text-[#241B2F]">
            Instagram पर <span className="gold-gradient-text">जुड़ें</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#554961]">
            ज्योतिष मार्गदर्शन और नए अपडेट्स के लिए आधिकारिक Instagram प्रोफाइल देखें।
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-8 p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#D8B45A]/50 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-full bg-[#FAF8F3] border border-[#D8B45A] flex items-center justify-center text-2xl shrink-0">
              🙏
            </div>
            <div>
              <h3 className="text-lg font-bold font-cinzel text-[#241B2F]">
                {PANDIT_INFO.nameEn}
              </h3>
              <p className="text-sm font-bold text-[#5B3FA8] mt-0.5">
                {PANDIT_INFO.instagramHandle}
              </p>
              <p className="text-xs text-[#554961] mt-1">
                Vedic Astrology · Daily Guidance · Haridwar
              </p>
            </div>
          </div>

          <a
            href={PANDIT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="instagram-profile-visit-btn"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#FFFFFF] bg-[#5B3FA8] hover:bg-[#4A308E] shadow-sm transition-colors whitespace-nowrap min-h-[44px]"
          >
            <Instagram className="w-4 h-4 text-[#FFFFFF]" />
            <span>Instagram पर जाएं →</span>
          </a>
        </div>

        {MOCK_INSTAGRAM_POSTS.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_INSTAGRAM_POSTS.map((post) => (
              <div
                key={post.id}
                className="rounded-xl bg-[#FFFFFF] border border-[#E7DED0] p-5 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5B3FA8] mb-3 font-semibold">
                    <span>{post.topic}</span>
                    <span className="text-[#8A671F]">{post.tag}</span>
                  </div>
                  <p className="text-xs font-bold text-[#241B2F] mb-2">{post.title}</p>
                  <p className="text-xs text-[#554961] leading-relaxed line-clamp-2">{post.snippet}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7DED0] flex items-center justify-end text-xs">
                  <a
                    href={PANDIT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5B3FA8] hover:text-[#3B246B] font-semibold flex items-center gap-1"
                  >
                    <span>देखें</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
