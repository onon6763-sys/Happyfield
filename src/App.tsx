import {useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import {Navbar, HappyfieldMark} from './components/Navbar';
import {BookingModal} from './components/BookingModal';
import {ResilientImage} from './components/ResilientImage';
import {WelcomeSplash} from './components/WelcomeSplash';
import {playSoftClick} from './utils/uiSound';
import {
  BRAND_IMAGES,
  BUSINESS_INFO,
  FEATURED_DISHES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  STORY_PILLARS,
} from './data/happyfieldData';

const SOUND_STORAGE_KEY = 'happyfield-ui-sound';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(SOUND_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'booking' | 'contact'>('booking');
  const [modalTopic, setModalTopic] = useState<string>('General Enquiry');
  const [copiedKey, setCopiedKey] = useState<'address' | 'phone' | 'email' | null>(null);

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (next) {
        playSoftClick('toggle');
      }
      return next;
    });
  };

  // Global soft UI click sound on buttons, links, tabs, and interactive cards
  useEffect(() => {
    if (!soundEnabled) return;
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'button, a, [role="tab"], [data-sound-card="true"]'
      ) as HTMLElement | null;
      if (!interactive) return;
      if (interactive.dataset.soundToggle === 'true') return;
      playSoftClick('default');
    };
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [soundEnabled]);

  const openModal = (tab: 'booking' | 'contact', topic = 'General Enquiry') => {
    setModalTab(tab);
    setModalTopic(topic);
    setModalOpen(true);
  };

  const filteredMenu = useMemo(() => {
    if (selectedCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Scroll-triggered reveal animations via IntersectionObserver
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (elements.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.12, rootMargin: '0px 0px -40px 0px'}
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleCopy = async (key: 'address' | 'phone' | 'email', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Fallback: leave unobtrusive if clipboard API unavailable
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F3] text-[#171614] overflow-x-clip">
      {showSplash && <WelcomeSplash onComplete={() => setShowSplash(false)} />}

      <Navbar
        onOpenBooking={(tab) => openModal(tab)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      <main>
        {/* HERO SECTION */}
        <section className="pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left editorial proposition */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="animate-hero-rise text-[0.82rem] font-medium text-[#5D574F] tracking-[0.02em]">
                  96 Ramsay Street <span aria-hidden="true">·</span> Haberfield, Sydney
                </p>

                <h1 className="animate-hero-rise-delay-1 mt-4 font-display text-[clamp(2.5rem,4.4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#171614] [text-wrap:balance]">
                  Sydney’s sunniest corner diner, served with{' '}
                  <span className="relative inline-block">
                    maple
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-1 h-2.5 bg-[#F4C430]/55 -z-10 rounded-sm"
                    />
                  </span>{' '}
                  & warmth.
                </h1>

                <p className="animate-hero-rise-delay-1 mt-6 text-[1.02rem] leading-[1.68] text-[#5D574F] max-w-[46ch]">
                  A North American-style neighbourhood diner by Chris Theodosi and Jesse
                  Orleans. Famous fluffy pancakes, whipped Pepe Saya butter, 100% Canadian
                  maple syrup, and bottomless Single O batch brew.
                </p>

                <div className="animate-hero-rise-delay-2 mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openModal('booking')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#F4C430] text-[#171614] text-sm font-semibold hover:bg-[#DFA914] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 shadow-[0_6px_20px_-6px_rgba(223,169,20,0.65)] cursor-pointer whitespace-nowrap"
                  >
                    Book Happy Room
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center px-5 py-3.5 rounded-full border border-[#171614]/20 text-[#171614] text-sm font-medium hover:border-[#171614] hover:bg-[#F2EDE2]/70 transition-all duration-200 whitespace-nowrap"
                  >
                    Explore the menu
                  </a>
                </div>
              </div>

              {/* Right architectural media anchor */}
              <div className="lg:col-span-7 flex">
                <div className="animate-hero-media group relative w-full rounded-[1.5rem] overflow-hidden shadow-editorial aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
                  <ResilientImage
                    src={BRAND_IMAGES.heroDiner}
                    alt="Sunlit interior of Happyfield diner in Haberfield with butter-yellow walls, marble tables, bentwood chairs, coffee, and pancakes"
                    loading="eager"
                    containerClassName="w-full h-full"
                    className="group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171614]/65 via-[#171614]/20 to-transparent"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#FAF8F3]">
                    <div>
                      <p className="text-xs font-medium tracking-wide text-[#FAF8F3]/85">
                        All-Day Breakfast & Lunch
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-medium">
                        Walk-ins welcome every morning
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column unboxed info strip below hero split */}
            <div className="mt-12 sm:mt-14 pt-7 border-t border-[#E2DACB] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div>
                <p className="text-xs font-medium text-[#5D574F]">Open Daily</p>
                <p className="mt-1 text-[0.98rem] font-semibold text-[#171614] tabular-nums">
                  7:30 am – 3:30 pm
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#5D574F]">Location</p>
                <p className="mt-1 text-[0.98rem] font-semibold text-[#171614]">
                  96 Ramsay St, Haberfield
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#5D574F]">Coffee Bar</p>
                <p className="mt-1 text-[0.98rem] font-semibold text-[#171614]">
                  Single O Bottomless Brew
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#5D574F]">Reservations</p>
                <p className="mt-1 text-[0.98rem] font-semibold text-[#171614] tabular-nums">
                  Happy Room · 1–12 guests
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MENU & FEATURED DISHES SECTION */}
        <section id="menu" className="py-20 sm:py-24 border-t border-[#E2DACB]/80">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#5D574F]">Diner Menu</p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold tracking-[-0.02em] leading-[1.1] [text-wrap:balance]">
                  Griddle favourites & morning classics
                </h2>
              </div>
              <p className="text-[0.95rem] text-[#5D574F] max-w-md leading-relaxed">
                Every dish is cooked to order with generous hospitality. Indicative menu
                pricing shown in AUD.
              </p>
            </div>

            {/* 3-column featured signature imagery */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
              {FEATURED_DISHES.map((dish, idx) => {
                const targetCategory: MenuCategory =
                  dish.id === 'featured-mclovin' ? 'Breakfast & Burgers' : 'Pancakes';
                return (
                  <article
                    key={dish.id}
                    data-sound-card="true"
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      setSelectedCategory(targetCategory);
                      document
                        .getElementById('full-menu-ledger')
                        ?.scrollIntoView({behavior: 'smooth', block: 'start'});
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCategory(targetCategory);
                        document
                          .getElementById('full-menu-ledger')
                          ?.scrollIntoView({behavior: 'smooth', block: 'start'});
                      }
                    }}
                    className={`reveal reveal-delay-${idx + 1} group flex flex-col cursor-pointer rounded-[1.25rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171614]`}
                  >
                    <div className="rounded-[1.25rem] overflow-hidden shadow-editorial transition-all duration-300 group-hover:shadow-editorial-hover group-hover:-translate-y-1 aspect-[4/3]">
                      <ResilientImage
                        src={dish.image}
                        alt={dish.alt}
                        containerClassName="w-full h-full"
                        className="group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.45rem] font-semibold text-[#171614] group-hover:text-[#DFA914] transition-colors">
                        {dish.title}
                      </h3>
                      <span className="text-[0.98rem] font-semibold text-[#171614] tabular-nums shrink-0">
                        {dish.price}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#5D574F]">{dish.kicker}</p>
                    <p className="mt-2.5 text-[0.92rem] leading-[1.6] text-[#5D574F]">
                      {dish.description}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Interactive Menu Category Tabs */}
            <div id="full-menu-ledger" className="reveal mt-16 sm:mt-20 pt-10 border-t border-[#E2DACB] scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#171614]">
                  Full selection
                </h3>

                <div
                  role="tablist"
                  aria-label="Menu categories"
                  className="flex items-center gap-1 p-1 bg-[#F2EDE2] rounded-full overflow-x-auto max-w-full"
                >
                  {MENU_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        role="tab"
                        aria-selected={isActive}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-full text-[0.82rem] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#171614] text-[#FAF8F3] shadow-sm'
                            : 'text-[#5D574F] hover:text-[#171614]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean two-column hairline menu ledger */}
              <div
                key={selectedCategory}
                className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0"
              >
                {filteredMenu.map((item) => (
                  <div
                    key={item.id}
                    className="py-5 border-b border-[#E2DACB] flex items-start justify-between gap-6 group transition-colors hover:border-[#171614]/35"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h4 className="font-display text-[1.2rem] font-semibold text-[#171614] group-hover:text-[#0F0E0C]">
                          {item.name}
                        </h4>
                        <span className="text-xs text-[#5D574F]">
                          {item.category}
                          {item.note ? ` · ${item.note}` : ''}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[0.9rem] leading-[1.58] text-[#5D574F] max-w-[52ch]">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-[0.95rem] font-semibold text-[#171614] tabular-nums shrink-0 pt-0.5">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* STORY & COFFEE CRAFT SECTION */}
        <section id="story" className="py-20 sm:py-28 bg-[#F2EDE2] border-y border-[#E2DACB]/90">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="reveal lg:col-span-6 flex">
                <div className="group w-full rounded-[1.5rem] overflow-hidden shadow-editorial aspect-[4/3] lg:aspect-auto">
                  <ResilientImage
                    src={BRAND_IMAGES.coffeeShakes}
                    alt="Flat white latte art in a butter-yellow ceramic cup beside a chocolate malt milkshake and fresh house-made lemonade"
                    containerClassName="w-full h-full"
                    className="group-hover:scale-[1.035]"
                  />
                </div>
              </div>

              <div className="reveal reveal-delay-1 lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#5D574F]">
                  Our Story <span aria-hidden="true">·</span> Coffee & Shakes
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance]">
                  Built around comfort food, good coffee, and bright yellow walls
                </h2>
                <p className="mt-4 text-[0.97rem] leading-[1.68] text-[#5D574F] max-w-[54ch]">
                  Happyfield opened in the heart of Haberfield with a simple ambition:
                  create the kind of joyful neighbourhood diner where bottomless coffee
                  keeps pouring and everyone feels like a regular.
                </p>

                <div className="mt-9 divide-y divide-[#D7CEBE] border-t border-b border-[#D7CEBE]">
                  {STORY_PILLARS.map((pillar) => (
                    <div key={pillar.number} className="py-5 flex gap-5">
                      <span className="font-display text-lg font-semibold text-[#171614]/45 tabular-nums shrink-0 pt-0.5">
                        {pillar.number}.
                      </span>
                      <div>
                        <h3 className="text-[1rem] font-semibold text-[#171614]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-[0.9rem] leading-[1.6] text-[#5D574F]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HAPPY SHOP & SERVICES SECTION */}
        <section id="happy-shop" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="reveal lg:col-span-6 flex flex-col justify-center order-2 lg:order-1">
                <p className="text-xs font-medium text-[#5D574F]">
                  Sister Venue <span aria-hidden="true">·</span> 68 Dalhousie Street
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(2rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance]">
                  Happy Shop, just two doors down
                </h2>
                <p className="mt-4 text-[0.97rem] leading-[1.68] text-[#5D574F] max-w-[54ch]">
                  Our retro takeaway counter and casual night spot serves the BIG Happy
                  burger, McFly muffin, crispy Happier Fries, and Mr. Orleans’ famous
                  sugar-dusted beignets — plus bottled Canadian maple syrup and Happyfield
                  merchandise.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E2DACB]">
                  <div>
                    <p className="text-xs font-medium text-[#5D574F]">Happy Days</p>
                    <p className="mt-1 text-[0.95rem] font-semibold text-[#171614] tabular-nums">
                      {BUSINESS_INFO.shopDayHours}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#5D574F]">Happy Nights</p>
                    <p className="mt-1 text-[0.95rem] font-semibold text-[#171614] tabular-nums">
                      {BUSINESS_INFO.shopNightHours}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5D574F]">
                      {BUSINESS_INFO.shopClosed}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openModal('contact', 'Catering & Events')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#171614] text-[#FAF8F3] text-sm font-semibold hover:bg-[#171614]/88 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap"
                  >
                    Catering & Events Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('Happy Shop');
                      document.getElementById('menu')?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171614] nav-link-underline cursor-pointer whitespace-nowrap"
                  >
                    View Happy Shop menu
                  </button>
                </div>
              </div>

              <div className="reveal reveal-delay-1 lg:col-span-6 flex order-1 lg:order-2">
                <div className="group w-full rounded-[1.5rem] overflow-hidden shadow-editorial aspect-[4/3] lg:aspect-auto">
                  <ResilientImage
                    src={BRAND_IMAGES.happyShop}
                    alt="Sunlit corner takeaway counter with yellow mosaic tiles, oak espresso bar, terrazzo floors, and ceramics"
                    containerClassName="w-full h-full"
                    className="group-hover:scale-[1.035]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VISIT & CONTACT SECTION */}
        <section id="visit" className="py-20 sm:py-28 border-t border-[#E2DACB]/80">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Signature Sunshine Yellow reservation card */}
              <div className="lg:col-span-5 rounded-[1.75rem] bg-[#F4C430] text-[#171614] p-8 sm:p-10 shadow-editorial flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#171614]/75">
                    Tables & Gatherings
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.02em] [text-wrap:balance]">
                    Walk in anytime, or book the Happy Room
                  </h2>
                  <p className="mt-4 text-[0.95rem] leading-[1.65] text-[#171614]/82">
                    Most tables at 96 Ramsay Street are kept exclusively for walk-ins.
                    For groups of 1 to 12, limited Happy Room reservations open up to 6
                    weeks ahead (no same-day bookings).
                  </p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => openModal('booking')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#171614] text-[#FAF8F3] text-sm font-semibold hover:bg-[#171614]/88 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <CalendarDays className="w-4 h-4" />
                    Book Happy Room
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal('contact', 'General Enquiry')}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full border border-[#171614]/30 text-[#171614] text-sm font-semibold hover:bg-[#171614]/8 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Send a message
                  </button>
                </div>
              </div>

              {/* Clean editorial contact directory */}
              <div className="lg:col-span-7 rounded-[1.75rem] bg-[#F2EDE2]/75 border border-[#E2DACB] p-8 sm:p-10 flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs font-medium text-[#5D574F]">Flagship Diner</p>
                    <p className="mt-2 font-display text-xl font-semibold text-[#171614]">
                      Happyfield Haberfield
                    </p>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-[#5D574F]">
                      {BUSINESS_INFO.dinerAddress}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy('address', BUSINESS_INFO.dinerAddress)}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#171614] hover:text-[#DFA914] transition-colors cursor-pointer"
                    >
                      {copiedKey === 'address' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copied address
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy address
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#5D574F]">Hours</p>
                    <p className="mt-2 text-[0.95rem] font-semibold text-[#171614] tabular-nums">
                      {BUSINESS_INFO.dinerHours}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#5D574F]">Happy Shop</p>
                    <p className="mt-1 text-[0.9rem] text-[#5D574F] tabular-nums">
                      {BUSINESS_INFO.shopAddress}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5D574F] tabular-nums">
                      Days: {BUSINESS_INFO.shopDayHours} · Nights: {BUSINESS_INFO.shopNightHours}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-7 border-t border-[#D7CEBE] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-[#5D574F]">Phone</span>
                    <div className="mt-1.5 flex items-center gap-2">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-1.5 font-medium text-[#171614] hover:text-[#DFA914] transition-colors tabular-nums"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-[#5D574F]">Email</span>
                    <div className="mt-1.5 flex items-center gap-2 min-w-0">
                      <a
                        href={BUSINESS_INFO.emailHref}
                        className="inline-flex items-center gap-1.5 font-medium text-[#171614] hover:text-[#DFA914] transition-colors truncate"
                      >
                        <Mail className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{BUSINESS_INFO.email}</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', BUSINESS_INFO.email)}
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#5D574F] hover:text-[#171614] transition-colors w-fit cursor-pointer"
                    >
                      {copiedKey === 'email' ? (
                        <>
                          <Check className="w-3 h-3" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-[#5D574F]">Instagram</span>
                    <a
                      href={BUSINESS_INFO.instagramHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-[#171614] hover:text-[#DFA914] transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 shrink-0" />
                      <span>{BUSINESS_INFO.instagramHandle}</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.websiteHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#5D574F] hover:text-[#171614] transition-colors w-fit"
                    >
                      happyfield.com.au
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#E2DACB] py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 text-[#171614]">
            <HappyfieldMark className="w-5 h-5" />
            <span className="font-display text-lg font-semibold tracking-tight">
              Happyfield
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm text-[#5D574F]"
          >
            <a href="#menu" className="hover:text-[#171614] transition-colors">
              Menu
            </a>
            <a href="#story" className="hover:text-[#171614] transition-colors">
              Story
            </a>
            <a href="#happy-shop" className="hover:text-[#171614] transition-colors">
              Happy Shop
            </a>
            <a href="#visit" className="hover:text-[#171614] transition-colors">
              Visit
            </a>
          </nav>

          <p className="text-xs text-[#5D574F] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>© 2026 Happyfield Haberfield</span>
          </p>
        </div>
      </footer>

      {/* Compact floating quick-booking / contact CTA */}
      <button
        type="button"
        onClick={() => openModal('contact', 'General Enquiry')}
        aria-label="Open booking and contact form"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 h-12 px-5 rounded-full bg-[#171614] text-[#FAF8F3] text-sm font-medium shadow-floating hover:bg-[#F4C430] hover:text-[#171614] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171614]"
      >
        <MessageSquare className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">Book / Message</span>
      </button>

      <BookingModal
        isOpen={modalOpen}
        initialTab={modalTab}
        initialTopic={modalTopic}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
