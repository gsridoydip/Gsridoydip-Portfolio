'use client';

import React, { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
  TrendingUp,
  GraduationCap,
  Briefcase,
  Palette,
  Award,
  Sparkles,
  Globe,
  ExternalLink,
  ImagePlus,
  PlayCircle,
  Share2,
  Calendar,
  Menu,
  X,
  ChevronUp,
  Star,
  Quote,
} from 'lucide-react';
import BackgroundAnimation from '@/components/BackgroundAnimation';
import AnimatedCounter from '@/components/AnimatedCounter';

const GrowthCoreCanvas = dynamic(
  () => import('@/components/GrowthCoreCanvas'),
  { ssr: false }
);

function useContactForm() {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const validateField = (name, value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      if (name === 'name') return 'Please enter your full name.';
      if (name === 'email') return 'Please enter your email address.';
      if (name === 'message') return 'Please tell me a bit about your project.';
    }
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value) return;
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleInput = (e) => {
    const { name, value } = e.target;
    if (errors[name]) {
      const err = validateField(name, value);
      if (!err) {
        setErrors((prev) => ({ ...prev, [name]: '' }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      message: String(formData.get('message') || ''),
    };

    const nextErrors = {
      name: validateField('name', payload.name),
      email: validateField('email', payload.email),
      message: validateField('message', payload.message),
    };

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      setErrors(nextErrors);
      const firstInvalidKey = ['name', 'email', 'message'].find(
        (k) => nextErrors[k]
      );
      if (firstInvalidKey && formRef.current) {
        const el = formRef.current.querySelector(`[name="${firstInvalidKey}"]`);
        el?.focus();
      }
      return;
    }

    setErrors({});
    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await response.json();
      if (response.ok) {
        setStatus('success');
        setMessage(
          json.message || 'Message sent successfully. I will contact you soon.'
        );
        form.reset();
      } else {
        setStatus('error');
        setMessage(json.message || 'Failed to send message. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return {
    status,
    message,
    errors,
    formRef,
    handleBlur,
    handleInput,
    handleSubmit,
  };
}

const numbersData = [
  {
    target: 3,
    suffix: '+',
    label: 'Years of Training Experience',
    sub: 'Since July 2023',
  },
  {
    target: 85,
    suffix: '%',
    label: 'RPL Competency Rate',
    sub: 'Across 4 batches in Social Media Marketing (Level 4), August 2026',
  },
  {
    target: 8,
    suffix: '',
    label: 'Professional Certificates',
    sub: 'NSDA, BTEB & Youth Development',
  },
  {
    target: 2,
    suffix: '',
    label: 'Training Institutes Served',
    sub: 'Kurigram, Bangladesh',
  },
];

const experienceTimeline = [
  {
    role: 'Trainer, Digital Marketing',
    org: 'Origin Computer Training Institute, Kurigram Sadar',
    period: 'July 2023 to Present',
    badge: 'Current Role',
    desc: 'Delivers theoretical and practical digital marketing training, and guides trainees through hands-on practice and freelance portfolio building.',
  },
  {
    role: 'Trainer, Digital Marketing and Social Media Marketing',
    org: 'Manha Technical Training Center, Kurigram',
    period: 'June 2026 to August 2026',
    badge: 'RPL Assessment',
    desc: "Achieved an 85% competency rate across 4 RPL batches in Social Media Marketing (Level 4), and managed the center's Facebook page.",
  },
];

const certificates = [
  { title: 'Digital Marketing for Freelancing, Level 4', body: 'NSDA' },
  { title: 'Digital Marketing for Freelancing, Level 3', body: 'NSDA' },
  { title: 'Social Media Marketing, NTVQF Level 4', body: 'BTEB' },
  { title: 'Graphic Design for Freelancing, Level 3', body: 'NSDA' },
  { title: 'Web Design, Level 3', body: 'NSDA' },
  { title: 'IT Support Service, Level 3', body: 'NSDA' },
  {
    title: 'AI Basic Training Course',
    body: 'Department of Youth Development',
  },
  {
    title: 'Freelancing Training Course',
    body: 'Department of Youth Development',
  },
];

const serviceGroups = [
  {
    title: 'Digital Marketing',
    icon: TrendingUp,
    skills: [
      'SEO',
      'SEM',
      'YouTube SEO',
      'Google Ads',
      'Meta Ads',
      'Social media marketing & management',
      'Campaign planning',
      'Content writing',
      'Insights reporting',
    ],
  },
  {
    title: 'Training',
    icon: GraduationCap,
    skills: [
      'Lesson planning',
      'Hands-on workshops',
      'Portfolio coaching',
      'RPL learner assessment',
    ],
  },
  {
    title: 'Freelancing',
    icon: Briefcase,
    skills: [
      'Fiverr profile setup',
      'Upwork profile setup',
      'Client communication',
      'Negotiation',
    ],
  },
  {
    title: 'Design and Web',
    icon: Palette,
    skills: ['Canva', 'Graphic design', 'Image editing', 'HTML', 'CSS', 'JavaScript basics'],
  },
];

// Real work, no placeholders. Nothing here invents a link or an image.
// To add real work images later, drop them in public/work/ and set
// image: '/work/your-file.jpg' on the matching item — the card will
// render the image automatically.
const workSamples = [
  {
    title: 'Graphic Designs',
    subtitle: 'Brand & Social Media Visuals',
    desc: 'Brand and social media visuals made in Canva — post designs, banners and campaign creatives that match the message, not just the colours.',
    points: ['Social media posts & banners', 'Campaign creatives', 'Brand-consistent visuals'],
    icon: ImagePlus,
    accent: 'from-sky-100 via-indigo-50 to-white',
    tag: 'Design Showcase',
    image: null,
    cta: { label: 'Ask about design work', href: '#contact' },
  },
  {
    title: 'gsridoydip Facebook Page',
    subtitle: 'Social Media Presence & Content',
    desc: 'Social media management and content — including managing the Manha Technical Training Center Facebook page during the RPL assessment.',
    points: ['Page management', 'Content planning', 'Audience engagement'],
    link: 'https://www.facebook.com/gsridoydip',
    icon: Share2,
    accent: 'from-indigo-100 via-sky-50 to-white',
    tag: 'Social Media',
    image: null,
    cta: { label: 'Visit Page', href: 'https://www.facebook.com/gsridoydip', external: true },
  },
  {
    title: 'Animated Bangla Kids YouTube Channel',
    subtitle: 'YouTube SEO & Video Packaging',
    desc: 'YouTube SEO and video packaging for an animated Bangla kids channel — titles, descriptions, tags and thumbnails built to be found and clicked.',
    points: ['YouTube SEO & keywords', 'Titles & descriptions', 'Thumbnail & packaging'],
    icon: PlayCircle,
    accent: 'from-emerald-100 via-sky-50 to-white',
    tag: 'YouTube Channel',
    image: null,
    // No channel link published yet — link to contact instead of inventing one.
    cta: { label: 'Ask about the channel', href: '#contact' },
  },
];

const marqueeSkills = [
  'SEO',
  'SEM',
  'YouTube SEO',
  'Google Ads',
  'Meta Ads',
  'Social Media Marketing',
  'Campaign Planning',
  'Content Writing',
  'Fiverr & Upwork',
  'Portfolio Coaching',
];

// ---------------------------------------------------------------------------
// DEMO CONTENT — sample case studies and testimonials. The section
// heading notes they are samples, and the case study cards/modal are
// labelled DEMO. Replace each item with a real, client-approved
// project/quote before presenting it as real work. No real client names,
// photos or results are used here, and no numbers are claimed as results.
// Avatars are AI-generated fictional portraits (public/avatars/).
// ---------------------------------------------------------------------------
const caseStudies = [
  {
    id: 'bangla-kids-animation',
    title: 'Animated Bangla Kids Channel',
    channel: 'Kids animation · Bangla + English audience',
    niche: 'YouTube SEO & Video Packaging',
    summary:
      'A kids animation channel with good videos but almost no search traffic. The whole package — titles, descriptions, tags and thumbnails — was rebuilt so YouTube could actually find and recommend the videos.',
    quote:
      'The videos were good, but nobody could find them. After the titles and thumbnails were reworked, the channel finally started showing up in search.',
    quoteBy: 'Demo Client — Animation Channel',
    steps: [
      {
        title: 'Channel audit',
        desc: 'Reviewed every video, title, description, tag and thumbnail, plus the channel layout and playlists, to find what was holding search back.',
      },
      {
        title: 'Keyword research',
        desc: 'Found the Bangla and English phrases parents actually search for, and checked what competing kids channels rank for.',
      },
      {
        title: 'Titles & descriptions',
        desc: 'Rewrote titles with the main keyword up front, and descriptions that explain the video in the first two lines.',
      },
      {
        title: 'Tags & categories',
        desc: 'Cleaned up tags — relevant, specific phrases first — and set the right category and language for every video.',
      },
      {
        title: 'Thumbnail system',
        desc: 'Built one simple thumbnail style: big readable text, one clear character, bright colours that stand out in search.',
      },
      {
        title: 'Upload checklist & tracking',
        desc: 'A repeatable checklist for every new upload, and a simple tracker for search ranking, click-through rate and watch time.',
      },
    ],
    deliverables: ['Keyword list (Bangla + English)', 'Rewritten titles & descriptions', 'Thumbnail templates', 'Upload checklist'],
    focusMetrics: ['Search ranking', 'Click-through rate', 'Watch time', 'Suggested-video traffic'],
  },
  {
    id: 'home-workout-channel',
    title: 'Home Workout Channel',
    channel: 'Fitness · At-home workouts',
    niche: 'YouTube SEO & Channel Growth',
    summary:
      'A home workout channel posting regularly but stuck at the same view count. The work focused on search-first video ideas and packaging that matched what people type into YouTube.',
    quote:
      'We were posting every week and nothing moved. The search-first video plan changed what we made — and what we made finally got found.',
    quoteBy: 'Demo Client — Fitness Channel',
    steps: [
      {
        title: 'Channel audit',
        desc: 'Checked which videos already got search traffic, which titles were too vague, and where viewers dropped off.',
      },
      {
        title: 'Search-first video plan',
        desc: 'Planned videos around real searches — "10 minute abs at home", "full body dumbbell workout" — instead of guessing topics.',
      },
      {
        title: 'Titles & thumbnails',
        desc: 'Titles that promise one clear result, thumbnails that show the workout and the benefit in one glance.',
      },
      {
        title: 'Descriptions & chapters',
        desc: 'Keyword-rich descriptions, timestamps for every exercise, and links to related videos to keep viewers on the channel.',
      },
      {
        title: 'Playlists & end screens',
        desc: 'Grouped videos into playlists by goal — abs, full body, beginner — and added end screens that lead to the next workout.',
      },
      {
        title: 'Tracking & adjusting',
        desc: 'Reviewed search terms and click-through rate every week, and doubled down on the formats that worked.',
      },
    ],
    deliverables: ['Search-first content plan', 'Title & thumbnail system', 'Playlist structure', 'Weekly tracking sheet'],
    focusMetrics: ['Search traffic', 'Click-through rate', 'Average view duration', 'Subscriber growth'],
  },
  {
    id: 'tutorial-education-channel',
    title: 'Tutorial & Education Channel',
    channel: 'Education · How-to tutorials',
    niche: 'YouTube SEO & Search Ranking',
    summary:
      'A tutorial channel with clear, helpful videos that ranked on page two or three of search. The method was simple: match the video to the exact question people ask, then package it to win the click.',
    quote:
      'Our videos answered the question better than the ones ranking above us — they just were not packaged to win the click. Now they are.',
    quoteBy: 'Demo Client — Education Channel',
    steps: [
      {
        title: 'Channel audit',
        desc: 'Listed every video, its search position, and the top-ranking competitor for its main keyword.',
      },
      {
        title: 'Question research',
        desc: 'Collected the exact questions viewers ask — from YouTube search suggestions, comments and forums.',
      },
      {
        title: 'Titles that match the question',
        desc: 'Rewrote titles to mirror the search phrase, so the video looks like the answer the viewer was looking for.',
      },
      {
        title: 'Thumbnails that explain',
        desc: 'One idea per thumbnail: the result, the tool, or the before-and-after — readable at a glance.',
      },
      {
        title: 'Descriptions, tags & chapters',
        desc: 'Full keyword coverage in descriptions and tags, with chapters so viewers can jump to the part they need.',
      },
      {
        title: 'Tracking & adjusting',
        desc: 'Watched ranking, click-through rate and retention per video, and updated the weakest titles and thumbnails first.',
      },
    ],
    deliverables: ['Keyword & question list', 'Rewritten titles & descriptions', 'Thumbnail guidelines', 'Ranking tracker'],
    focusMetrics: ['Search ranking', 'Click-through rate', 'Audience retention', 'Watch time'],
  },
];

const demoTestimonials = [
  {
    name: 'Demo Client',
    role: 'Kids Animation Channel',
    avatar: '/avatars/avatar-animation.jpg',
    text: 'The videos were good, but nobody could find them. After the titles and thumbnails were reworked, the channel finally started showing up in search.',
    caseStudyId: 'bangla-kids-animation',
  },
  {
    name: 'Demo Client',
    role: 'Home Workout Channel',
    avatar: '/avatars/avatar-fitness.jpg',
    text: 'We were posting every week and nothing moved. The search-first video plan changed what we made — and what we made finally got found.',
    caseStudyId: 'home-workout-channel',
  },
  {
    name: 'Demo Client',
    role: 'Tutorial & Education Channel',
    avatar: '/avatars/avatar-education.jpg',
    text: 'Our videos answered the question better than the ones ranking above us — they just were not packaged to win the click. Now they are.',
    caseStudyId: 'tutorial-education-channel',
  },
];

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ridoy-chandro-sarkar-dip',
    style: 'bg-sky-700 hover:bg-sky-600',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/gsridoydip',
    style: 'bg-pink-600 hover:bg-pink-500',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/gsridoydip',
    style: 'bg-blue-600 hover:bg-blue-500',
  },
];

// Add only real reviews, with the person's permission. The section stays hidden while this list is empty.
// Example format: { name: '...', role: '...', text: '...' },
const reviews = [];

export default function Home() {
  const {
    status,
    message,
    errors,
    formRef,
    handleBlur,
    handleInput,
    handleSubmit,
  } = useContactForm();

  const [imgError, setImgError] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!selectedCaseStudy) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedCaseStudy(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selectedCaseStudy]);

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const scrollReveal = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: '-60px' },
          transition: { duration: 0.55, delay, ease: 'easeOut' },
        };

  return (
    <div id="top" className="relative min-h-screen text-slate-900">
      {!shouldReduceMotion && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-sky-500 via-indigo-600 to-emerald-500 origin-left z-50"
          style={{ scaleX }}
          aria-hidden="true"
        />
      )}

      <header className="sticky top-4 z-40 px-4 sm:px-8 max-w-7xl mx-auto">
        <nav
          aria-label="Primary navigation"
          className="glass-card rounded-2xl px-5 py-3 flex items-center justify-between gap-4"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-bold tracking-wider text-slate-900"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.7)]" />
            <span>gsridoydip</span>
          </a>

          <div className="hidden md:flex items-center gap-6 text-xs font-medium uppercase tracking-widest text-slate-600">
            <a href="#about" className="hover:text-indigo-600 transition-colors">
              About
            </a>
            <a
              href="#experience"
              className="hover:text-indigo-600 transition-colors"
            >
              Experience
            </a>
            <a
              href="#certificates"
              className="hover:text-indigo-600 transition-colors"
            >
              Certificates
            </a>
            <a
              href="#services"
              className="hover:text-indigo-600 transition-colors"
            >
              Skills
            </a>
            <a href="#work" className="hover:text-indigo-600 transition-colors">
              Work
            </a>
            <a
              href="#case-studies"
              className="hover:text-indigo-600 transition-colors"
            >
              Case Studies
            </a>
            <a
              href="#contact"
              className="hover:text-indigo-600 transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              <span>Contact Me</span>
              <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-700"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="md:hidden glass-card rounded-2xl mt-2 px-5 py-4 flex flex-col gap-1 text-sm font-medium text-slate-700"
            >
              {[
                ['About', '#about'],
                ['Experience', '#experience'],
                ['Certificates', '#certificates'],
                ['Skills', '#services'],
                ['Work', '#work'],
                ['Case Studies', '#case-studies'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                >
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Back to top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.a
            href="#top"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition hover:bg-indigo-600"
          >
            <ChevronUp size={20} />
          </motion.a>
        )}
      </AnimatePresence>

      <main>
        {/* 1. Hero Section */}
        <section className="relative min-h-[calc(100vh-5rem)] w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-12 px-6 sm:px-8 py-14 lg:py-20 max-w-7xl mx-auto overflow-hidden">
          <BackgroundAnimation />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-7 order-2 lg:order-1 relative z-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-widest uppercase text-indigo-700 shadow-sm mb-5">
              <Sparkles size={13} className="text-sky-500" />
              <span>gsridoydip</span>
            </div>

            <h1
              aria-label="Ridoy Chandro Sarkar Dip"
              className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] text-slate-950"
            >
              Ridoy Chandro{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600 bg-clip-text text-transparent">
                Sarkar Dip
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base font-semibold tracking-wide text-indigo-700">
              Digital Marketing Trainer | SEO | Social Media Marketing |
              Freelancing
            </p>

            <p className="text-slate-600 text-base sm:text-lg mt-5 max-w-xl leading-relaxed">
              Turning beginners into confident, job-ready freelancers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white px-6 py-3.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>View My Work</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-indigo-400 bg-white/85 text-slate-800 hover:text-indigo-700 px-6 py-3.5 rounded-xl text-sm font-semibold shadow-sm transition-colors hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
              </a>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                Available for training &amp; freelance projects
              </span>
            </div>
          </motion.div>

          {/* 3D GrowthCore + Animated Portrait */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center items-center">
            <div className="absolute -inset-8 sm:-inset-12 opacity-65 pointer-events-none">
              <GrowthCoreCanvas />
            </div>

            {!shouldReduceMotion && (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
                className="absolute w-[310px] h-[310px] sm:w-[385px] sm:h-[385px] rounded-full border border-dashed border-indigo-300/75 pointer-events-none"
              />
            )}

            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: [0, -8, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.3 }
                  : {
                      opacity: { duration: 0.7 },
                      scale: { duration: 0.7 },
                      y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                    }
              }
              whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
              className="relative z-10 w-full max-w-sm"
            >
              <div className="glass-card rounded-3xl p-3 shadow-2xl shadow-indigo-950/10 bg-white/90">
                <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-slate-50 to-indigo-50/40">
                  {!imgError ? (
                    <Image
                      src="/profile.jpg"
                      alt="Ridoy Chandro Sarkar Dip portrait"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 384px"
                      className="object-cover object-top"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
                      Ridoy Chandro Sarkar Dip
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-sky-200 font-medium">
                        Kurigram, Bangladesh
                      </p>
                      <p className="text-sm font-semibold text-white">
                        gsridoydip
                      </p>
                    </div>
                    <span className="rounded-lg bg-emerald-500/90 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                      Trainer &amp; Strategist
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="hidden sm:flex absolute -left-8 top-10 glass-card rounded-2xl px-4 py-3 items-center gap-3 shadow-lg"
              >
                <div className="h-9 w-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    RPL Level 4
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    85% Competency
                  </p>
                </div>
              </motion.div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{
                  duration: 4.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="hidden sm:flex absolute -right-6 bottom-24 glass-card rounded-2xl px-4 py-3 items-center gap-3 shadow-lg"
              >
                <div className="h-9 w-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Award size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Certified
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    8 Credentials
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Skills marquee */}
        <div
          aria-hidden="true"
          className="marquee relative overflow-hidden border-y border-indigo-100 bg-white/70 py-3.5"
        >
          <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
            {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-indigo-700/80"
              >
                {skill}
                <span className="text-sky-400">✦</span>
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
        </div>

        {/* 2. About Me */}
        <section
          id="about"
          className="relative py-20 px-6 sm:px-8 max-w-5xl mx-auto"
        >
          <motion.div
            {...scrollReveal()}
            className="glass-card rounded-3xl p-8 sm:p-12 text-center"
          >
            <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-3">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 mb-6">
              Practical Training,{' '}
              <span className="text-indigo-600">Real Client Results</span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              I&apos;m a Digital Marketing Trainer who loves turning beginners
              into confident, job-ready freelancers. Since July 2023 I have
              taught SEO, SEM and social media marketing at Origin Computer
              Training Institute in Kurigram, where I focus on practical,
              hands-on learning that helps trainees build real portfolios and
              win real clients. I&apos;m looking to keep growing as a trainer
              and to help more learners in my community turn digital skills into
              a steady income.
            </p>
          </motion.div>
        </section>

        {/* 3. Numbers That Matter */}
        <section className="relative py-16 px-6 sm:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
              Impact in Figures
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
              Numbers That <span className="text-indigo-600">Matter</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {numbersData.map((item, idx) => (
              <motion.div
                key={item.label}
                {...scrollReveal(idx * 0.08)}
                className="lift-card glass-card rounded-2xl p-6 text-center flex flex-col justify-between"
              >
                <div className="text-4xl sm:text-5xl font-bold text-indigo-600 mb-2">
                  <AnimatedCounter target={item.target} suffix={item.suffix} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">
                    {item.label}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. Experience Timeline */}
        <section
          id="experience"
          className="relative py-20 px-6 sm:px-8 max-w-4xl mx-auto"
        >
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
              Career Journey
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
              Experience <span className="text-indigo-600">Timeline</span>
            </h2>
          </div>

          <div className="relative pl-8 sm:pl-10 border-l-2 border-indigo-200 space-y-8">
            {experienceTimeline.map((exp, idx) => (
              <motion.article
                key={exp.role + exp.period}
                {...scrollReveal(idx * 0.12)}
                className="relative glass-card rounded-2xl p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[41px] sm:-left-[49px] top-8 h-4 w-4 rounded-full bg-indigo-600 ring-4 ring-white shadow-sm"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
                    <Calendar size={12} />
                    <span>{exp.period}</span>
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                    {exp.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-950">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-indigo-600 mt-1 mb-3">
                  {exp.org}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {exp.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 5. Certificates */}
        <section
          id="certificates"
          className="relative py-20 px-6 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
              Verified Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
              Professional <span className="text-indigo-600">Certificates</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.title}
                {...scrollReveal(idx * 0.05)}
                className="lift-card glass-card rounded-2xl p-5 flex items-start gap-3.5"
              >
                <div className="h-10 w-10 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                  <Award size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 mt-1.5">
                    {cert.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 6. Services and Skills */}
        <section
          id="services"
          className="relative py-20 px-6 sm:px-8 max-w-7xl mx-auto overflow-hidden"
        >
          <BackgroundAnimation />
          <div className="relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
                Core Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
                Services &amp; <span className="text-indigo-600">Skills</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {serviceGroups.map((group, idx) => {
                const Icon = group.icon;
                return (
                  <motion.div
                    key={group.title}
                    {...scrollReveal(idx * 0.08)}
                    className="lift-card glass-card rounded-2xl p-6 sm:p-7"
                  >
                    <div className="flex items-center gap-3.5 mb-5">
                      <div className="h-11 w-11 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-950">
                        {group.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Hire Me and Work Samples */}
        <section
          id="work"
          className="relative py-20 px-6 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="glass-card rounded-3xl p-8 sm:p-10 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
                Hire Me — gsridoydip
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
                Social Profiles &amp;{' '}
                <span className="text-indigo-600">Work Samples</span>
              </h2>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Available for SEO, social media management, paid campaigns, and
                creative design under the brand <strong>gsridoydip</strong>.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl text-white px-5 py-3 text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5 ${social.style}`}
                >
                  <span>{social.label}</span>
                  <ExternalLink size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workSamples.map((sample, idx) => {
              const Icon = sample.icon;
              const isExternal = sample.cta?.external;
              return (
                <motion.article
                  key={sample.title}
                  {...scrollReveal(idx * 0.08)}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  className="lift-card glass-card rounded-2xl overflow-hidden flex flex-col"
                >
                  <div
                    className={`relative h-44 bg-gradient-to-br ${sample.accent} border-b border-slate-200/70 p-6 flex flex-col justify-between overflow-hidden`}
                  >
                    {sample.image ? (
                      <Image
                        src={sample.image}
                        alt={sample.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-white/50 blur-2xl"
                        />
                        <span className="self-start text-[10px] uppercase tracking-widest font-semibold text-indigo-700 bg-white/90 border border-indigo-200 px-2.5 py-1 rounded-full">
                          {sample.tag}
                        </span>
                        <div className="flex items-center gap-3 text-slate-800">
                          <div className="h-10 w-10 rounded-xl bg-white/90 border border-slate-200 flex items-center justify-center text-indigo-600 shadow-sm">
                            <Icon size={18} />
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-slate-950 leading-tight">
                              {sample.title}
                            </h3>
                            <p className="text-xs text-slate-600">
                              {sample.subtitle}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {sample.desc}
                      </p>
                      {sample.points && (
                        <ul className="mt-4 space-y-1.5">
                          {sample.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {sample.cta && (
                      <a
                        href={sample.cta.href}
                        {...(isExternal
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white text-center transition-colors"
                      >
                        {sample.cta.label}
                        {isExternal && <ExternalLink size={13} />}
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* 7b. Case Studies + Testimonials (demo content) */}
        <section
          id="case-studies"
          className="relative py-20 px-6 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
              YouTube SEO — Case Studies
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">
              How the <span className="text-indigo-600">Work Gets Done</span>
            </h2>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Sample case studies showing the full YouTube SEO method, step by
              step. These are demo examples — replace them with real,
              client-approved projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {caseStudies.map((study, idx) => (
              <motion.article
                key={study.id}
                {...scrollReveal(idx * 0.08)}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className="lift-card glass-card rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="h-36 bg-gradient-to-br from-indigo-100 via-sky-50 to-emerald-50 border-b border-slate-200/70 p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-indigo-700 bg-white/90 border border-indigo-200 px-2.5 py-1 rounded-full">
                      {study.niche}
                    </span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-amber-700 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full">
                      Demo
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 leading-tight">
                      {study.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      {study.channel}
                    </p>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {study.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(study)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    View Case Study
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
              What Clients Say
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-950">
              Client <span className="text-indigo-600">Testimonials</span>
            </h3>
            <p className="text-sm text-slate-600 mt-2">
              Sample testimonials — replace with real client quotes once
              approved.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demoTestimonials.map((t, idx) => {
              const study = caseStudies.find((s) => s.id === t.caseStudyId);
              return (
                <motion.figure
                  key={t.role}
                  {...scrollReveal(idx * 0.08)}
                  className="lift-card glass-card rounded-2xl p-6 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex gap-0.5 text-amber-400"
                      aria-label="5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} size={15} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <Quote size={22} className="text-indigo-200" />
                  <blockquote className="text-sm text-slate-600 leading-relaxed flex-1">
                    {t.text}
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-indigo-100">
                      <Image
                        src={t.avatar}
                        alt={`${t.role} — sample client photo (AI-generated)`}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-950">{t.name}</p>
                      <p className="text-xs text-indigo-600">{t.role}</p>
                    </div>
                  </figcaption>
                  {study && (
                    <button
                      type="button"
                      onClick={() => setSelectedCaseStudy(study)}
                      className="self-start text-xs font-semibold text-indigo-600 hover:text-indigo-500 inline-flex items-center gap-1"
                    >
                      View Case Study
                      <ArrowUpRight size={13} />
                    </button>
                  )}
                </motion.figure>
              );
            })}
          </div>
        </section>

        {/* Case Study modal */}
        <AnimatePresence>
          {selectedCaseStudy && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedCaseStudy.title} case study`}
            >
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => setSelectedCaseStudy(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 32, scale: 0.98 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white shadow-2xl"
              >
                <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-100 px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-widest font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-full">
                        {selectedCaseStudy.niche}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest font-bold text-amber-700 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full">
                        Demo
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-950">
                      {selectedCaseStudy.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {selectedCaseStudy.channel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(null)}
                    aria-label="Close case study"
                    className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="px-6 sm:px-8 py-6 space-y-7">
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {selectedCaseStudy.summary}
                  </p>

                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900 mb-4">
                      The Method — Step by Step
                    </h4>
                    <ol className="space-y-4">
                      {selectedCaseStudy.steps.map((step, i) => (
                        <li key={step.title} className="flex gap-3.5">
                          <span className="shrink-0 h-7 w-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                            {i + 1}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-slate-950">
                              {step.title}
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                              {step.desc}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-5">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-700 mb-3">
                        What You Get
                      </h4>
                      <ul className="space-y-2">
                        {selectedCaseStudy.deliverables.map((d) => (
                          <li
                            key={d}
                            className="flex items-center gap-2 text-sm text-slate-700"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-5">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-3">
                        What We Track
                      </h4>
                      <ul className="space-y-2">
                        {selectedCaseStudy.focusMetrics.map((m) => (
                          <li
                            key={m}
                            className="flex items-center gap-2 text-sm text-slate-700"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <blockquote className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      “{selectedCaseStudy.quote}”
                    </p>
                    <p className="text-xs font-semibold text-slate-900 mt-3">
                      — {selectedCaseStudy.quoteBy} (Demo)
                    </p>
                  </blockquote>

                  <a
                    href="#contact"
                    onClick={() => setSelectedCaseStudy(null)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 text-white px-5 py-3 text-sm font-semibold shadow-lg shadow-indigo-500/25"
                  >
                    Start a project like this
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews (shown only when real reviews exist) */}
        {reviews.length > 0 && (
          <section
            id="reviews"
            className="relative py-20 px-6 sm:px-8 max-w-7xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-950 text-center mb-12">
              What People <span className="text-indigo-600">Say</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <figure key={review.name} className="glass-card rounded-2xl p-6">
                  <blockquote className="text-sm text-slate-600 leading-relaxed">
                    {review.text}
                  </blockquote>
                  <figcaption className="mt-4">
                    <p className="text-sm font-bold text-slate-950">{review.name}</p>
                    <p className="text-xs text-indigo-600">{review.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* 8. Contact */}
        <section
          id="contact"
          className="py-20 px-6 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card rounded-3xl p-8">
                <p className="text-xs uppercase tracking-widest font-semibold text-indigo-600 mb-2">
                  Get in Touch
                </p>
                <h2
                  id="contact-heading"
                  className="text-3xl font-bold text-slate-950 mb-4"
                >
                  Let&apos;s <span className="text-indigo-600">Connect</span>
                </h2>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  Reach out for training collaborations, freelance projects, or
                  digital marketing consultations.
                </p>

                <div className="space-y-4 text-sm">
                  <a
                    href="https://wa.me/8801784973030"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-700 hover:text-indigo-600 transition-colors"
                  >
                    <div className="h-9 w-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                      <Phone size={16} />
                    </div>
                    <span>WhatsApp: 01784973030</span>
                  </a>

                  <a
                    href="mailto:ridoydip593@gmail.com"
                    className="flex items-center gap-3 text-slate-700 hover:text-indigo-600 transition-colors"
                  >
                    <div className="h-9 w-9 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                      <Mail size={16} />
                    </div>
                    <span>ridoydip593@gmail.com</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/ridoy-chandro-sarkar-dip"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-700 hover:text-indigo-600 transition-colors"
                  >
                    <div className="h-9 w-9 rounded-xl bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                      <Globe size={16} />
                    </div>
                    <span>linkedin.com/in/ridoy-chandro-sarkar-dip</span>
                  </a>

                  {socialLinks.slice(1).map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      <div className="h-9 w-9 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0">
                        <Share2 size={16} />
                      </div>
                      <span>{social.label}: gsridoydip</span>
                    </a>
                  ))}

                  <div className="flex items-center gap-3 text-slate-700">
                    <div className="h-9 w-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                      <MapPin size={16} />
                    </div>
                    <span>Kurigram, Bangladesh</span>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-3xl p-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-[220px] w-full">
                  <iframe
                    title="Kurigram, Bangladesh location map"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                    src="https://maps.google.com/maps?q=Kurigram,Bangladesh&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10">
              <h3 className="text-2xl font-bold text-slate-950 mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-slate-600 mb-8">
                Share your training or project requirements and I will reply
                shortly.
              </p>

              <form
                ref={formRef}
                aria-labelledby="contact-heading"
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Full Name{' '}
                    <span aria-hidden="true" className="text-rose-600">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your Name"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    onBlur={handleBlur}
                    onInput={handleInput}
                    className="min-h-[48px] bg-white border border-slate-300 px-4 py-3 rounded-xl text-base text-slate-900 placeholder-slate-400 transition-colors"
                  />
                  {errors.name && (
                    <span
                      id="contact-name-error"
                      className="text-xs text-rose-600"
                    >
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Email Address{' '}
                    <span aria-hidden="true" className="text-rose-600">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    placeholder="you@company.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    onBlur={handleBlur}
                    onInput={handleInput}
                    className="min-h-[48px] bg-white border border-slate-300 px-4 py-3 rounded-xl text-base text-slate-900 placeholder-slate-400 transition-colors"
                  />
                  {errors.email && (
                    <span
                      id="contact-email-error"
                      className="text-xs text-rose-600"
                    >
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-slate-700"
                  >
                    Message{' '}
                    <span aria-hidden="true" className="text-rose-600">
                      *
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about your goals, training needs, or project"
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    onBlur={handleBlur}
                    onInput={handleInput}
                    className="bg-white border border-slate-300 p-4 rounded-xl text-base text-slate-900 placeholder-slate-400 transition-colors"
                  />
                  {errors.message && (
                    <span
                      id="contact-message-error"
                      className="text-xs text-rose-600"
                    >
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="md:col-span-2 min-h-[48px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 py-3.5 px-6 rounded-xl font-semibold text-white shadow-md shadow-indigo-500/20 transition-all disabled:opacity-50"
                >
                  <Send size={16} />
                  <span>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </form>

              <div
                role="status"
                aria-live="polite"
                className="mt-5 min-h-[1.5rem]"
              >
                {status === 'success' && (
                  <p className="text-emerald-700 font-medium text-sm">
                    {message}
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-rose-600 font-medium text-sm">{message}</p>
                )}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Prefer to chat directly?{' '}
                <a
                  href="https://wa.me/8801784973030"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-600 hover:underline"
                >
                  WhatsApp 01784973030
                </a>{' '}
                or email{' '}
                <a
                  href="mailto:ridoydip593@gmail.com"
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  ridoydip593@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-8 pb-24 sm:pb-10 px-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Ridoy Chandro Sarkar Dip (gsridoydip).
        Kurigram, Bangladesh.
      </footer>
    </div>
  );
}
