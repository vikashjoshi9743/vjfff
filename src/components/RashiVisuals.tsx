import React from 'react';

// ====================================================
// 12 HIGH-PRECISION VECTOR RASHI EMBLEMS & ARTWORK
// ====================================================

// 1. Mesh (Ram)
export const RashiMeshSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Stylized Ram Horns & Face */}
    <path
      d="M50 82 L50 48 M50 48 Q35 25 18 35 Q8 45 15 60 Q20 70 30 65 Q35 60 30 50 Q25 45 22 50 M50 48 Q65 25 82 35 Q92 45 85 60 Q80 70 70 65 Q65 60 70 50 Q75 45 78 50"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="50" cy="35" r="4" fill="currentColor" />
  </svg>
);

// 2. Vrishabh (Bull)
export const RashiVrishabhSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Bull Horns Arc and Sun Disc */}
    <circle cx="50" cy="62" r="22" stroke="currentColor" strokeWidth="6" />
    <path
      d="M20 28 Q35 48 50 48 Q65 48 80 28"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path d="M20 28 Q15 20 25 18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    <path d="M80 28 Q85 20 75 18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

// 3. Mithun (Twins)
export const RashiMithunSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Roman Duo Pillars with Upper & Lower Celestial Arcs */}
    <path d="M22 22 Q50 34 78 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M22 78 Q50 66 78 78" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M38 28 L38 72" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M62 28 L62 72" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <circle cx="38" cy="18" r="3.5" fill="currentColor" />
    <circle cx="62" cy="18" r="3.5" fill="currentColor" />
  </svg>
);

// 4. Kark (Crab)
export const RashiKarkSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Two Embracing Lunar Claws */}
    <circle cx="32" cy="38" r="14" stroke="currentColor" strokeWidth="5.5" />
    <path d="M46 38 Q75 35 78 20" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
    
    <circle cx="68" cy="62" r="14" stroke="currentColor" strokeWidth="5.5" />
    <path d="M54 62 Q25 65 22 80" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
  </svg>
);

// 5. Singh (Lion)
export const RashiSinghSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Solar Mane & Spiraling Lion's Tail */}
    <circle cx="32" cy="62" r="13" stroke="currentColor" strokeWidth="5.5" />
    <path
      d="M32 49 Q45 22 68 28 Q84 35 75 58 Q68 76 84 76 Q92 76 94 68"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
  </svg>
);

// 6. Kanya (Maiden)
export const RashiKanyaSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Elegant Celestial Wings & Wheat Ear */}
    <path
      d="M22 25 L22 75 M22 40 Q35 24 45 40 L45 75 M45 40 Q58 24 68 40 L68 78 Q68 88 58 88 Q48 88 56 70 L78 25"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M70 38 L86 46" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
);

// 7. Tula (Scales)
export const RashiTulaSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Beam of Justice & Cosmic Equilibrium */}
    <path d="M18 78 L82 78" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path
      d="M18 52 L36 52 Q50 24 64 52 L82 52"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 8. Vrishchik (Scorpio)
export const RashiVrishchikSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Scorpio Stinger */}
    <path
      d="M18 26 L18 70 M18 42 Q32 26 42 42 L42 70 M42 42 Q56 26 66 42 L66 74 Q66 84 76 84 L84 84"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M80 76 L88 84 L80 92" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 9. Dhanu (Archer)
export const RashiDhanuSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Archer's Arrow & Celestial Bow Cross */}
    <path d="M22 78 L78 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M48 22 L78 22 L78 52" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M35 80 L65 50" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
  </svg>
);

// 10. Makar (Sea-Goat)
export const RashiMakarSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Goat Horn and Aquatic Tail */}
    <path
      d="M20 30 L35 70 L48 40 Q58 20 68 38 Q78 58 64 76 Q52 90 44 80 Q38 72 48 64 Q60 56 75 70 Q85 82 82 92"
      stroke="currentColor"
      strokeWidth="5.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 11. Kumbh (Water Bearer)
export const RashiKumbhSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Dual Sacred Cosmic Waves */}
    <path
      d="M16 40 L28 28 L42 42 L56 28 L70 42 L84 28"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 68 L28 56 L42 70 L56 56 L70 70 L84 56"
      stroke="currentColor"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 12. Meen (Two Fish)
export const RashiMeenSvg: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Two Swimming Celestial Fish Connected by Golden Cord */}
    <path d="M30 18 Q50 50 30 82" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M70 18 Q50 50 70 82" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <path d="M16 50 L84 50" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// 12 Rashis Complete Structure
export const RASHIS_DATA = [
  { id: 'mesh', name: 'मेष', nameEn: 'Mesh (Ram)', SvgIcon: RashiMeshSvg, element: 'अग्नि (Fire)' },
  { id: 'vrishabh', name: 'वृषभ', nameEn: 'Vrishabh (Bull)', SvgIcon: RashiVrishabhSvg, element: 'पृथ्वी (Earth)' },
  { id: 'mithun', name: 'मिथुन', nameEn: 'Mithun (Twins)', SvgIcon: RashiMithunSvg, element: 'वायु (Air)' },
  { id: 'kark', name: 'कर्क', nameEn: 'Kark (Crab)', SvgIcon: RashiKarkSvg, element: 'जल (Water)' },
  { id: 'singh', name: 'सिंह', nameEn: 'Singh (Lion)', SvgIcon: RashiSinghSvg, element: 'अग्नि (Fire)' },
  { id: 'kanya', name: 'कन्या', nameEn: 'Kanya (Maiden)', SvgIcon: RashiKanyaSvg, element: 'पृथ्वी (Earth)' },
  { id: 'tula', name: 'तुला', nameEn: 'Tula (Scales)', SvgIcon: RashiTulaSvg, element: 'वायु (Air)' },
  { id: 'vrishchik', name: 'वृश्चिक', nameEn: 'Vrishchik (Scorpion)', SvgIcon: RashiVrishchikSvg, element: 'जल (Water)' },
  { id: 'dhanu', name: 'धनु', nameEn: 'Dhanu (Archer)', SvgIcon: RashiDhanuSvg, element: 'अग्नि (Fire)' },
  { id: 'makar', name: 'मकर', nameEn: 'Makar (Sea-Goat)', SvgIcon: RashiMakarSvg, element: 'पृथ्वी (Earth)' },
  { id: 'kumbh', name: 'कुंभ', nameEn: 'Kumbh (Water Bearer)', SvgIcon: RashiKumbhSvg, element: 'वायु (Air)' },
  { id: 'meen', name: 'मीन', nameEn: 'Meen (Two Fish)', SvgIcon: RashiMeenSvg, element: 'जल (Water)' },
];
