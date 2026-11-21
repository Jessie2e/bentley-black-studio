import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Film,
  FolderOpen,
  HelpCircle,
  Info,
  Mail,
  MapPin,
  Menu,
  Mic2,
  Music,
  Phone,
  Send,
  Shield,
  Sparkles,
  Stage,
  User,
  Video,
  X,
} from 'lucide-react';

/**
 * ============================================================================
 * 1. CONFIGURATION & VERIFIED STUDIO DATA
 * ============================================================================
 */

const SITE_CONFIG = {
  name: 'The Bentley Black Studio',
  shortName: 'BENTLEY BLACK',
  tagline: 'The Art of Becoming',
  city: 'Memphis, Tennessee',
  region: 'TN',
  domain: 'https://bentleyblackstudio.com', // Update to final Cloudflare Pages custom domain
  email: 'bentleyblackstudio@gmail.com',
  hours: [
    { days: 'Monday', time: 'Closed', closed: true },
    { days: 'Tuesday – Friday', time: '1:00 PM – 6:00 PM', closed: false },
    { days: 'Saturday', time: '10:00 AM – 2:00 PM', closed: false },
    { days: 'Sunday', time: 'Closed', closed: true },
  ],
  socials: [
    { label: 'Instagram', handle: '@bentleyblackstudio', href: '#instagram-placeholder' },
    { label: 'YouTube', handle: 'Bentley Black Studio', href: '#youtube-placeholder' },
  ],
};

/**
 * CAL.COM SCHEDULING CONFIGURATION
 * Replace `calLink` with Bentley's live Cal.com username/event slug (e.g., "bentley-black/consultation")
 * once his Cal.com account is connected.
 */
const CAL_CONFIG = {
  calLink: 'YOUR_CAL_USERNAME/consultation',
  namespace: 'bentley-black-studio',
  eventTypes: [
    {
      id: 'consultation',
      slug: 'consultation',
      label: 'Introductory Studio Consultation',
      audience: 'New Students & Parents',
      description:
        'An introductory conversation and vocal/artistic goal assessment to determine the right coaching pathway in Memphis or online.',
    },
    {
      id: 'vocal-audition',
      slug: 'vocal-audition-coaching',
      label: 'Private Vocal & Audition Coaching',
      audience: 'Current & Incoming Performers',
      description:
        'One-on-one vocal technique, acting-through-song, and musical theatre audition cut preparation.',
    },
    {
      id: 'dance-movement',
      slug: 'musical-theatre-dance',
      label: 'Musical Theatre Dance & Movement',
      audience: 'Private or Small-Group',
      description:
        'Targeted movement confidence, theatrical styling, and dance-call readiness.',
    },
  ],
};

/**
 * FORMSPREE INQUIRY CONFIGURATION
 * Replace `endpoint` with your live Formspree form endpoint (e.g., "https://formspree.io/f/xabcdefg").
 */
const FORMSPREE_CONFIG = {
  endpoint: 'https://formspree.io/f/YOUR_FORMSPREE_ID',
};

/**
 * ============================================================================
 * 2. CENTRALIZED VISUAL ASSET MANIFEST
 * Keep the referenced image files together in `public/assets/`.
 * ============================================================================
 */
const STUDIO_BRAND_LOGOS = {
  wordmark: {
    id: 'L1',
    filename: 'The Bentley Black Studio Logo Transparent.png',
    src: '/assets/The Bentley Black Studio Logo Transparent.png',
    alt: 'The Bentley Black Studio stacked typewriter serif wordmark',
    usage: 'Header Navigation & Footer Brand Signature',
  },
  micStand: {
    id: 'L2',
    filename: 'microphone-cropped.png',
    src: '/assets/microphone-cropped.png',
    alt: 'Vintage microphone on stand with S-curve cable silhouette emblem',
    usage: 'Header Lockup, Editorial Statement Emblem & Footer Mark',
  },
};

const STUDIO_ASSETS = {
  heroStage: {
    id: '01',
    filename: 'bentleyonstage-sparkly.jpg',
    src: '/assets/bentleyonstage-sparkly.jpg',
    alt: 'Bentley Black standing full length onstage in a colorful vest, one arm extended',
    caption: 'Bentley Black onstage — theatrical performance & stage command',
    usage: 'Homepage Hero Focal Portrait',
    objectPosition: 'center center',
    objectFit: 'contain',
    aspectClass: 'aspect-[3/4]',
    palette: 'from-[#713A4D] via-[#642F45] to-[#211F23]',
  },
  aboutPortrait: {
    id: '02',
    filename: 'meetbentley.jpg',
    src: '/assets/meetbentley.jpg',
    alt: 'Warm editorial portrait of performing arts coach Bentley Black in a blazer',
    caption: 'Bentley Black — Founder & Principal Coach, Memphis, Tennessee',
    usage: 'Homepage & About Page Editorial Portrait',
    objectPosition: 'center 18%',
    aspectClass: 'aspect-[4/5]',
    palette: 'from-[#1E335C] via-[#642F45] to-[#211F23]',
  },
  vocalMic: {
    id: '03',
    filename: 'clientsinging.jpg',
    src: '/assets/clientsinging.jpg',
    alt: 'Singer performing onstage during a musical theatre production',
    caption: 'Vocal Performance & Technique — finding an authentic, resonant sound',
    usage: 'Discipline 01 & Vocal Coaching Memphis Page',
    objectPosition: 'center 17%',
    aspectClass: 'aspect-[16/10]',
    palette: 'from-[#642F45] via-[#642F45] to-[#211F23]',
  },
  danceMovementStage: {
    id: '05',
    filename: 'bentleyperformingwithensemble.jpg',
    src: '/assets/bentleyperformingwithensemble.jpg',
    alt: 'Bentley Black performing with an ensemble onstage',
    caption: 'Dynamic stage choreography & physical storytelling in performance',
    usage: 'Discipline 03 & Musical Theatre Dance Lessons Page',
    objectPosition: 'center center',
    aspectClass: 'aspect-[3/4]',
    palette: 'from-[#642F45] via-[#14223E] to-[#211F23]',
  },
  beautyBeastStage: {
    id: '06',
    filename: 'beautyandthebeaast.jpg',
    src: '/assets/beautyandthebeaast.jpg',
    alt: 'Performers in costume onstage under warm lighting',
    caption: 'Dramatic character presence and theatrical craft',
    usage: 'About Bentley & Stage Craft Feature',
    objectPosition: 'center 20%',
    aspectClass: 'aspect-square',
    palette: 'from-[#713A4D] via-[#0F182B] to-[#211F23]',
  },
  pianoWithClient: {
    id: '14', filename: 'bentatpianosingingwithclient-caroleking.jpg', src: '/assets/bentatpianosingingwithclient-caroleking.jpg',
    alt: 'Bentley Black at a piano with a fellow performer onstage', caption: 'Musical collaboration onstage',
    usage: 'Vocal coaching overview and detail', objectPosition: 'center center', aspectClass: 'aspect-[16/10]'
  },
  kidsPerformingWithFans: {
    id: '15', filename: 'kidsperformswithfans.png', src: '/assets/kidsperformswithfans.png',
    alt: 'Young performers onstage with fans', caption: 'Young performers sharing the stage',
    usage: 'Homepage dance discipline', objectPosition: 'center center', aspectClass: 'aspect-[16/10]'
  },
  bentCaroleKing: {
    id: '16', filename: 'bent-in-caroleking.jpg', src: '/assets/bent-in-caroleking.jpg',
    alt: 'Bentley Black performing in a theatre production', caption: 'Bentley Black in performance',
    usage: 'About page biography', objectPosition: 'center 20%', aspectClass: 'aspect-[4/5]'
  },
  bentAdultEnsemble: {
    id: '17', filename: 'bentperformingwithadults2.jpg', src: '/assets/bentperformingwithadults2.jpg',
    alt: 'Bentley Black performing onstage with an adult ensemble', caption: 'Bentley Black and fellow performers onstage',
    usage: 'About page gallery', objectPosition: 'center center', aspectClass: 'aspect-[16/10]'
  },
  ostranderRecognition: {
    id: '07',
    filename: 'bentley-stage-full.jpg',
    src: '/assets/bentley-stage-full.jpg',
    alt: 'Bentley Black performing in a stage production',
    caption: 'Bentley Black in performance',
    usage: 'About Bentley — Memphis Theatre Community Recognition',
    objectPosition: 'center 20%',
    aspectClass: 'aspect-[4/3]',
    palette: 'from-[#1B2D50] via-[#642F45] to-[#211F23]',
  },
  youngPerformers: {
    id: '08',
    filename: '3kidsperforming.jpg',
    src: '/assets/3kidsperforming.jpg',
    alt: 'Three young performers singing and posing onstage with microphones under blue stage lights',
    caption: 'Young performers building vocal confidence and stage presence',
    usage: 'Studio Experience & Coaching Overview Showcase',
    objectPosition: 'center 22%',
    aspectClass: 'aspect-[3/4]',
    palette: 'from-[#642F45] via-[#642F45] to-[#211F23]',
  },
  curtainCall: {
    id: '09',
    filename: 'clientscurtaincall.jpg',
    src: '/assets/clientscurtaincall.jpg',
    alt: 'Ensemble of students holding hands and taking a joyful curtain call bow onstage',
    caption: 'Ensemble curtain call — celebrating artistic growth onstage',
    usage: 'Studio Experience & Coaching Overview Finale',
    objectPosition: 'center 35%',
    aspectClass: 'aspect-[16/10]',
    palette: 'from-[#642F45] via-[#152442] to-[#211F23]',
  },
  goldMicCloseup: {
    id: '10',
    filename: 'bentleyperformingwithensemble.jpg',
    src: '/assets/bentleyperformingwithensemble.jpg',
    alt: 'Bentley Black performing with an ensemble onstage',
    caption: 'Performance and ensemble craft',
    usage: 'Vocal Coaching Accent & Consultation Sidebar',
    objectPosition: 'center center',
    aspectClass: 'aspect-[16/10]',
    palette: 'from-[#1E335C] via-[#642F45] to-[#211F23]',
  },
  adultPerformance: {
    id: '11', filename: 'clientaward-adult.png', src: '/assets/clientaward-adult.png',
    alt: 'Bentley Black and an adult client together holding an award', caption: 'Bentley Black with an adult client',
    usage: 'Adult performer pathway', objectPosition: 'center center', objectFit: 'contain', aspectClass: 'aspect-[4/5]'
  },
  youthMentorship: {
    id: '12', filename: '3kidsperforming.jpg', src: '/assets/3kidsperforming.jpg',
    alt: 'Three young performers singing together onstage', caption: 'Young performers finding confidence onstage',
    usage: 'Young performer pathway', objectPosition: 'center 32%', aspectClass: 'aspect-[4/5]'
  },
  adultMentorship: {
    id: '13', filename: 'adult-mentorship.jpg', src: '/assets/adult-mentorship.jpg',
    alt: 'Bentley Black standing with an adult performer', caption: 'Coaching performers at every stage',
    usage: 'Studio philosophy', objectPosition: 'center 32%', aspectClass: 'aspect-[4/5]'
  },

};

