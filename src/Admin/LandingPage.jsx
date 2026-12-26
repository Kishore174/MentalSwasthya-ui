import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { 
  FiArrowRight, 
  FiHeart, 
  FiSun, 
  FiWind, 
  FiBookOpen, 
  FiChevronLeft, 
  FiChevronRight,
  FiCompass,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiSmartphone,
  FiShield,
  FiMoon,
  FiAward,
  FiMusic,
  FiLayers,
  FiGift,
  FiShare2,
  FiClock,
  FiMail,
  FiPhone,
  FiMapPin,
  FiMenu,
  FiX,
  FiBriefcase
} from "react-icons/fi";
import toast from "react-hot-toast";
import { axiosInstance } from "../Api/config";
import { getInviteLink } from "../utils/referral";
import loginicon from "../Assets/logo.jpg";
import hero1 from "../Assets/landing_hero_new/hero1.jpg";
import hero2 from "../Assets/landing_hero_new/hero2.jpg";
import hero3 from "../Assets/landing_hero_new/hero3.jpg";
import hero4 from "../Assets/landing_hero_new/hero4.jpg";
import hero5 from "../Assets/landing_hero_new/hero5.jpg";
import hero6 from "../Assets/landing_hero_new/hero6.jpg";
import hero7 from "../Assets/landing_hero_new/hero7.jpg";
import hero8 from "../Assets/landing_hero_new/hero8.jpg";
import hero10 from "../Assets/landing_hero_new/hero10.jpg";
import hero11 from "../Assets/landing_hero_new/hero11.jpg";
import hero12 from "../Assets/landing_hero_new/hero12.jpg";
import hero13 from "../Assets/landing_hero_new/hero13.jpg";
import hero14 from "../Assets/landing_hero_new/hero14.jpg";
import hero15 from "../Assets/landing_hero_new/hero15.jpg";
import hero16 from "../Assets/landing_hero_new/hero16.jpg";
import hero17 from "../Assets/landing_hero_new/hero17.jpg";
import hero18 from "../Assets/landing_hero_new/hero18.jpg";
import hero19 from "../Assets/landing_hero_new/hero19.jpg";
import hero21 from "../Assets/landing_hero_new/hero21.jpg";

/* ─── Font injection ─────────────────────────────────────── */
const fontLink = document.createElement("link");
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;0,600;1,300;1,600&family=DM+Sans:wght@300;400;500;600;700&display=swap";
fontLink.rel = "stylesheet";
if (!document.head.querySelector('[href*="Cormorant"]')) document.head.appendChild(fontLink);

/* ─── Scroll reveal hook ─────────────────────────────────── */
const useReveal = () => {
  const [visible, setVisible] = useState(false);
  const ref = React.useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

/* ─── Reduced-motion preference ──────────────────────────── */
const usePrefersReducedMotion = () => {
  const query = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(query).matches
  );
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(query);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener ? mq.addEventListener("change", onChange) : mq.addListener(onChange);
    return () => (mq.removeEventListener ? mq.removeEventListener("change", onChange) : mq.removeListener(onChange));
  }, []);
  return reduced;
};

/* ─── Horizontal swipe handlers for touch carousels ─────── */
const useSwipe = (onNext, onPrev) => {
  const start = React.useRef(null);
  return {
    onTouchStart: (e) => {
      const t = e.touches[0];
      start.current = { x: t.clientX, y: t.clientY };
    },
    onTouchEnd: (e) => {
      if (!start.current) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.current.x;
      const dy = t.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) onNext();
        else onPrev();
      }
    },
  };
};

/* ─── Reveal wrapper ─────────────────────────────────────── */
const Reveal = ({ children, delay = 0, direction = "up" }) => {
  const [ref, visible] = useReveal();
  const transforms = { up: "translateY(30px)", left: "translateX(-20px)", right: "translateX(20px)" };
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[direction],
        transition: `opacity 0.8s ${delay}s cubic-bezier(0.16,1,0.3,1), transform 0.8s ${delay}s cubic-bezier(0.16,1,0.3,1)`,
      }}
    >
      {children}
    </div>
  );
};

