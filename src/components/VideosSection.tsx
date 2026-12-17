import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  X,
  ArrowRight,
  Clock,
  Eye
} from 'lucide-react';
import { VideoItem } from '../types';
import { ASTROLOGY_VIDEOS } from '../data/astrologyData';

interface VideosSectionProps {
  onOpenConsultation?: (topic?: string) => void;
}

const STORY_DURATION_MS = 10000;

export const VideosSection: React.FC<VideosSectionProps> = ({ onOpenConsultation }) => {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    if (selectedVideo) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVideo]);

  // Smooth 10-second animated visual story timer
  useEffect(() => {
    if (!selectedVideo || !isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + 100;
        return next >= STORY_DURATION_MS ? 0 : next;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [selectedVideo, isPlaying]);

  const handleOpenModal = (video: VideoItem) => {
    setSelectedVideo(video);
    setIsPlaying(true);
    setElapsedMs(0);
  };

  const handleCloseModal = () => {
    setSelectedVideo(null);
    setIsPlaying(false);
    setElapsedMs(0);
  };

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    setElapsedMs(0);
    setIsPlaying(true);
  };

  const progressPct = Math.min(100, (elapsedMs / STORY_DURATION_MS) * 100);
  const elapsedSec = Math.floor(elapsedMs / 1000);

  return (
    <section
      id="astrology-videos-section"
      className="relative py-6 sm:py-8 lg:py-8 bg-[#F3EEE4] border-t border-[#E7DED0] overflow-hidden"
    >
      {/* Subtle background ambient light */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-[#5B3FA8]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-[#8A671F] tracking-wider font-cinzel mb-2">
            Visual Insights · 10 Sec Previews
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-vedic text-[#241B2F] leading-tight text-balance">
            ज्योतिषीय अंतर्दृष्टि <span className="gold-gradient-text">दृश्य संग्रह</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[#52485D] leading-relaxed">
            वैदिक ज्ञान, कुंडली, वास्तु और जीवन मार्गदर्शन पर आधारित संक्षिप्त एवं सुरुचिपूर्ण दृश्य प्रस्तुति।
          </p>
        </div>

        {/* 6 Visual Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {ASTROLOGY_VIDEOS.map((video) => (
            <button
              key={video.id}
              type="button"
              id={`video-card-${video.id}`}
              onClick={() => handleOpenModal(video)}
              className="group text-left bg-[#FFFFFF] rounded-2xl border border-[#E7DED0] hover:border-[#5B3FA8]/60 shadow-xs hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col justify-between cursor-pointer transform hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FA8]"
            >
              <div className="w-full">
                {/* Thumbnail Box (16:9) */}
                <div className="relative aspect-[16/9] w-full bg-[#241B2F] overflow-hidden">
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    width={720}
                    height={405}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1529]/90 via-[#1E1529]/25 to-transparent" />

                  {/* Center Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-[#5B3FA8]/90 group-hover:bg-[#5B3FA8] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200 border border-white/30">
                      <Play className="w-5 h-5 fill-white text-white translate-x-0.5" />
                    </div>
                  </div>

                  {/* Clean Bottom Metadata inside Scrim */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white/95 pointer-events-none">
                    <span className="truncate font-medium">{video.subtitle}</span>
                    <span className="inline-flex items-center gap-1 shrink-0 text-[#FFDE82] tabular-nums">
                      <Clock className="w-3 h-3" />
                      <span>{video.duration}</span>
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5">
                  <p className="text-xs font-medium text-[#8A671F] mb-1.5 tabular-nums">
                    {video.number}. {video.category}
                  </p>
                  <h3 className="text-lg font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-snug">
                    {video.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6F6578] mt-1.5 leading-relaxed line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="w-full px-5 py-3.5 bg-[#FAF8F3] border-t border-[#E7DED0]/70 flex items-center justify-between text-xs font-bold text-[#5B3FA8] min-h-[44px]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#6F6578]">
                  <Eye className="w-3.5 h-3.5 text-[#B88A2A]" />
                  <span>Visual Story</span>
                </span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>पूर्वावलोकन देखें</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B88A2A]" />
                </span>
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* ==================================================
          ANIMATED VISUAL STORY MODAL (Zero 404 Video Flashes)
         ================================================== */}
      {selectedVideo && (
        <div
          id="astrology-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl bg-[#241B2F] text-white border border-[#D8B45A]/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#1A1324]">
              <div className="min-w-0 pr-3">
                <p className="text-[11px] text-[#D8B45A] font-medium tabular-nums">
                  {selectedVideo.number} · {selectedVideo.category}
                </p>
                <h3 className="text-base sm:text-lg font-bold font-vedic text-[#FAF8F3] leading-tight truncate">
                  {selectedVideo.title}
                </h3>
              </div>

              <button
                type="button"
                id="modal-close-button"
                onClick={handleCloseModal}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Animated Ken Burns Visual Canvas (16:9) */}
            <div className="relative aspect-[16/9] w-full bg-[#120E17] overflow-hidden">
              <img
                src={selectedVideo.thumbnailUrl}
                alt={selectedVideo.title}
                width={720}
                height={405}
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover object-top kenburns-stage ${
                  isPlaying ? 'kenburns-running' : 'kenburns-paused'
                }`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120E17]/95 via-[#120E17]/40 to-[#120E17]/20" />

              {/* Center Story Caption */}
              <div className="absolute inset-0 flex flex-col items-center justify-end text-center px-6 pb-16 sm:pb-20 z-10">
                <h4 className="text-xl sm:text-2xl font-bold font-vedic text-[#FAF8F3] drop-shadow-md">
                  {selectedVideo.subtitle}
                </h4>
                <p className="text-xs sm:text-sm text-white/85 mt-2 leading-relaxed max-w-xl drop-shadow">
                  {selectedVideo.visualDesc}
                </p>
              </div>

              {/* Playback Progress & Controls Bar */}
              <div className="absolute bottom-0 inset-x-0 z-20 px-4 pb-3 pt-4 bg-gradient-to-t from-black/85 to-transparent">
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mb-2.5">
                  <div
                    className="h-full bg-[#D8B45A] transition-[width] duration-100 ease-linear"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                      <span>{isPlaying ? 'रोकें' : 'चलाएं'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 transition-colors cursor-pointer"
                      aria-label="Restart preview"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-white/80 tabular-nums font-medium">
                    0:{elapsedSec.toString().padStart(2, '0')} / 0:10
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Bottom Details & Consultation CTA */}
            <div className="p-5 sm:p-6 bg-[#1A1422] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-md">
                  {selectedVideo.description}
                </p>
                <p className="mt-2 text-xs text-[#D8B45A]">
                  30+ Years Experience · Ph.D. Sanskrit · Confidential Consultation
                </p>
              </div>

              <div className="shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  id="modal-consult-button"
                  onClick={() => {
                    handleCloseModal();
                    if (onOpenConsultation) {
                      onOpenConsultation(selectedVideo.title);
                    }
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#5B3FA8] hover:bg-[#4A308E] text-white font-semibold text-sm shadow-md transition-colors cursor-pointer min-h-[46px] whitespace-nowrap"
                >
                  <span>इस विषय पर परामर्श लें</span>
                  <ArrowRight className="w-4 h-4 text-[#D8B45A]" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
