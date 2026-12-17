import React, { useState } from 'react';
import {
  Sparkles,
  MessageCircle,
  Phone,
  ShieldCheck,
  CheckCircle2,
  Heart,
  Briefcase,
  Users,
  Flame,
  ArrowRight,
  Clock,
  Lock,
  ChevronRight,
  Eye
} from 'lucide-react';
import { PANDIT_INFO } from '../data/astrologyData';
import { buildWhatsAppUrl } from '../utils/whatsappHelper';
import { useLanguage } from '../context/LanguageContext';

// Direct Image Imports for Guaranteed Fast Loading & Packaging
import exLoveImg from '../assets/images/breakup_argument_emotion_1793602150359.webp';
import loveProblemImg from '../assets/images/love_problem_tension_1793602130427.webp';
import loveMarriageImg from '../assets/images/love_marriage_couple_1793602148333.webp';
import husbandWifeImg from '../assets/images/husband_wife_tension_1793602151592.webp';
import marriageConflictImg from '../assets/images/marriage_conflict_distance_1793602150944.webp';
import familyDisputeImg from '../assets/images/family_serious_conversation_1793602172153.webp';
import careerJobImg from '../assets/images/career_worried_professional_1793602152075.webp';
import businessLossImg from '../assets/images/business_problem_challenges_1793602169747.webp';
import foreignTravelImg from '../assets/images/foreign_settlement_passport_1793602173297.webp';
import negativeEnergyImg from '../assets/images/vedic_remedies_ritual_1793602193027.webp';
import kundliDoshaImg from '../assets/images/kundli_reading_consultation_1793602171591.webp';
import personalConsultImg from '../assets/images/personal_consultation_room_1793602193478.webp';

export interface ProblemItem {
  id: string;
  category: 'love' | 'dispute' | 'career' | 'spiritual';
  title: string;
  titleEn: string;
  tag: string;
  image: string;
  description: string;
  symptoms: string[];
  serviceSlug: string;
  whatsappText: string;
}

