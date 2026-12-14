import { SITE_CONFIG } from './config/studio';
import UpcomingEvents from './components/UpcomingEvents';
import { BookingPanel, GeneralContactForm, StudentInquiryForm, PricingPackages } from './components/StudioFeatures';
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
  User,
  Video,
  X,
} from 'lucide-react';

/**
 * ============================================================================
 * 2. CENTRALIZED VISUAL ASSET MANIFEST
 * Keep the referenced image files together in `public/assets/`.
 * ============================================================================
 */
const STUDIO_BRAND_LOGOS = {
  wordmark: {
    id: 'L1',
    filename: 'bentley-logo-transparent.png',
    src: '/assets/bentley-logo-transparent.png',
    alt: 'The Bentley Black Studio logo with microphone and blue underline',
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

function MicAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`studio-mic-icon ${className}`}
    >
      <g transform="rotate(45 24 24)">
        <circle cx="24" cy="10" r="8" />
        <path d="M20 20 H28 L27 35 C26.8 38 25.5 39.5 24 40 C22.5 39.5 21.2 38 21 35 Z" />
        <path d="M24 40 C24 43 20 43 19 46" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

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
    palette: 'from-[var(--color-navy)] via-[var(--color-blue)] to-[var(--color-ink)]',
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
    palette: 'from-[#1E335C] via-[var(--color-blue)] to-[var(--color-ink)]',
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
    palette: 'from-[var(--color-blue)] via-[var(--color-blue)] to-[var(--color-ink)]',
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
    palette: 'from-[var(--color-blue)] via-[#14223E] to-[var(--color-ink)]',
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
    palette: 'from-[var(--color-navy)] via-[#0F182B] to-[var(--color-ink)]',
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
    palette: 'from-[#1B2D50] via-[var(--color-blue)] to-[var(--color-ink)]',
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
    palette: 'from-[var(--color-blue)] via-[var(--color-blue)] to-[var(--color-ink)]',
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
    palette: 'from-[var(--color-blue)] via-[#152442] to-[var(--color-ink)]',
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
    palette: 'from-[#1E335C] via-[var(--color-blue)] to-[var(--color-ink)]',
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
      'Vocal performance, acting-through-song, and musical theatre coaching in Memphis, Tennessee with Broadway tour and NYC veteran Bentley Black.',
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
    title: 'Inquire About Coaching | The Bentley Black Studio — Memphis, TN',
    description:
      'Ask Bentley Black about vocal performance and musical theatre coaching availability in Memphis, Tennessee.',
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
          fill={light ? 'var(--color-white)' : 'var(--color-ink)'}
        />
        <circle cx="13" cy="11.5" r="6" fill={light ? 'var(--color-white)' : 'var(--color-ink)'} />
      </g>
      {/* Stand Shaft & Round Weighted Base */}
      <rect x="27.5" y="18" width="3" height="82" fill={light ? 'var(--color-white)' : 'var(--color-ink)'} />
      <ellipse cx="29" cy="102" rx="18" ry="3.5" fill={light ? 'var(--color-white)' : 'var(--color-ink)'} />
      {/* Signature S-Curve Cable */}
      <path
        d="M37 18 C56 26, 56 46, 36 55 C20 62, 22 76, 28 88"
        stroke={light ? 'var(--color-gold)' : 'var(--color-blue)'}
        strokeWidth="1.75"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Official Brand Lockup combining Bentley's Stacked Typewriter Logo + S-Curve Microphone Emblem */
function StudioWordmark({ light = true, size = 'md', showMic = false }) {
  const [logoFailed, setLogoFailed] = useState(false);

  const imgHeightClass =
    size === 'lg'
      ? 'h-20 sm:h-24'
      : size === 'sm'
      ? 'h-10'
      : 'h-14 sm:h-16';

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
        <span className={`${imgHeightClass} relative inline-block shrink-0 overflow-hidden`} style={{ aspectRatio: '1099 / 501' }}>
          <img
            src={STUDIO_BRAND_LOGOS.wordmark.src}
            alt={STUDIO_BRAND_LOGOS.wordmark.alt}
            onError={() => setLogoFailed(true)}
            className="absolute max-w-none w-auto"
            style={{ height: '249%', top: '-82.4%', left: '-14%' }}
          />
        </span>
      ) : (
        /* Distressed Typewriter 4-Line Stacked Fallback matching Bentley's PNG mark */
        <span
          className={`flex flex-col text-left leading-[0.94] font-typewriter tracking-[0.06em] uppercase ${
            light ? 'text-[var(--color-white)]' : 'text-[var(--color-ink)]'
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
    <figure className={`relative overflow-hidden bg-[var(--color-ink)] ${aspect} ${className}`}>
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
        <div role="img" aria-label={asset.alt} className="w-full h-full bg-[var(--color-blue)] flex items-center justify-center p-6 text-center text-[var(--color-white)]">
          <span>Photograph unavailable</span>
        </div>
      )}

      {overlayGradient && (
        <div className={`absolute inset-0 pointer-events-none ${overlayGradient}`} />
      )}

      {showCaption && asset.caption && (
        <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[var(--color-ink)]/95 via-[var(--color-ink)]/75 to-transparent px-5 py-4 text-xs tracking-wide text-[var(--color-white)]/90">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

/** Scroll-triggered editorial reveal wrapper (respects prefers-reduced-motion) */
function Reveal({ children, className = '', delay = 0, direction = 'up' }: React.PropsWithChildren<{ className?: string; delay?: number; direction?: 'up' | 'left' | 'right' }>) {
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
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${direction === 'left' ? '-translate-x-8' : direction === 'right' ? 'translate-x-8' : 'translate-y-5'}`} ${className}`}
    >
      {children}
    </div>
  );
}

/** Shared Closing CTA Banner — Midnight Sapphire & Stage Black with Champagne Brass CTA */
function ClosingActCta({ navigate }) {
  return (
    <section className="relative py-14 sm:py-20 bg-gradient-to-br from-[var(--color-navy)] via-[var(--color-blue)] to-[var(--color-ink)] text-[var(--color-white)] overflow-hidden border-t border-[var(--color-blue)]/40">
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(23,74,121,0.55), transparent 55%), radial-gradient(circle at 18% 85%, rgba(212,163,89,0.14), transparent 50%)',
        }}
      />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <span className="text-xs uppercase tracking-[0.32em] text-[var(--color-gold)] font-medium block mb-4">
          The Bentley Black Studio • Memphis, Tennessee
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] mb-6">
          READY FOR YOUR NEXT ACT?
        </h2>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[var(--color-white)]/88 leading-relaxed mb-10 font-light">
          Whether you&apos;re preparing for an audition, developing your voice, or finding
          confidence onstage, let&apos;s find the right coaching experience for you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="w-full sm:w-auto px-8 py-4 bg-[var(--color-gold)] hover:bg-[var(--color-gold-hover)] text-[var(--color-ink)] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer shadow-lg"
          >
            Inquire About Coaching
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto px-8 py-4 border border-[var(--color-white)]/40 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] hover:bg-[var(--color-ink)]/35 text-[var(--color-white)] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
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
  const [activePillar, setActivePillar] = useState(0);
  const pillarRowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    if (!media.matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActivePillar(current => (current + 1) % 5);
    }, 3800);
    return () => window.clearInterval(timer);
  }, []);
  const scrollPillars = (direction: number) => pillarRowRef.current?.scrollBy({ left: direction * (pillarRowRef.current.clientWidth * .85), behavior: 'smooth' });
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
        'Learn how to dissect lyrics as dramatic text, shape compelling 16- and 32-bar audition cuts, and approach auditions with grounded presence.',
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
      body: 'Coaching can include repertoire, character, and practical audition preparation.',
    },
  ];

  return (
    <div>
      {/* HERO SECTION: Stage Black & Midnight Sapphire Spotlight Composition */}
      <section className="relative bg-[var(--color-ink)] text-[var(--color-white)] overflow-hidden border-b border-[var(--color-blue)]/35">
        {/* Split-Complementary Deep Sapphire & Warm Footlight Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 72% 26%, rgba(23,74,121,0.48), transparent 56%), radial-gradient(circle at 18% 82%, rgba(212,163,89,0.12), transparent 50%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Typography Column */}
            <div className="lg:col-span-7 order-1">
              <div className="inline-flex items-center gap-3 mb-6">
                <MicAccent className="text-[var(--color-gold)]" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[var(--color-gold)] font-medium">
                  The Bentley Black Studio / Memphis, Tennessee
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-7xl xl:text-[5.5rem] font-normal tracking-[-0.01em] leading-[0.96] text-[var(--color-white)] mb-7">
                YOUR VOICE.
                <br />
                <span className="italic text-[var(--color-gold)]">YOUR STAGE.</span>
                <br />
                YOUR MOMENT.
              </h1>

              <p className="max-w-xl text-base sm:text-lg lg:text-xl text-[var(--color-white)]/85 font-light leading-relaxed mb-9">
                Vocal performance, acting-through-song, and musical theatre coaching in
                Memphis, Tennessee.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/coaching')}
                  className="px-8 py-4 bg-[var(--color-gold)] hover:bg-[var(--color-gold-hover)] text-[var(--color-ink)] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
                >
                  Explore Coaching
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="px-8 py-4 border border-[var(--color-pale)]/45 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] bg-[var(--color-blue)]/40 text-[var(--color-white)] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center justify-center gap-3 cursor-pointer"
                >
                  Inquire About Coaching
                </button>
              </div>

              {/* Subtle Editorial Footnote */}
              <div className="mt-12 pt-6 border-t border-[var(--color-pale)]/15 grid grid-cols-3 gap-4 max-w-lg text-xs">
                <div>
                  <span className="block text-[var(--color-gold)] uppercase tracking-[0.2em] text-[10px]">
                    Training
                  </span>
                  <span className="text-[var(--color-pale)] mt-1 block">Vocal &amp; Acting</span>
                </div>
                <div>
                  <span className="block text-[var(--color-gold)] uppercase tracking-[0.2em] text-[10px]">
                    Pedigree
                  </span>
                  <span className="text-[var(--color-pale)] mt-1 block">NYC &amp; National Tour</span>
                </div>
                <div>
                  <span className="block text-[var(--color-gold)] uppercase tracking-[0.2em] text-[10px]">
                    Location
                  </span>
                  <span className="text-[var(--color-pale)] mt-1 block">Memphis, TN</span>
                </div>
              </div>
            </div>

            {/* Hero Stage Portrait Column — Composed cleanly with zero text over face */}
            <div className="lg:col-span-5 order-2">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                {/* Cobalt & Champagne Hairline Frame */}
                <div className="absolute -inset-3 border border-[var(--color-blue)]/60 pointer-events-none hidden sm:block" />
                <EditorialImage
                  asset={STUDIO_ASSETS.heroStage}
                  priority={true}
                  aspectOverride="aspect-[4/5] sm:aspect-[3/4]"
                  className="shadow-2xl"
                />
                <div className="mt-3 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[var(--color-pale)]">
                  <span>Bentley Black • Onstage</span>
                  <span className="text-[var(--color-gold)]">The Art of Becoming</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO / PHILOSOPHY SECTION (Limelight Alabaster Editorial) */}
      <section className="py-14 sm:py-20 bg-[var(--color-white)] text-[var(--color-ink)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <EditorialImage
                  asset={STUDIO_ASSETS.adultMentorship}
                  aspectOverride="aspect-[3/4]"
                  className="shadow-xl"
                />
                <div className="mt-4 pl-4 border-l-2 border-[var(--color-blue)] text-xs uppercase tracking-[0.2em] text-[var(--color-ink)]/75">
                  Nurturing emerging voices &amp; confident stage presence in Memphis
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={120}>
              <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-blue)] font-semibold block mb-5">
                Studio Philosophy • The Art of Becoming
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[var(--color-ink)] leading-[1.08] mb-8">
                Great performers aren&apos;t made to fit a mold. They&apos;re made to find their
                own voice.
              </h2>
              <div className="space-y-6 text-base sm:text-lg text-[var(--color-ink)]/82 leading-relaxed max-w-2xl">
                <p>
                  At The Bentley Black Studio, coaching begins with the conviction that your
                  individuality is your greatest artistic asset. Rather than forcing singers and
                  actors into cookie-cutter habits, every session is tailored to cultivate
                  sustainable vocal technique, creative confidence, and authentic emotional
                  expression.
                </p>
                <p>
                  Drawing on professional national touring and New York City performance
                  experience, Bentley guides Memphis performers—from first-time voice students to
                  experienced musical theatre artists—toward clarity, ownership, and artistic
                  growth.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-blue)] hover:text-[var(--color-blue)] border-b-2 border-[var(--color-gold)] pb-1.5 transition-colors cursor-pointer"
                >
                  Get to Know Bentley
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold text-[var(--color-ink)]/70 hover:text-[var(--color-blue)] transition-colors cursor-pointer"
                >
                  Submit a Student Inquiry
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[var(--color-white)] text-[var(--color-ink)] border-t border-[var(--color-blue)]/15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div><span className="text-sm uppercase tracking-[0.18em] text-[var(--color-blue)] font-semibold">A place for every performer</span>
              <h2 className="font-serif text-4xl sm:text-5xl mt-2">Where your next act begins.</h2></div>
            <p className="text-base max-w-md text-[#5E4C56]">Personalized coaching for the first time onstage, the next audition, and everything between.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5 lg:gap-8">
            <article className="audience-card grid sm:grid-cols-2 bg-[var(--color-white)] border border-[var(--color-blue)]/20 overflow-hidden">
              <EditorialImage asset={STUDIO_ASSETS.youthMentorship} aspectOverride="aspect-[4/3] sm:aspect-auto" className="min-h-[220px] sm:min-h-[340px]" />
              <div className="p-6 sm:p-7 flex flex-col justify-center">
                <span className="text-sm uppercase tracking-[0.15em] text-[var(--color-blue)] font-semibold">Young performers &amp; parents</span>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight mt-3">Room to grow. Courage to shine.</h3>
                <p className="text-base leading-relaxed mt-4 text-[#5E4C56]">Encouraging, individual coaching builds healthy technique, confidence, and artistic expression for school productions and auditions.</p>
                <button type="button" onClick={() => navigate('/coaching')} className="mt-6 self-start text-sm font-semibold text-[var(--color-blue)] border-b border-[var(--color-gold)] pb-1 cursor-pointer">Explore youth coaching</button>
              </div>
            </article>
            <article className="audience-card grid sm:grid-cols-2 bg-[var(--color-blue)] text-[var(--color-white)] overflow-hidden">
              <EditorialImage asset={STUDIO_ASSETS.adultPerformance} aspectOverride="aspect-[4/3] sm:aspect-auto" className="min-h-[220px] sm:min-h-[340px]" />
              <div className="p-6 sm:p-7 flex flex-col justify-center">
                <span className="text-sm uppercase tracking-[0.15em] text-[#E7C895] font-semibold">Adults &amp; working performers</span>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight mt-3">The stage is still yours.</h3>
                <p className="text-base leading-relaxed mt-4 text-[var(--color-white)]/85">Begin, return, or refine your craft. Build technique, presence, and expressive freedom for auditions, community theatre, or professional goals.</p>
                <button type="button" onClick={() => navigate('/coaching')} className="mt-6 self-start text-sm font-semibold text-[var(--color-white)] border-b border-[var(--color-gold)] pb-1 cursor-pointer">Explore adult coaching</button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* COACHING DISCIPLINES — Asymmetrical Editorial Showcase (Stage Black) */}
      <section className="py-14 sm:py-20 bg-[var(--color-ink)] text-[var(--color-white)] overflow-x-clip">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[var(--color-blue)]/40 mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-gold)] font-medium block mb-3">
                Coaching Disciplines
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight">
                Three Pillars of Stagecraft
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[var(--color-pale)] leading-relaxed">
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
                  direction={isReversed ? 'right' : 'left'}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${isReversed ? 'discipline-feature-accent relative isolate py-8 sm:py-10' : ''}`}
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="group relative border border-[var(--color-blue)]/35">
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
                      <span className="font-serif italic text-3xl sm:text-4xl text-[var(--color-gold)]">
                        {item.num}
                      </span>
                      <span className="h-px w-12 bg-[var(--color-white)]" />
                      <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--color-pale)]">
                        Memphis Studio Coaching
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[var(--color-white)] leading-[1.1] mb-5">
                      {item.title}
                    </h3>

                    <p className="text-lg text-[var(--color-gold)]/95 font-normal leading-relaxed mb-4">
                      {item.summary}
                    </p>

                    <p className="text-sm sm:text-base text-[var(--color-pale)] leading-relaxed mb-8">
                      {item.detail}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="inline-flex items-center gap-3 px-6 py-3.5 border border-[var(--color-gold)]/65 hover:bg-[var(--color-gold)] hover:text-[var(--color-ink)] text-[var(--color-gold)] text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer"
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
      <section className="py-14 sm:py-20 bg-[var(--color-white)] text-[var(--color-ink)] border-y border-[var(--color-blue)]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-[var(--color-gold)]/40 pointer-events-none hidden sm:block" />
                <EditorialImage
                  asset={STUDIO_ASSETS.aboutPortrait}
                  aspectOverride="aspect-[4/5]"
                  className="shadow-2xl"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={100}>
              <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-blue)] font-medium block mb-4">
                Memphis Roots • New York Experience
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6">
                MEET THE ARTIST BEHIND THE ARTISTRY.
              </h2>

              <p className="text-base sm:text-lg text-[var(--color-ink)]/88 leading-relaxed mb-6">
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
              <div className="bg-[var(--color-white)] border border-[var(--color-blue)]/25 p-6 sm:p-8 mb-9">
                <span className="text-[11px] uppercase tracking-[0.26em] text-[var(--color-blue)] font-semibold block mb-4">
                  Selected Performance &amp; Theatre Highlights
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-[var(--color-ink)]/90">
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-blue)] mt-1">•</span>
                    <span>
                      First National Tour of Queen&apos;s{' '}
                      <em className="font-serif text-base">We Will Rock You</em>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-blue)] mt-1">•</span>
                    <span>
                      Amazon Prime&apos;s{' '}
                      <em className="font-serif text-base">The Marvelous Mrs. Maisel</em>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-blue)] mt-1">•</span>
                    <span>Carnival Cruise Lines</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-[var(--color-blue)] mt-1">•</span>
                    <span>Emcee for the Orpheum High School Musical Theatre Awards</span>
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => navigate('/about')}
                className="px-8 py-4 bg-[var(--color-blue)] hover:bg-[var(--color-navy)] text-[var(--color-white)] text-xs uppercase tracking-[0.22em] font-semibold transition-all inline-flex items-center gap-3 cursor-pointer"
              >
                Get to Know Bentley
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* THE STUDIO EXPERIENCE (Limelight Alabaster) */}
      <section className="py-14 sm:py-20 bg-[var(--color-white)] text-[var(--color-ink)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
            <Reveal className="lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-blue)] font-semibold block mb-4">
                The Studio Experience
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
                Training as individual as the performer.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5 lg:pt-6" delay={100}>
              <p className="text-base sm:text-lg text-[var(--color-ink)]/80 leading-relaxed">
                Whether a student is preparing for their first school audition, building vocal
                stamina, or refining material for professional theatre, the studio offers focused
                mentorship grounded in clarity and encouragement.
              </p>
            </Reveal>
          </div>

          {/* Editorial Pillar Rows */}
          <div ref={pillarRowRef} aria-label="Studio experience principles" className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-6 px-6 pb-3 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible border-t border-[var(--color-blue)]/15 pt-8 lg:pt-12">
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 60} className={`pillar-card flex flex-col shrink-0 w-[82vw] max-w-[360px] snap-center lg:w-auto lg:max-w-none ${activePillar === idx ? 'pillar-card-active' : ''}`}>
                <span className="font-serif italic text-2xl text-[var(--color-blue)] mb-2">
                  {pillar.number}.
                </span>
                <h3 className="font-serif text-2xl text-[var(--color-ink)] mb-3">{pillar.title}</h3>
                <p className="text-sm sm:text-base text-[var(--color-ink)]/78 leading-relaxed">
                  {pillar.body}
                </p>
              </Reveal>
            ))}

            {/* Editorial Showcase Image Card */}
            <Reveal delay={300} className="hidden lg:block lg:col-span-1">
              <EditorialImage
                asset={STUDIO_ASSETS.curtainCall}
                aspectOverride="aspect-[16/10]"
                showCaption={true}
              />
            </Reveal>
          </div>
          <div className="flex justify-end gap-2 mt-3 lg:hidden">
            <button type="button" onClick={() => scrollPillars(-1)} aria-label="Previous studio principle" className="p-3 border border-[var(--color-blue)]/35"><ArrowRight className="w-4 h-4 rotate-180" /></button>
            <button type="button" onClick={() => scrollPillars(1)} aria-label="Next studio principle" className="p-3 border border-[var(--color-blue)]/35"><ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      <UpcomingEvents variant="home" />

      {/*
        OPTIONAL TESTIMONIALS SECTION (UNPUBLISHED BY DEFAULT)
        Per studio standards, no fabricated reviews are published.
        When genuine student/parent testimonials are collected, uncomment and populate:
        <TestimonialsSection items={VERIFIED_TESTIMONIALS} />
      */}

      <PricingPackages compact />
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
      <section className="py-14 sm:py-20 bg-[var(--color-ink)] text-[var(--color-white)] border-b border-[var(--color-blue)]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[var(--color-gold)] font-medium mb-4">
                <MicAccent className="text-[var(--color-white)]" />
                About Bentley Black
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] mb-6">
                A Memphis Artist Shaped by the National Stage.
              </h1>
              <p className="text-lg sm:text-xl text-[var(--color-pale)] font-light leading-relaxed max-w-2xl">
                Educator, performer, and musical theatre coach dedicated to helping Memphis
                performers cultivate technical command and unmistakable artistic voice.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialImage
                asset={STUDIO_ASSETS.aboutPortrait}
                priority={true}
                aspectOverride="aspect-[4/5]"
                className="shadow-2xl border border-[var(--color-blue)]/45"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Biography & Teaching Philosophy (Limelight Alabaster) */}
      <section className="py-14 sm:py-20 bg-[var(--color-white)] text-[var(--color-ink)] overflow-x-clip">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-6">
                <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-blue)] font-semibold block">
                  Background &amp; Pedigree
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl leading-tight">
                  From Memphis to New York City—and Home Again.
                </h2>
                <div className="w-14 h-0.5 bg-[var(--color-gold)]" />
                <p className="text-sm text-[var(--color-ink)]/75 leading-relaxed">
                  Based in Memphis, Tennessee • Coaching Vocal Performance, Acting Through Song,
                  and Musical Theatre Dance.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8 text-base sm:text-lg text-[var(--color-ink)]/85 leading-relaxed">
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
                Memphis, his theatre credits include <em>Catch Me If You Can</em>,{' '}
                <em>Beautiful: The Carole King Musical</em>, <em>Beauty and the Beast</em>, and{' '}
                <em>Something Rotten!</em>. He received the 2024 Ostrander Award for Best Leading
                Actor in a Musical (Division I) and the 2025 Ostrander Award for Best Supporting
                Actor in a Musical (Division I). He is Executive Director of the Collierville Arts
                Council.
              </p>
              <p>
                Through The Bentley Black Studio, Bentley brings his performance experience to
                personalized coaching. His work includes vocal styles and technique, acting
                through song, musical theatre audition preparation, and dance training.
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-5" aria-label="Bentley Black in performance">
                <EditorialImage asset={STUDIO_ASSETS.bentCaroleKing} aspectOverride="aspect-[4/3]" />
                <EditorialImage asset={STUDIO_ASSETS.pianoWithClient} aspectOverride="aspect-[4/3]" />
              </div>
            </div>
          </div>

              {/* Career Highlights Grid */}
              <div className="highlights-band relative isolate mt-16 py-12 sm:py-16">
                <h3 className="font-serif text-2xl sm:text-3xl text-[var(--color-ink)] mb-6">
                  Verified Career &amp; Studio Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="highlight-card p-6 bg-[var(--color-white)] border border-[var(--color-blue)]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-blue)] font-semibold">
                      National Touring
                    </span>
                    <p className="font-serif text-xl mt-1">
                      First National Tour of Queen&apos;s <em>We Will Rock You</em>
                    </p>
                  </div>
                  <div className="highlight-card p-6 bg-[var(--color-white)] border border-[var(--color-blue)]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-blue)] font-semibold">
                      Television
                    </span>
                    <p className="font-serif text-xl mt-1">
                      Amazon Prime&apos;s <em>The Marvelous Mrs. Maisel</em>
                    </p>
                  </div>
                  <div className="highlight-card p-6 bg-[var(--color-white)] border border-[var(--color-blue)]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-blue)] font-semibold">
                      Live Entertainment
                    </span>
                    <p className="font-serif text-xl mt-1">Carnival Cruise Lines</p>
                  </div>
                  <div className="highlight-card p-6 bg-[var(--color-white)] border border-[var(--color-blue)]/12">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-blue)] font-semibold">
                      Memphis Theatre Leadership
                    </span>
                    <p className="font-serif text-xl mt-1">
                      Emcee, Orpheum High School Musical Theatre Awards
                    </p>
                  </div>
                </div>
              </div>
        </div>
      </section>

      {/* Stage & Studio Photographic Gallery (Stage Black) */}
      <section className="py-14 sm:py-20 bg-[var(--color-ink)] text-[var(--color-white)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <span className="text-xs uppercase tracking-[0.28em] text-[var(--color-gold)] font-medium block mb-3">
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
                asset={STUDIO_ASSETS.danceMovementStage}
                aspectOverride="aspect-[4/3]"
                showCaption={true}
              />
            </div>
          </div>
        </div>
      </section>

      <UpcomingEvents variant="about" />
      <ClosingActCta navigate={navigate} />
    </div>
  );
}

