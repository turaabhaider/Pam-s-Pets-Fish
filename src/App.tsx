import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Phone,
  MapPin,
  Clock,
  Star,
  ArrowUpRight,
  Menu as MenuIcon,
  X,
  ChevronRight,
  ChevronDown,
  Navigation,
  ShoppingBag,
  Sparkles,
  HeartHandshake,
  Calendar,
  Award,
  CheckCircle2
} from 'lucide-react';

interface CategoryCardItem {
  num: string;
  name: string;
  description: string;
  targetHref: string;
  image: string;
  alt: string;
  accent?: string;
}

interface SupplyShowcaseItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  alt: string;
}

interface FaqEntry {
  question: string;
  answer: string;
}

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const STORE_INFO = {
  name: "PAM'S PETS & FISH",
  shortName: "Pam's Pets & Fish",
  subtitle: 'ABILENE, TEXAS · EST. 1987',
  servingLine: 'PROUDLY SERVING ABILENE SINCE 1987',
  floatingBadge: 'LOCAL · FAMILY OWNED · COMMUNITY LOVED',
  description:
    "Whether you're looking for that perfect pet to add to your family or food and supplies to take care of them, we have it all!",
  addressLine1: '3366 N 1st St',
  addressLine2: 'Abilene, TX 79603, United States',
  shoppingCenter: 'Shops at Northpark',
  fullAddress: '3366 N 1st St, Abilene, TX 79603, United States · Shops at Northpark',
  phoneDisplay: '1 325-675-6285',
  phoneHref: 'tel:13256756285',
  statusSnapshot: 'Open · Closes 7 PM (source-provided snapshot)',
  hoursNotice: 'Editable daily schedule — verify daily hours before publishing or visiting.',
  facebookRating: '4.3/5 based on 148 votes',
  instagramUrl: 'https://www.instagram.com/pamspetsfish/',
  instagramHandle: '@pamspetsfish',
  facebookUrl: 'https://www.facebook.com/pamspetsandfish/',
  linkedinUrl: 'https://www.linkedin.com/in/pams-pets-9007ab90',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Pams+Pets+and+Fish+3366+N+1st+St+Abilene+TX+79603',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=3366+N+1st+St,+Abilene,+TX+79603',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=3366%20N%201st%20St,%20Abilene,%20TX%2079603&t=&z=15&ie=UTF8&iwloc=&output=embed'
};

const CATEGORY_CARDS: CategoryCardItem[] = [
  {
    num: '01',
    name: 'Fish & Aquariums',
    description: 'Vibrant freshwater and aquarium life along with tank setup essentials.',
    targetHref: '#pets-showcase',
    accent: 'bg-[#DCE8D9] text-[#294D3C]',
    image:
      'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=1000&q=85',
    alt: 'Colorful aquarium fish swimming in a planted tank'
  },
  {
    num: '02',
    name: 'Pet Food',
    description: 'Daily nutrition and specialty formulas for companions across the household.',
    targetHref: '#supplies',
    accent: 'bg-[#F2C66D]/35 text-[#282C28]',
    image:
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=1000&q=85',
    alt: 'Pet food bowl and nutrition essentials'
  },
  {
    num: '03',
    name: 'Aquarium Supplies',
    description: 'Filtration, decor, care treatments, and accessories for healthy aquariums.',
    targetHref: '#supplies',
    accent: 'bg-[#DCE8D9] text-[#294D3C]',
    image:
      'https://images.unsplash.com/photo-1520302555278-4f8e44f79462?auto=format&fit=crop&w=1000&q=85',
    alt: 'Aquarium lighting and tank setup details'
  },
  {
    num: '04',
    name: 'Toys & Accessories',
    description: 'Engaging play items, collars, leashes, and everyday gear for pets.',
    targetHref: '#supplies',
    accent: 'bg-[#D98565]/25 text-[#282C28]',
    image:
      'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1000&q=85',
    alt: 'Playful pet toys and accessories'
  },
  {
    num: '05',
    name: 'Pet Care & Supplies',
    description: 'Everyday grooming, habitat care, and maintenance essentials.',
    targetHref: '#supplies',
    accent: 'bg-[#F2C66D]/35 text-[#282C28]',
    image:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=85',
    alt: 'Gentle pet care and grooming moment'
  },
  {
    num: '06',
    name: 'Small Pets & Companions',
    description: 'Call our team at 1 325-675-6285 to ask about current in-store companions.',
    targetHref: '#pets-showcase',
    accent: 'bg-[#DCE8D9] text-[#294D3C]',
    image:
      'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=85',
    alt: 'Small companion pet in a warm setting'
  }
];