export const PROBLEMS_DATA: ProblemItem[] = [
  {
    id: 'bring-ex-back',
    category: 'love',
    title: 'खोया प्यार व पुनः जुड़ाव मार्गदर्शन',
    titleEn: 'Lost Love & Reconnection Guidance',
    tag: 'अधिक पूछा जाने वाला • गोपनीय',
    image: exLoveImg,
    description: 'यदि आपका साथी बिना बताए दूर हो गया है, बातचीत बंद कर दी है या गलतफहमी से रिश्ता तनाव में है, तो वैदिक ग्रह शांति व सात्विक मार्गदर्शन से स्पष्टता पाएं।',
    symptoms: [
      'साथी ने संवाद रोक दिया है या दूरी आ गई है',
      'तीसरे व्यक्ति की गलतफहमी से रिश्ते में तनाव',
      'पारस्परिक सम्मान और शांति के साथ सुलह की राह'
    ],
    serviceSlug: 'love-relationship',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "रिश्ते में पुनः जुड़ाव व प्रेम मार्गदर्शन" के संबंध में गोपनीय वैदिक परामर्श चाहिए। कृपया मेरा मार्गदर्शन करें।'
  },
  {
    id: 'love-marriage-approval',
    category: 'love',
    title: 'मनचाहा प्रेम विवाह व परिवार को मनाना',
    titleEn: 'Love Marriage & Parents Approval',
    tag: 'अंतरजातीय विवाह • ग्रह शांति',
    image: loveMarriageImg,
    description: 'यदि आप किसी से सच्चा प्रेम करते हैं परंतु माता-पिता या समाज विवाह के लिए तैयार नहीं है, तो 7वें व 5वें भाव के ग्रह दोष दूर कर परिवार की सहमती पाएं।',
    symptoms: [
      'माता-पिता या रिश्तेदार प्रेम विवाह के विरुद्ध हैं',
      'जाति-बिरादरी या कुंडली मिलान में आ रही अड़चनें',
      'विवाह की तारीख पक्की होने में बार-बार रुकावट'
    ],
    serviceSlug: 'love-marriage',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "मनचाहा प्रेम विवाह व माता-पिता को मनाना (Love Marriage Solution)" के लिए गुप्त मार्गदर्शन चाहिए।'
  },
  {
    id: 'husband-wife-dispute',
    category: 'dispute',
    title: 'पति-पत्नी में क्लेश व अनबन',
    titleEn: 'Husband-Wife Dispute & Discord',
    tag: 'तलाक रोकने हेतु • गृह शांति',
    image: husbandWifeImg,
    description: 'छोटी-छोटी बातों पर झगड़े, एक-दूसरे के प्रति अविश्वास, ससुराल का अत्यधिक हस्तक्षेप या तलाक की नौबत आ चुकी हो तो दांपत्य जीवन में पुनः मधुरता लाएं।',
    symptoms: [
      'रोजाना गृह क्लेश और मानसिक अशांति का माहौल',
      'पति या पत्नी का बात-बात पर नाराज़ होना या घर छोड़ना',
      'तलाक या कानूनी विवाद को आपसी प्रेम से समाप्त करना'
    ],
    serviceSlug: 'marriage-problem-solution',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "पति-पत्नी में क्लेश व अनबन (Husband-Wife Dispute Solution)" के निवारण हेतु वैदिक समाधान चाहिए।'
  },
  {
    id: 'breakup-distance',
    category: 'love',
    title: 'ब्रेकअप व रिश्ते में अचानक दूरी',
    titleEn: 'Breakup Problem & Relationship Healing',
    tag: 'रिश्ता बचाएं • भावनात्मक उपचार',
    image: marriageConflictImg,
    description: 'सालों पुराना गहरा रिश्ता अचानक ठंडा पड़ गया हो, पार्टनर का व्यवहार बदल गया हो तो शुक्र व चंद्र दोष के प्रामाणिक वैदिक उपायों से संतुलन लाएं।',
    symptoms: [
      'पार्टनर का व्यवहार अचानक बेरुखा व उदासीन हो जाना',
      'बिना किसी बड़ी वजह के रिश्ता टूटने के कगार पर',
      'विश्वास की कमी और लगातार गलतफहमियां'
    ],
    serviceSlug: 'relationship-problem-solution',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "ब्रेकअप व रिश्ते में अचानक दूरी (Breakup Solution)" के लिए गुप्त परामर्श चाहिए।'
  },
  {
    id: 'family-inlaw-conflict',
    category: 'dispute',
    title: 'ससुराल व पारिवारिक विवाद',
    titleEn: 'In-Laws & Family Peace Solutions',
    tag: 'पारिवारिक सौहार्द • सुख-शांति',
    image: familyDisputeImg,
    description: 'सास-बहू के झगड़े, देवर-जेठानी की तकरार या संयुक्त परिवार में लगातार तनाव के कारण घर का सुख-चैन छिन गया हो तो शुद्ध वैदिक उपायों से शांति लाएं।',
    symptoms: [
      'सास-ससुर या ननद से तालमेल न बैठना',
      'पारिवारिक कलह से मानसिक शांति का भंग होना',
      'घर में हमेशा नकारात्मकता और तनाव का वातावरण'
    ],
    serviceSlug: 'family',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "ससुराल व पारिवारिक विवाद (Family Dispute Solution)" के लिए वैदिक उपाय चाहिए।'
  },
  {
    id: 'career-job-hurdles',
    category: 'career',
    title: 'नौकरी, करियर व प्रमोशन में रुकावट',
    titleEn: 'Career, Job Promotion & Stability',
    tag: 'सूर्य-शनि अनुकूलता • कर्म भाव',
    image: careerJobImg,
    description: 'मेहनत के बाद भी मनचाही नौकरी न मिलना, बार-बार इंटरव्यू में असफलता, सहकर्मियों द्वारा षड्यंत्र या प्रमोशन रुकने पर सटीक दशम भाव उपचार कराएं।',
    symptoms: [
      'कड़ी मेहनत के बावजूद योग्यता अनुसार पद न मिलना',
      'ऑफिस की राजनीति और बॉस से बेवजह अनबन',
      'नई नौकरी मिलने में अत्यधिक देरी और अनिश्चितता'
    ],
    serviceSlug: 'career-growth',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "नौकरी, करियर व प्रमोशन में रुकावट (Career Guidance)" हेतु अपनी जन्म कुंडली दिखानी है।'
  },
  {
    id: 'business-financial-loss',
    category: 'career',
    title: 'व्यापार में घाटा व रुका हुआ धन',
    titleEn: 'Business Loss & Financial Growth',
    tag: 'लक्ष्मी योग • व्यापार वृद्धि',
    image: businessLossImg,
    description: 'दुकान या व्यापार में ग्राहक न आना, लगातार नुकसान होना, उधार दिया पैसा वापस न मिलना या पार्टनरशिप में धोखा मिलने पर व्यापार वृद्धि अनुष्ठान।',
    symptoms: [
      'कारोबार में बिक्री का अचानक गिर जाना',
      'मार्केट में फंसा हुआ धन वापस न आना',
      'व्यापारिक स्थान में वास्तु दोष व नजर दोष'
    ],
    serviceSlug: 'business-problem-guidance',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "व्यापार में घाटा व आर्थिक समस्या (Business & Finance Remedies)" के लिए परामर्श चाहिए।'
  },
  {
    id: 'foreign-travel-visa',
    category: 'career',
    title: 'विदेश यात्रा, वीज़ा व सेटलमेंट',
    titleEn: 'Foreign Travel & PR Visa Solutions',
    tag: '12वां भाव योग • वीज़ा सफलता',
    image: foreignTravelImg,
    description: 'विदेश जाकर पढ़ाई या नौकरी करने का सपना है पर बार-बार वीज़ा रिजेक्ट हो रहा है? कुंडली के 9वें व 12वें भाव के विदेश योग को जागृत करें।',
    symptoms: [
      'बार-बार वीज़ा रिजेक्शन और फाइल रुक जाना',
      'विदेश में पीआर (PR) या वर्क परमिट मिलने में बाधा',
      'विदेश यात्रा में अचानक रुकावटें आना'
    ],
    serviceSlug: 'visa-relocation',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "विदेश यात्रा व वीज़ा समस्या (Foreign Travel & Visa Astrology)" के संबंध में मार्गदर्शन चाहिए।'
  },
  {
    id: 'evil-eye-negative-energy',
    category: 'spiritual',
    title: 'बुरी नज़र व नकारात्मक ऊर्जा निवारण',
    titleEn: 'Evil Eye & Negative Energy Removal',
    tag: 'नज़र दोष • तंत्र-बाधा शांति',
    image: negativeEnergyImg,
    description: 'घर में बीमारी का न छूटना, अचानक बने बनाए काम बिगड़ना, भारीपन महसूस होना या किसी की ईर्ष्या/बुरी नज़र से रक्षा हेतु महामृत्युंजय व भैरव कवच उपाय।',
    symptoms: [
      'घर में बिना कारण भारीपन, बेचैनी व कलह रहना',
      'स्वास्थ्य का बार-बार खराब होना और दवा असर न करना',
      'अचानक काम धंधा ठप होना या बनते काम बिगड़ना'
    ],
    serviceSlug: 'grah-analysis',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "बुरी नज़र व नकारात्मक ऊर्जा निवारण (Evil Eye & Negative Energy Removal)" हेतु वैदिक उपाय चाहिए।'
  },
  {
    id: 'manglik-delayed-marriage',
    category: 'spiritual',
    title: 'मांगलिक दोष व विवाह में अत्यधिक देरी',
    titleEn: 'Manglik Dosha & Delayed Marriage',
    tag: 'दोष शांति • शीघ्र विवाह योग',
    image: kundliDoshaImg,
    description: 'उम्र बीत रही है परंतु मनपसंद रिश्ता तय नहीं हो रहा, मांगलिक दोष, कालसर्प या गुरु चांडाल दोष के कारण रिश्ते टूट रहे हैं तो कुंभ विवाह व शांति उपाय।',
    symptoms: [
      'रिश्ते तो आते हैं पर अंतिम समय में बात टूट जाती है',
      'मांगलिक दोष के कारण कुंडली का न मिलना',
      'विवाह योग में आ रही कुंडली बाधाएं'
    ],
    serviceSlug: 'kundli-analysis',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "मांगलिक दोष व विवाह में देरी (Manglik Dosha & Delayed Marriage)" के लिए कुंडली समाधान चाहिए।'
  },
  {
    id: 'love-attraction-special',
    category: 'love',
    title: 'आकर्षण व रिश्ते में प्यार बढ़ाना',
    titleEn: 'Love Attraction & Bonding Remedies',
    tag: 'कामदेव-शुक्र साधना • मधुर संबंध',
    image: loveProblemImg,
    description: 'यदि रिश्ते में आकर्षण खत्म हो चुका है, साथी किसी तीसरे के प्रभाव में है या आपको नजरअंदाज कर रहा है, तो सात्विक वैदिक उपायों से आकर्षण वापस लाएं।',
    symptoms: [
      'साथी का ध्यान किसी अन्य व्यक्ति की तरफ भटकना',
      'रिश्ते से रोमांस और परवाह का समाप्त हो जाना',
      'अपने साथी को हमेशा के लिए अपना बनाए रखना'
    ],
    serviceSlug: 'love-relationship',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "रिश्ते में आकर्षण व प्यार बढ़ाने (Love Attraction Remedies)" के लिए व्यक्तिगत उपाय चाहिए।'
  },
  {
    id: 'personal-1on1-consultation',
    category: 'spiritual',
    title: 'संपूर्ण जीवन कुंडली व्यक्तिगत परामर्श',
    titleEn: '1-on-1 Complete Personal Kundli Analysis',
    tag: 'हरिद्वार पीठ • 30+ वर्ष अनुभव',
    image: personalConsultImg,
    description: 'अपने जीवन के भूत, वर्तमान और भविष्य की सभी घटनाओं, शुभ-अशुभ दशाओं, रत्न परामर्श व ग्रहों के प्रभाव का गुरुजी से व्यक्तिगत रूप से फोन/वीडियो पर विश्लेषण।',
    symptoms: [
      'जन्म कुंडली के सभी 12 भावों का सटीक विश्लेषण',
      'आने वाले 5 वर्षों का करियर, धन व स्वास्थ्य फल',
      'भाग्यशाली रत्न, रुद्राक्ष एवं अनुकूल दिशा की जानकारी'
    ],
    serviceSlug: 'kundli-analysis',
    whatsappText: '🙏 प्रणाम पंडित सरवन जी (हरिद्वार) 🙏\n\nमुझे "संपूर्ण जन्म कुंडली का 1-to-1 व्यक्तिगत विश्लेषण (Complete Kundli Consultation)" करवाना है।'
  }
];

