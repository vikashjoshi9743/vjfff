// Generic AI-Generated Astrologer & Vedic Visuals
// IMPORTANT: These are purely symbolic / conceptual astrology visuals, NOT photos of Pandit Sarwan Ji.

import vedicAstrologyImg from '../assets/images/vedic_astrology_portrait_1787041561268.webp';
import kundliConsultImg from '../assets/images/kundli_consult_portrait_1787041575534.webp';
import vastuExpertImg from '../assets/images/vastu_expert_portrait_1787041588883.webp';
import scholarImg from '../assets/images/scholar_portrait_1787041612899.webp';
import relationshipImg from '../assets/images/relationship_portrait_1787041624088.webp';
import guidanceImg from '../assets/images/guidance_portrait_1787041638195.webp';
import aboutPortraitImg from '../assets/images/about_astrologer_portrait_1787045736690.webp';

export interface PortraitVisualItem {
  id: string;
  number: string;
  title: string;
  theme: string;
  category: string;
  imageUrl: string;
  label: string; // e.g. "Astrology Visual"
  description: string;
}

export const ASTROLOGER_PORTRAITS: PortraitVisualItem[] = [
  {
    id: "portrait-vedic",
    number: "01",
    title: "वैदिक ज्योतिष परामर्श",
    theme: "Vedic Astrology",
    category: "VEDIC ASTROLOGY",
    imageUrl: vedicAstrologyImg,
    label: "Astrology Visual",
    description: "पारंपरिक संस्कृत ज्योतिष एवं ग्रहों के गहन अध्ययन का प्रतीकात्मक दृश्य।",
  },
  {
    id: "portrait-kundli",
    number: "02",
    title: "जन्म कुंडली विश्लेषण",
    theme: "Kundli Consultation",
    category: "KUNDLI ANALYSIS",
    imageUrl: kundliConsultImg,
    label: "Consultation Visual",
    description: "12 भावों और ग्रहों की स्थिति के विश्लेषण का पेशेवर ज्योतिषीय दृश्य।",
  },
  {
    id: "portrait-vastu",
    number: "03",
    title: "वास्तु शास्त्र मार्गदर्शन",
    theme: "Vastu Shastra",
    category: "VASTU CONSULTATION",
    imageUrl: vastuExpertImg,
    label: "Astrology Visual",
    description: "गृह एवं व्यावसायिक स्थलों में सकारात्मक ऊर्जा संतुलन का दृश्य।",
  },
  {
    id: "portrait-scholar",
    number: "04",
    title: "शास्त्रीय ज्ञान व परंपरा",
    theme: "Spiritual Knowledge",
    category: "VEDIC SCHOLARSHIP",
    imageUrl: scholarImg,
    label: "Vedic Knowledge Visual",
    description: "प्राचीन ग्रंथों एवं वैदिक साहित्य के अध्ययन पर आधारित दृश्य।",
  },
  {
    id: "portrait-relationship",
    number: "05",
    title: "संबंध एवं वैवाहिक परामर्श",
    theme: "Relationship Guidance",
    category: "RELATIONSHIP VISUAL",
    imageUrl: relationshipImg,
    label: "Consultation Visual",
    description: "आपसी समझ और संवाद में संतुलन हेतु ज्योतिषीय दृष्टिकोण।",
  },
  {
    id: "portrait-guidance",
    number: "06",
    title: "जीवन निर्णय एवं दिशा",
    theme: "Life Guidance",
    category: "LIFE GUIDANCE",
    imageUrl: guidanceImg,
    label: "Astrology Visual",
    description: "जीवन के महत्वपूर्ण मोड़ों पर विचारशील एवं समग्र मार्गदर्शन।",
  },
];

export const PORTRAIT_IMAGES = {
  vedicAstrology: vedicAstrologyImg,
  kundliConsult: kundliConsultImg,
  vastuExpert: vastuExpertImg,
  spiritualScholar: scholarImg,
  relationshipConsult: relationshipImg,
  lifeGuidance: guidanceImg,
  aboutPortrait: aboutPortraitImg,
};