/* -------------------- PAGE 3: COACHING (/coaching) -------------------- */
function CoachingOverviewPage({ navigate }) {
  const pathwaysRef = useRef<HTMLDivElement>(null);
  const scrollPathways = (direction: number) => pathwaysRef.current?.scrollBy({ left: direction * pathwaysRef.current.clientWidth * 0.8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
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
      <section className="py-14 sm:py-20 bg-[var(--color-ink)] text-[var(--color-white)] border-b border-[var(--color-blue)]/40 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-6">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-[var(--color-gold)] font-medium mb-4">
            <MicAccent className="text-[var(--color-gold)]" />
            The Bentley Black Studio • Memphis, TN
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] max-w-4xl mb-6">
            Individualized Performing Arts Coaching.
          </h1>
          <p className="text-lg sm:text-xl text-[var(--color-pale)] font-light max-w-2xl leading-relaxed">
            Explore dedicated coaching across vocal performance, acting through song, and musical
            theatre dance in Memphis, Tennessee.
          </p>

          {/* Three Visitor Pathways */}
          <div ref={pathwaysRef} className="pathways-spotlight relative isolate flex md:grid md:grid-cols-3 gap-4 md:gap-6 mt-10 md:mt-14 pt-8 md:pt-12 border-t border-[var(--color-blue)]/40 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-3" aria-label="Coaching pathways">
            {pathways.map((p) => (
              <div key={p.audience} tabIndex={0} className="relative z-10 min-w-[78%] sm:min-w-[45%] md:min-w-0 snap-start bg-[var(--color-blue)]/90 lg:bg-[var(--color-blue)]/80 border border-[var(--color-blue)]/50 p-5 md:p-6">
                <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-gold)] font-semibold block mb-2">
                  {p.audience}
                </span>
                <p className="text-sm text-[var(--color-white)]/85 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2 mt-2 md:hidden">
            <button type="button" onClick={() => scrollPathways(-1)} aria-label="Previous coaching pathway" className="p-3 border border-[var(--color-pale)]/50 text-[var(--color-white)]"><ArrowRight className="w-4 h-4 rotate-180" /></button>
            <button type="button" onClick={() => scrollPathways(1)} aria-label="Next coaching pathway" className="p-3 border border-[var(--color-pale)]/50 text-[var(--color-white)]"><ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </section>

      {/* Detailed Discipline Directory (Limelight Alabaster) */}
      <section className="py-24 bg-[var(--color-white)] text-[var(--color-ink)]">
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
              copy: 'Build movement confidence, coordination, musicality, and theatrical versatility through tailored private or small-group dance instruction for up to three students.',
              asset: STUDIO_ASSETS.danceMovementStage,
              focus: ['Musicality and coordination', 'Movement confidence', 'Dance call preparation'],
            },
          ].map((d) => (
            <div
              key={d.num}
              id={d.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-[var(--color-blue)]/15 last:border-b-0 last:pb-0 scroll-mt-28"
            >
              <div className="lg:col-span-5">
                <EditorialImage
                  asset={d.asset}
                  aspectOverride={d.num === '03' ? 'aspect-[4/5]' : 'aspect-[16/10]'}
                />
              </div>
              <div className="lg:col-span-7">
                <span className="font-serif italic text-3xl text-[var(--color-blue)] block mb-2">
                  Discipline {d.num}
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-[var(--color-ink)] mb-3">{d.title}</h2>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-blue)] font-semibold mb-5">
                  {d.subtitle}
                </p>
                <p className="text-base sm:text-lg text-[var(--color-ink)]/82 leading-relaxed mb-8 max-w-2xl">
                  {d.copy}
                </p>
                <ul className="grid sm:grid-cols-3 gap-3 text-sm text-[var(--color-ink)]/80" aria-label={`${d.title} focus areas`}>
                  {d.focus.map((item) => <li key={item} className="focus-item border-l-2 border-[var(--color-gold)] pl-3 py-2 pr-2">{item}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-light-blue)] text-[var(--color-ink)] py-14 border-y border-[var(--color-pale)]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-[.25em] text-[var(--color-blue)] mb-3">Find your path</p>
          <h2 className="font-serif text-3xl sm:text-4xl mb-3">Coaching for every stage of the journey.</h2>
          <p className="max-w-2xl text-[var(--color-ink)]/75 mb-8">The three disciplines can be tailored to your experience, goals, and the performance ahead.</p>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-pale)] border border-[var(--color-pale)] text-sm">
            {['Vocal Styles & Technique', 'Acting Through Song & Musical Theatre Audition Prep', 'Musical Theatre Dance Training', 'Private & Small Group Dance (up to 3)', 'Young & Beginner Performers', 'Pageant Prep', 'Veteran Performers of All Ages', 'Personalized Coaching for Your Goals'].map((item, index) => <li key={item} className="pathway-item bg-[var(--color-white)] p-4 sm:p-5 min-h-40 flex flex-col justify-between gap-3"><span className="text-5xl sm:text-6xl leading-none font-serif italic text-[var(--color-gold)]">{String(index + 1).padStart(2, '0')}</span><span>{item}</span></li>)}
          </ul>
        </div>
      </section>

      <PricingPackages />
      <ClosingActCta navigate={navigate} />
    </div>
  );
}