/**
 * ============================================================================
 * 3. SEO & STRUCTURED DATA METADATA PER ROUTE
 * ============================================================================
 */
const PAGE_SEO = {
  '/': {
    title: 'The Bentley Black Studio | Vocal & Musical Theatre Coaching in Memphis, TN',
    description:
      'Premier vocal performance, acting-through-song, and musical theatre coaching in Memphis, Tennessee with Broadway tour and NYC veteran Bentley Black.',
  },
  '/about': {
    title: 'About Bentley Black | Memphis Performing Arts Coach & Theatre Artist',
    description:
      'Meet Bentley Black: University of Alabama Musical Theatre alumnus, NYC veteran (Queen’s We Will Rock You National Tour, The Marvelous Mrs. Maisel), and Memphis coach.',
  },
  '/coaching': {
    title: 'Performing Arts Coaching Disciplines | The Bentley Black Studio Memphis',
    description:
      'Explore individualized vocal technique, acting-through-song audition prep, and musical theatre dance coaching in Memphis, Tennessee.',
  },
  '/book': {
    title: 'Book a Consultation | The Bentley Black Studio — Memphis, TN',
    description:
      'Schedule an introductory consultation or private performing arts coaching session with Bentley Black in Memphis, Tennessee.',
  },
  '/contact': {
    title: 'Student Inquiry & Contact | The Bentley Black Studio — Memphis, TN',
    description:
      'Submit a student inquiry for vocal lessons, acting-through-song, or musical theatre coaching in Memphis, Tennessee. Reach Bentley Black Studio directly.',
  },
};

const LEGACY_COACHING_HASHES = {
  '/vocal-coaching-memphis': '#vocal',
  '/musical-theatre-audition-coaching-memphis': '#acting',
  '/musical-theatre-dance-lessons-memphis': '#dance',
};

/**
 * ============================================================================
 * 4. REUSABLE EDITORIAL COMPONENTS
 * ============================================================================
 */