interface ProblemSolutionsShowcaseProps {
  onOpenConsultation?: (topic?: string) => void;
  onSelectServiceSlug?: (slug: string) => void;
}

export const ProblemSolutionsShowcase: React.FC<ProblemSolutionsShowcaseProps> = ({
  onOpenConsultation,
  onSelectServiceSlug
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'love' | 'dispute' | 'career' | 'spiritual'>('all');
  const { t } = useLanguage();

  const filteredProblems = activeTab === 'all'
    ? PROBLEMS_DATA
    : PROBLEMS_DATA.filter((item) => item.category === activeTab);

  const getWhatsAppLink = (problem: ProblemItem) => {
    return buildWhatsAppUrl(problem.whatsappText);
  };

  return (
    <section
      id="problem-solutions-showcase"
      className="relative py-6 sm:py-8 lg:py-8 bg-gradient-to-b from-[#FAF8F3] via-[#F5EFE6] to-[#FAF8F3] border-t border-b border-[#E7DED0]"
    >
      {/* Background Sacred Geometry & Ambient Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(#D8B45A_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-[#5B3FA8]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================= */}
        {/* SECTION HEADER                                            */}
        {/* ========================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[#241B2F] border border-[#D8B45A] text-xs font-bold text-[#FFDE82] mb-4 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#D8B45A]" />
            <span>{t.problems.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-vedic text-[#241B2F] leading-tight">
            {t.problems.headingStart} <span className="gold-gradient-text">{t.problems.headingHighlight}</span>
          </h2>

          <p className="mt-3 text-base sm:text-lg font-medium text-[#5B3FA8]">
            {t.problems.subtitle}
          </p>

          <p className="mt-2 text-xs sm:text-sm text-[#6F6578] max-w-2xl mx-auto">
            {t.problems.subtext}
          </p>

          {/* Quick Trust Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-[#241B2F] font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E7DED0] shadow-xs">
              <Lock className="w-3.5 h-3.5 text-[#B88A2A]" />
              <span>{t.problems.trustSecret}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E7DED0] shadow-xs">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.problems.trustFast}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E7DED0] shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5B3FA8]" />
              <span>{t.problems.trustHappy}</span>
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* CATEGORY FILTER TABS (Mobile Touch-Friendly & Scrollable)  */}
        {/* ========================================================= */}
        <div className="flex items-center justify-start sm:justify-center sm:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-4 mb-8 sm:mb-12 px-1">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'all'
                ? 'bg-[#241B2F] text-[#FFDE82] border-2 border-[#D8B45A] shadow-md shadow-[#241B2F]/20 scale-102'
                : 'bg-white text-[#241B2F] hover:bg-[#FAF8F3] border border-[#E7DED0]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D8B45A]" />
            <span>{t.problems.tabs.all} ({PROBLEMS_DATA.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('love')}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'love'
                ? 'bg-[#241B2F] text-[#FFDE82] border-2 border-[#D8B45A] shadow-md shadow-[#241B2F]/20 scale-102'
                : 'bg-white text-[#241B2F] hover:bg-[#FAF8F3] border border-[#E7DED0]'
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-rose-500" />
            <span>{t.problems.tabs.love}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dispute')}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'dispute'
                ? 'bg-[#241B2F] text-[#FFDE82] border-2 border-[#D8B45A] shadow-md shadow-[#241B2F]/20 scale-102'
                : 'bg-white text-[#241B2F] hover:bg-[#FAF8F3] border border-[#E7DED0]'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-amber-600" />
            <span>{t.problems.tabs.dispute}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('career')}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'career'
                ? 'bg-[#241B2F] text-[#FFDE82] border-2 border-[#D8B45A] shadow-md shadow-[#241B2F]/20 scale-102'
                : 'bg-white text-[#241B2F] hover:bg-[#FAF8F3] border border-[#E7DED0]'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 text-blue-600" />
            <span>{t.problems.tabs.career}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('spiritual')}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'spiritual'
                ? 'bg-[#241B2F] text-[#FFDE82] border-2 border-[#D8B45A] shadow-md shadow-[#241B2F]/20 scale-102'
                : 'bg-white text-[#241B2F] hover:bg-[#FAF8F3] border border-[#E7DED0]'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-purple-600" />
            <span>{t.problems.tabs.spiritual}</span>
          </button>
        </div>

        {/* ========================================================= */}
        {/* PROBLEMS GRID (Responsive: 1 col mobile, 2 col tablet, 3 col desktop) */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProblems.map((problem) => {
            const loc = t.problems.cards[problem.id];
            const cardTitle = loc?.title || problem.title;
            const cardTag = loc?.tag || problem.tag;
            const cardDesc = loc?.description || problem.description;
            const cardSymptoms = loc?.symptoms || problem.symptoms;
            return (
            <div
              key={problem.id}
              className="luxury-card group rounded-2xl bg-white border border-[#E7DED0] hover:border-[#D8B45A] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative"
            >
              {/* Card Image Container */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] bg-[#241B2F] overflow-hidden">
                <img
                  src={problem.image}
                  alt={`${cardTitle} - ${problem.titleEn}`}
                  width={720}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Dark Gradient Overlay for legible text */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1427]/95 via-[#1D1427]/30 to-transparent pointer-events-none" />

                {/* Top Badge: Problem Tag */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1D1427]/85 backdrop-blur-md border border-[#D8B45A]/70 text-[10px] font-bold text-[#FFDE82] shadow-md">
                    <span>{cardTag}</span>
                  </span>

                  <span className="p-1 rounded-md bg-[#1D1427]/80 backdrop-blur-xs text-[#FAF8F3]/80 border border-white/10 text-[10px] font-semibold">
                    {t.problems.confidentialBadge}
                  </span>
                </div>

                {/* Bottom Image Overlay: English Title */}
                <div className="absolute bottom-3 left-3 right-3 z-10">
                  <div className="text-[11px] font-cinzel font-bold text-[#FFDE82] tracking-wider uppercase truncate">
                    {problem.titleEn}
                  </div>
                </div>
              </div>

              {/* Card Content Body */}
              <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                <div>
                  {/* Localized Title */}
                  <h3 className="text-xl sm:text-2xl font-bold font-vedic text-[#241B2F] group-hover:text-[#5B3FA8] transition-colors leading-tight">
                    {cardTitle}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-xs sm:text-sm text-[#6F6578] leading-relaxed line-clamp-3">
                    {cardDesc}
                  </p>

                  {/* Symptoms / Pain Points */}
                  <div className="mt-3.5 pt-3 border-t border-[#E7DED0]/80">
                    <span className="text-[11px] font-bold text-[#B88A2A] uppercase tracking-wider block mb-2">
                      {t.problems.symptomsHeading}
                    </span>
                    <ul className="space-y-1.5">
                      {cardSymptoms.map((symptom, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#241B2F]/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                          <span className="leading-snug">{symptom}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Direct Action Area: WhatsApp Button + Call Button */}
                <div className="mt-5 pt-3 border-t border-[#E7DED0] space-y-2.5">
                  {/* Primary Direct WhatsApp Button */}
                  <a
                    href={getWhatsAppLink(problem)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm shadow-md active:scale-98 transition-all min-h-[46px]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{t.problems.waBtn}</span>
                  </a>

                  {/* Secondary Call & Details Row */}
                  <div className="flex items-center gap-2">
                    {/* Direct Call Button */}
                    <a
                      href={`tel:+91${PANDIT_INFO.phone}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF8F3] hover:bg-[#F3EEE4] border border-[#D8B45A]/70 text-[#241B2F] font-bold text-xs transition-colors min-h-[40px]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#B88A2A]" />
                      <span>{t.problems.callBtn}</span>
                    </a>

                    {/* Book Form / Deep Details Button */}
                    <button
                      type="button"
                      onClick={() => {
                        if (onSelectServiceSlug) {
                          onSelectServiceSlug(problem.serviceSlug);
                        } else if (onOpenConsultation) {
                          onOpenConsultation(problem.title);
                        }
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-[#241B2F] hover:bg-[#3B246B] text-white font-bold text-xs transition-colors cursor-pointer min-h-[40px]"
                    >
                      <span>{t.problems.detailsBtn}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#D8B45A]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* ========================================================= */}
        {/* EMERGENCY RELATIONSHIP HELPLINE STRIP (High Conversion)   */}
        {/* ========================================================= */}
        <div className="mt-14 sm:mt-16 rounded-3xl bg-gradient-to-r from-[#241B2F] via-[#3B246B] to-[#241B2F] p-6 sm:p-10 border-2 border-[#D8B45A] shadow-2xl text-white relative overflow-hidden">
          {/* Subtle Ambient Light */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D8B45A]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 text-center lg:text-left">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10 border border-[#D8B45A]/60 text-xs font-bold text-[#FFDE82] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#D8B45A]" />
                <span>{t.problems.helplineBadge}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-vedic text-white leading-tight">
                {t.problems.helplineHeading}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#FAF8F3]/85 leading-relaxed">
                {t.problems.helplineDesc}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto shrink-0">
              {/* Big Direct WhatsApp Button */}
              <a
                href={PANDIT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-sm sm:text-base shadow-xl active:scale-95 transition-all min-h-[50px]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.problems.helplineWa}</span>
              </a>

              {/* Direct Phone Call Button */}
              <a
                href={`tel:+91${PANDIT_INFO.phone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-[#D8B45A] text-[#FFDE82] hover:text-white font-bold text-sm sm:text-base active:scale-95 transition-all min-h-[50px]"
              >
                <Phone className="w-4 h-4 text-[#D8B45A]" />
                <span>+91 7986877465</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