/* -------------------- PAGE 4: BOOK A CONSULTATION (/book) -------------------- */
function BookPage() {
  return <div className="bg-[var(--color-soft)] text-[var(--color-ink)] min-h-[70vh]">
    <section className="max-w-5xl mx-auto px-6 py-16 sm:py-24">
      <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[.25em] text-[var(--color-blue)] mb-3"><MicAccent className="text-[var(--color-gold)]" />Coaching & booking</p>
      <h1 className="font-serif text-5xl sm:text-6xl mb-8">Begin with a conversation.</h1>
      <BookingPanel bookingUrl={import.meta.env.VITE_BOOKING_URL} />
    </section>
  </div>;
}

function ContactPage() {
  return <div className="bg-[var(--color-soft)] text-[var(--color-ink)]">
    <section className="max-w-7xl mx-auto px-6 py-14 sm:py-20">
      <p className="inline-flex items-center gap-3 text-xs uppercase tracking-[.25em] text-[var(--color-blue)] mb-3"><MicAccent className="text-[var(--color-gold)]" />Contact & inquiry</p>
      <h1 className="font-serif text-5xl sm:text-6xl mb-5">Let’s talk about what’s next.</h1>
      <p className="max-w-2xl leading-relaxed mb-10">The Bentley Black Studio · 6945 Amberly Road · Memphis, TN</p>
      <div className="grid lg:grid-cols-2 gap-6"><StudentInquiryForm /><GeneralContactForm /></div>
    </section>
  </div>;
}

