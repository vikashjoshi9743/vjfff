import React, { useState } from 'react';
import {
  Heart,
  Sparkles,
  Baby,
  Briefcase,
  Coins,
  Plane,
  Home,
  BookMarked,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react';
import { ServiceItem } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService?: (service: ServiceItem) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelectService }) => {
  const [imageError, setImageError] = useState(false);
  const { language } = useLanguage();

  const getServiceIcon = (iconName: string) => {
    const cls = 'w-4 h-4 text-[#D8B45A]';
    switch (iconName) {
      case 'Heart':
        return <Heart className={cls} />;
      case 'Sparkles':
        return <Sparkles className={cls} />;
      case 'Baby':
        return <Baby className={cls} />;
      case 'Briefcase':
        return <Briefcase className={cls} />;
      case 'Coins':
        return <Coins className={cls} />;
      case 'Plane':
        return <Plane className={cls} />;
      case 'Home':
        return <Home className={cls} />;
      case 'BookMarked':
        return <BookMarked className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  const handleCardClick = () => {
    if (onSelectService) {
      onSelectService(service);
    }
  };

  const waLabel =
    language === 'pa'
      ? 'WhatsApp ਤੇ ਪੁੱਛੋ'
      : language === 'en'
      ? 'Ask on WhatsApp'
      : 'व्हाट्सएप पर समाधान पूछें';

  const detailsLabel =
    language === 'pa'
      ? 'ਵੇਰਵਾ ਵੇਖੋ'
      : language === 'en'
      ? 'Explore Details'
      : 'विवरण पढ़ें';

  const privateLabel =
    language === 'pa'
      ? 'ਗੁਪਤ ਸਲਾਹ'
      : language === 'en'
      ? 'Private Consult'
      : 'गोपनीय परामर्श';

  const cardTitle = language === 'en' ? service.titleEn : service.title;

  return (
    <div
      id={`service-card-${service.id}`}
      className="luxury-card group rounded-2xl bg-[#FFFFFF] border border-[#E7DED0] p-3.5 sm:p-4 flex flex-col justify-between shadow-sm overflow-hidden cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Top Image Container (4:3) */}
      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#241B2F] select-none">
        {!imageError ? (
          <img
            src={service.imageUrl}
            alt={service.imageAlt || `${service.titleEn} - Astrology Representation Visual`}
            width={720}
            height={540}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#3B246B] via-[#241B2F] to-[#5B3FA8] flex items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FAF8F3]/10 border border-[#D8B45A]/40 flex items-center justify-center text-[#D8B45A]">
              {getServiceIcon(service.icon)}
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#241B2F]/90 via-[#241B2F]/25 to-transparent pointer-events-none" />

        {/* Unboxed Top Metadata Strip */}
        <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10 text-[11px] font-semibold text-[#FFE699]">
          <span className="tracking-wider uppercase drop-shadow-xs">
            {service.label || 'Vedic Astrology'}
          </span>
          <span className="font-cinzel text-[#FAF8F3]/90 tabular-nums drop-shadow-xs">
            {service.number}
          </span>
        </div>

        {/* Bottom Overlay Info */}
        <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-[#FAF8F3]/15 backdrop-blur-xs border border-[#D8B45A]/50 flex items-center justify-center shrink-0">
              {getServiceIcon(service.icon)}
            </div>
            <span className="text-xs font-cinzel font-bold text-[#FAF8F3] tracking-wider uppercase truncate">
              {service.titleEn}
            </span>
          </div>
          <span className="text-[10px] text-[#FFD97D] font-medium shrink-0">
            Visual
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
            {cardTitle}
          </h3>

          <p className="text-xs sm:text-sm text-[#554961] mt-2 leading-relaxed line-clamp-2">
            {service.description}
          </p>

          {service.features && service.features.length > 0 && (
            <ul className="mt-3 space-y-1.5 border-t border-[#E7DED0]/70 pt-3">
              {service.features.slice(0, 2).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-[#554961]">
                  <span className="text-[#B88A2A] font-bold leading-tight" aria-hidden="true">·</span>
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-[#E7DED0]/80 flex flex-col gap-2.5">
          <a
            href={`https://wa.me/917986877465?text=${encodeURIComponent(`🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "${service.title} (${service.titleEn})" के संबंध में परामर्श और वैदिक मार्गदर्शन चाहिए।`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs shadow-xs transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{waLabel}</span>
          </a>

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#554961]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>{privateLabel}</span>
            </span>

            <a
              href={`/services/${service.id}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (onSelectService) {
                  onSelectService(service);
                }
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FA8] hover:text-[#3B246B] py-1 px-2 rounded-lg hover:bg-[#FAF8F3] transition-colors min-h-[36px]"
            >
              <span>{detailsLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B88A2A]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