/** Vintage Microphone Silhouette Mark (uses `/assets/Vintage Microphone with S-Curve Cable.png` with bespoke SVG fallback) */
function StudioMicEmblem({ light = true, className = 'h-12 w-auto' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={STUDIO_BRAND_LOGOS.micStand.src}
        alt={STUDIO_BRAND_LOGOS.micStand.alt}
        onError={() => setImgFailed(true)}
        className={`object-contain select-none transition-transform duration-500 ${
          'opacity-100'
        } ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 64 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Angled Dynamic Microphone Head */}
      <g transform="rotate(24 26 14)">
        <rect
          x="14"
          y="7"
          width="24"
          height="9"
          rx="2"
          fill={light ? '#F6F0E8' : '#211F23'}
        />
        <circle cx="13" cy="11.5" r="6" fill={light ? '#F6F0E8' : '#211F23'} />
      </g>
      {/* Stand Shaft & Round Weighted Base */}
      <rect x="27.5" y="18" width="3" height="82" fill={light ? '#F6F0E8' : '#211F23'} />
      <ellipse cx="29" cy="102" rx="18" ry="3.5" fill={light ? '#F6F0E8' : '#211F23'} />
      {/* Signature S-Curve Cable */}
      <path
        d="M37 18 C56 26, 56 46, 36 55 C20 62, 22 76, 28 88"
        stroke={light ? '#D2A25E' : '#642F45'}
        strokeWidth="1.75"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Official Brand Lockup combining Bentley's Stacked Typewriter Logo + S-Curve Microphone Emblem */
function StudioWordmark({ light = true, size = 'md', showMic = true }) {
  const [logoFailed, setLogoFailed] = useState(false);

  const imgHeightClass =
    size === 'lg'
      ? 'h-20 sm:h-24'
      : size === 'sm'
      ? 'h-10'
      : 'h-12 sm:h-16';

  const micHeightClass =
    size === 'lg'
      ? 'h-20 sm:h-24'
      : size === 'sm'
      ? 'h-10'
      : 'h-12 sm:h-16';

  return (
    <span className="inline-flex items-center select-none group relative">
      {showMic && (
        <StudioMicEmblem
          light={light}
          className={`${micHeightClass} w-auto shrink-0 group-hover:scale-105 relative z-10 -mr-1 sm:-mr-2`}
        />
      )}

      {!logoFailed ? (
        <img
          src={STUDIO_BRAND_LOGOS.wordmark.src}
          alt={STUDIO_BRAND_LOGOS.wordmark.alt}
          onError={() => setLogoFailed(true)}
          className={`${imgHeightClass} w-auto object-contain transition-opacity duration-300 relative z-0 ${
            ''
          }`}
        />
      ) : (
        /* Distressed Typewriter 4-Line Stacked Fallback matching Bentley's PNG mark */
        <span
          className={`flex flex-col text-left leading-[0.94] font-typewriter tracking-[0.06em] uppercase ${
            light ? 'text-[#F6F0E8]' : 'text-[#211F23]'
          } ${
            size === 'lg'
              ? 'text-base sm:text-lg'
              : size === 'sm'
              ? 'text-[10px]'
              : 'text-xs sm:text-sm'
          }`}
        >
          <span>THE</span>
          <span>BENTLEY</span>
          <span>BLACK</span>
          <span>STUDIO</span>
        </span>
      )}
    </span>
  );
}

/**
 * EditorialImage:
 * Renders `/assets/<filename>` cleanly in production AND displays an art-directed
 * midnight-blue theatrical fallback frame with exact asset file mapping if local `/assets/`
 * files are not mounted in an isolated preview sandbox.
 */
function EditorialImage({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
  showCaption = false,
  aspectOverride = '',
  overlayGradient = '',
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const aspect = aspectOverride || asset.aspectClass || 'aspect-[4/5]';

  return (
    <figure className={`relative overflow-hidden bg-[#211F23] ${aspect} ${className}`}>
      {!failed ? (
        <img
          src={asset.src}
          alt={asset.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{ objectPosition: asset.objectPosition || 'center center', objectFit: asset.objectFit || 'cover' }}
          className={`w-full h-full object-cover transition-all duration-1000 ease-out ${
            loaded ? 'opacity-100 scale-100' : 'opacity-90 scale-[1.02]'
          } ${imgClassName}`}
        />
      ) : (
        <div role="img" aria-label={asset.alt} className="w-full h-full bg-[#642F45] flex items-center justify-center p-6 text-center text-[#F6F0E8]">
          <span>Photograph unavailable</span>
        </div>
      )}

      {overlayGradient && (
        <div className={`absolute inset-0 pointer-events-none ${overlayGradient}`} />
      )}

      {showCaption && asset.caption && (
        <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#211F23]/95 via-[#211F23]/75 to-transparent px-5 py-4 text-xs tracking-wide text-[#F6F0E8]/90">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Scroll-triggered editorial reveal wrapper (respects prefers-reduced-motion) */
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Shared Closing CTA Banner — Midnight Sapphire & Stage Black with Champagne Brass CTA */
function ClosingActCta({ navigate }) {
  return (
    <section className="relative py-14 sm:py-20 bg-gradient-to-br from-[#713A4D] via-[#642F45] to-[#211F23] text-[#F6F0E8] overflow-hidden border-t border-[#642F45]/40">
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(100,47,69,0.55), transparent 55%), radial-gradient(circle at 18% 85%, rgba(212,163,89,0.14), transparent 50%)',
        }}
      />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="text-xs uppercase tracking-[0.32em] text-[#D2A25E] font-medium block mb-4">
          The Bentley Black Studio • Memphis, Tennessee
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] mb-6">
          READY FOR YOUR NEXT ACT?
        </h2>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#F6F0E8]/88 leading-relaxed mb-10 font-light">
          Whether you&apos;re preparing for an audition, developing your voice, or finding
          confidence onstage, let&apos;s find the right coaching experience for you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="w-full sm:w-auto px-8 py-4 bg-[#D2A25E] hover:bg-[#dfb36e] text-[#211F23] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer shadow-lg"
          >
            Book a Consultation
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto px-8 py-4 border border-[#F6F0E8]/40 hover:border-[#D2A25E] hover:text-[#D2A25E] hover:bg-[#211F23]/35 text-[#F6F0E8] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
          >
            Ask a Question
          </button>
        </div>
      </div>
    </section>
  );
}

/**
 * ============================================================================
 * 5. PAGE VIEWS
 * ============================================================================
 */

/* -------------------- PAGE 1: HOME (/) -------------------- */
function HomePage({ navigate }) {
  const disciplines = [
    {
      num: '01',
      title: 'Vocal Performance & Technique',
      summary:
        'Develop vocal confidence, technical skill, musical expression, and a sound that feels authentically yours.',
      detail:
        'Individualized voice training rooted in healthy vocal mechanics, breath alignment, seamless registration, and stylistic versatility across musical theatre and contemporary repertoire.',
      route: '/coaching#vocal',
      cta: 'Explore Vocal Coaching',
      asset: STUDIO_ASSETS.vocalMic,
    },
    {
      num: '02',
      title: 'Acting Through Song & Musical Theatre Audition Prep',
      summary:
        'Move beyond simply singing the notes. Develop character, storytelling, emotional connection, and memorable auditions.',
      detail:
        'Learn how to dissect lyrics as dramatic text, shape compelling 16- and 32-bar audition cuts, and walk into any audition room in Memphis or New York with grounded presence.',
      route: '/coaching#acting',
      cta: 'Explore Audition Coaching',
      asset: STUDIO_ASSETS.goldMicCloseup,
    },
    {
      num: '03',
      title: 'Musical Theatre Dance Training',
      summary:
        'Build movement confidence, theatrical versatility, and performance skills through private or small-group dance coaching.',
      detail:
        'Focused movement instruction tailored for singers, actors, and aspiring triple-threat performers seeking clarity, musicality, and poise in choreography and dance calls.',
      route: '/coaching#dance',
      cta: 'Explore Dance Training',
      asset: STUDIO_ASSETS.kidsPerformingWithFans,
    },
  ];

  const pillars = [
    {
      number: 'I',
      title: 'Personalized Instruction',
      body: 'Every performer arrives with a distinct vocal instrument, temperament, and artistic goal. Coaching is shaped around the individual rather than a rigid syllabus.',
    },
    {
      number: 'II',
      title: 'Technique & Artistic Development',
      body: 'Sustainable vocal and physical technique gives performers the freedom to take bold emotional risks onstage without tension or imitation.',
    },
    {
      number: 'III',
      title: 'Confidence & Self-Expression',
      body: 'Performers learn to trust their instincts, communicate honest storytelling, and claim space with warmth and authority.',
    },
    {
      number: 'IV',
      title: 'Supportive, Inclusive Coaching',
      body: 'A welcoming studio environment where emerging youth performers, dedicated teens, and seasoned adults are met with respect and high artistic standards.',
    },
    {
      number: 'V',
      title: 'Practical Audition & Stage Preparation',
      body: 'From repertoire selection and custom musical arrangements to slate etiquette and callback readiness, training translates directly to real auditions.',
    },
  ];

  return (
    <div>
      {/* HERO SECTION: Stage Black & Midnight Sapphire Spotlight Composition */}
      <section className="relative bg-[#211F23] text-[#F6F0E8] overflow-hidden border-b border-[#642F45]/35">
        {/* Split-Complementary Deep Sapphire & Warm Footlight Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 72% 26%, rgba(100,47,69,0.48), transparent 56%), radial-gradient(circle at 18% 82%, rgba(212,163,89,0.12), transparent 50%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Typography Column */}
            <div className="lg:col-span-7 order-1">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#D2A25E]" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D2A25E] font-medium">
                  The Bentley Black Studio / Memphis, Tennessee
                </span>
              </div>

              <h1 className="font-serif text-5xl sm:text-7xl xl:text-[5.5rem] font-normal tracking-[-0.01em] leading-[0.96] text-[#F6F0E8] mb-7">
                YOUR VOICE.
                <br />
                <span className="italic text-[#D2A25E]">YOUR STAGE.</span>
                <br />
                YOUR MOMENT.
              </h1>

              <p className="max-w-xl text-base sm:text-lg lg:text-xl text-[#F6F0E8]/85 font-light leading-relaxed mb-9">
                Expert vocal performance, acting-through-song, and musical theatre coaching in
                Memphis, Tennessee.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/coaching')}
                  className="px-8 py-4 bg-[#D2A25E] hover:bg-[#dfb36e] text-[#211F23] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
                >
                  Explore Coaching
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="px-8 py-4 border border-[#D8C8CE]/45 hover:border-[#D2A25E] hover:text-[#D2A25E] bg-[#642F45]/40 text-[#F6F0E8] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
                >
                  Book a Consultation
                </button>
              </div>

              {/* Subtle Editorial Footnote */}
              <div className="mt-12 pt-6 border-t border-[#D8C8CE]/15 grid grid-cols-3 gap-4 max-w-lg text-xs">
                <div>
                  <span className="block text-[#D2A25E] uppercase tracking-[0.2em] text-[10px]">
                    Training
                  </span>
                  <span className="text-[#D8C8CE] mt-1 block">Vocal &amp; Acting</span>
                </div>
                <div>
                  <span className="block text-[#D2A25E] uppercase tracking-[0.2em] text-[10px]">
                    Pedigree
                  </span>
                  <span className="text-[#D8C8CE] mt-1 block">NYC &amp; National Tour</span>
                </div>
                <div>
                  <span className="block text-[#D2A25E] uppercase tracking-[0.2em] text-[10px]">
                    Location
                  </span>
                  <span className="text-[#D8C8CE] mt-1 block">Memphis, TN</span>
                </div>
              </div>
            </div>

            {/* Hero Stage Portrait Column — Composed cleanly with zero text over face */}
            <div className="lg:col-span-5 order-2">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                {/* Cobalt & Champagne Hairline Frame */}
                <div className="absolute -inset-3 border border-[#642F45]/60 pointer-events-none hidden sm:block" />
                <EditorialImage
                  asset={STUDIO_ASSETS.heroStage}
                  priority={true}
                  aspectOverride="aspect-[4/5] sm:aspect-[3/4]"
                  className="shadow-2xl"
                />
                <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#D8C8CE]">
                  <span>Bentley Black • Onstage</span>
                  <span className="text-[#D2A25E]">The Art of Becoming</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO / PHILOSOPHY SECTION (Limelight Alabaster Editorial) */}
      <section className="py-14 sm:py-20 bg-[#F6F0E8] text-[#211F23]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <EditorialImage
                  asset={STUDIO_ASSETS.adultMentorship}
                  aspectOverride="aspect-[3/4]"
                  className="shadow-xl"
                />
                <div className="mt-4 pl-4 border-l-2 border-[#642F45] text-xs uppercase tracking-[0.2em] text-[#211F23]/75">
                  Nurturing emerging voices &amp; confident stage presence in Memphis
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={120}>
              <span className="text-xs uppercase tracking-[0.28em] text-[#642F45] font-semibold block mb-5">
                Studio Philosophy • The Art of Becoming
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#211F23] leading-[1.08] mb-8">
                Great performers aren&apos;t made to fit a mold. They&apos;re made to find their
                own voice.
              </h2>
              <div className="space-y-6 text-base sm:text-lg text-[#211F23]/82 leading-relaxed max-w-2xl">
                <p>
                  At The Bentley Black Studio, coaching begins with the conviction that your
                  individuality is your greatest artistic asset. Rather than forcing singers and
                  actors into cookie-cutter habits, every session is tailored to cultivate
                  sustainable vocal technique, creative confidence, and authentic emotional
                  expression.
                </p>
                <p>
                  Drawing on professional Broadway national tour and New York City performance
                  experience, Bentley guides Memphis performers—from first-time voice students to
                  experienced musical theatre artists—toward clarity, ownership, and artistic
                  growth.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-semibold text-[#642F45] hover:text-[#642F45] border-b-2 border-[#D2A25E] pb-1.5 transition-colors cursor-pointer"
                >
                  Get to Know Bentley
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[#211F23]/70 hover:text-[#642F45] transition-colors cursor-pointer"
                >
                  Submit a Student Inquiry
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F6F0E8] text-[#211F23] border-t border-[#642F45]/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div><span className="text-sm uppercase tracking-[0.18em] text-[#642F45] font-semibold">A place for every performer</span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-2">Where your next act begins.</h2></div>
            <p className="text-base max-w-md text-[#5E4C56]">Personalized coaching for the first time onstage, the next audition, and everything between.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5 lg:gap-8">
            <article className="grid sm:grid-cols-2 bg-[#FFFDF9] border border-[#642F45]/20 overflow-hidden">
              <EditorialImage asset={STUDIO_ASSETS.youthMentorship} aspectOverride="aspect-[4/3] sm:aspect-auto" className="min-h-[220px] sm:min-h-[340px]" />
              <div className="p-6 sm:p-7 flex flex-col justify-center">
                <span className="text-sm uppercase tracking-[0.15em] text-[#642F45] font-semibold">Young performers &amp; parents</span>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight mt-3">Room to grow. Courage to shine.</h3>
                <p className="text-base leading-relaxed mt-4 text-[#5E4C56]">Encouraging, individual coaching builds healthy technique, confidence, and artistic expression for school productions and auditions.</p>
                <button type="button" onClick={() => navigate('/coaching')} className="mt-6 self-start text-sm font-semibold text-[#642F45] border-b border-[#D2A25E] pb-1 cursor-pointer">Explore youth coaching</button>
              </div>
            </article>
            <article className="grid sm:grid-cols-2 bg-[#642F45] text-[#F6F0E8] overflow-hidden">
              <EditorialImage asset={STUDIO_ASSETS.adultPerformance} aspectOverride="aspect-[4/3] sm:aspect-auto" className="min-h-[220px] sm:min-h-[340px]" />
              <div className="p-6 sm:p-7 flex flex-col justify-center">
                <span className="text-sm uppercase tracking-[0.15em] text-[#E7C895] font-semibold">Adults &amp; working performers</span>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight mt-3">The stage is still yours.</h3>
                <p className="text-base leading-relaxed mt-4 text-[#F6F0E8]/85">Begin, return, or refine your craft. Build technique, presence, and expressive freedom for auditions, community theatre, or professional goals.</p>
                <button type="button" onClick={() => navigate('/coaching')} className="mt-6 self-start text-sm font-semibold text-[#F6F0E8] border-b border-[#D2A25E] pb-1 cursor-pointer">Explore adult coaching</button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* COACHING DISCIPLINES — Asymmetrical Editorial Showcase (Stage Black) */}
      <section className="py-14 sm:py-20 bg-[#211F23] text-[#F6F0E8]">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[#642F45]/40 mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.28em] text-[#D2A25E] font-medium block mb-3">
                Coaching Disciplines
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Three Pillars of Stagecraft
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#D8C8CE] leading-relaxed">
              Focused, individualized training across voice, dramatic song interpretation, and
              musical theatre movement in Memphis, Tennessee.
            </p>
          </Reveal>

          <div className="space-y-12 sm:space-y-16">
            {disciplines.map((item, idx) => {
              const isReversed = idx === 1;
              return (
                <Reveal
                  key={item.num}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="group relative border border-[#642F45]/35">
                      <EditorialImage
                        asset={item.asset}
                        aspectOverride={idx === 2 ? 'aspect-[4/5]' : 'aspect-[16/10]'}
                        imgClassName="group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-4 mb-5">
                      <span className="font-serif italic text-3xl sm:text-4xl text-[#D2A25E]">
                        {item.num}
                      </span>
                      <span className="h-px w-12 bg-[#642F45]" />
                      <span className="text-[11px] uppercase tracking-[0.24em] text-[#D8C8CE]">
                        Memphis Studio Coaching
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F6F0E8] leading-[1.1] mb-5">
                      {item.title}
                    </h3>

                    <p className="text-lg text-[#D2A25E]/95 font-normal leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    <p className="text-sm sm:text-base text-[#D8C8CE] leading-relaxed mb-8">
                      {item.detail}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#D2A25E]/65 hover:bg-[#D2A25E] hover:text-[#211F23] text-[#D2A25E] text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer"
                    >
                      {item.cta}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT BENTLEY — Midnight Sapphire Editorial Artist Feature */}
      <section className="py-14 sm:py-20 bg-[#F6F0E8] text-[#211F23] border-y border-[#642F45]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#D2A25E]/40 pointer-events-none hidden sm:block" />
                <EditorialImage
                  asset={STUDIO_ASSETS.aboutPortrait}
                  aspectOverride="aspect-[4/5]"
                  className="shadow-2xl"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={100}>
              <span className="text-xs uppercase tracking-[0.28em] text-[#642F45] font-medium block mb-4">
                Memphis Roots • New York Experience
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6">
                MEET THE ARTIST BEHIND THE ARTISTRY.
              </h2>

              <p className="text-base sm:text-lg text-[#211F23]/88 leading-relaxed mb-6">
                Originally from Memphis, Tennessee, Bentley Black studied Musical Theatre at the
                University of Alabama before spending over a decade performing in New York City and
                on stages across the country.
              </p>

              <p className="text-base text-[#5E4C56] leading-relaxed mb-8">
                Bentley specializes in acting through song, original musical arrangements, and
                musical theatre dance styles—bringing working-actor insight and warm, demanding
                craftsmanship into every coaching session.
              </p>

              {/* Verified Performance Credits */}
              <div className="bg-[#FFFDF9] border border-[#642F45]/25 p-6 sm:p-8 mb-9">
                <span className="text-[11px] uppercase tracking-[0.26em] text-[#642F45] font-semibold block mb-4">
                  Selected Performance &amp; Theatre Highlights
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[#211F23]/90">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#642F45] mt-1">•</span>
                    <span>
                      First National Tour of Queen&apos;s{' '}
                      <em className="font-serif text-base">We Will Rock You</em>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#642F45] mt-1">•</span>
                    <span>
                      Amazon Prime&apos;s{' '}
                      <em className="font-serif text-base">The Marvelous Mrs. Maisel</em>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#642F45] mt-1">•</span>
                    <span>Carnival Cruise Lines</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[#642F45] mt-1">•</span>
                    <span>Emcee for the Orpheum High School Musical Theatre Awards</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => navigate('/about')}
                className="px-8 py-4 bg-[#642F45] hover:bg-[#713A4D] text-[#F6F0E8] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center gap-3 cursor-pointer"
              >
                Get to Know Bentley
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* THE STUDIO EXPERIENCE (Limelight Alabaster) */}
      <section className="py-14 sm:py-20 bg-[#F6F0E8] text-[#211F23]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
            <Reveal className="lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.28em] text-[#642F45] font-semibold block mb-4">
                The Studio Experience
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
                Training as individual as the performer.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:pt-6" delay={100}>
              <p className="text-base sm:text-lg text-[#211F23]/80 leading-relaxed">
                Whether a student is preparing for their first school audition, building vocal
                stamina, or refining material for professional theatre, the studio offers focused
                mentorship grounded in clarity and encouragement.
              </p>
            </Reveal>
          </div>

          {/* Editorial Pillar Rows */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-[#642F45]/15 pt-12">
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 60} className="flex flex-col">
                <span className="font-serif italic text-2xl text-[#642F45] mb-2">
                  {pillar.number}.
                </span>
                <h3 className="font-serif text-2xl text-[#211F23] mb-3">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-[#211F23]/78 leading-relaxed">
                  {pillar.body}
                </p>
              </Reveal>
            ))}

            {/* Editorial Showcase Image Card */}
            <Reveal delay={300} className="md:col-span-2 lg:col-span-1">
              <EditorialImage
                asset={STUDIO_ASSETS.curtainCall}
                aspectOverride="aspect-[16/10]"
                showCaption={true}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SIGNATURE FEATURED STATEMENT INTERLUDE with Bentley's Vintage Microphone Silhouette */}
      <section className="py-16 sm:py-24 bg-[#211F23] text-[#F6F0E8] relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(100,47,69,0.32), transparent 62%)',
          }}
        />
        <Reveal className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Vintage S-Curve Microphone Emblem */}
          <div className="flex justify-center mb-7">
            <span className="relative inline-flex items-center justify-center w-28 h-28 sm:w-36 sm:h-36">
              <span aria-hidden="true" className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(ellipse at 50% 42%, rgba(246,240,232,.94) 0%, rgba(246,240,232,.7) 31%, rgba(210,162,94,.24) 55%, transparent 74%)' }} />
              <StudioMicEmblem light={true} className="relative h-20 sm:h-24 w-auto opacity-90" />
            </span>
          </div>

          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="w-12 h-px bg-[#D2A25E]/55" />
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#D2A25E]">
              The Art of Becoming
            </span>
            <span className="w-12 h-px bg-[#D2A25E]/55" />
          </div>

          <blockquote className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-[#F6F0E8]">
            &ldquo;Your next performance starts{' '}
            <span className="italic text-[#D2A25E]">long before</span> the curtain rises.&rdquo;
          </blockquote>

          <div className="mt-10">
            <span className="text-xs uppercase tracking-[0.28em] text-[#D8C8CE]">
              The Bentley Black Studio • Memphis, Tennessee
            </span>
          </div>
        </Reveal>
      </section>

      {/*
        OPTIONAL TESTIMONIALS SECTION (UNPUBLISHED BY DEFAULT)
        Per studio standards, no fabricated reviews are published.
        When genuine student/parent testimonials are collected, uncomment and populate:
        <TestimonialsSection items={VERIFIED_TESTIMONIALS} />
      */}

      {/* CLOSING CTA */}
      <ClosingActCta navigate={navigate} />
    </div>
  );
}

/* -------------------- PAGE 2: ABOUT BENTLEY (/about) -------------------- */
function AboutPage({ navigate }) {
  return (
    <div>
      {/* Editorial Hero */}
      <section className="py-20 sm:py-28 bg-[#211F23] text-[#F6F0E8] border-b border-[#642F45]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.28em] text-[#D2A25E] font-medium block mb-4">
                About Bentley Black
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] mb-6">
                A Memphis Artist Shaped by the National Stage.
              </h1>
              <p className="text-lg sm:text-xl text-[#D8C8CE] font-light leading-relaxed max-w-2xl">
                Educator, performer, and musical theatre coach dedicated to helping Memphis
                performers cultivate technical command and unmistakable artistic voice.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialImage
                asset={STUDIO_ASSETS.aboutPortrait}
                priority={true}
                aspectOverride="aspect-[4/5]"
                className="shadow-2xl border border-[#642F45]/45"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Biography & Teaching Philosophy (Limelight Alabaster) */}
      <section className="py-14 sm:py-20 bg-[#F6F0E8] text-[#211F23]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-6">
                <span className="text-xs uppercase tracking-[0.28em] text-[#642F45] font-semibold block">
                  Background &amp; Pedigree
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl leading-tight">
                  From Memphis to New York City—and Home Again.
                </h2>
                <div className="w-14 h-0.5 bg-[#D2A25E]" />
                <p className="text-sm text-[#211F23]/75 leading-relaxed">
                  Based in Memphis, Tennessee • Coaching Vocal Performance, Acting Through Song,
                  and Musical Theatre Dance.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8 text-base sm:text-lg text-[#211F23]/85 leading-relaxed">
              <p>
                Bentley Black is a Memphis native whose performing arts journey began in local
                theatre before taking him to the University of Alabama, where he studied Musical
                Theatre. Following his collegiate training, Bentley spent over a decade living and
                working professionally in New York City.
              </p>
              <p>
                His stage and screen career spans touring, television, and live theatrical
                entertainment—including performing on the First National Tour of Queen&apos;s{' '}
                <em>We Will Rock You</em>, appearing on Amazon Prime&apos;s{' '}
                <em>The Marvelous Mrs. Maisel</em>, and performing with Carnival Cruise Lines. In
                Memphis, he has also served as Emcee for the Orpheum High School Musical Theatre
                Awards, celebrating the next generation of Mid-South theatre artists.
              </p>
              <p>
                Through The Bentley Black Studio, Bentley brings professional conservatory rigor
                together with genuine warmth. He specializes in acting through song, original
                musical arrangements tailored to a performer&apos;s strengths, and musical theatre
                dance styles—equipping students with practical tools that hold up under real
                audition and performance pressure.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-5" aria-label="Bentley Black in performance">
                <EditorialImage asset={STUDIO_ASSETS.bentCaroleKing} aspectOverride="aspect-[4/3]" />
                <EditorialImage asset={STUDIO_ASSETS.pianoWithClient} aspectOverride="aspect-[4/3]" />
              </div>

              {/* Career Highlights Grid */}
              <div className="pt-8 border-t border-[#642F45]/15">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#211F23] mb-6">
                  Verified Career &amp; Studio Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 bg-[#FFFDF9] border border-[#642F45]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#642F45] font-semibold">
                      National Touring
                    </span>
                    <p className="font-serif text-xl mt-1">
                      First National Tour of Queen&apos;s <em>We Will Rock You</em>
                    </p>
                  </div>
                  <div className="p-6 bg-[#FFFDF9] border border-[#642F45]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#642F45] font-semibold">
                      Television
                    </span>
                    <p className="font-serif text-xl mt-1">
                      Amazon Prime&apos;s <em>The Marvelous Mrs. Maisel</em>
                    </p>
                  </div>
                  <div className="p-6 bg-[#FFFDF9] border border-[#642F45]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#642F45] font-semibold">
                      Live Entertainment
                    </span>
                    <p className="font-serif text-xl mt-1">Carnival Cruise Lines</p>
                  </div>
                  <div className="p-6 bg-[#FFFDF9] border border-[#642F45]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#642F45] font-semibold">
                      Memphis Theatre Leadership
                    </span>
                    <p className="font-serif text-xl mt-1">
                      Emcee, Orpheum High School Musical Theatre Awards
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stage & Studio Photographic Gallery (Stage Black) */}
      <section className="py-14 sm:py-20 bg-[#211F23] text-[#F6F0E8]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <span className="text-xs uppercase tracking-[0.28em] text-[#D2A25E] font-medium block mb-3">
              Onstage &amp; In the Studio
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Craft Forged in Live Performance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7">
              <EditorialImage
                asset={STUDIO_ASSETS.bentCaroleKing}
                aspectOverride="aspect-[16/10]"
                showCaption={true}
              />
            </div>
            <div className="md:col-span-5">
              <EditorialImage
                asset={STUDIO_ASSETS.ostranderRecognition}
                aspectOverride="aspect-square"
                showCaption={true}
              />
            </div>
            <div className="md:col-span-6">
              <EditorialImage
                asset={STUDIO_ASSETS.bentAdultEnsemble}
                aspectOverride="aspect-[4/3]"
                showCaption={true}
              />
            </div>
            <div className="md:col-span-6">
              <EditorialImage
                asset={STUDIO_ASSETS.goldMicCloseup}
                aspectOverride="aspect-[4/3]"
                showCaption={true}
              />
            </div>
          </div>
        </div>
      </section>

      <ClosingActCta navigate={navigate} />
    </div>
  );
}

/* -------------------- PAGE 3: COACHING (/coaching) -------------------- */
function CoachingOverviewPage({ navigate }) {
  const pathways = [
    {
      audience: 'Adults & Returning Performers',
      desc: 'Begin or return to singing with healthy technique, artistic expression, and confidence onstage.',
    },
    {
      audience: 'Parents of Young Performers',
      desc: 'Structured, encouraging one-on-one mentorship in Memphis with clear communication and age-appropriate artistic growth.',
    },
    {
      audience: 'Working & Auditioning Performers',
      desc: 'Sharpen audition cuts, deepen acting-through-song storytelling, and prepare for regional, collegiate, or professional callbacks.',
    },
  ];

  return (
    <div>
      <section className="py-20 sm:py-28 bg-[#211F23] text-[#F6F0E8] border-b border-[#642F45]/40">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-xs uppercase tracking-[0.28em] text-[#D2A25E] font-medium block mb-4">
            The Bentley Black Studio • Memphis, TN
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] max-w-4xl mb-6">
            Individualized Performing Arts Coaching.
          </h1>
          <p className="text-lg sm:text-xl text-[#D8C8CE] font-light max-w-2xl leading-relaxed">
            Explore dedicated coaching across vocal performance, acting through song, and musical
            theatre dance in Memphis, Tennessee.
          </p>

          {/* Three Visitor Pathways */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 pt-12 border-t border-[#642F45]/40">
            {pathways.map((p) => (
              <div key={p.audience} className="bg-[#642F45]/90 border border-[#642F45]/50 p-6">
                <span className="text-xs uppercase tracking-[0.22em] text-[#D2A25E] font-semibold block mb-2">
                  {p.audience}
                </span>
                <p className="text-sm text-[#F6F0E8]/85 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Discipline Directory (Limelight Alabaster) */}
      <section className="py-24 bg-[#F6F0E8] text-[#211F23]">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {[
            {
              num: '01',
              id: 'vocal',
              title: 'Vocal Performance & Technique',
              subtitle: 'Private Voice Lessons & Singing Coaching in Memphis, TN',
              copy: 'Develop vocal confidence, sustainable breath support, tonal clarity, and expressive freedom. Lessons focus on helping each singer discover a sound that feels healthy and authentically theirs.',
              asset: STUDIO_ASSETS.pianoWithClient,
              focus: ['Breath and vocal freedom', 'Range, resonance, and registration', 'Repertoire and performance confidence'],
            },
            {
              num: '02',
              id: 'acting',
              title: 'Acting Through Song & Musical Theatre Audition Prep',
              subtitle: 'Storytelling, Character Work & Audition Readiness in Memphis',
              copy: 'Move beyond simply singing the notes. Performers learn how to translate lyrics into dramatic action, choose compelling audition cuts, and deliver memorable auditions.',
              asset: STUDIO_ASSETS.beautyBeastStage,
              focus: ['Character and lyric interpretation', 'Audition cuts and material selection', 'Storytelling under audition pressure'],
            },
            {
              num: '03',
              id: 'dance',
              title: 'Musical Theatre Dance Training',
              subtitle: 'Private & Small-Group Movement Coaching in Memphis',
              copy: 'Build movement confidence, coordination, musicality, and theatrical versatility through tailored private or small-group dance instruction.',
              asset: STUDIO_ASSETS.danceMovementStage,
              focus: ['Musicality and coordination', 'Movement confidence', 'Dance call preparation'],
            },
          ].map((d) => (
            <div
              key={d.num}
              id={d.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-[#642F45]/15 last:border-b-0 last:pb-0 scroll-mt-28"
            >
              <div className="lg:col-span-5">
                <EditorialImage
                  asset={d.asset}
                  aspectOverride={d.num === '03' ? 'aspect-[4/5]' : 'aspect-[16/10]'}
                />
              </div>
              <div className="lg:col-span-7">
                <span className="font-serif italic text-3xl text-[#642F45] block mb-2">
                  Discipline {d.num}
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#211F23] mb-3">{d.title}</h2>
                <p className="text-xs uppercase tracking-[0.2em] text-[#642F45] font-semibold mb-5">
                  {d.subtitle}
                </p>
                <p className="text-base sm:text-lg text-[#211F23]/82 leading-relaxed mb-8 max-w-2xl">
                  {d.copy}
                </p>
                <ul className="grid sm:grid-cols-3 gap-3 text-sm text-[#211F23]/80" aria-label={`${d.title} focus areas`}>
                  {d.focus.map((item) => <li key={item} className="border-l-2 border-[#D2A25E] pl-3">{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClosingActCta navigate={navigate} />
    </div>
  );
}

/* -------------------- PAGE 4: BOOK A CONSULTATION (/book) -------------------- */
function BookPage({ navigate }) {
  const [selectedEvent, setSelectedEvent] = useState(CAL_CONFIG.eventTypes[0]);
  const [calScriptReady, setCalScriptReady] = useState(false);

  const isPlaceholderCal =
    !CAL_CONFIG.calLink || CAL_CONFIG.calLink.includes('YOUR_CAL_USERNAME');

  // Load official Cal.com embed script only when a live calLink is configured
  useEffect(() => {
    if (isPlaceholderCal) return;

    (function (C, A, L) {
      const p = function (a, ar) {
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        function () {
          const cal = C.Cal;
          const ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            const script = d.createElement('script');
            script.src = A;
            script.async = true;
            d.head.appendChild(script);
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api = function () {
              p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === 'string') {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ['initNamespace', namespace]);
            } else {
              p(cal, ar);
            }
            return;
          }
          p(cal, ar);
        };
    })(window, 'https://app.cal.com/embed/embed.js', 'init');

    window.Cal('init', CAL_CONFIG.namespace, { origin: 'https://cal.com' });
    window.Cal.ns[CAL_CONFIG.namespace]('inline', {
      elementOrSelector: '#bentley-cal-inline',
      calLink: `${CAL_CONFIG.calLink.split('/')[0]}/${selectedEvent.slug}`,
      layout: 'month_view',
    });
    window.Cal.ns[CAL_CONFIG.namespace]('ui', {
      theme: 'dark',
      styles: { branding: { brandColor: '#C3A474' } },
      hideEventTypeDetails: false,
      layout: 'month_view',
    });
    setCalScriptReady(true);
  }, [isPlaceholderCal, selectedEvent]);

  return (
    <div>
      {/* Header */}
      <section className="py-20 sm:py-24 bg-[#211F23] text-[#F6F0E8] border-b border-[#642F45]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.28em] text-[#D2A25E] font-medium block mb-4">
              Scheduling • The Bentley Black Studio
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] mb-6">
              Book a Consultation.
            </h1>
            <p className="text-lg sm:text-xl text-[#D8C8CE] font-light leading-relaxed">
              Select a session type below to schedule your introductory consultation or coaching
              appointment in Memphis, Tennessee.
            </p>
          </div>
        </div>
      </section>

      {/* Main Scheduling Section (Limelight Alabaster) */}
      <section className="py-20 sm:py-28 bg-[#F6F0E8] text-[#211F23]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Event Type Selector + Studio Hours */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-[0.26em] text-[#642F45] font-semibold block mb-3">
                  Step 01 • Choose Session Focus
                </span>
                <div className="space-y-3" role="radiogroup" aria-label="Coaching Session Types">
                  {CAL_CONFIG.eventTypes.map((ev) => {
                    const active = selectedEvent.id === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedEvent(ev)}
                        className={`w-full text-left p-5 border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#642F45] text-[#F6F0E8] border-[#642F45] shadow-lg'
                            : 'bg-white text-[#211F23] border-[#642F45]/15 hover:border-[#642F45]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-[10px] uppercase tracking-[0.22em] font-semibold ${
                              active ? 'text-[#D2A25E]' : 'text-[#642F45]'
                            }`}
                          >
                            {ev.audience}
                          </span>
                          {active && <CheckCircle2 className="w-4 h-4 text-[#D2A25E]" />}
                        </div>
                        <div className="font-serif text-2xl mb-1.5">{ev.label}</div>
                        <p
                          className={`text-xs sm:text-sm leading-relaxed ${
                            active ? 'text-[#D8C8CE]' : 'text-[#211F23]/75'
                          }`}
                        >
                          {ev.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Studio Hours Reference */}
              <div className="bg-[#FFFDF9] border border-[#642F45]/12 p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#642F45] font-semibold mb-4">
                  <Clock className="w-4 h-4" />
                  <span>Studio Hours • Memphis, TN</span>
                </div>
                <ul className="space-y-2.5 text-sm">
                  {SITE_CONFIG.hours.map((h) => (
                    <li
                      key={h.days}
                      className="flex items-center justify-between border-b border-[#642F45]/10 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium">{h.days}</span>
                      <span className={h.closed ? 'text-[#642F45] font-medium' : 'text-[#211F23]/80'}>
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Cal.com Inline Embed or Configured Setup Fallback */}
            <div className="lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.26em] text-[#642F45] font-semibold block mb-3">
                Step 02 • Select Date &amp; Time
              </span>

              {!isPlaceholderCal ? (
                <div className="bg-[#211F23] border border-[#642F45]/50 min-h-[560px] p-4">
                  <div
                    id="bentley-cal-inline"
                    style={{ width: '100%', height: '100%', overflow: 'scroll' }}
                  />
                  {!calScriptReady && (
                    <div className="py-24 text-center text-sm text-[#D8C8CE]">
                      Loading Cal.com scheduler…
                    </div>
                  )}
                </div>
              ) : (
                /* Clean, Honest Setup State while CAL_CONFIG.calLink awaits Bentley's Cal.com URL */
                <div className="bg-[#211F23] text-[#F6F0E8] border border-[#642F45]/50 p-8 sm:p-12 shadow-xl">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-[#D2A25E] mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>Cal.com Live Scheduling Integration</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl mb-4">
                    {selectedEvent.label}
                  </h2>

                  <p className="text-base text-[#D8C8CE] leading-relaxed mb-6">
                    Online self-scheduling via Cal.com is architected and ready for this studio.
                    While Bentley&apos;s live Cal.com calendar link is being finalized, you can
                    request your preferred consultation day and time directly through our Student
                    Inquiry form or by email.
                  </p>

                  {/* Developer / Studio Owner Configuration Note */}
                  <div className="bg-[#642F45] border border-[#642F45]/55 p-5 mb-8 text-xs text-[#F6F0E8]/85 space-y-2">
                    <div className="uppercase tracking-[0.2em] text-[#D2A25E] font-semibold">
                      Cal.com Configuration Ready
                    </div>
                    <p>
                      To activate the embedded Cal.com calendar, set{' '}
                      <code className="px-1.5 py-0.5 bg-[#211F23] text-[#D2A25E] font-mono">
                        CAL_CONFIG.calLink
                      </code>{' '}
                      to Bentley&apos;s Cal.com slug (for example:{' '}
                      <code className="px-1.5 py-0.5 bg-[#211F23] text-[#F6F0E8] font-mono">
                        bentley-black/consultation
                      </code>
                      ).
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      type="button"
                      onClick={() => navigate('/contact')}
                      className="px-7 py-4 bg-[#D2A25E] hover:bg-[#dfb36e] text-[#211F23] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
                    >
                      Request Consultation via Inquiry Form
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Consultation Request: ${selectedEvent.label}`
                      )}`}
                      className="px-7 py-4 border border-[#D8C8CE]/40 hover:border-[#D2A25E] text-[#F6F0E8] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-[#D2A25E]" />
                      Email Studio Directly
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------- PAGE 8: CONTACT / STUDENT INQUIRY (/contact) -------------------- */
function ContactPage() {
  const initialForm = {
    studentFirstName: '',
    studentLastName: '',
    isMinorOrParentSubmitting: false,
    parentGuardianName: '',
    parentGuardianRelationship: '',
    email: '',
    phone: '',
    previousExperience: '',
    takenVoiceLessonsBefore: '',
    coachingInterests: [],
    preferredFrequency: '',
    preferredAvailability: '',
    referralSource: '',
    privateVideoLink: '',
    goalsAndQuestions: '',
    _gotcha: '', // Honeypot spam protection
  };

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const interestOptions = [
    'Vocal Performance & Technique',
    'Acting Through Song & Musical Theatre Audition Prep',
    'Musical Theatre Dance Training',
    'General Studio Consultation / Not Sure Yet',
  ];

  const toggleInterest = (option) => {
    setForm((prev) => {
      const exists = prev.coachingInterests.includes(option);
      return {
        ...prev,
        coachingInterests: exists
          ? prev.coachingInterests.filter((item) => item !== option)
          : [...prev.coachingInterests, option],
      };
    });
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.studentFirstName.trim()) {
      nextErrors.studentFirstName = 'Please enter the student’s first name.';
    }
    if (!form.studentLastName.trim()) {
      nextErrors.studentLastName = 'Please enter the student’s last name.';
    }
    if (form.isMinorOrParentSubmitting && !form.parentGuardianName.trim()) {
      nextErrors.parentGuardianName = 'Please provide a parent or guardian name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.coachingInterests.length === 0) {
      nextErrors.coachingInterests = 'Please select at least one area of coaching interest.';
    }
    if (
      form.privateVideoLink.trim() &&
      !/^https?:\/\/.+/i.test(form.privateVideoLink.trim())
    ) {
      nextErrors.privateVideoLink =
        'Please enter a valid URL starting with http:// or https:// (or leave blank).';
    }
    if (!form.goalsAndQuestions.trim()) {
      nextErrors.goalsAndQuestions =
        'Please share a brief note about your artistic goals or questions.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot check
    if (form._gotcha) {
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    const isPlaceholderEndpoint = FORMSPREE_CONFIG.endpoint.includes('YOUR_FORMSPREE_ID');

    if (isPlaceholderEndpoint) {
      setStatus('error');
      setStatusMessage(
        'Form endpoint configuration pending: Replace FORMSPREE_CONFIG.endpoint with your live Formspree URL, or send your inquiry directly to bentleyblackstudio@gmail.com.'
      );
      return;
    }

    try {
      const response = await fetch(FORMSPREE_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          coachingInterests: form.coachingInterests.join(', '),
          _subject: `New Studio Inquiry: ${form.studentFirstName} ${form.studentLastName}`,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setForm(initialForm);
      } else {
        const data = await response.json().catch(() => ({}));
        setStatus('error');
        setStatusMessage(
          data.error ||
            'We could not submit your inquiry right now. Please email bentleyblackstudio@gmail.com directly.'
        );
      }
    } catch {
      setStatus('error');
      setStatusMessage(
        'Network error while submitting the form. Please check your connection or email bentleyblackstudio@gmail.com directly.'
      );
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="py-20 sm:py-24 bg-[#211F23] text-[#F6F0E8] border-b border-[#642F45]/40">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-xs uppercase tracking-[0.28em] text-[#D2A25E] font-medium block mb-4">
            Student Inquiry &amp; Contact • Memphis, Tennessee
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.03] max-w-4xl mb-6">
            Begin the Conversation.
          </h1>
          <p className="text-lg sm:text-xl text-[#D8C8CE] font-light max-w-2xl leading-relaxed">
            Tell us about the performer, your artistic goals, and preferred availability. Bentley
            reviews every student inquiry personally.
          </p>
        </div>
      </section>

      {/* Form & Sidebar (Limelight Alabaster) */}
      <section className="py-20 sm:py-28 bg-[#F6F0E8] text-[#211F23]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <EditorialImage
                asset={STUDIO_ASSETS.goldMicCloseup}
                aspectOverride="aspect-[16/10]"
                className="shadow-md"
              />

              <div className="bg-[#FFFDF9] border border-[#642F45]/12 p-7 space-y-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#642F45] font-semibold block mb-1">
                    Direct Studio Email
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-serif text-xl text-[#211F23] hover:text-[#642F45] underline break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#642F45] font-semibold block mb-1">
                    Location
                  </span>
                  <p className="text-sm text-[#211F23]/80">Memphis, Tennessee</p>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-[0.24em] text-[#642F45] font-semibold block mb-2">
                    Studio Hours
                  </span>
                  <ul className="space-y-1.5 text-sm text-[#211F23]/80">
                    {SITE_CONFIG.hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-2">
                        <span>{h.days}</span>
                        <span className={h.closed ? 'text-[#642F45] font-medium' : ''}>{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#642F45]/12 text-xs text-[#211F23]/75 leading-relaxed flex items-start gap-2.5">
                  <Shield className="w-4 h-4 text-[#642F45] shrink-0 mt-0.5" />
                  <span>
                    <strong>Privacy-Conscious Intake:</strong> Student details and optional unlisted
                    video links are used solely for coaching placement and are never shared or
                    published.
                  </span>
                </div>
              </div>
            </aside>

            {/* Right: Comprehensive Student Inquiry Form */}
            <div className="lg:col-span-8 bg-[#FFFDF9] border border-[#642F45]/12 p-7 sm:p-12 shadow-sm">
              {status === 'success' ? (
                <div className="py-12 text-center space-y-5">
                  <CheckCircle2 className="w-12 h-12 text-[#642F45] mx-auto" />
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#211F23]">
                    Thank You for Reaching Out.
                  </h2>
                  <p className="max-w-lg mx-auto text-base text-[#211F23]/80 leading-relaxed">
                    Your student inquiry has been received by The Bentley Black Studio. Bentley
                    will review your goals and follow up via email soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-4 px-7 py-3.5 bg-[#642F45] text-[#F6F0E8] text-xs uppercase tracking-[0.22em] font-semibold cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#211F23] mb-2">
                      Student &amp; Parent Inquiry Form
                    </h2>
                    <p className="text-sm text-[#211F23]/70">
                      Fields marked with <span className="text-[#642F45] font-semibold">*</span>{' '}
                      are required.
                    </p>
                  </div>

                  {/* Honeypot field for spam protection */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="_gotcha">Leave this field empty</label>
                    <input
                      id="_gotcha"
                      name="_gotcha"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form._gotcha}
                      onChange={(e) => setForm({ ...form, _gotcha: e.target.value })}
                    />
                  </div>

                  {/* Student Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="studentFirstName"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        Student First Name *
                      </label>
                      <input
                        id="studentFirstName"
                        type="text"
                        required
                        value={form.studentFirstName}
                        onChange={(e) =>
                          setForm({ ...form, studentFirstName: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      />
                      {errors.studentFirstName && (
                        <p className="mt-1.5 text-xs text-[#642F45]">{errors.studentFirstName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="studentLastName"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        Student Last Name *
                      </label>
                      <input
                        id="studentLastName"
                        type="text"
                        required
                        value={form.studentLastName}
                        onChange={(e) => setForm({ ...form, studentLastName: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      />
                      {errors.studentLastName && (
                        <p className="mt-1.5 text-xs text-[#642F45]">{errors.studentLastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Parent / Guardian Toggle & Fields */}
                  <div className="p-5 bg-[#E6ECF4]/65 border border-[#642F45]/12 space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isMinorOrParentSubmitting}
                        onChange={(e) =>
                          setForm({ ...form, isMinorOrParentSubmitting: e.target.checked })
                        }
                        className="w-4 h-4 accent-[#642F45]"
                      />
                      <span className="text-sm font-medium text-[#211F23]">
                        A parent or guardian is submitting this inquiry on behalf of a student
                      </span>
                    </label>

                    {form.isMinorOrParentSubmitting && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                        <div>
                          <label
                            htmlFor="parentGuardianName"
                            className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                          >
                            Parent / Guardian Full Name *
                          </label>
                          <input
                            id="parentGuardianName"
                            type="text"
                            value={form.parentGuardianName}
                            onChange={(e) =>
                              setForm({ ...form, parentGuardianName: e.target.value })
                            }
                            className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                          />
                          {errors.parentGuardianName && (
                            <p className="mt-1.5 text-xs text-[#642F45]">
                              {errors.parentGuardianName}
                            </p>
                          )}
                        </div>
                        <div>
                          <label
                            htmlFor="parentGuardianRelationship"
                            className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                          >
                            Relationship to Student
                          </label>
                          <input
                            id="parentGuardianRelationship"
                            type="text"
                            placeholder="e.g., Mother, Father, Guardian"
                            value={form.parentGuardianRelationship}
                            onChange={(e) =>
                              setForm({ ...form, parentGuardianRelationship: e.target.value })
                            }
                            className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#642F45]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        Phone Number (Optional)
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      />
                    </div>
                  </div>

                  {/* Areas of Coaching Interest */}
                  <fieldset>
                    <legend className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-3">
                      Areas of Coaching Interest *
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {interestOptions.map((option) => {
                        const checked = form.coachingInterests.includes(option);
                        return (
                          <label
                            key={option}
                            className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#642F45] text-[#F6F0E8] border-[#642F45]'
                                : 'bg-[#F6F0E8] text-[#211F23] border-[#642F45]/15 hover:border-[#642F45]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleInterest(option)}
                              className="mt-1 accent-[#D2A25E]"
                            />
                            <span className="text-sm leading-snug">{option}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.coachingInterests && (
                      <p className="mt-1.5 text-xs text-[#642F45]">{errors.coachingInterests}</p>
                    )}
                  </fieldset>

                  {/* Background & Lesson History */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="takenVoiceLessonsBefore"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        Has the student taken voice lessons before?
                      </label>
                      <select
                        id="takenVoiceLessonsBefore"
                        value={form.takenVoiceLessonsBefore}
                        onChange={(e) =>
                          setForm({ ...form, takenVoiceLessonsBefore: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      >
                        <option value="">Select an option</option>
                        <option value="No — brand new to voice lessons">
                          No — brand new to voice lessons
                        </option>
                        <option value="Yes — currently studying or studied recently">
                          Yes — currently studying or studied recently
                        </option>
                        <option value="Yes — in the past">Yes — in the past</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="preferredFrequency"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        Preferred Lesson Frequency
                      </label>
                      <select
                        id="preferredFrequency"
                        value={form.preferredFrequency}
                        onChange={(e) =>
                          setForm({ ...form, preferredFrequency: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      >
                        <option value="">Select preferred cadence</option>
                        <option value="Weekly coaching">Weekly coaching</option>
                        <option value="Bi-weekly coaching">Bi-weekly coaching</option>
                        <option value="Targeted audition preparation">
                          Targeted audition preparation
                        </option>
                        <option value="Not sure yet — would like guidance">
                          Not sure yet — would like guidance
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="previousExperience"
                      className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                    >
                      Previous Singing, Acting, or Dance Experience
                    </label>
                    <textarea
                      id="previousExperience"
                      rows={3}
                      placeholder="Share any choir, school musical, community theatre, dance, or performance background (none required)."
                      value={form.previousExperience}
                      onChange={(e) =>
                        setForm({ ...form, previousExperience: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                    />
                  </div>

                  {/* Availability & Referral */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="preferredAvailability"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        Preferred Days &amp; Availability
                      </label>
                      <input
                        id="preferredAvailability"
                        type="text"
                        placeholder="e.g., Tuesday/Thursday after 3:30 PM, or Saturday mornings"
                        value={form.preferredAvailability}
                        onChange={(e) =>
                          setForm({ ...form, preferredAvailability: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="referralSource"
                        className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                      >
                        How Did You Hear About the Studio?
                      </label>
                      <input
                        id="referralSource"
                        type="text"
                        placeholder="e.g., Google search, Orpheum Awards, friend/family referral"
                        value={form.referralSource}
                        onChange={(e) => setForm({ ...form, referralSource: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                      />
                    </div>
                  </div>

                  {/* Optional Private Singing Video Link */}
                  <div className="p-5 bg-[#E6ECF4]/65 border border-[#642F45]/12 space-y-2">
                    <label
                      htmlFor="privateVideoLink"
                      className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23]"
                    >
                      <Video className="w-4 h-4 text-[#642F45]" />
                      <span>Optional Private Singing / Audition Video Link</span>
                    </label>
                    <input
                      id="privateVideoLink"
                      type="url"
                      placeholder="https://youtu.be/... or private Google Drive / Vimeo link (optional)"
                      value={form.privateVideoLink}
                      onChange={(e) => setForm({ ...form, privateVideoLink: e.target.value })}
                      className="w-full px-4 py-3 bg-[#FFFDF9] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                    />
                    <p className="text-xs text-[#211F23]/75 leading-relaxed">
                      Completely optional. Please do <strong>not</strong> make personal videos
                      public—an unlisted YouTube link or restricted Google Drive link shared with{' '}
                      <span className="underline">{SITE_CONFIG.email}</span> works wonderfully.
                    </p>
                    {errors.privateVideoLink && (
                      <p className="text-xs text-[#642F45]">{errors.privateVideoLink}</p>
                    )}
                  </div>

                  {/* Goals & Questions */}
                  <div>
                    <label
                      htmlFor="goalsAndQuestions"
                      className="block text-xs uppercase tracking-[0.18em] font-semibold text-[#211F23] mb-2"
                    >
                      Goals, Upcoming Auditions, or Questions *
                    </label>
                    <textarea
                      id="goalsAndQuestions"
                      rows={4}
                      required
                      placeholder="What would you love to accomplish through coaching?"
                      value={form.goalsAndQuestions}
                      onChange={(e) =>
                        setForm({ ...form, goalsAndQuestions: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F6F0E8] border border-[#642F45]/20 focus:border-[#642F45] focus:outline-none text-base"
                    />
                    {errors.goalsAndQuestions && (
                      <p className="mt-1.5 text-xs text-[#642F45]">{errors.goalsAndQuestions}</p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="p-4 bg-[#642F45]/10 border border-[#642F45] text-sm text-[#642F45] leading-relaxed"
                    >
                      {statusMessage}{' '}
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="font-semibold underline ml-1"
                      >
                        Email {SITE_CONFIG.email}
                      </a>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full sm:w-auto px-10 py-4 bg-[#642F45] hover:bg-[#642F45] disabled:opacity-60 text-[#F6F0E8] text-xs uppercase tracking-[0.22em] font-semibold transition-colors inline-flex items-center justify-center gap-3 cursor-pointer"
                    >
                      {status === 'submitting' ? 'Sending Inquiry…' : 'Send Student Inquiry'}
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * ============================================================================
 * 6. SITE ASSETS & LAUNCH SETUP DRAWER (FOR 2E STUDIO DEPLOYMENT)
 * ============================================================================
 */
function AssetManifestModal({ open, onClose }) {
  if (!open) return null;

  const brandLogos = Object.values(STUDIO_BRAND_LOGOS);
  const assetList = Object.values(STUDIO_ASSETS);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site Assets and Deployment Manifest"
      className="fixed inset-0 z-50 bg-[#211F23]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="bg-[#F6F0E8] text-[#211F23] max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#D2A25E] shadow-2xl p-6 sm:p-10">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#642F45]/15">
          <div>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#642F45] font-semibold block mb-1">
              2e Studio • Production Handoff Checklist
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Brand Logos, Visual Asset Manifest &amp; Launch Setup
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 text-[#211F23]/70 hover:text-[#211F23] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="py-6 space-y-8 text-sm">
          <div>
            <h3 className="font-serif text-2xl mb-2">
              1. Drop All 12 Attached Assets into{' '}
              <code className="font-mono text-base">public/assets/</code>
            </h3>
            <p className="text-[#211F23]/75 mb-4">
              Both official brand logos and all 10 studio photographs are wired to these exact
              filenames under <code className="font-mono bg-white px-1.5 py-0.5">/assets/&lt;filename&gt;</code>:
            </p>
            <div className="overflow-x-auto border border-[#642F45]/15 bg-white">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#642F45] text-[#F6F0E8] uppercase tracking-wider">
                    <th className="p-3">#</th>
                    <th className="p-3">Exact Filename</th>
                    <th className="p-3">Placement in Site</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#642F45]/10">
                  {brandLogos.map((logo) => (
                    <tr key={logo.id} className="bg-[#E6ECF4]/45">
                      <td className="p-3 font-mono font-semibold text-[#642F45]">{logo.id}</td>
                      <td className="p-3 font-mono font-semibold">{logo.filename}</td>
                      <td className="p-3 text-[#211F23]/85">{logo.usage}</td>
                    </tr>
                  ))}
                  {assetList.map((a) => (
                    <tr key={a.id}>
                      <td className="p-3 font-mono text-[#642F45]">{a.id}</td>
                      <td className="p-3 font-mono font-semibold">{a.filename}</td>
                      <td className="p-3 text-[#211F23]/80">{a.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 bg-[#FFFDF9] border border-[#642F45]/12 space-y-2">
              <h4 className="font-serif text-xl text-[#642F45]">2. Cal.com &amp; Formspree Keys</h4>
              <p className="text-xs text-[#211F23]/80 leading-relaxed">
                • Update <code className="font-mono">CAL_CONFIG.calLink</code> with Bentley&apos;s
                Cal.com slug.
                <br />• Update <code className="font-mono">FORMSPREE_CONFIG.endpoint</code> with
                your live Formspree form URL.
              </p>
            </div>
            <div className="p-5 bg-[#FFFDF9] border border-[#642F45]/12 space-y-2">
              <h4 className="font-serif text-xl text-[#642F45]">3. Cloudflare Pages Routing</h4>
              <p className="text-xs text-[#211F23]/80 leading-relaxed">
                Add <code className="font-mono">/* /index.html 200</code> to{' '}
                <code className="font-mono">public/_redirects</code> so direct visits to{' '}
                <code className="font-mono">/coaching</code> and other routes resolve
                cleanly on static hosting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 7. MAIN APPLICATION SHELL, NAVIGATION, SEO HEAD & JSON-LD
 * ============================================================================
 */
export default function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [manifestOpen, setManifestOpen] = useState(false);

  // Sync with browser URL if available, while supporting sandbox navigation cleanly
  useEffect(() => {
    const path = window.location.pathname;
    if (LEGACY_COACHING_HASHES[path]) {
      const next = `/coaching${LEGACY_COACHING_HASHES[path]}`;
      window.history.replaceState({}, '', next);
      setCurrentPath('/coaching');
    } else if (path && PAGE_SEO[path]) setCurrentPath(path);

    const onPopState = () => {
      const next = window.location.pathname;
      setCurrentPath(PAGE_SEO[next] ? next : '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (currentPath !== '/coaching') return;
    const section = window.location.hash.slice(1);
    if (!['vocal', 'acting', 'dance'].includes(section)) return;
    requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView());
  }, [currentPath]);

  const navigate = (to) => {
    const [path, fragment] = to.split('#');
    const normalized = PAGE_SEO[path] ? path : '/';
    const hash = normalized === '/coaching' && fragment ? `#${fragment}` : '';
    setCurrentPath(normalized);
    setMobileMenuOpen(false);
    try {
      if (`${window.location.pathname}${window.location.hash}` !== `${normalized}${hash}`) {
        window.history.pushState({}, '', `${normalized}${hash}`);
      }
    } catch {
      // Ignore pushState restrictions in sandboxed iframes
    }
    requestAnimationFrame(() => {
      if (hash) document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  // Dynamic SEO Title, Meta Description, Canonical, Open Graph & JSON-LD Structured Data
  useEffect(() => {
    const seo = PAGE_SEO[currentPath] || PAGE_SEO['/'];
    document.title = seo.title;

    const setMeta = (attrName, attrValue, content) => {
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('name', 'description', seo.description);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:url', `${SITE_CONFIG.domain}${currentPath}`);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_CONFIG.domain}${currentPath}`);

    // Verified JSON-LD Structured Data (No invented address, prices, or reviews)
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: SITE_CONFIG.name,
      description: seo.description,
      url: `${SITE_CONFIG.domain}${currentPath}`,
      email: SITE_CONFIG.email,
      founder: {
        '@type': 'Person',
        name: 'Bentley Black',
        alumniOf: 'University of Alabama',
      },
      areaServed: {
        '@type': 'City',
        name: 'Memphis',
        containedInPlace: {
          '@type': 'State',
          name: 'Tennessee',
        },
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '13:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '10:00',
          closes: '14:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Performing Arts Coaching Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Vocal Performance & Technique Coaching',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Acting Through Song & Musical Theatre Audition Preparation',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Musical Theatre Dance Training',
            },
          },
        ],
      },
    };

    let scriptEl = document.getElementById('bbs-structured-data');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'bbs-structured-data';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [currentPath]);

  return (
    <div className="min-h-screen flex flex-col bg-[#211F23] text-[#F6F0E8] font-sans antialiased selection:bg-[#D2A25E] selection:text-[#211F23]">
      {/* Editorial Typography, Typewriter Logo Font & Motion Tokens */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Special+Elite&display=swap');

        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans {
          font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-typewriter {
          font-family: 'Special Elite', 'Courier New', monospace;
        }
        html {
          scroll-behavior: smooth;
        }
        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* Skip to Main Content Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D2A25E] focus:text-[#211F23] focus:text-xs focus:uppercase focus:tracking-widest focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Top Editorial Header */}
      <header className="sticky top-0 z-40 bg-[#F6F0E8]/95 backdrop-blur-md border-b border-[#642F45]/20">
        <div className="max-w-7xl mx-auto px-6 h-20 sm:h-24 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="The Bentley Black Studio Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2A25E] cursor-pointer"
          >
            <StudioWordmark light={true} />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate('/')}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                currentPath === '/'
                  ? 'text-[#D2A25E]'
                  : 'text-[#211F23]/85 hover:text-[#642F45]'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => navigate('/about')}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                currentPath === '/about'
                  ? 'text-[#D2A25E]'
                  : 'text-[#211F23]/85 hover:text-[#642F45]'
              }`}
            >
              About Bentley
            </button>

            <button
              type="button"
              onClick={() => navigate('/coaching')}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                currentPath === '/coaching' ? 'text-[#D2A25E]' : 'text-[#211F23]/85 hover:text-[#642F45]'
              }`}
            >
              Coaching
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                currentPath === '/contact'
                  ? 'text-[#D2A25E]'
                  : 'text-[#211F23]/85 hover:text-[#642F45]'
              }`}
            >
              Contact &amp; Inquiry
            </button>

            <button
              type="button"
              onClick={() => navigate('/book')}
              className="px-6 py-3 bg-[#D2A25E] hover:bg-[#dfb36e] text-[#211F23] text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer"
            >
              Book Consultation
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-3 text-[#211F23] hover:text-[#642F45] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[#F6F0E8] border-t border-[#642F45]/40 px-6 py-8 space-y-5"
          >
            <button
              type="button"
              onClick={() => navigate('/')}
              className="block w-full text-left font-serif text-2xl text-[#211F23] hover:text-[#642F45]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="block w-full text-left font-serif text-2xl text-[#211F23] hover:text-[#642F45]"
            >
              About Bentley
            </button>

            <button
              type="button"
              onClick={() => navigate('/coaching')}
              className="block w-full text-left font-serif text-2xl text-[#211F23] hover:text-[#642F45]"
            >
              Coaching
            </button>

            <div className="pt-3 border-t border-[#642F45]/35 space-y-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="block w-full text-left font-serif text-2xl text-[#211F23] hover:text-[#642F45]"
              >
                Student Inquiry &amp; Contact
              </button>
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="w-full py-4 bg-[#D2A25E] text-[#211F23] text-xs uppercase tracking-[0.22em] font-semibold text-center"
              >
                Book a Consultation
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Main Routed Content */}
      <main id="main-content" className="flex-1">
        {currentPath === '/' && <HomePage navigate={navigate} />}
        {currentPath === '/about' && <AboutPage navigate={navigate} />}
        {currentPath === '/coaching' && <CoachingOverviewPage navigate={navigate} />}
        {currentPath === '/book' && <BookPage navigate={navigate} />}
        {currentPath === '/contact' && <ContactPage />}
      </main>

      {/* Premium Editorial Footer (Abyssal Stage Black) */}
      <footer className="bg-[#211F23] text-[#F6F0E8] border-t border-[#642F45]/40 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 pb-10 border-b border-[#642F45]/30">
            {/* Brand Signature Column */}
            <div className="col-span-2 lg:col-span-4 space-y-4">
              <span className="inline-block bg-[#F6F0E8] px-3 py-2"><StudioWordmark light={true} size="lg" /></span>
              <p className="text-sm text-[#D8C8CE] leading-relaxed max-w-sm">
                Vocal performance, acting-through-song, and musical theatre coaching in Memphis,
                Tennessee. Individualized training dedicated to the art of becoming.
              </p>
              <div className="text-xs uppercase tracking-[0.24em] text-[#D2A25E]">
                Memphis, Tennessee
              </div>
            </div>

            {/* Coaching Navigation */}
            <div className="col-span-1 lg:col-span-3">
              <h3 className="text-xs uppercase tracking-[0.26em] text-[#D2A25E] font-semibold mb-5">
                Coaching
              </h3>
              <ul className="space-y-3 text-sm text-[#F6F0E8]/85">
                <li>
                  <button type="button" onClick={() => navigate('/coaching')} className="hover:text-[#D2A25E] transition-colors text-left cursor-pointer">
                    All Coaching Disciplines
                  </button>
                </li>
              </ul>
            </div>

            {/* Studio & Contact */}
            <div className="col-span-1 lg:col-span-2">
              <h3 className="text-xs uppercase tracking-[0.26em] text-[#D2A25E] font-semibold mb-5">
                Studio
              </h3>
              <ul className="space-y-3 text-sm text-[#F6F0E8]/85">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/about')}
                    className="hover:text-[#D2A25E] transition-colors cursor-pointer"
                  >
                    About Bentley
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/book')}
                    className="hover:text-[#D2A25E] transition-colors cursor-pointer"
                  >
                    Book a Consultation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="hover:text-[#D2A25E] transition-colors cursor-pointer"
                  >
                    Student Inquiry
                  </button>
                </li>
                <li className="pt-1">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[#D2A25E] hover:underline break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>

            </div>

            {/* Verified Business Hours */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-3">
              <h3 className="text-xs uppercase tracking-[0.26em] text-[#D2A25E] font-semibold mb-5">
                Studio Hours
              </h3>
              <ul className="space-y-2.5 text-sm text-[#F6F0E8]/85">
                {SITE_CONFIG.hours.map((h) => (
                  <li
                    key={h.days}
                    className="flex items-center justify-between gap-3 border-b border-[#642F45]/25 pb-2 last:border-b-0"
                  >
                    <span>{h.days}</span>
                    <span className={h.closed ? 'text-[#D8C8CE]' : 'text-[#F6F0E8]'}>
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Signature Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D8C8CE]/75">
            <div>
              © {new Date().getFullYear()} The Bentley Black Studio • Memphis, Tennessee
            </div>

            <div className="flex items-center gap-6">
              <span className="tracking-[0.16em] uppercase text-[#D8C8CE]">
                Designed by 2e Studio
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Asset Manifest & Deployment Drawer */}

    </div>
  );
}