const SUPPLY_SHOWCASES: SupplyShowcaseItem[] = [
  {
    id: 'sup-food',
    name: 'Pet Food & Daily Nutrition',
    category: 'Pet Food',
    description: 'Nourishing meals to keep your pets energized and cared for every day.',
    image:
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=85',
    alt: 'Pet food showcase'
  },
  {
    id: 'sup-aqua',
    name: 'Aquarium Care & Equipment',
    category: 'Aquarium Supplies',
    description: 'Supplies for setting up and maintaining clear, vibrant home aquariums.',
    image:
      'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=900&q=85',
    alt: 'Aquarium fish and setup'
  },
  {
    id: 'sup-toys',
    name: 'Playtime Toys',
    category: 'Toys',
    description: 'Fun toys that encourage curiosity, activity, and bond-building play.',
    image:
      'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85',
    alt: 'Pet toys showcase'
  },
  {
    id: 'sup-treats',
    name: 'Treats & Rewards',
    category: 'Treats',
    description: 'Tasty rewards for training, encouragement, and everyday treats.',
    image:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85',
    alt: 'Happy dog waiting for a treat'
  },
  {
    id: 'sup-acc',
    name: 'Collars, Leads & Accessories',
    category: 'Accessories',
    description: 'Practical accessories suited for walks, habitats, and daily routines.',
    image:
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85',
    alt: 'Dogs walking together outdoors'
  },
  {
    id: 'sup-ess',
    name: 'Everyday Pet Essentials',
    category: 'Everyday Essentials',
    description: 'Reliable staples stocked for Abilene pet owners—call to check availability.',
    image:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85',
    alt: 'Everyday pet care essentials'
  }
];

const WHY_PILLARS = [
  {
    num: '01',
    icon: HeartHandshake,
    title: 'Locally Owned & Operated',
    description: 'A community-focused independent pet store right here in Abilene, Texas.'
  },
  {
    num: '02',
    icon: Calendar,
    title: 'Serving Abilene Since 1987',
    description: 'Decades of service to Abilene and the Big Country at Shops at Northpark.'
  },
  {
    num: '03',
    icon: ShoppingBag,
    title: 'Pets & Everyday Essentials',
    description: 'A full-line pet store helping families find pets, food, and care supplies.'
  },
  {
    num: '04',
    icon: Award,
    title: 'Friendly Local Service',
    description: 'Known for helpful staff, great selection, and consistent, welcoming care.'
  }
];

const REVIEWS = [
  {
    id: 'dustin',
    author: 'Dustin Stiewert',
    quote: 'Great staff, excellent prices and very cool atmosphere.'
  },
  {
    id: 'nick',
    author: 'Nick Penick',
    quote: 'Great selection on food and pet stuff and helpful staff.'
  },
  {
    id: 'savannah',
    author: 'Savannah Murphy',
    quote: 'I love the employees and the service the consistency everything!'
  }
];

const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    label: 'Aquarium & Fish',
    image:
      'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=900&q=85',
    alt: 'Colorful fish in aquarium'
  },
  {
    id: 'ig-2',
    label: 'Friendly Companions',
    image:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=85',
    alt: 'Friendly dog portrait'
  },
  {
    id: 'ig-3',
    label: 'Pet Food & Care',
    image:
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=85',
    alt: 'Pet food and supplies'
  },
  {
    id: 'ig-4',
    label: 'Small Pets',
    image:
      'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=900&q=85',
    alt: 'Small pet companion'
  },
  {
    id: 'ig-5',
    label: 'Tank & Habitat',
    image:
      'https://images.unsplash.com/photo-1520302555278-4f8e44f79462?auto=format&fit=crop&w=900&q=85',
    alt: 'Aquarium lighting and tank'
  },
  {
    id: 'ig-6',
    label: 'Out & About',
    image:
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85',
    alt: 'Pets enjoying time outdoors'
  }
];

const FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Where is Pam's Pets & Fish located?",
    answer:
      'Pam\'s Pets & Fish is located at 3366 N 1st St, Abilene, TX 79603, United States, in the Shops at Northpark.'
  },
  {
    question: "What is the store's phone number?",
    answer: 'You can call the store directly at 1 325-675-6285.'
  },
  {
    question: 'What types of products does the store carry?',
    answer:
      "As a full-line pet store serving Abilene since 1987, Pam's Pets & Fish helps customers find pets along with food, aquarium items, toys, treats, accessories, and everyday pet supplies."
  },
  {
    question: 'How can I check whether a particular pet or supply is available?',
    answer:
      'Because live animal and supply availability changes in-store, please call Pam\'s Pets & Fish at 1 325-675-6285 to check current availability before visiting.'
  },
  {
    question: "How can I find the store's latest updates?",
    answer:
      'Visit the official Instagram (@pamspetsfish), Facebook (@pamspetsandfish), or LinkedIn page, or call the store directly.'
  },
  {
    question: "What are the store's opening hours?",
    answer:
      'The supplied status notes Open · Closes 7 PM. Daily hours are editable and should be verified before publishing or visiting.'
  }
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Pets', href: '#pets-showcase' },
  { label: 'Supplies', href: '#supplies' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' }
];

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: easeCurve }
  })
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [callToastOpen, setCallToastOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || callToastOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, callToastOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#282C28] selection:bg-[#294D3C] selection:text-white overflow-x-hidden">
      {/* =====================================================================
          1. STICKY NAVIGATION BAR
      ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#DCE8D9] py-3 shadow-[0_6px_24px_rgba(41,77,60,0.08)]'
            : 'bg-[#F8F5EC]/95 backdrop-blur-sm border-b border-[#DCE8D9]/70 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="flex flex-col focus:outline-none"
          >
            <span className="font-heading text-lg sm:text-xl font-extrabold tracking-tight text-[#294D3C] leading-none">
              PAM&apos;S PETS &amp; FISH
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D98565] mt-1">
              {STORE_INFO.subtitle}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium text-[#282C28]/85 hover:text-[#294D3C] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pam's Pets & Fish on Instagram"
              className="p-2.5 rounded-full bg-[#DCE8D9]/70 text-[#294D3C] hover:bg-[#294D3C] hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href={STORE_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#294D3C] text-white text-xs sm:text-sm font-semibold hover:bg-[#D98565] transition-colors shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Us</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2.5 rounded-full bg-[#DCE8D9] text-[#294D3C] cursor-pointer"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-50 bg-[#282C28]/60 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              className="ml-auto h-full w-[85%] max-w-sm bg-[#F8F5EC] p-7 flex flex-col justify-between shadow-2xl border-l border-[#DCE8D9]"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#DCE8D9]">
                  <div>
                    <p className="font-heading text-lg font-extrabold text-[#294D3C]">
                      PAM&apos;S PETS &amp; FISH
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D98565]">
                      {STORE_INFO.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-full bg-[#DCE8D9] text-[#294D3C]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-1.5" aria-label="Mobile Navigation">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="font-heading text-xl font-bold text-[#282C28] hover:text-[#294D3C] py-2.5 flex items-center justify-between border-b border-[#DCE8D9]/70"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#294D3C]" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#DCE8D9] space-y-3">
                <a
                  href={STORE_INFO.phoneHref}
                  className="w-full py-3.5 px-5 rounded-full bg-[#294D3C] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#D98565] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {STORE_INFO.phoneDisplay}</span>
                </a>
                <div className="flex items-center justify-center gap-3 pt-1">
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="p-2.5 rounded-full bg-white border border-[#DCE8D9] text-[#294D3C]"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={STORE_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="p-2.5 rounded-full bg-white border border-[#DCE8D9] text-[#294D3C]"
                  >
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={STORE_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-full bg-white border border-[#DCE8D9] text-[#294D3C]"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          2. HERO SECTION (Editorial Collage + Friendly Retail Identity)
      ===================================================================== */}
      <section
        id="home"
        className="pt-28 pb-16 lg:pt-36 lg:pb-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#DCE8D9] text-[#294D3C] text-[11px] font-bold uppercase tracking-[0.18em]">
                <Sparkles className="w-3.5 h-3.5 text-[#D98565]" />
                <span>{STORE_INFO.servingLine}</span>
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold text-[#294D3C] leading-[1.06] tracking-tight uppercase"
            >
              EVERY PET HAS A STORY.{' '}
              <span className="font-editorial italic font-semibold text-[#D98565] block mt-1">
                LET&apos;S FIND YOURS.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.28}
              className="text-base sm:text-lg text-[#282C28]/80 leading-relaxed max-w-xl"
            >
              From the perfect new companion to everyday essentials, discover everything your pets
              need at Pam&apos;s Pets &amp; Fish.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <a
                href="#categories"
                onClick={(e) => scrollToSection(e, '#categories')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#294D3C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#D98565] transition-colors shadow-md"
              >
                <span>Explore Our Store</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white border border-[#294D3C]/25 text-[#294D3C] text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#DCE8D9]/50 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D98565]" />
                <span>Call Our Team</span>
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.52}
              className="pt-4 border-t border-[#DCE8D9] flex flex-wrap items-center justify-between gap-4 text-xs text-[#282C28]/75"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#294D3C]">
                <MapPin className="w-3.5 h-3.5 text-[#D98565]" />
                <span>{STORE_INFO.shoppingCenter} · Abilene, TX</span>
              </span>
              <span>Facebook: {STORE_INFO.facebookRating}</span>
            </motion.div>
          </div>

          {/* Editorial Photo Collage */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.22}
            className="lg:col-span-6 relative"
          >
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 rounded-3xl overflow-hidden border-2 border-white shadow-[0_20px_50px_rgba(41,77,60,0.12)] aspect-[4/5] bg-white">
                <img
                  src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1100&q=85"
                  alt="Friendly dog in warm natural light"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="col-span-5 space-y-4">
                <div className="rounded-3xl overflow-hidden border-2 border-white shadow-lg aspect-square bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=900&q=85"
                    alt="Colorful tropical and aquarium fish"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border-2 border-white shadow-lg aspect-[4/3] bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=900&q=85"
                    alt="Small pet companion"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F2C66D] text-[#282C28] text-[11px] font-extrabold uppercase tracking-[0.14em] shadow-md">
              <span>{STORE_INFO.floatingBadge}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          3. SHOP BY CATEGORY
      ===================================================================== */}
      <section
        id="categories"
        className="py-20 lg:py-28 bg-white border-y border-[#DCE8D9] px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D98565] block mb-2">
                Full-Line Pet Retail
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#294D3C] uppercase">
                EVERYTHING YOUR PET NEEDS.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#282C28]/75 max-w-md">
              Browse key store departments below and call ahead if you&apos;d like to check current
              in-store stock.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {CATEGORY_CARDS.map((card) => (
              <a
                key={card.num}
                href={card.targetHref}
                onClick={(e) => scrollToSection(e, card.targetHref)}
                className="group rounded-3xl overflow-hidden bg-[#F8F5EC] border border-[#DCE8D9] hover:border-[#294D3C]/40 hover:shadow-[0_16px_38px_rgba(41,77,60,0.09)] transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#DCE8D9]/40">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-wider ${
                      card.accent ?? 'bg-white text-[#294D3C]'
                    }`}
                  >
                    {card.num}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-[#294D3C] group-hover:text-[#D98565] transition-colors">
                      {card.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#282C28]/75 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#294D3C]">
                    <span>Explore category</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D98565]" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. PETS & AQUARIUM SHOWCASE
      ===================================================================== */}
      <section id="pets-showcase" className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D98565] block mb-2">
              Aquariums &amp; Companions
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#294D3C] uppercase">
              MEET THE WORLD OF PETS.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#282C28]/75 leading-relaxed">
              Visit our Abilene store to see our fish, aquariums, and small companions in person.
              In-store availability varies—call ahead for current arrivals.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, '#contact')}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#294D3C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#D98565] transition-colors self-start lg:self-auto"
          >
            <span>VISIT OUR STORE</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-7 rounded-3xl overflow-hidden border border-[#DCE8D9] aspect-[16/10] bg-white">
            <img
              src="https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=1400&q=85"
              alt="Colorful aquarium fish in glass tank"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-5">
            <div className="rounded-3xl overflow-hidden border border-[#DCE8D9] aspect-[4/3] md:aspect-[16/9] bg-white">
              <img
                src="https://images.unsplash.com/photo-1520302555278-4f8e44f79462?auto=format&fit=crop&w=1000&q=85"
                alt="Aquarium lighting and water display"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-3xl overflow-hidden border border-[#DCE8D9] aspect-[4/3] md:aspect-[16/9] bg-white">
              <img
                src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=1000&q=85"
                alt="Small pet companion"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. PET FOOD & SUPPLIES SHOWCASE
      ===================================================================== */}
      <section
        id="supplies"
        className="py-20 lg:py-28 bg-[#DCE8D9]/45 border-y border-[#DCE8D9] px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#294D3C] block mb-2">
                Category Showcase
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#294D3C] uppercase">
                GOOD CARE STARTS WITH THE RIGHT SUPPLIES.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#282C28]/80 leading-relaxed">
                Explore the types of food, aquarium supplies, toys, treats, and everyday essentials
                we carry in-store.
              </p>
            </div>

            <a
              href={STORE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#294D3C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#D98565] transition-colors self-start lg:self-auto"
            >
              <Phone className="w-4 h-4" />
              <span>Call the Store</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SUPPLY_SHOWCASES.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#DCE8D9] shadow-[0_8px_24px_rgba(41,77,60,0.05)] flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F8F5EC]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D98565]">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-[#294D3C] mt-1">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#282C28]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={STORE_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#294D3C] hover:text-[#D98565]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D98565]" />
                      <span>Check Availability</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. WHY PAM'S PETS & FISH (4 Cards)
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D98565] block mb-2">
            Trusted Local Heritage
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#294D3C] uppercase">
            YOUR LOCAL PET STORE SINCE 1987.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="bg-white rounded-3xl p-7 border border-[#DCE8D9] shadow-sm flex flex-col justify-between space-y-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl font-extrabold text-[#D98565]">
                    {pillar.num}
                  </span>
                  <div className="w-11 h-11 rounded-2xl bg-[#DCE8D9]/70 text-[#294D3C] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#294D3C]">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-[#282C28]/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          7. CUSTOMER REVIEWS SLIDER
      ===================================================================== */}
      <section
        id="reviews"
        className="py-20 lg:py-28 bg-[#294D3C] text-white px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F2C66D] block mb-2">
                Facebook Rating: {STORE_INFO.facebookRating}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white uppercase">
                WHAT OUR CUSTOMERS LOVE.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={STORE_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F8F5EC] text-[#294D3C] text-xs font-bold uppercase tracking-wider hover:bg-[#F2C66D] transition-colors"
              >
                <span>Read Google Reviews</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={STORE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D98565] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#F2C66D] hover:text-[#282C28] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Visit Facebook</span>
              </a>
            </div>
          </div>

          <div className="pt-10 space-y-8">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={REVIEWS[reviewIndex].id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl space-y-4"
              >
                <span className="font-editorial text-5xl text-[#F2C66D] leading-none block">
                  &ldquo;
                </span>
                <p className="font-editorial italic text-2xl sm:text-3xl lg:text-4xl text-white leading-snug">
                  {REVIEWS[reviewIndex].quote}
                </p>
                <footer className="flex items-center gap-2 text-sm font-semibold text-[#DCE8D9]">
                  <Star className="w-4 h-4 fill-[#F2C66D] text-[#F2C66D]" />
                  <span>{REVIEWS[reviewIndex].author}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="flex items-center gap-2.5">
              {REVIEWS.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setReviewIndex(idx)}
                  aria-label={`Select review by ${rev.author}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    reviewIndex === idx ? 'w-8 bg-[#F2C66D]' : 'w-2.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. INSTAGRAM & SOCIAL MEDIA SECTION
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl p-7 sm:p-10 border border-[#DCE8D9] shadow-sm mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#DCE8D9] text-[#294D3C] flex items-center justify-center shrink-0">
              <InstagramIcon className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D98565] block">
                FOLLOW THE PAWS &amp; FINS.
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#294D3C]">
                {STORE_INFO.name}
              </h2>
              <p className="text-sm font-medium text-[#282C28]/75">{STORE_INFO.instagramHandle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#294D3C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D98565] transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow on Instagram</span>
            </a>
            <a
              href={STORE_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#F8F5EC] border border-[#DCE8D9] text-[#294D3C] text-xs font-bold uppercase tracking-wider hover:bg-[#DCE8D9]/50 transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
              <span>Facebook</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_GALLERY.map((post) => (
            <a
              key={post.id}
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden aspect-square bg-[#DCE8D9]/40 border border-[#DCE8D9]"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#282C28]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-[11px] font-semibold text-white">{post.label}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* =====================================================================
          9. ABOUT US SECTION (Timeline Since 1987)
      ===================================================================== */}
      <section
        id="about"
        className="py-20 lg:py-28 bg-white border-y border-[#DCE8D9] px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D98565] block">
              About Us · Est. 1987
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#294D3C] uppercase leading-tight">
              ROOTED IN ABILENE.
              <span className="block text-[#D98565] mt-1">HERE FOR EVERY PET.</span>
            </h2>
            <p className="text-base text-[#282C28]/85 leading-relaxed">
              Since 1987, Pam&apos;s Pets &amp; Fish has proudly served Abilene and the Big
              Country. As a locally owned and operated full-line pet store, the business helps
              customers find the right pets, food, and supplies for their needs.
            </p>
            <p className="text-sm sm:text-base text-[#282C28]/75 leading-relaxed">
              {STORE_INFO.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <div className="px-4 py-2.5 rounded-2xl bg-[#F8F5EC] border border-[#DCE8D9]">
                <p className="font-heading text-xl font-extrabold text-[#294D3C]">1987</p>
                <p className="text-[11px] uppercase tracking-wider text-[#282C28]/70">
                  Serving Abilene &amp; Big Country
                </p>
              </div>
              <div className="px-4 py-2.5 rounded-2xl bg-[#F8F5EC] border border-[#DCE8D9]">
                <p className="font-heading text-xl font-extrabold text-[#294D3C]">Today</p>
                <p className="text-[11px] uppercase tracking-wider text-[#282C28]/70">
                  Shops at Northpark · Abilene, TX
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, '#contact')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#294D3C] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider hover:bg-[#D98565] transition-colors"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#DCE8D9] aspect-[4/3] bg-[#F8F5EC]">
            <img
              src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=85"
              alt="Happy pets and neighborhood care in Abilene"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. LOCATION & CONTACT
      ===================================================================== */}
      <section id="contact" className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D98565] block mb-2">
            Visit Us in Abilene
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#294D3C] uppercase">
            COME VISIT YOUR LOCAL PET STORE.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-9 border border-[#DCE8D9] shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-heading text-2xl font-extrabold text-[#294D3C]">
                  {STORE_INFO.shortName}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D98565] mt-0.5">
                  {STORE_INFO.shoppingCenter}
                </p>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#282C28]">
                <MapPin className="w-5 h-5 text-[#294D3C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{STORE_INFO.addressLine1}</p>
                  <p>{STORE_INFO.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#282C28]">
                <Phone className="w-5 h-5 text-[#294D3C] shrink-0" />
                <a href={STORE_INFO.phoneHref} className="font-semibold hover:text-[#D98565]">
                  {STORE_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#282C28]">
                <Clock className="w-5 h-5 text-[#294D3C] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold text-[#294D3C]">{STORE_INFO.statusSnapshot}</p>
                  <p className="text-xs text-[#282C28]/70">{STORE_INFO.hoursNotice}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#294D3C] hover:text-[#D98565]"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={STORE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#294D3C] hover:text-[#D98565]"
                >
                  <FacebookIcon className="w-4 h-4" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE8D9] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={STORE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#294D3C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#D98565] transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
              <button
                type="button"
                onClick={() => setCallToastOpen(true)}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full border border-[#294D3C] text-[#294D3C] text-xs font-semibold uppercase tracking-wider hover:bg-[#DCE8D9]/50 transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#DCE8D9] min-h-[360px] bg-white">
            <iframe
              title="Pam's Pets & Fish Abilene Map"
              src={STORE_INFO.mapsEmbedUrl}
              className="w-full h-full min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. FAQ ACCORDION SECTION
      ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#DCE8D9] px-4 sm:px-8 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#D98565] block mb-2">
              Helpful Information
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#294D3C] uppercase">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-[#F8F5EC] border border-[#DCE8D9] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 text-left flex items-center justify-between gap-4 font-heading text-base sm:text-lg font-bold text-[#294D3C] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#D98565] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#282C28]/80 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          12. FOREST-GREEN FOOTER
      ===================================================================== */}
      <footer className="bg-[#294D3C] text-white pt-16 pb-10 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <p className="font-heading text-2xl font-extrabold tracking-tight text-white">
                {STORE_INFO.name}
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F2C66D]">
                {STORE_INFO.servingLine}
              </p>
              <p className="font-editorial italic text-xl text-[#DCE8D9] pt-2 leading-snug">
                FOR EVERY PET. FOR EVERY PET LOVER. FOR OUR COMMUNITY.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2C66D]">
                Navigation
              </p>
              <ul className="space-y-2 text-sm text-[#DCE8D9]">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm text-[#DCE8D9]">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F2C66D]">
                Store &amp; Social
              </p>
              <p>{STORE_INFO.fullAddress}</p>
              <p>
                <a href={STORE_INFO.phoneHref} className="hover:text-white">
                  {STORE_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-xs text-white/75">{STORE_INFO.hoursNotice}</p>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D98565] text-white transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={STORE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D98565] text-white transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={STORE_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D98565] text-white transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>
              © {new Date().getFullYear()} {STORE_INFO.shortName}. All rights reserved.
            </p>
            <p>{STORE_INFO.hoursNotice}</p>
          </div>
        </div>
      </footer>

      {/* Quick Call Confirmation Modal */}
      <AnimatePresence>
        {callToastOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCallToastOpen(false)}
            className="fixed inset-0 z-50 bg-[#282C28]/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              className="bg-[#F8F5EC] rounded-3xl max-w-sm w-full p-7 border border-[#DCE8D9] shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#294D3C]" />
                  <h3 className="font-heading text-xl font-extrabold text-[#294D3C]">
                    Call Pam&apos;s Pets &amp; Fish
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setCallToastOpen(false)}
                  aria-label="Close"
                  className="p-1.5 rounded-full bg-[#DCE8D9] text-[#294D3C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-[#282C28]/80 leading-relaxed">
                Reach our team at <strong>{STORE_INFO.phoneDisplay}</strong> ({STORE_INFO.shoppingCenter}) for pet and supply availability inquiries.
              </p>
              <a
                href={STORE_INFO.phoneHref}
                className="w-full py-3.5 px-5 rounded-full bg-[#294D3C] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#D98565] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Dial {STORE_INFO.phoneDisplay}</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}