/* ─── Marquee ────────────────────────────────────────────── */
const Marquee = () => {
  const items = ["Breathing", "Focus", "Clarity", "Relaxation", "Resilience", "Insight", "Presence", "Balance"];
  return (
    <div className="lp-marquee" aria-hidden="true" style={{
      overflow: "hidden",
      background: "#0f1a0d",
      padding: "14px 0",
      borderTop: "1px solid rgba(125,150,103,0.15)",
      borderBottom: "1px solid rgba(125,150,103,0.15)",
    }}>
      <div className="lp-marquee-track" style={{ display: "flex", animation: "marqueeScroll 22s linear infinite", whiteSpace: "nowrap", width: "max-content" }}>
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} style={{
            fontSize: 11, fontWeight: 600, letterSpacing: "0.22em",
            textTransform: "uppercase", color: "rgba(168,200,150,0.45)",
            padding: "0 28px",
            fontFamily: "'DM Sans', sans-serif",
          }}>
            {item}
            <span style={{ color: "rgba(125,150,103,0.3)", marginLeft: 28 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
};

/* ─── Main Landing Page Component ────────────────────────── */
const ARTICLE_COLORS = [
  { tagColor: "#2b93b3", bgGradient: "linear-gradient(135deg, #17405a 0%, #0a1d2b 100%)" },
  { tagColor: "#2b93b3", bgGradient: "linear-gradient(135deg, #1a4a4d 0%, #0a2224 100%)" },
  { tagColor: "#b3823b", bgGradient: "linear-gradient(135deg, #5a3a1a 0%, #2b1a0a 100%)" },
  { tagColor: "#a35490", bgGradient: "linear-gradient(135deg, #4a2a47 0%, #1f0f1e 100%)" },
  { tagColor: "#7d9667", bgGradient: "linear-gradient(135deg, #2e4a27 0%, #152612 100%)" },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredFeature, setHoveredFeature] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  // Mobile menu: lock body scroll, close on Escape and when resizing up to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") setMobileMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 1024) setMobileMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileMenuOpen]);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Customer Reviews Carousel state for Our Community
  // PLACEHOLDER names — replace with real members' names (or manage them from Admin → Member Stories)
  const defaultReviews = [
    {
      id: 1,
      name: "Priya S.",
      role: "Silent Meditation Bubble",
      rating: 4.9,
      review: "The Silent Meditation Bubble offers a perfect sanctuary during a hectic schedule. It is an invaluable tool that I turn to whenever I feel overwhelmed by heavy workloads, providing instant calm and clarity right when I need it most."
    },
    {
      id: 2,
      name: "Rahul M.",
      role: "Daily Intentions & Breathing",
      rating: 5.0,
      review: "Since adding Mental Swasthya to my daily routine, my mornings look completely different. The daily intention setting and regulated breathing give me so much clarity before kicking off the day. 🧘‍♂️✨"
    },
    {
      id: 3,
      name: "Ananya K.",
      role: "Streak Freeze",
      rating: 4.9,
      review: "I love that, Mental Swasthya understands real life. The streak freeze feature has completely removed the anxiety of maintaining a daily habit, letting me take a guilt-free rest when I need it without losing my momentum. It makes building a routine feel supportive, not stressful."
    },
    {
      id: 4,
      name: "Vikram R.",
      role: "Guided Meditations",
      rating: 5.0,
      review: "Mental Swasthya’s guided meditations are my ultimate reset button. 🧘‍♂️ Whenever stress or anxiety hits, these sessions effectively help me ground myself and restore my peace of mind. Best mental health investment!"
    },
    {
      id: 5,
      name: "Sneha P.",
      role: "Milestone Achievements",
      rating: 4.9,
      review: "The milestone achievements are brilliantly designed alongside the streak freeze feature. This combination creates a highly rewarding system that genuinely motivates me to push my limits, while still allowing for healthy, guilt-free rest."
    },
    {
      id: 6,
      name: "Arjun D.",
      role: "Gift Cards",
      rating: 5.0,
      review: "The perfect gift for a loved one. I gave my sister a 6-month mental wellness card, and it’s been a total hit. She found it super easy to register and is praising the platform's wellness tools and intuitive, friendly user interface. Highly recommend gifting this!"
    },
    {
      id: 7,
      name: "Meera N.",
      role: "Affirmation Tracks",
      rating: 5.0,
      review: "The affirmation tracks have become my go-to tool for emotional resilience. Whenever I experience low moments, these tracks effectively elevate my mood and rebuild my confidence. It is a wonderfully supportive and uplifting feature."
    },
  ];

  // Member stories & reviews are managed from the admin panel; fall back to the built-in ones
  const [apiReviews, setApiReviews] = useState([]);
  useEffect(() => {
    let alive = true;
    axiosInstance.get("/reviews")
      .then((res) => {
        const list = res?.data?.data?.reviews || [];
        if (alive && Array.isArray(list)) setApiReviews(list);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  const communityReviews = apiReviews.length ? apiReviews : defaultReviews;


  const defaultArticles = [
    {
      id: 0,
      category: "Meditation Research",
      readTime: "3 min read",
      title: "Can 7 Minutes of Meditation Make a Difference? What New Research Reveals",
      message: "Recent neuroscience research shows that even a short daily meditation practice can produce meaningful changes in focus, stress and mood.",
      date: "October 2026",
      url: "https://news.abplive.com/health/can-7-minutes-of-meditation-make-a-difference-what-new-research-reveals-1870620/amp"
    },
    {
      id: 4,
      category: "Breathwork",
      readTime: "Quick read",
      title: "These breathing techniques could reduce your stress in minutes",
      message: "BBC Future explores how just five minutes of breathwork can help lower stress, and which simple techniques are worth trying.",
      date: "May 2026",
      url: "https://www.bbc.com/future/article/20260513-how-5-minutes-of-breathwork-can-lower-your-stress"
    },
    {
      id: 5,
      category: "Intentions",
      readTime: "Quick read",
      title: "The Power of Setting Intentions",
      message: "A Psychology Today read on why setting an intention can shape how you approach your day, your habits and your goals.",
      date: "August 2026",
      url: "https://www.psychologytoday.com/us/blog/last-stop-on-the-struggle-bus/202608/the-power-of-setting-intentions"
    },
    {
      id: 6,
      category: "Affirmations",
      readTime: "Quick read",
      title: "Benefits of Positive Affirmations: Why They Matter",
      message: "Wellspring explains how positive affirmations can support confidence, mood and a kinder inner dialogue.",
      url: "https://wellspringprevention.org/blog/the-benefits-of-positive-affirmations/"
    },
    {
      id: 7,
      category: "Silence",
      readTime: "Quick read",
      title: "The Benefits of Silence for Body and Mind",
      message: "Kripalu looks at how making room for silence can calm the nervous system and clear the mind.",
      url: "https://kripalu.org/living-kripalu/benefits-silence-body-and-mind"
    }
  ];

  // Curated articles are managed from the admin panel; fall back to the built-in ones
  const [apiArticles, setApiArticles] = useState([]);
  useEffect(() => {
    let alive = true;
    axiosInstance.get("/articles")
      .then((res) => {
        const list = res?.data?.data?.articles || [];
        if (alive && Array.isArray(list) && list.length) {
          setApiArticles(list.map((a) => ({ ...a, id: a._id, message: a.summary })));
          setArticleIndex(0);
        }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  const curatedArticles = (apiArticles.length ? apiArticles : defaultArticles).map((a, i) => ({
    ...a,
    ...ARTICLE_COLORS[i % ARTICLE_COLORS.length],
  }));

  const [reviewIndex, setReviewIndex] = useState(0);
  const [articleIndex, setArticleIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % communityReviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [communityReviews.length, reducedMotion]);

  const articleSwipe = useSwipe(
    () => setArticleIndex((prev) => (prev + 1) % curatedArticles.length),
    () => setArticleIndex((prev) => (prev === 0 ? curatedArticles.length - 1 : prev - 1))
  );
  const reviewSwipe = useSwipe(
    () => setReviewIndex((prev) => (prev + 1) % communityReviews.length),
    () => setReviewIndex((prev) => (prev === 0 ? communityReviews.length - 1 : prev - 1))
  );

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("Thank you! Your message has been received.");
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setIsSubmitting(false);
    }, 1000);
  };

  const handleStart = () => {
    navigate("/login");
  };

  // ─── Corporate enquiry (saved for the admin panel's Corporate Enquiries page, notifies support
  // and emails an automatic acknowledgement to the sender) ───
  const emptyEnquiry = { name: "", company: "", phone: "", teamSize: "", email: "", country: "" };
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiry, setEnquiry] = useState(emptyEnquiry);
  const [enquirySending, setEnquirySending] = useState(false);
  const [enquiryDone, setEnquiryDone] = useState(false);
  const setEnq = (k) => (e) => setEnquiry((prev) => ({ ...prev, [k]: e.target.value }));
  const closeEnquiry = () => { if (!enquirySending) { setEnquiryOpen(false); setEnquiryDone(false); } };

  useEffect(() => {
    if (!enquiryOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") closeEnquiry(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enquiryOpen, enquirySending]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    const f = enquiry;
    if (!f.name.trim() || !f.company.trim() || !f.phone.trim() || !f.teamSize || !f.email.trim() || !f.country) {
      toast.error("Please fill in all the fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setEnquirySending(true);
    try {
      await axiosInstance.post("/support/corporate-enquiry", {
        name: f.name.trim(),
        company: f.company.trim(),
        phone: f.phone.trim(),
        email: f.email.trim(),
        teamSize: f.teamSize,
        country: f.country,
      });
      setEnquiryDone(true);
      setEnquiry(emptyEnquiry);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not send your enquiry. Please try again.");
    } finally {
      setEnquirySending(false);
    }
  };

  const copyReferralCode = async () => {
    // Signed-in members share their own link, so the free month is credited to them
    const link = localStorage.getItem("token") ? await getInviteLink() : `${window.location.origin}/login`;
    const text = `Hey,\nI came across the "Mental Swasthya" platform, which offers wellness tools that truly help you find peace of mind. Register using the link below and get 14 days free!\n\n${link}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Mental Swasthya", text });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Invite link copied! Share it with your friends.");
    } catch (e) {
      toast.error("Couldn't copy the link automatically.");
    }
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Why Wellness", id: "why-wellness" },
    { label: "Tools", id: "tools" },
    { label: "Features", id: "features" },
    { label: "Sign-up", id: "offer" },
    { label: "Corporate Enquiry", id: "corporate" },
    { label: "Community", id: "community" },
    { label: "Contact", id: "contact" }
  ];

  const scrollToSection = (id) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const slides = [
    hero1, hero2, hero3, hero4, hero5, hero6, hero7, hero8, hero10,
    hero11, hero12, hero13, hero14, hero15, hero16, hero17, hero18, hero19,
    hero21
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length, reducedMotion]);

  const slideSwipe = useSwipe(
    () => setCurrentSlide((prev) => (prev + 1) % slides.length),
    () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  );

  const tools = [
    {
      num: "01",
      title: "Daily Intentions",
      icon: <FiBookOpen size={20} />,
      color: "#b5893d",
      accent: "rgba(181,137,61,0.08)",
      border: "rgba(181,137,61,0.18)",
      text: "Setting daily intentions aligns actions with values rather than external accomplishments. Daily journaling on behavioral goals trains the mind to show up with a deliberate presence. An intuitive daily canvas to write down behaviors and mindsets."
    },
    {
      num: "02",
      title: "Regulated Breathing",
      icon: <FiWind size={20} />,
      color: "#4a7c59",
      accent: "rgba(74,124,89,0.08)",
      border: "rgba(74,124,89,0.18)",
      text: "Diaphragmatic, slow-paced breathwork serves as a direct physiological intervention—stimulating the vagus nerve to downregulate sympathetic fight-or-flight dominance and activate your parasympathetic rest response."
    },
    {
      num: "03",
      title: "Sustained Meditation",
      icon: <FiSun size={20} />,
      color: "#7d6b3a",
      accent: "rgba(125,107,58,0.07)",
      border: "rgba(125,107,58,0.18)",
      text: "Mindful focus enhances neuroplasticity in areas of the brain dedicated to attention and emotional regulation. By anchoring your awareness, you unlock the mental clarity required for calm, effective decision-making under workplace pressure."
    },
    {
      num: "04",
      title: "Silent Meditation",
      icon: <FiMoon size={20} />,
      color: "#3f6f8f",
      accent: "rgba(63,111,143,0.07)",
      border: "rgba(63,111,143,0.18)",
      text: "Silent meditation forces the brain to shift from passive processing to active internal regulation. This deep state of introspection reduces sensory overload, lowers cortisol, and enhances your capacity for profound mental focus."
    },
    {
      num: "05",
      title: "Resilient Affirmations",
      icon: <FiHeart size={20} />,
      color: "#7d4a67",
      accent: "rgba(125,74,103,0.07)",
      border: "rgba(125,74,103,0.18)",
      text: "Deliberate cognitive restructuring using positive affirmations builds self-concept, replacing old doubt with supportive neural pathways."
    }
  ];

  const features = [
    {
      title: "Intuitively designed interface",
      desc: "Experience a clean, intuitive interface that fuels your wellness journey—completely hassle-free.",
      icon: <FiCompass size={22} />,
      badge: "User Experience"
    },
    {
      title: "Curated Soundscapes",
      desc: "Immerse yourself in guided meditations, empowering affirmations, and ambient tracks engineered to mask background noise and trigger deep concentration. Make the experience entirely yours by uploading your favorite audio seamlessly.",
      icon: <FiMusic size={22} />,
      badge: "Sound & Focus"
    },
    {
      title: "Progress Analytics",
      desc: "Track your daily momentum in real-time with a live dashboard that pulls together your session progress, app usage time, XP earned, milestone achievements, and active streak—giving you everything you need to lock in consistent habits.",
      icon: <FiLayers size={22} />,
      badge: "Insights"
    },
    {
      title: "Certificates",
      desc: "Earn milestones certificates as you hit significant well-being benchmarks and complete your personal growth goals.",
      icon: <FiAward size={22} />,
      badge: "Achievements"
    },
    {
      title: "Streak Reminders",
      desc: "Receive timely nudges to protect your active streak and keep your daily wellness momentum going strong.",
      icon: <FiClock size={22} />,
      badge: "Consistency"
    },
    {
      title: "Safety Net",
      desc: "Missed a day? Don’t panic! Your streak freezes will automatically protect your hard-earned progress.",
      icon: <FiShield size={22} />,
      badge: "Protection"
    }
  ];

  return (
    <div style={{ background: "#f7f9f4", fontFamily: "'DM Sans', sans-serif", minHeight: "100vh" }}>
      
      {/* ══════════════════════════ HERO & HEADER ══════════════════════════ */}
      <header id="home" style={{
        background: "linear-gradient(168deg, #0a1208 0%, #162314 45%, #0d1b0b 100%)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}>
        
        {/* Dot grid */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.05, pointerEvents: "none" }}>
          <defs>
            <pattern id="agrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#a8c896" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#agrid)" />
        </svg>

        {/* Aurora blobs */}
        <div style={{
          position: "absolute", width: 800, height: 800, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(100,140,80,0.18) 0%, transparent 65%)",
          top: -300, right: -250, pointerEvents: "none",
          animation: "blobDrift1 9s ease-in-out infinite",
        }} className="lp-blob" />
        <div style={{
          position: "absolute", width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(60,110,45,0.14) 0%, transparent 65%)",
          bottom: -100, left: -150, pointerEvents: "none",
          animation: "blobDrift2 12s ease-in-out infinite",
        }} className="lp-blob" />

        {/* Diagonal accent line at the bottom */}
        <svg style={{ position: "absolute", bottom: -1, left: 0, width: "100%", height: 100, pointerEvents: "none" }} preserveAspectRatio="none" viewBox="0 0 1440 100">
          <path d="M0,100 L1440,0 L1440,100 Z" fill="#f7f9f4" />
        </svg>

        {/* Nav bar */}
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex", alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 48px",
          background: "rgba(10, 24, 13, 0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: "1.5px solid rgba(168, 200, 150, 0.18)",
        }} className="navbar-container">
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, cursor: "pointer", minWidth: 0 }} className="navbar-brand" onClick={() => navigate("/")}>
            <img src={loginicon} alt="Mental Swasthya logo" decoding="async" style={{
              width: 56, height: 56, borderRadius: 14,
              objectFit: "cover",
              border: "1.5px solid rgba(168,200,150,0.3)",
              boxShadow: "0 6px 20px rgba(0,0,0,0.45)",
            }} className="navbar-logo" />
            <div style={{ display: "flex", flexDirection: "column" }} className="brand-logo-text">
              <span style={{ 
                fontSize: 18, 
                fontWeight: 800, 
                letterSpacing: "0.16em", 
                textTransform: "uppercase", 
                color: "#e8f0e3",
                fontFamily: "'DM Sans', sans-serif"
              }}>
                Mental Swasthya
              </span>
              <span style={{
                fontSize: 9.5,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(168,200,150,0.6)"
              }}>
                Empowering Wellness
              </span>
            </div>
          </div>

          {/* Links */}
          <nav aria-label="Primary" style={{ display: "flex", gap: 28 }} className="navbar-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase",
                  color: item.id === activeTab ? "#a8c896" : "rgba(168,200,150,0.5)",
                  borderBottom: item.id === activeTab ? "1.5px solid #a8c896" : "none",
                  paddingBottom: 4,
                  whiteSpace: "nowrap",
                  transition: "all 0.25s",
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA & Mobile Menu Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={handleStart}
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                padding: "12px 24px", borderRadius: 99,
                background: "#a8c896", color: "#0d1b0b",
                border: "none", cursor: "pointer",
                fontSize: 12, fontWeight: 700, letterSpacing: "0.08em",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: "0 8px 24px rgba(168,200,150,0.25)",
                transition: "all 0.25s cubic-bezier(0.16,1,0.3,1)",
              }}
              className="header-cta-btn"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#c2dcb2";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#a8c896";
                e.currentTarget.style.transform = "none";
              }}
            >
              Get Started
              <FiArrowRight size={14} />
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="landing-mobile-menu"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                alignItems: "center",
                justifyContent: "center",
                padding: 8,
                minWidth: 44,
                minHeight: 44,
                color: "#e8f0e3"
              }}
              className="mobile-menu-btn"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>

          {/* Mobile Overlay Menu */}
          {mobileMenuOpen && (
            <div
              className="mobile-menu-backdrop"
              aria-hidden="true"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}
          {mobileMenuOpen && (
            <nav id="landing-mobile-menu" aria-label="Mobile" className="mobile-menu-panel" style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              background: "rgba(10, 24, 13, 0.98)",
              backdropFilter: "blur(20px)",
              borderBottom: "1.5px solid rgba(168, 200, 150, 0.18)",
              padding: "24px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              zIndex: 100
            }}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: item.id === activeTab ? "#a8c896" : "rgba(168,200,150,0.6)",
                    textAlign: "left",
                    padding: "12px 0",
                    minHeight: 44
                  }}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  handleStart();
                  setMobileMenuOpen(false);
                }}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: 14,
                  background: "#a8c896",
                  color: "#0d1b0b",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 13,
                  fontWeight: 700,
                  fontFamily: "'DM Sans', sans-serif",
                  marginTop: 12
                }}
              >
                Get Started
              </button>
            </nav>
          )}
        </div>

        {/* Hero content */}
        <div style={{
          position: "relative", zIndex: 10,
          maxWidth: 1200, margin: "0 auto", width: "100%",
          padding: "160px 48px 140px",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 48, alignItems: "center",
        }} className="hero-content">
          
          {/* Hero Left */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <span style={{
                fontSize: 10, fontWeight: 600, letterSpacing: "0.22em",
                textTransform: "uppercase", color: "rgba(168,200,150,0.5)",
                display: "inline-flex", alignItems: "center", gap: 10,
              }}>
                <span style={{ display: "inline-block", width: 20, height: 1, background: "rgba(168,200,150,0.3)" }} />
                Mindfulness & Balance
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.3rem, 6vw, 4.8rem)",
              fontWeight: 600,
              color: "#e8f0e3",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: 24,
            }}>
              Cultivate Calm:<br />
              Personalized Tools for<br />
              <em style={{ fontStyle: "italic", color: "#a8c896" }}>Inner Wellness</em>
            </h1>

            <p style={{
              fontSize: 15,
              color: "rgba(232,240,227,0.58)",
              lineHeight: 1.7,
              maxWidth: 480,
              fontWeight: 300,
              marginBottom: 36,
            }}>
              Your curated wellness ritual awaits. Explore the toolkit below and choose a practice to elevate your mental well-being today.
            </p>

            <button
              onClick={handleStart}
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                padding: "16px 32px",
                borderRadius: 16,
                background: "#1a2416",
                color: "#e8f0e3",
                border: "1px solid rgba(168,200,150,0.2)",
                cursor: "pointer",
                fontSize: 13, fontWeight: 600,
                letterSpacing: "0.04em",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: "0 8px 28px rgba(0,0,0,0.3)",
                transition: "all 0.25s cubic-bezier(0.16,1,0.3,1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#7d9667";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#1a2416";
                e.currentTarget.style.transform = "none";
              }}
            >
              Start Your Wellness Journey
              <FiArrowRight size={14} />
            </button>
          </div>

          {/* Hero Right: Illustration Slideshow */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              position: "relative",
              width: "100%", maxWidth: 440,
              aspectRatio: "1/1",
              borderRadius: 36,
              overflow: "hidden",
              border: "1.5px solid rgba(168,200,150,0.22)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
              touchAction: "pan-y",
            }} className="hero-slideshow" {...slideSwipe}>
              {slides.map((slide, idx) => (
                <img 
                  key={idx}
                  src={slide} 
                  alt={`Meditation illustration ${idx + 1}`} 
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                  aria-hidden={currentSlide !== idx}
                  className="hero-slide-img"
                  style={{ 
                    position: "absolute",
                    inset: 0,
                    width: "100%", 
                    height: "100%", 
                    objectFit: "cover",
                    opacity: currentSlide === idx ? 1 : 0,
                    transform: currentSlide === idx ? "scale(1)" : "scale(1.05)",
                    transition: "opacity 1.2s ease-in-out, transform 1.2s ease-in-out",
                  }}
                />
              ))}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(13,27,11,0.25) 0%, transparent 60%)",
                pointerEvents: "none"
              }} />

              {/* Navigation Indicators */}
              <div style={{
                position: "absolute",
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                gap: 0,
                zIndex: 20,
              }} className="hero-dots">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    aria-current={currentSlide === idx ? "true" : undefined}
                    className="hero-dot"
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{
                      display: "block",
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: currentSlide === idx ? "#a8c896" : "rgba(255, 255, 255, 0.4)",
                      transition: "background 0.3s",
                    }} />
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

      </header>

      {/* ══════════════════════════ MARQUEE ══════════════════════════ */}
      <Marquee />

      {/* ══════════════════════════ BODY CONTENT ══════════════════════════ */}
      <main style={{ padding: "60px 48px 0", maxWidth: 1200, margin: "0 auto" }} className="main-container">
        
        {/* ─── 1. Importance of Mental Wellness in Today's World ─── */}
        <Reveal>
          <section id="why-wellness" style={{
            background: "#ffffff",
            border: "1px solid #dde8d5",
            borderRadius: 32,
            padding: "48px 40px",
            marginBottom: 60,
            boxShadow: "0 4px 20px rgba(22,35,20,0.02)"
          }} className="section-card">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="stack-grid">
              <div>
                <p style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#7d9667", marginBottom: 12 }}>
                  The Modern Challenge
                </p>
                <h2 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                  fontWeight: 600, color: "#1a2416",
                  lineHeight: 1.1, letterSpacing: "-0.02em",
                }}>
                  The high cost of a<br />
                  <em style={{ fontStyle: "italic", color: "#7d9667" }}>hyper-connected world</em>
                </h2>
                <p style={{ fontSize: 14.5, color: "#6b7f63", lineHeight: 1.7, marginTop: 18, fontWeight: 300 }}>
                  We live in an era of constant stimulation. Between work demands, continuous digital notifications, and urban acceleration. Our nervous systems remain in a state of high alert. Chronic stress, anxiety, and sleep depletion are the modern defaults.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 20, justifyContent: "center" }}>
                {[
                  { title: "Digital Fatigue", text: "Endless notifications and screen time keeps cortisol levels elevated, disrupting natural cognitive rest cycles.", signage: <FiSmartphone /> },
                  { title: "Sympathetic Dominance", text: "Stress forces our bodies into a chronic fight-or-flight response, taxing cardiovascular and immune systems.", signage: <FiShield /> },
                  { title: "Emotional Depletion", text: "Without conscious pauses, we operate on auto-pilot, disconnecting from our inner aspirations and virtues.", signage: <FiAward /> }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: "flex", gap: 16 }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: 10,
                      background: "rgba(125,150,103,0.08)", border: "1px solid rgba(125,150,103,0.18)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: "#7d9667", flexShrink: 0
                    }}>
                      {item.signage}
                    </div>
                    <div>
                      <h4 style={{ fontSize: 13.5, fontWeight: 600, color: "#1a2416", marginBottom: 2 }}>{item.title}</h4>
                      <p style={{ fontSize: 12.5, color: "#7a8f72", lineHeight: 1.5 }}>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* ─── 2. Science Backed Tools Section (with Signages) ─── */}
        <section id="tools">
          <Reveal>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 40 }}>
              <p style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#7d9667" }}>
                Science-Backed Toolkit
              </p>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.85rem, 4vw, 3.4rem)",
                fontWeight: 600, color: "#1a2416",
                lineHeight: 1.1, letterSpacing: "-0.02em",
              }}>
                Mental wellness tools supported by<br />
                <em style={{ fontStyle: "italic", color: "#7d9667" }}>empirical clinical science</em>
              </h2>
            </div>
          </Reveal>

          {/* Science Tools Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20, marginBottom: 60 }}>
            {tools.map((tool, i) => (
              <Reveal key={tool.title} delay={i * 0.08}>
                <div
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    borderRadius: 24,
                    background: "#ffffff",
                    border: `1.5px solid ${hoveredCard === i ? tool.border : "#e8eee3"}`,
                    padding: "28px 24px",
                    position: "relative", overflow: "hidden",
                    cursor: "default",
                    transform: hoveredCard === i ? "translateY(-4px)" : "none",
                    boxShadow: hoveredCard === i
                      ? "0 20px 40px rgba(22,35,20,0.1), 0 4px 12px rgba(22,35,20,0.04)"
                      : "0 2px 10px rgba(22,35,20,0.04)",
                    transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                    display: "flex", flexDirection: "column",
                    minHeight: 280,
                  }}
                  className="tool-card"
                >
                  <div>
                    {/* Background number */}
                    <div style={{
                      position: "absolute", top: -14, right: 12,
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "6.5rem", fontWeight: 600, lineHeight: 1,
                      color: hoveredCard === i ? tool.accent.replace("0.07", "0.12").replace("0.08", "0.14") : "rgba(22,35,20,0.03)",
                      transition: "color 0.3s",
                      pointerEvents: "none", userSelect: "none",
                    }}>
                      {tool.num}
                    </div>

                    {/* Icon signage */}
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: tool.accent,
                      border: `1px solid ${tool.border}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: tool.color, marginBottom: 20,
                      transition: "transform 0.3s",
                      transform: hoveredCard === i ? "scale(1.08)" : "none",
                    }}>
                      {tool.icon}
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.55rem", fontWeight: 600,
                      color: "#1a2416", letterSpacing: "-0.01em",
                      lineHeight: 1.1, marginBottom: 12,
                    }}>
                      {tool.title}
                    </h3>

                    {/* Text */}
                    <p style={{
                      fontSize: 13, color: "#6b7f63",
                      lineHeight: 1.65, fontWeight: 400,
                    }}>
                      {tool.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─── 3. Platform Features Description (with Signages) ─── */}
        <section id="features">
          <Reveal>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 40 }}>
              <p style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#7d9667" }}>
                Core Features
              </p>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.85rem, 4vw, 3.4rem)",
                fontWeight: 600, color: "#1a2416",
                lineHeight: 1.1, letterSpacing: "-0.02em",
              }}>
                Explore a seamless suite of features engineered to help you pause, reflect, and{" "}
                <em style={{ fontStyle: "italic", color: "#7d9667" }}>master your emotional wellness.</em>
              </h2>
            </div>
          </Reveal>

          {/* Features list */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginBottom: 60 }}>
            {features.map((feat, i) => (
              <Reveal key={feat.title} delay={i * 0.06}>
                <div 
                  onMouseEnter={() => setHoveredFeature(i)}
                  onMouseLeave={() => setHoveredFeature(null)}
                  style={{
                    background: "#ffffff",
                    border: "1px solid #dde8d5",
                    borderRadius: 20,
                    padding: 24,
                    boxShadow: hoveredFeature === i ? "0 12px 24px rgba(22,35,20,0.06)" : "none",
                    transform: hoveredFeature === i ? "translateY(-2px)" : "none",
                    transition: "all 0.25s",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(125,150,103,0.06)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#7d9667", marginBottom: 18,
                  }}>
                    {feat.icon}
                  </div>
                  <span style={{ fontSize: 9.5, fontWeight: 700, color: "#7d9667", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
                    {feat.badge}
                  </span>
                  <h4 style={{ fontSize: 15, fontWeight: 600, color: "#1a2416", marginBottom: 10 }}>{feat.title}</h4>
                  <p style={{ fontSize: 12.5, color: "#6b7f63", lineHeight: 1.6, fontWeight: 300 }}>{feat.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ─── 4. Referral Code & 3 Months Free Promo (Custom layout matching uploaded design) ─── */}
        <Reveal>
          <section id="offer" style={{
            background: "#ffffff",
            border: "1.5px solid #d36a3d",
            borderRadius: 32,
            padding: 0,
            overflow: "hidden",
            marginBottom: 60,
            boxShadow: "0 15px 45px rgba(211,106,61,0.08)",
            maxWidth: 820,
            margin: "0 auto 60px"
          }} className="promo-section">
            
            {/* Label matching the "For Corporates" card below */}
            <div style={{ background: "#fdf6f0", padding: "32px 24px 0", textAlign: "center" }}>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#d36a3d", textTransform: "uppercase" }}>
                For Individuals
              </span>
            </div>

            {/* Promo Banner Top (Special Offer) */}
            <div style={{
              background: "linear-gradient(135deg, #fdf6f0 0%, #fffdfc 100%)",
              padding: "40px 48px",
              display: "grid",
              gridTemplateColumns: "100px 1fr",
              gap: 28,
              alignItems: "center",
              borderBottom: "1.5px dashed #f0ccb9"
            }} className="stack-grid promo-banner-part promo-top">
              
              {/* Gift SVG Drawing */}
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div style={{
                  width: 90, height: 90, borderRadius: 24,
                  background: "linear-gradient(135deg, #d36a3d 0%, #e2875b 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#ffffff",
                  boxShadow: "0 10px 24px rgba(211,106,61,0.3)"
                }}>
                  <FiGift size={44} />
                </div>
              </div>

              {/* Offer Text */}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#d36a3d", textTransform: "uppercase" }}>
                  Special Offer
                </span>
                <p style={{ fontSize: 15, color: "#6e5d57", lineHeight: 1.6, marginTop: 6 }}>
                  Get your <strong style={{ color: "#d36a3d" }}>14 days Premium</strong> subscription absolutely <strong style={{ color: "#d36a3d" }}>free</strong> as an introductory offer!
                </p>

                <button
                  onClick={handleStart}
                  style={{
                    background: "#d36a3d",
                    color: "#ffffff",
                    border: "none",
                    padding: "14px 28px",
                    borderRadius: 14,
                    fontSize: 12.5,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    boxShadow: "0 6px 18px rgba(211,106,61,0.25)",
                    width: "fit-content",
                    marginTop: 14,
                    transition: "all 0.25s"
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#e2875b"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#d36a3d"; }}
                >
                  Sign Up Now
                </button>
              </div>

            </div>

            {/* Promo Banner Bottom (Share Referral) */}
            <div style={{
              background: "#fff9f6",
              padding: "40px 48px",
              display: "grid",
              gridTemplateColumns: "1.2fr 1fr",
              gap: 40,
              alignItems: "center"
            }} className="stack-grid promo-banner-part">
              
              <div>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: "#3a2118", marginBottom: 8, letterSpacing: "0.02em" }}>
                  Spread love, Get rewarded!
                </h4>
                <p style={{ fontSize: 12.5, color: "#6e5d57", lineHeight: 1.6 }}>
                  If your loved ones register using your shared link, you will get <strong style={{ color: "#d36a3d" }}>1 month</strong> subscription absolutely free (for 3 successful registrations).
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <button
                  onClick={copyReferralCode}
                  style={{
                    border: "1.5px solid #d36a3d",
                    background: "transparent",
                    color: "#d36a3d",
                    padding: "12px 0",
                    borderRadius: 12,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    transition: "all 0.25s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(211,106,61,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <FiShare2 size={13} />
                  Invite Friends
                </button>
              </div>

            </div>

          </section>
        </Reveal>

        {/* ─── CORPORATE: Invest in your team's mental well-being ─── */}
        <Reveal>
          <section id="corporate" style={{
            background: "linear-gradient(135deg, #f1f7f4 0%, #ffffff 100%)",
            border: "1.5px solid #cfe0d6",
            borderRadius: 32,
            overflow: "hidden",
            margin: "0 auto 60px",
            maxWidth: 820,
            boxShadow: "0 15px 45px rgba(47,94,98,0.08)",
          }}>
            <div style={{ padding: "48px 40px", textAlign: "center" }}>
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#2f5e62", textTransform: "uppercase" }}>
                For Corporates
              </span>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.9rem, 4vw, 2.8rem)", fontWeight: 600,
                color: "#1f4a4f", letterSpacing: "-0.02em", lineHeight: 1.15, margin: "10px 0 14px",
              }}>
                Invest in Your Team’s Mental Well-Being
              </h3>
              <p style={{ fontSize: 15, color: "#4b6468", lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>
                Gift your employees access to our comprehensive mental wellness hub—designed to boost resilience, reduce burnout, and build a healthier workplace.
              </p>
              <button
                type="button"
                onClick={() => { setEnquiryOpen(true); setEnquiryDone(false); }}
                aria-haspopup="dialog"
                style={{
                  marginTop: 26, background: "#1f4a4f", color: "#ffffff", border: "none",
                  padding: "14px 36px", borderRadius: 14, fontSize: 14, fontWeight: 600,
                  letterSpacing: "0.04em", cursor: "pointer",
                  boxShadow: "0 6px 18px rgba(31,74,79,0.25)",
                }}
              >
                Enquiry
              </button>
            </div>

            {enquiryOpen && createPortal(
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="corporate-enquiry-title"
                onClick={(e) => { if (e.target === e.currentTarget) closeEnquiry(); }}
                style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(10,20,8,0.55)", display: "flex", alignItems: "center", justifyContent: "center", padding: 12, overflowY: "auto" }}
              >
                <div style={{ position: "relative", width: "100%", maxWidth: 720, maxHeight: "96vh", overflowY: "auto", background: "linear-gradient(180deg, #f9fcf6 0%, #eef5e8 100%)", border: "1.5px solid #7d9667", borderRadius: 28, boxShadow: "0 30px 80px rgba(0,0,0,0.35)" }}>
                  <button type="button" onClick={closeEnquiry} aria-label="Close"
                    style={{ position: "absolute", top: 14, right: 14, background: "transparent", border: "none", cursor: "pointer", color: "#6b7f63" }}>
                    <FiX size={22} />
                  </button>

                  <div style={{ textAlign: "center", padding: "32px 24px 20px", borderBottom: "1px solid #dde7d6" }}>
                    <div style={{ width: 64, height: 64, margin: "0 auto 14px", borderRadius: 18, background: "linear-gradient(135deg, #7d9667 0%, #526543 100%)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 22px rgba(82,101,67,0.35)" }}>
                      <FiBriefcase size={28} />
                    </div>
                    <h4 id="corporate-enquiry-title" style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)", fontWeight: 600, color: "#1a2416", letterSpacing: "0.01em", textTransform: "uppercase" }}>
                      Corporate Enquiry
                    </h4>
                    <p style={{ fontSize: 14, color: "#6b7f63", marginTop: 6 }}>Partner with us for tailored team solutions</p>
                  </div>

                  {enquiryDone ? (
                    <div style={{ textAlign: "center", padding: "36px 28px 40px" }}>
                      <h4 style={{ fontSize: "1.4rem", fontWeight: 600, color: "#1a2416", marginBottom: 8 }}>Thank you for your enquiry</h4>
                      <p style={{ fontSize: 14, color: "#6b7f63", lineHeight: 1.7 }}>
                        We have received your details and sent an acknowledgement to your email. Our team will get back to you shortly.
                      </p>
                      <button type="button" onClick={closeEnquiry}
                        style={{ marginTop: 20, background: "#1a2416", color: "#fff", border: "none", padding: "12px 32px", borderRadius: 14, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                        Close
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleEnquirySubmit} noValidate style={{ padding: "24px 28px 30px" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 18 }}>
                        {[
                          { k: "name", label: "Name", ph: "Your Full Name", type: "text", ac: "name" },
                          { k: "company", label: "Company Name", ph: "Your Organization Name", type: "text", ac: "organization" },
                          { k: "phone", label: "Mobile Number", ph: "Your Contact Number", type: "tel", ac: "tel" },
                          { k: "teamSize", label: "No. of Employees", ph: "Select Size", select: ["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"] },
                          { k: "email", label: "Email ID", ph: "Your Work Email", type: "email", ac: "email" },
                          { k: "country", label: "Country Name", ph: "Select Country", select: ["India", "United States", "United Kingdom", "United Arab Emirates", "Singapore", "Australia", "Canada", "Germany", "Other"] },
                        ].map((fld) => {
                          const base = { width: "100%", padding: "14px 14px", borderRadius: 12, border: "1px solid #d5e3cb", background: "#ffffff", fontSize: 16, color: "#1a2416", outline: "none", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" };
                          return (
                            <label key={fld.k} style={{ display: "grid", gap: 8, fontSize: 15, fontWeight: 500, color: "#1a2416" }}>
                              {fld.label}
                              {fld.select ? (
                                <select value={enquiry[fld.k]} onChange={setEnq(fld.k)} style={{ ...base, color: enquiry[fld.k] ? "#1a2416" : "#6b7f63" }}>
                                  <option value="">{fld.ph}</option>
                                  {fld.select.map((o) => <option key={o} value={o}>{o}</option>)}
                                </select>
                              ) : (
                                <input type={fld.type} value={enquiry[fld.k]} onChange={setEnq(fld.k)} placeholder={fld.ph} autoComplete={fld.ac} style={base} />
                              )}
                            </label>
                          );
                        })}
                      </div>
                      <button type="submit" disabled={enquirySending}
                        style={{ width: "100%", marginTop: 26, background: "#1a2416", color: "#fff", border: "none", padding: "16px 0", borderRadius: 18, fontSize: 15, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", cursor: "pointer", boxShadow: "0 10px 24px rgba(82,101,67,0.35)", opacity: enquirySending ? 0.6 : 1 }}>
                        {enquirySending ? "Sending..." : "Submit Enquiry"}
                      </button>
                    </form>
                  )}
                </div>
              </div>,
              document.body
            )}
          </section>
        </Reveal>

        {/* ─── YOUR DAILY PLAN BANNER ─── */}
        <Reveal>
          <div style={{
            background: "#e2eadc",
            border: "1px solid #c8d8be",
            borderRadius: 28,
            padding: "36px 40px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            marginBottom: 60,
          }} className="daily-plan">
            <div>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.8rem", fontWeight: 600,
                color: "#1a2416", letterSpacing: "-0.01em",
              }}>
                Your Daily Plan
              </h3>
              <p style={{ fontSize: 13, color: "#6b7f63", marginTop: 2 }}>
                A preview of how we guide your mental wellness every day.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 24,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "#ffffff", border: "1px solid #dde7d6",
                  display: "flex", alignItems: "center",
                  color: "#b5893d", flexShrink: 0, justifyContent: "center"
                }}>
                  <FiBookOpen size={18} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#1a2416", marginBottom: 2 }}>Daily Intention</p>
                  <span style={{ fontSize: 11, color: "#768c6e" }}>(e.g., 'To be present.')</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "#ffffff", border: "1px solid #dde7d6",
                  display: "flex", alignItems: "center",
                  color: "#4a7c59", flexShrink: 0, justifyContent: "center"
                }}>
                  <FiWind size={18} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#1a2416", marginBottom: 2 }}>Regulated Breathing</p>
                  <span style={{ fontSize: 11, color: "#768c6e" }}>Animation preview</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "#ffffff", border: "1px solid #dde7d6",
                  display: "flex", alignItems: "center",
                  color: "#7d6b3a", flexShrink: 0, justifyContent: "center"
                }}>
                  <FiSun size={18} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#1a2416", marginBottom: 2 }}>Meditation</p>
                  <span style={{ fontSize: 11, color: "#768c6e" }}>Animation preview</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "#ffffff", border: "1px solid #dde7d6",
                  display: "flex", alignItems: "center",
                  color: "#3f6f8f", flexShrink: 0, justifyContent: "center"
                }}>
                  <FiMoon size={18} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#1a2416", marginBottom: 2 }}>Silent Meditation</p>
                  <span style={{ fontSize: 11, color: "#768c6e" }}>Animation preview</span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: "#ffffff", border: "1px solid #dde7d6",
                  display: "flex", alignItems: "center",
                  color: "#7d4a67", flexShrink: 0, justifyContent: "center"
                }}>
                  <FiHeart size={18} />
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: "#1a2416", marginBottom: 2 }}>Affirmation</p>
                  <span style={{ fontSize: 11, color: "#768c6e" }}>Animation preview</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ─── SECTION 1: CURATED ARTICLES ─── */}
        <section id="articles" style={{ marginBottom: 60 }}>
          <Reveal>
            <div style={{
              background: "#ffffff",
              border: "1.5px solid #e8eee3",
              padding: "36px 32px",
              borderRadius: 32,
              boxShadow: "0 4px 20px rgba(22,35,20,0.05)"
            }} className="articles-card">
              {/* Header with Navigation Controls */}
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 28 }}>
                <div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: "#7d9667", textTransform: "uppercase", letterSpacing: "0.16em" }}>
                    WELLNESS INSIGHTS
                  </span>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.7rem, 5vw, 2rem)", fontWeight: 700, color: "#1a2416", marginTop: 2 }}>
                    Curated Articles
                  </h3>
                  <p style={{ fontSize: 13, color: "#6b7f63", marginTop: 4 }}>
                    Explore expert insights, mindful strategies, and science-backed reads to support your mental wellbeing delivered straight to your inbox to foster your wellness journey.
                  </p>
                </div>

                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <button
                    type="button"
                    onClick={() => setArticleIndex((prev) => (prev === 0 ? curatedArticles.length - 1 : prev - 1))}
                    style={{ width: 44, height: 44, borderRadius: "50%", background: "#f5faf2", border: "1px solid #dbe6d6", color: "#29401f", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
                    title="Previous Article"
                    aria-label="Previous article"
                  >
                    <FiChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setArticleIndex((prev) => (prev + 1) % curatedArticles.length)}
                    style={{ width: 44, height: 44, borderRadius: "50%", background: "#f5faf2", border: "1px solid #dbe6d6", color: "#29401f", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
                    title="Next Article"
                    aria-label="Next article"
                  >
                    <FiChevronRight size={18} />
                  </button>
                </div>
              </div>

              {/* Active Curated Article Showcase */}
              <div style={{
                background: curatedArticles[articleIndex].bgGradient,
                borderRadius: 24,
                padding: "32px 28px",
                color: "#ffffff",
                boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                position: "relative",
                overflow: "hidden",
                touchAction: "pan-y"
              }} className="article-showcase" {...articleSwipe}>
                {/* Background SVG Grid pattern */}
                <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.05, pointerEvents: "none" }}>
                  <rect width="100%" height="100%" fill="url(#agrid)" />
                </svg>

                <div style={{ position: "relative", zIndex: 10 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <span style={{
                      fontSize: 10,
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                      background: "rgba(255,255,255,0.18)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      color: "#ffffff",
                      padding: "4px 12px",
                      borderRadius: 99
                    }}>
                      {curatedArticles[articleIndex].category}
                    </span>

                    {curatedArticles[articleIndex].readTime && (
                      <span style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.8)", display: "inline-flex", alignItems: "center", gap: 4 }}>
                        <FiClock size={13} /> {curatedArticles[articleIndex].readTime}
                      </span>
                    )}
                  </div>

                  <h4 style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(1.45rem, 4.5vw, 1.85rem)",
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: "#ffffff",
                    marginBottom: 12,
                    cursor: "pointer"
                  }} onClick={handleStart}>
                    {curatedArticles[articleIndex].title}
                  </h4>

                  <p style={{
                    fontSize: "0.95rem",
                    color: "rgba(255,255,255,0.9)",
                    lineHeight: 1.6,
                    maxWidth: "850px",
                    marginBottom: 24
                  }}>
                    {curatedArticles[articleIndex].message}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: 20 }}>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>
                      {curatedArticles[articleIndex].date ? `Published: ${curatedArticles[articleIndex].date}` : "External article"}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        const articleUrl = curatedArticles[articleIndex].url;
                        if (articleUrl) window.open(articleUrl, "_blank", "noopener,noreferrer");
                        else handleStart();
                      }}
                      style={{
                        padding: "10px 22px",
                        borderRadius: 14,
                        background: "#ffffff",
                        color: "#1e3019",
                        border: "none",
                        fontSize: 12,
                        fontWeight: 800,
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                        transition: "all 0.2s"
                      }}
                    >
                      Read Full Article <FiArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Article Indicators */}
              <div style={{ display: "flex", gap: 0, justifyContent: "center", marginTop: 8 }}>
                {curatedArticles.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setArticleIndex(idx)}
                    aria-label={`Show article ${idx + 1}`}
                    aria-current={articleIndex === idx ? "true" : undefined}
                    style={{ background: "none", border: "none", padding: 0, minWidth: 28, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                  >
                    <span style={{
                      display: "block",
                      width: articleIndex === idx ? 24 : 8,
                      height: 8,
                      borderRadius: 4,
                      background: articleIndex === idx ? "#7d9667" : "#e2ebd9",
                      transition: "all 0.3s"
                    }} />
                  </button>
                ))}
              </div>

            </div>
          </Reveal>
        </section>

        {/* ─── SECTION 2: OUR COMMUNITY (FULL-WIDTH DEDICATED BLOCK DOWN BELOW) ─── */}
        <section id="community" style={{ marginBottom: 80 }}>
          <Reveal delay={0.08}>
            <div style={{
              background: "linear-gradient(135deg, #162314 0%, #0d1b0b 100%)",
              padding: "48px 36px",
              borderRadius: 36,
              boxShadow: "0 18px 45px rgba(22,35,20,0.2)",
              color: "#e8f0e3",
              position: "relative",
              overflow: "hidden"
            }} className="community-card">
              {/* Subtle Ambient Glow & Dot Grid */}
              <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(168,200,150,0.08)", filter: "blur(60px)", pointerEvents: "none" }} />
              <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04, pointerEvents: "none" }}>
                <rect width="100%" height="100%" fill="url(#agrid)" />
              </svg>

              <div style={{ position: "relative", zIndex: 10 }}>
                {/* Header */}
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 20, marginBottom: 32, borderBottom: "1px solid rgba(255,255,255,0.12)", paddingBottom: 20 }}>
                  <div>
                    <span style={{ fontSize: 10, fontWeight: 800, color: "#a8c896", textTransform: "uppercase", letterSpacing: "0.18em", background: "rgba(168,200,150,0.12)", border: "1px solid rgba(168,200,150,0.25)", padding: "4px 12px", borderRadius: 99 }}>
                      MEMBER STORIES & REVIEWS
                    </span>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.9rem, 6vw, 2.4rem)", fontWeight: 700, color: "#e8f0e3", marginTop: 12 }}>
                      Our Community
                    </h3>
                    <p style={{ fontSize: 13, color: "rgba(232,240,227,0.75)", marginTop: 4 }}>
                      See how the Mental Swasthya's global community is discovering inner peace, focus, and mental clarity.
                    </p>
                  </div>

                  {/* Navigation Arrows for Community Review Carousel */}
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <button
                      type="button"
                      onClick={() => setReviewIndex((prev) => (prev === 0 ? communityReviews.length - 1 : prev - 1))}
                      style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#ffffff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
                      title="Previous Review"
                      aria-label="Previous review"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setReviewIndex((prev) => (prev + 1) % communityReviews.length)}
                      style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#ffffff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
                      title="Next Review"
                      aria-label="Next review"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </div>
                </div>

                {/* Community Review Card */}
                <div style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 28,
                  padding: "36px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  touchAction: "pan-y"
                }} className="review-card" {...reviewSwipe}>
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                    {/* Reviewer Name & Role */}
                    <div>
                      <h4 style={{ fontSize: 20, fontWeight: 800, color: "#ffffff", marginBottom: 4, letterSpacing: "-0.01em" }}>
                        {(communityReviews[reviewIndex] || communityReviews[0]).name}
                      </h4>
                      <p style={{ fontSize: 13, color: "#a8c896", fontWeight: 600 }}>
                        {(communityReviews[reviewIndex] || communityReviews[0]).role}
                      </p>
                    </div>

                    {/* Rating and Date */}
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                      <div style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        background: "rgba(251, 191, 36, 0.12)",
                        border: "1px solid rgba(251, 191, 36, 0.3)",
                        padding: "6px 14px",
                        borderRadius: 99
                      }}>
                        <span style={{ color: "#fbbf24", fontSize: 15, letterSpacing: "2px" }}>
                          {"★".repeat(Math.round((communityReviews[reviewIndex] || communityReviews[0]).rating))}
                        </span>
                        <span style={{ fontSize: 12, fontWeight: 800, color: "#fbbf24" }}>
                          {(communityReviews[reviewIndex] || communityReviews[0]).rating.toFixed(1)} Rating
                        </span>
                      </div>

                    </div>
                  </div>

                  {/* Review Quote Block */}
                  <p className="review-quote" style={{
                    fontSize: "1.15rem",
                    color: "rgba(232,240,227,0.94)",
                    lineHeight: 1.7,
                    fontWeight: 400,
                    fontStyle: "italic",
                    borderLeft: "3px solid #a8c896",
                    paddingLeft: 20,
                    margin: 0
                  }}>
                    "{(communityReviews[reviewIndex] || communityReviews[0]).review}"
                  </p>
                </div>

                {/* Bottom Bar: Indicators & Share Feedback Action Button */}
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20, marginTop: 28 }}>
                  <div style={{ display: "flex", gap: 0, alignItems: "center", marginLeft: -6 }}>
                    {communityReviews.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setReviewIndex(idx)}
                        aria-label={`Show review ${idx + 1}`}
                        aria-current={reviewIndex === idx ? "true" : undefined}
                        style={{ background: "none", border: "none", padding: "0 3px", minWidth: 28, height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
                      >
                        <span style={{
                          display: "block",
                          width: reviewIndex === idx ? 28 : 10,
                          height: 10,
                          borderRadius: 5,
                          background: reviewIndex === idx ? "#a8c896" : "rgba(255,255,255,0.25)",
                          transition: "all 0.3s"
                        }} />
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      const btn = document.querySelector('button[title="Share your experience"]');
                      if (btn) btn.click();
                      else handleStart();
                    }}
                    style={{
                      padding: "14px 28px",
                      borderRadius: 16,
                      background: "#a8c896", color: "#0d1b0b",
                      border: "none", cursor: "pointer",
                      fontSize: 13, fontWeight: 800,
                      fontFamily: "'DM Sans', sans-serif",
                      boxShadow: "0 6px 20px rgba(168,200,150,0.25)",
                      transition: "all 0.25s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "#c2dcb2"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "#a8c896"; }}
                  >
                    💬 Share Your Feedback
                    <FiArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

          {/* ══════════════════════════ CONTACT US ══════════════════════════ */}
          <section id="contact" style={{
            padding: "clamp(60px, 8vw, 100px) clamp(20px, 8vw, 48px)",
            background: "linear-gradient(180deg, #ffffff 0%, #f4faf0 100%)",
            borderTop: "1px solid rgba(125,150,103,0.08)",
            position: "relative"
          }} className="contact-section">
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "clamp(32px, 8vw, 64px)", alignItems: "start" }} className="contact-grid">
                
                {/* Left Column: Details */}
                <Reveal direction="left">
                  <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                    <div>
                      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#7d9667" }}>
                        Reach Out
                      </span>
                      <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 5vw, 3rem)", fontWeight: 500, color: "#1c3217", marginTop: 12, lineHeight: 1.1 }}>
                        We'd love to hear <br />from you.
                      </h2>
                      <p style={{ fontSize: "clamp(13px, 2vw, 14.5px)", color: "#556b50", marginTop: 20, lineHeight: 1.7, fontWeight: 300 }}>
                        Whether you are curious about our features, need help with your subscription, or just want to share a moment from your mindfulness journey, our team is always here to listen and support you.
                      </p>
                    </div>

                    {/* Contact details blocks */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                      
                      {/* Call support */}
                      <div style={{ display: "flex", gap: 16, alignItems: "center", background: "#ffffff", padding: "clamp(12px, 4vw, 18px) clamp(14px, 4vw, 24px)", borderRadius: 20, border: "1px solid rgba(125,150,103,0.12)", boxShadow: "0 8px 25px rgba(80,105,67,0.02)" }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: "#eef6ea", display: "flex", alignItems: "center", justifyContent: "center", color: "#7d9667", flexShrink: 0 }}>
                          <FiPhone size={18} style={{ margin: "auto" }} />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <h4 style={{ fontSize: "clamp(10px, 2vw, 10.5px)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#8a9a80" }}>Call Us</h4>
                          <p style={{ fontSize: "clamp(12px, 2.5vw, 14px)", fontWeight: 600, color: "#22331b", marginTop: 2 }}>+91 92235 50682</p>
                        </div>
                      </div>

                      {/* Email Support */}
                      <div style={{ display: "flex", gap: 16, alignItems: "center", background: "#ffffff", padding: "clamp(12px, 4vw, 18px) clamp(14px, 4vw, 24px)", borderRadius: 20, border: "1px solid rgba(125,150,103,0.12)", boxShadow: "0 8px 25px rgba(80,105,67,0.02)" }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: "#eef6ea", display: "flex", alignItems: "center", justifyContent: "center", color: "#7d9667", flexShrink: 0 }}>
                          <FiMail size={18} style={{ margin: "auto" }} />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <h4 style={{ fontSize: "clamp(10px, 2vw, 10.5px)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#8a9a80" }}>Email Support</h4>
                          <p style={{ fontSize: "clamp(12px, 2.5vw, 14px)", fontWeight: 600, color: "#22331b", marginTop: 2, overflowWrap: "anywhere" }}>support@mentalswasthya.com</p>
                        </div>
                      </div>

                      {/* Office Location */}
                      <div style={{ display: "flex", gap: 16, alignItems: "center", background: "#ffffff", padding: "clamp(12px, 4vw, 18px) clamp(14px, 4vw, 24px)", borderRadius: 20, border: "1px solid rgba(125,150,103,0.12)", boxShadow: "0 8px 25px rgba(80,105,67,0.02)" }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: "#eef6ea", display: "flex", alignItems: "center", justifyContent: "center", color: "#7d9667", flexShrink: 0 }}>
                          <FiMapPin size={18} style={{ margin: "auto" }} />
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <h4 style={{ fontSize: "clamp(10px, 2vw, 10.5px)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#8a9a80" }}>Office Location</h4>
                          <p style={{ fontSize: "clamp(12px, 2.5vw, 14px)", fontWeight: 600, color: "#22331b", marginTop: 2 }}>Mumbai, Maharashtra, India</p>
                        </div>
                      </div>

                    </div>
                  </div>
                </Reveal>

                {/* Right Column: Contact form */}
                <Reveal direction="right" delay={0.1}>
                  <div style={{ background: "#ffffff", padding: "clamp(20px, 6vw, 36px)", borderRadius: 28, border: "1px solid rgba(125,150,103,0.12)", boxShadow: "0 20px 50px rgba(80,105,67,0.04)" }} className="form-card">
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.3rem, 4vw, 1.8rem)", fontWeight: 600, color: "#1c3217", marginBottom: 8 }}>
                      Send us a Message
                    </h3>
                    <p style={{ fontSize: "clamp(11px, 2vw, 12.5px)", color: "#8a9a80", marginBottom: 28 }}>
                      Fill out the form below and we will get back to you within 24 hours.
                    </p>

                    <form onSubmit={handleContactSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                      
                      {/* Name Field */}
                      <div>
                        <label style={{ display: "block", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#8a9a80", marginBottom: 8 }} htmlFor="contact-name">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          className="lp-input"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. John Doe"
                          required
                          style={{
                            width: "100%", padding: "clamp(12px, 3vw, 14px) clamp(14px, 3vw, 18px)", borderRadius: 12,
                            border: "1px solid rgba(125,150,103,0.2)", outline: "none",
                            background: "#fbfdfa", transition: "all 0.25s",
                            fontFamily: "'DM Sans', sans-serif"
                          }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = "#7d9667"; e.currentTarget.style.background = "#ffffff"; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(125,150,103,0.2)"; e.currentTarget.style.background = "#fbfdfa"; }}
                        />
                      </div>

                      {/* Email Field */}
                      <div>
                        <label style={{ display: "block", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#8a9a80", marginBottom: 8 }} htmlFor="contact-email">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          autoComplete="email"
                          className="lp-input"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="e.g. john@example.com"
                          required
                          style={{
                            width: "100%", padding: "clamp(12px, 3vw, 14px) clamp(14px, 3vw, 18px)", borderRadius: 12,
                            border: "1px solid rgba(125,150,103,0.2)", outline: "none",
                            background: "#fbfdfa", transition: "all 0.25s",
                            fontFamily: "'DM Sans', sans-serif"
                          }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = "#7d9667"; e.currentTarget.style.background = "#ffffff"; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(125,150,103,0.2)"; e.currentTarget.style.background = "#fbfdfa"; }}
                        />
                      </div>

                      {/* Message Field */}
                      <div>
                        <label style={{ display: "block", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#8a9a80", marginBottom: 8 }} htmlFor="contact-message">
                          Your Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          className="lp-input"
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="Tell us what you need help with..."
                          required
                          rows={4}
                          style={{
                            width: "100%", padding: "clamp(12px, 3vw, 14px) clamp(14px, 3vw, 18px)", borderRadius: 12,
                            border: "1px solid rgba(125,150,103,0.2)", outline: "none",
                            background: "#fbfdfa", transition: "all 0.25s",
                            resize: "none", fontFamily: "'DM Sans', sans-serif"
                          }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = "#7d9667"; e.currentTarget.style.background = "#ffffff"; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(125,150,103,0.2)"; e.currentTarget.style.background = "#fbfdfa"; }}
                        />
                      </div>

                      {/* Submit button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        style={{
                          width: "100%", padding: "clamp(14px, 3vw, 16px) 0", borderRadius: 14,
                          background: "#7d9667", color: "#ffffff",
                          border: "none", cursor: "pointer", fontSize: "clamp(13px, 2.5vw, 13px)", minHeight: 48,
                          fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
                          boxShadow: "0 6px 20px rgba(125,150,103,0.18)",
                          transition: "all 0.25s", marginTop: 8
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#6f865c"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "#7d9667"; }}
                      >
                        {isSubmitting ? "Sending message..." : "Send Message"}
                      </button>

                    </form>
                  </div>
                </Reveal>

              </div>
            </div>
          </section>

      </main>

      {/* ══════════════════════════ FOOTER ══════════════════════════ */}
      <footer style={{ background: "#0a1208", padding: "60px 48px", borderTop: "1px solid rgba(168,200,150,0.12)" }} className="footer-container">
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 32, alignItems: "center" }} className="footer-layout">
          
          <div style={{ display: "flex", gap: 24 }} className="footer-links">
            <button onClick={() => navigate("/")} className="footer-link" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>Home</button>
            <button onClick={handleStart} className="footer-link" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>Programs</button>
            <button onClick={handleStart} className="footer-link" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>Resources</button>
            <button onClick={handleStart} className="footer-link" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>Community</button>
            <button onClick={handleStart} className="footer-link" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>Blog</button>
            <button onClick={() => scrollToSection("contact")} className="footer-link" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", fontSize: 12.5, fontWeight: 500, cursor: "pointer" }}>Contact</button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }} className="footer-right">
            <div style={{ display: "flex", gap: 14 }}>
              <button onClick={handleStart} className="footer-social" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }} title="Facebook" aria-label="Facebook"><FiFacebook size={16} /></button>
              <button onClick={handleStart} className="footer-social" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }} title="Twitter" aria-label="Twitter"><FiTwitter size={16} /></button>
              <button onClick={handleStart} className="footer-social" style={{ background: "none", border: "none", color: "rgba(168,200,150,0.45)", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }} title="Instagram" aria-label="Instagram"><FiInstagram size={16} /></button>
            </div>
            <p style={{ fontSize: 11, color: "rgba(168,200,150,0.3)", letterSpacing: "0.04em" }}>
              MentalSwasthya &copy; 2025. All Rights Reserved.
            </p>
          </div>

        </div>
      </footer>

      {/* Global CSS rules for scroll animations & responsive grids */}
      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        @keyframes blobDrift1 {
          0%,100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-40px, 20px) scale(1.06); }
        }
        @keyframes blobDrift2 {
          0%,100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(25px, -30px) scale(1.08); }
        }
        * { box-sizing: border-box; }

        /* Defaults */
        .lp-input { font-size: 13px; }
        .hero-dot { width: 16px; height: 24px; }
        .hero-slide-img { will-change: opacity; }
        .navbar-container {
          padding-top: calc(20px + env(safe-area-inset-top, 0px)) !important;
          padding-left: max(48px, env(safe-area-inset-left, 0px)) !important;
          padding-right: max(48px, env(safe-area-inset-right, 0px)) !important;
        }
        .mobile-menu-panel {
          max-height: calc(100vh - 72px);
          max-height: calc(100dvh - 72px - env(safe-area-inset-top, 0px));
          overflow-y: auto;
          overscroll-behavior: contain;
          padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px)) !important;
        }
        .mobile-menu-backdrop {
          position: fixed;
          inset: 0;
          top: 100%;
          height: 100vh;
          background: rgba(5, 12, 4, 0.55);
          z-index: 99;
        }
        .footer-link { padding: 10px 6px; min-height: 40px; }
        .footer-social { width: 40px; height: 40px; }
        .mobile-menu-btn {
          display: none !important;
        }
        .navbar-links {
          display: flex;
          gap: 28px;
        }

        .brand-logo-text, .header-cta-btn { white-space: nowrap; }
        /* Eight menu items: closer together on laptops, behind the menu button when they no longer fit */
        @media (max-width: 1460px) {
          .navbar-links { gap: 16px !important; }
          .navbar-links button { font-size: 11px !important; letter-spacing: 0.05em !important; }
        }
        @media (max-width: 1200px) {
          .navbar-links { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }

        @media (max-width: 1024px) {
          .main-container {
            padding: 30px 16px 0 !important;
          }
          .navbar-container {
            padding: calc(12px + env(safe-area-inset-top, 0px)) max(18px, env(safe-area-inset-right, 0px)) 12px max(18px, env(safe-area-inset-left, 0px)) !important;
          }
          .navbar-logo {
            width: 42px !important;
            height: 42px !important;
            border-radius: 10px !important;
          }
          .brand-logo-text span:first-child {
            font-size: 14px !important;
            letter-spacing: 0.08em !important;
          }
          .brand-logo-text span:last-child {
            font-size: 8px !important;
          }
          .navbar-links {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .header-cta-btn {
            display: none !important;
          }
          .section-card {
            padding: 28px 20px !important;
            border-radius: 24px !important;
            margin-bottom: 40px !important;
          }
          .promo-section {
            border-radius: 24px !important;
            margin-bottom: 40px !important;
          }
          .promo-banner-part {
            padding: 28px 20px !important;
          }
          .community-card {
            padding: 20px !important;
            border-radius: 20px !important;
          }
          .contact-section {
            padding: 56px 20px !important;
          }
          .footer-container {
            padding: 40px 20px calc(32px + env(safe-area-inset-bottom, 0px)) !important;
          }
          .hero-content {
            grid-template-columns: 1fr !important;
            text-align: center;
            padding: calc(112px + env(safe-area-inset-top, 0px)) 20px 88px !important;
            gap: 36px !important;
          }
          .hero-content > div:first-child {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-content > div:first-child p {
            max-width: 560px !important;
          }
          .stack-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .promo-top {
            text-align: center;
            justify-items: center;
            gap: 20px !important;
          }
          .promo-top > div:last-child {
            align-items: center;
          }
          .bottom-grid-stack {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
            margin-bottom: 40px !important;
          }
          .footer-layout {
            flex-direction: column !important;
            align-items: center !important;
            gap: 24px !important;
          }
          .footer-links {
            flex-wrap: wrap;
            justify-content: center;
          }
          .footer-right {
            align-items: center !important;
          }
          .article-stack {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .form-card {
            padding: 20px !important;
          }
        }

        @media (max-width: 768px) {
          .lp-input { font-size: 16px !important; }
          .tool-card { min-height: 0 !important; }
          .daily-plan { padding: 28px 22px !important; border-radius: 24px !important; margin-bottom: 40px !important; }
          .articles-card { padding: 26px 18px !important; border-radius: 24px !important; }
          .article-showcase { padding: 26px 20px !important; border-radius: 20px !important; }
          .community-card { padding: 32px 20px !important; border-radius: 28px !important; }
          .review-card { padding: 24px 20px !important; border-radius: 22px !important; }
          .review-quote { font-size: 1.05rem !important; padding-left: 16px !important; }
          #articles { margin-bottom: 40px !important; }
          #community { margin-bottom: 40px !important; }
          .contact-section { padding: 44px 16px !important; }
          .footer-links { gap: 4px 12px !important; }
        }

        @media (max-width: 600px) {
          .hero-content {
            padding: calc(104px + env(safe-area-inset-top, 0px)) 18px 80px !important;
            gap: 32px !important;
          }
          .hero-dot { width: 13px; }
          .promo-banner-part { padding: 26px 18px !important; }
          .brand-logo-text span:first-child {
            font-size: 13px !important;
            letter-spacing: 0.06em !important;
          }
          .brand-logo-text span:last-child {
            font-size: 8px !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .lp-marquee { overflow-x: auto !important; scrollbar-width: none; }
          .lp-marquee::-webkit-scrollbar { display: none; }
          .lp-marquee-track, .lp-blob { animation: none !important; }
          .hero-slide-img { transition: none !important; transform: none !important; }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