/**
 * ============================================================================
 * 7. MAIN APPLICATION SHELL, NAVIGATION, SEO HEAD & JSON-LD
 * ============================================================================
 */
export default function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    setMeta('property', 'og:image', `${SITE_CONFIG.domain}/assets/bentley-social-2026.jpg`);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:type', 'image/jpeg');
    setMeta('property', 'og:image:alt', 'The Bentley Black Studio, Memphis performing arts coaching, beside Bentley Black onstage');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', `${SITE_CONFIG.domain}/assets/bentley-social-2026.jpg`);
    setMeta('name', 'twitter:image:alt', 'The Bentley Black Studio, Memphis performing arts coaching, beside Bentley Black onstage');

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

    let scriptEl = document.getElementById('bbs-structured-data') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'bbs-structured-data';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [currentPath]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-white)] text-[var(--color-white)] font-sans antialiased selection:bg-[var(--color-gold)] selection:text-[var(--color-ink)]">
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
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--color-gold)] focus:text-[var(--color-ink)] focus:text-xs focus:uppercase focus:tracking-widest focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Top Editorial Header */}
      <header className="sticky top-0 z-40 bg-[var(--color-white)]/95 backdrop-blur-md border-b border-[var(--color-blue)]/20">
        <div className="max-w-7xl mx-auto px-6 h-20 sm:h-24 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="The Bentley Black Studio Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] cursor-pointer"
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
                  ? 'text-[var(--color-blue)]'
                  : 'text-[var(--color-ink)]/85 hover:text-[var(--color-blue)]'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => navigate('/about')}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                currentPath === '/about'
                  ? 'text-[var(--color-blue)]'
                  : 'text-[var(--color-ink)]/85 hover:text-[var(--color-blue)]'
              }`}
            >
              About Bentley
            </button>

            <button
              type="button"
              onClick={() => navigate('/coaching')}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                currentPath === '/coaching' ? 'text-[var(--color-blue)]' : 'text-[var(--color-ink)]/85 hover:text-[var(--color-blue)]'
              }`}
            >
              Coaching
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className={`text-xs uppercase tracking-[0.22em] font-medium transition-colors cursor-pointer ${
                currentPath === '/contact'
                  ? 'text-[var(--color-blue)]'
                  : 'text-[var(--color-ink)]/85 hover:text-[var(--color-blue)]'
              }`}
            >
              Contact &amp; Inquiry
            </button>

            <button
              type="button"
              onClick={() => navigate('/book')}
              className="px-6 py-3 bg-[var(--color-gold)] hover:bg-[var(--color-gold-hover)] text-[var(--color-ink)] text-xs uppercase tracking-[0.22em] font-semibold transition-all cursor-pointer"
            >
              Inquire About Coaching
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-3 text-[var(--color-ink)] hover:text-[var(--color-blue)] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden bg-[var(--color-white)] border-t border-[var(--color-blue)]/40 px-6 py-8 space-y-5"
          >
            <button
              type="button"
              onClick={() => navigate('/')}
              className="block w-full text-left font-serif text-2xl text-[var(--color-ink)] hover:text-[var(--color-blue)]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="block w-full text-left font-serif text-2xl text-[var(--color-ink)] hover:text-[var(--color-blue)]"
            >
              About Bentley
            </button>

            <button
              type="button"
              onClick={() => navigate('/coaching')}
              className="block w-full text-left font-serif text-2xl text-[var(--color-ink)] hover:text-[var(--color-blue)]"
            >
              Coaching
            </button>

            <div className="pt-3 border-t border-[var(--color-blue)]/35 space-y-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="block w-full text-left font-serif text-2xl text-[var(--color-ink)] hover:text-[var(--color-blue)]"
              >
                Student Inquiry &amp; Contact
              </button>
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="w-full py-4 bg-[var(--color-gold)] text-[var(--color-ink)] text-xs uppercase tracking-[0.22em] font-semibold text-center"
              >
                Inquire About Coaching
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
      <footer className="bg-[var(--color-ink)] text-[var(--color-white)] border-t border-[var(--color-blue)]/40 pt-8 sm:pt-12 pb-6 sm:pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 pb-10 border-b border-[var(--color-blue)]/30">
            {/* Brand Signature Column */}
            <div className="col-span-2 lg:col-span-4 space-y-4">
              <span className="inline-block bg-[var(--color-white)] px-3 py-2"><StudioWordmark light={true} size="lg" /></span>
              <p className="text-sm text-[var(--color-pale)] leading-relaxed max-w-sm">
                Vocal performance, acting-through-song, and musical theatre coaching in Memphis,
                Tennessee. Individualized training dedicated to the art of becoming.
              </p>
              <div className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold)]">
                Memphis, Tennessee
              </div>
              <p className="text-sm text-[var(--color-pale)]">{SITE_CONFIG.address}</p>
            </div>

            {/* Coaching Navigation */}
            <div className="col-span-1 lg:col-span-3">
              <h3 className="text-xs uppercase tracking-[0.26em] text-[var(--color-gold)] font-semibold mb-5">
                Coaching
              </h3>
              <ul className="space-y-3 text-sm text-[var(--color-white)]/85">
                <li>
                  <button type="button" onClick={() => navigate('/coaching')} className="hover:text-[var(--color-gold)] transition-colors text-left cursor-pointer">
                    All Coaching Disciplines
                  </button>
                </li>
              </ul>
            </div>

            {/* Studio & Contact */}
            <div className="col-span-1 lg:col-span-2">
              <h3 className="text-xs uppercase tracking-[0.26em] text-[var(--color-gold)] font-semibold mb-5">
                Studio
              </h3>
              <ul className="space-y-3 text-sm text-[var(--color-white)]/85">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/about')}
                    className="hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                  >
                    About Bentley
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/book')}
                    className="hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                  >
                    Inquire About Coaching
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="hover:text-[var(--color-gold)] transition-colors cursor-pointer"
                  >
                    Student Inquiry
                  </button>
                </li>
                <li className="pt-1">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[var(--color-gold)] hover:underline break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>

            </div>

            {/* Verified Business Hours */}
            <div className="col-span-2 sm:col-span-1 lg:col-span-3">
              <h3 className="text-xs uppercase tracking-[0.26em] text-[var(--color-gold)] font-semibold mb-5">
                Studio Hours
              </h3>
              <ul className="space-y-2.5 text-sm text-[var(--color-white)]/85">
                {SITE_CONFIG.hours.map((h) => (
                  <li
                    key={h.days}
                    className="flex items-center justify-between gap-3 border-b border-[var(--color-blue)]/25 pb-2 last:border-b-0"
                  >
                    <span>{h.days}</span>
                    <span className={h.closed ? 'text-[var(--color-pale)]' : 'text-[var(--color-white)]'}>
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Signature Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-pale)]/75">
            <div>
              © {new Date().getFullYear()} The Bentley Black Studio • Memphis, Tennessee
            </div>

            <div className="flex items-center gap-6">
              <span className="tracking-[0.16em] uppercase text-[var(--color-pale)]">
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
