"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import contactInfo from "@/app/contactInfo";
import {
  Code2,
  ArrowRight,
  Star,
  Mail,
  Smartphone,
  Layout,
  ShoppingCart,
  Settings,
  Database,
  CheckCircle,
  BarChart2,
  Loader2,
  Phone,
  MapPin,
  Zap,
  Globe,
  Shield,
  ChevronDown,
} from "lucide-react";
import { BookingModal } from "@/components/BookingModal";

const METRICS = [
  { label: "Projects Delivered", value: "80", suffix: "+" },
  { label: "Client Satisfaction", value: "98", suffix: "%" },
  { label: "Avg. Load Time", value: "0.8", suffix: "s" },
  { label: "Uptime Guaranteed", value: "99.9", suffix: "%" },
];

const SERVICES = [
  {
    icon: Layout,
    tag: "DESIGN",
    title: "Web Design & UI/UX",
    desc: "Stunning, conversion-optimized websites built with modern design principles. From landing pages to full brand experiences that captivate and convert.",
    points: ["Custom UI/UX Design", "Responsive & mobile-first", "Brand-aligned visual systems"],
    color: "#FF6B35",
  },
  {
    icon: Code2,
    tag: "DEVELOPMENT",
    title: "Full-Stack Web Development",
    desc: "Scalable, performant web applications built with cutting-edge tech stacks. React, Next.js, Node.js — we bring your vision to life with clean, maintainable code.",
    points: ["React / Next.js / Node.js", "REST & GraphQL APIs", "Cloud deployment & DevOps"],
    color: "#FFD23F",
  },
  {
    icon: ShoppingCart,
    tag: "ECOMMERCE",
    title: "E-Commerce Solutions",
    desc: "Feature-rich online stores that drive sales. Shopify, WooCommerce, or fully custom solutions with seamless payment integrations and inventory management.",
    points: ["Shopify & WooCommerce builds", "Payment gateway integration", "Inventory & order management"],
    color: "#06D6A0",
  },
  {
    icon: Settings,
    tag: "SYSTEMS",
    title: "Web Apps & Automation",
    desc: "Custom dashboards, SaaS platforms, CRMs, and workflow automation tools that streamline your operations and scale with your business.",
    points: ["Custom SaaS & dashboards", "CRM & workflow automation", "Third-party API integrations"],
    color: "#118AB2",
  },
  {
    icon: Smartphone,
    tag: "MOBILE",
    title: "Progressive Web Apps",
    desc: "App-like experiences in the browser. Fast, installable PWAs that work offline and feel native on any device — without the app store overhead.",
    points: ["Offline-capable PWAs", "Push notifications & sync", "App-store-ready packaging"],
    color: "#EF476F",
  },
  {
    icon: Database,
    tag: "MAINTENANCE",
    title: "Hosting & Ongoing Support",
    desc: "Managed hosting, security patches, performance monitoring, and priority support. Your digital infrastructure — always up, always fast.",
    points: ["99.9% uptime SLA", "Security & performance audits", "Priority bug fixes & updates"],
    color: "#9B5DE5",
  },
];

const RESULTS = [
  { client: "E-Commerce Retailer", platform: "Next.js", stat: "4.2x", label: "Conversion Rate Lift", period: "3 months", icon: "🛍️" },
  { client: "SaaS Startup", platform: "React + Node", stat: "0.6s", label: "Avg Page Load Time", period: "60 days", icon: "🚀" },
  { client: "Healthcare Portal", platform: "Custom Web App", stat: "10k+", label: "Daily Active Users", period: "6 months", icon: "🏥" },
  { client: "Local Services Co.", platform: "Shopify", stat: "3x", label: "Monthly Revenue", period: "4 months", icon: "📈" },
];

const TESTIMONIALS = [
  {
    name: "David Park",
    role: "Founder, NovaTech SaaS",
    avatar: "DP",
    text: `${contactInfo.companyNameShort} delivered our platform ahead of schedule with exceptional quality. The codebase is clean, well-documented, and has scaled effortlessly as we've grown.`,
    rating: 5,
    platform: "Full-Stack Dev",
  },
  {
    name: "Jennifer Wu",
    role: "CEO, Bloom Commerce",
    avatar: "JW",
    text: "Our Shopify store was completely transformed. Sales tripled within the first quarter. The attention to UX detail and site speed made all the difference.",
    rating: 5,
    platform: "E-Commerce",
  },
  {
    name: "Carlos Reyes",
    role: "COO, MedBridge Health",
    avatar: "CR",
    text: `We needed a complex patient portal built fast and securely. ${contactInfo.contactPerson.split(' ')[0]}'s team at ${contactInfo.companyNameShort} nailed every requirement and the ongoing support has been outstanding.`,
    rating: 5,
    platform: "Web App",
  },
];

const PRICING = [
  {
    name: "Starter Site",
    price: "1,499",
    desc: "A professional, high-performance website for businesses ready to establish a powerful online presence.",
    features: ["Up to 8 Pages", "Custom UI Design", "Mobile Responsive", "SEO Setup & Meta Tags", "Contact Form Integration", "30 Days Post-Launch Support"],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Growth Platform",
    price: "4,500",
    desc: "A full-featured web application or e-commerce platform built to convert visitors and scale with your business.",
    features: ["Full-Stack Web App / Store", "Custom CMS Integration", "Payment Gateway Setup", "Admin Dashboard", "API Integrations", "3 Months Priority Support"],
    cta: "Start Building",
    featured: true,
  },
  {
    name: "Enterprise Solution",
    price: "Custom",
    desc: "End-to-end digital transformation for established businesses needing complex, scalable systems.",
    features: ["Custom Architecture", "Microservices & Cloud Infra", "Team Onboarding & Docs", "SLA-Backed Uptime", "Dedicated Account Manager", "Ongoing Retainer Options"],
    cta: "Let's Talk",
    featured: false,
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const [activeService, setActiveService] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const targets = [80, 98, 0.8, 99.9];
    const durations = [1200, 1400, 900, 1600];
    targets.forEach((target, i) => {
      let start = 0;
      const step = target / (durations[i] / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= target) { start = target; clearInterval(timer); }
        setCounters((prev) => { const n = [...prev]; n[i] = parseFloat(start.toFixed(1)); return n; });
      }, 16);
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setIsSubmitted(true); }, 2000);
  };

  return (
    <div style={{ fontFamily: "'Syne', sans-serif", background: "#FAFAF8", color: "#0A0A0F", overflowX: "clip" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');
        
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #FF6B35; color: #FAFAF8; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #FAFAF8; }
        ::-webkit-scrollbar-thumb { background: #FF6B35; }

        html { scroll-behavior: smooth; }

        /* NAV */
        .nav-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 400; letter-spacing: 0.04em;
          color: rgba(10,10,15,0.45); text-decoration: none; transition: color 0.2s;
        }
        .nav-link:hover { color: #0A0A0F; }

        /* BUTTONS */
        .btn-primary {
          display: inline-flex; align-items: center; gap: 10px;
          background: #FF6B35; color: #FAFAF8;
          border: none; border-radius: 4px; padding: 14px 28px;
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          cursor: pointer; transition: all 0.25s; text-decoration: none;
        }
        .btn-primary:hover { background: #FF8C5E; transform: translateY(-1px); }

        .btn-outline {
          display: inline-flex; align-items: center; gap: 10px;
          background: transparent; color: rgba(10,10,15,0.7);
          border: 1px solid rgba(10,10,15,0.15); border-radius: 4px; padding: 14px 28px;
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600;
          letter-spacing: 0.06em; cursor: pointer; transition: all 0.25s; text-decoration: none;
        }
        .btn-outline:hover { border-color: rgba(255,107,53,0.5); color: #FF6B35; }

        /* HERO */
        .hero-eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px; font-weight: 400; letter-spacing: 0.18em; text-transform: uppercase;
          color: #FF6B35; margin-bottom: 32px;
          display: flex; align-items: center; gap: 12px;
        }
        .hero-eyebrow::before { content: ''; display: block; width: 32px; height: 1px; background: #FF6B35; }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(52px, 7vw, 108px);
          font-weight: 800; line-height: 0.92; letter-spacing: -0.04em;
          color: #0A0A0F; margin-bottom: 36px;
        }
        .hero-title em { font-style: normal; color: #FF6B35; }
        .hero-title .stroke {
          -webkit-text-stroke: 1px rgba(10,10,15,0.2);
          color: transparent;
        }

        .hero-body {
          font-family: 'DM Sans', sans-serif;
          font-size: 16px; font-weight: 300; line-height: 1.85;
          color: rgba(10,10,15,0.5); max-width: 420px;
        }

        /* SECTION LABELS */
        .eyebrow {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px; font-weight: 400; letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(10,10,15,0.3); margin-bottom: 20px;
          display: flex; align-items: center; gap: 14px;
        }
        .eyebrow::after { content: ''; flex: 0 0 24px; height: 1px; background: rgba(10,10,15,0.2); }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 4.5vw, 64px);
          font-weight: 800; line-height: 0.96; letter-spacing: -0.03em;
          color: #0A0A0F;
        }
        .section-title em { font-style: normal; color: #FF6B35; }

        /* METRIC STRIP */
        .metric-item {
          padding: 40px 0;
          border-right: 1px solid rgba(10,10,15,0.06);
          flex: 1;
        }
        .metric-item:last-child { border-right: none; }
        .metric-num {
          font-family: 'Syne', sans-serif;
          font-size: clamp(44px, 5vw, 72px);
          font-weight: 800; letter-spacing: -0.04em;
          color: #0A0A0F; line-height: 1;
        }
        .metric-num .unit { color: #FF6B35; }
        .metric-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px; font-weight: 300; letter-spacing: 0.1em;
          color: rgba(10,10,15,0.35); margin-top: 10px; text-transform: uppercase;
        }

        /* SERVICE CARDS */
        .service-card {
          border-top: 1px solid rgba(10,10,15,0.08);
          padding: 36px 0; cursor: pointer;
          transition: padding 0.3s ease;
          display: grid;
          grid-template-columns: 60px 1fr auto;
          gap: 28px; align-items: start;
        }
        .service-card:last-child { border-bottom: 1px solid rgba(10,10,15,0.08); }
        .service-card:hover { padding-left: 12px; }

        .service-num {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px; font-weight: 400;
          color: rgba(10,10,15,0.25); letter-spacing: 0.08em;
          padding-top: 4px;
        }
        .service-name {
          font-family: 'Syne', sans-serif;
          font-size: clamp(20px, 2.5vw, 28px); font-weight: 700;
          color: #0A0A0F; line-height: 1.1;
          transition: color 0.2s;
        }
        .service-card:hover .service-name { color: #FF6B35; }
        .service-desc-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 300; line-height: 1.75;
          color: rgba(10,10,15,0.45); margin-top: 10px;
          max-width: 580px;
        }
        .service-tag-pill {
          font-family: 'DM Sans', sans-serif;
          font-size: 10px; font-weight: 500; letter-spacing: 0.1em;
          text-transform: uppercase; padding: 6px 14px;
          border: 1px solid rgba(10,10,15,0.1); border-radius: 100px;
          color: rgba(10,10,15,0.4); white-space: nowrap;
          transition: all 0.2s;
        }
        .service-card:hover .service-tag-pill {
          border-color: rgba(255,107,53,0.3); color: #FF6B35;
        }

        /* RESULT CARDS */
        .result-card {
          background: rgba(10,10,15,0.02);
          border: 1px solid rgba(10,10,15,0.07);
          border-radius: 2px; padding: 36px 30px;
          transition: all 0.3s;
          position: relative; overflow: hidden;
        }
        .result-card::before {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 100%; height: 2px;
          background: linear-gradient(90deg, #FF6B35, transparent);
          opacity: 0; transition: opacity 0.3s;
        }
        .result-card:hover::before { opacity: 1; }
        .result-card:hover { border-color: rgba(10,10,15,0.14); }
        .result-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 56px; font-weight: 800; line-height: 1;
          color: #0A0A0F; letter-spacing: -0.04em;
        }
        .result-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 500; color: rgba(10,10,15,0.7);
          margin-top: 10px;
        }
        .result-meta {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px; font-weight: 300; color: rgba(10,10,15,0.3);
          margin-top: 6px; letter-spacing: 0.04em;
        }

        /* PRICING */
        .pricing-card {
          border: 1px solid rgba(10,10,15,0.08);
          border-radius: 2px; padding: 48px 36px;
          transition: all 0.3s; background: rgba(10,10,15,0.02);
          display: flex; flex-direction: column;
        }
        .pricing-card.featured {
          background: #FF6B35; border-color: #FF6B35;
        }
        .pricing-card:not(.featured):hover { border-color: rgba(255,107,53,0.3); }
        .pricing-name {
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(10,10,15,0.5); margin-bottom: 24px;
        }
        .pricing-card.featured .pricing-name { color: rgba(250,250,248,0.7); }
        .pricing-price {
          font-family: 'Syne', sans-serif;
          font-size: 58px; font-weight: 800; letter-spacing: -0.04em;
          color: #0A0A0F; line-height: 1;
        }
        .pricing-card.featured .pricing-price { color: #FAFAF8; }
        .pricing-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 300; line-height: 1.7;
          color: rgba(10,10,15,0.45); margin: 20px 0 32px;
        }
        .pricing-card.featured .pricing-desc { color: rgba(250,250,248,0.6); }
        .pricing-feat {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; color: rgba(10,10,15,0.6);
          display: flex; align-items: center; gap: 10px; padding: 9px 0;
          border-bottom: 1px solid rgba(10,10,15,0.05);
        }
        .pricing-card.featured .pricing-feat {
          color: rgba(250,250,248,0.75); border-bottom-color: rgba(250,250,248,0.1);
        }
        .pricing-feat:last-of-type { border-bottom: none; }

        /* TESTIMONIALS */
        .testi-card {
          background: rgba(10,10,15,0.02);
          border: 1px solid rgba(10,10,15,0.07);
          border-radius: 2px; padding: 36px;
          transition: border-color 0.3s;
        }
        .testi-card:hover { border-color: rgba(10,10,15,0.14); }
        .testi-quote {
          font-family: 'DM Sans', sans-serif;
          font-size: 15px; font-weight: 300; line-height: 1.85;
          color: rgba(10,10,15,0.6); font-style: italic;
          margin-bottom: 28px;
        }
        .testi-name {
          font-family: 'Syne', sans-serif;
          font-size: 14px; font-weight: 700; color: #0A0A0F;
        }
        .testi-role {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px; color: rgba(10,10,15,0.35); margin-top: 3px;
        }
        .avatar {
          width: 44px; height: 44px; border-radius: 50%;
          background: rgba(255,107,53,0.15);
          border: 1px solid rgba(255,107,53,0.3);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 800;
          color: #FF6B35; flex-shrink: 0;
        }

        /* CONTACT */
        .contact-input {
          width: 100%; background: rgba(10,10,15,0.03);
          border: 1px solid rgba(10,10,15,0.1);
          border-radius: 2px; padding: 16px 18px;
          font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 300;
          color: #0A0A0F; outline: none; transition: all 0.2s;
        }
        .contact-input::placeholder { color: rgba(10,10,15,0.2); }
        .contact-input:focus { border-color: #FF6B35; background: rgba(255,107,53,0.03); }
        .contact-label {
          display: block; font-family: 'DM Sans', sans-serif;
          font-size: 10px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(10,10,15,0.35); margin-bottom: 9px;
        }

        /* PROCESS */
        .process-row {
          display: grid; grid-template-columns: 48px 1fr;
          gap: 24px; padding: 36px 0;
          border-bottom: 1px solid rgba(10,10,15,0.06);
          transition: padding 0.2s;
        }
        .process-row:hover { padding-left: 8px; }
        .process-n {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px; letter-spacing: 0.06em;
          color: rgba(255,107,53,0.7); padding-top: 6px;
        }
        .process-t {
          font-family: 'Syne', sans-serif;
          font-size: 22px; font-weight: 700; color: #0A0A0F; margin-bottom: 10px;
        }
        .process-d {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px; font-weight: 300; line-height: 1.7;
          color: rgba(10,10,15,0.45);
        }

        /* NOISE OVERLAY */
        .noise {
          position: fixed; inset: 0; pointer-events: none; z-index: 999; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }

        /* FOOTER */
        .footer-link {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px; font-weight: 300;
          color: rgba(10,10,15,0.3); text-decoration: none; transition: color 0.2s;
        }
        .footer-link:hover { color: #FF6B35; }

        /* DIVIDER */
        .divider { height: 1px; background: rgba(10,10,15,0.06); }

        @keyframes float-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: float-up 0.8s ease forwards; }

        @keyframes spin-slow { to { transform: rotate(360deg); } }
        .spin { animation: spin-slow 20s linear infinite; }

        @media (max-width: 768px) {
          .hero-title { font-size: 48px; }
          .section-title { font-size: 36px; }
          .two-col { grid-template-columns: 1fr !important; gap: 48px !important; }
          .three-col { grid-template-columns: 1fr !important; }
          .four-col { grid-template-columns: 1fr 1fr !important; }
          .metrics-strip { flex-direction: column !important; }
          .metric-item { border-right: none !important; border-bottom: 1px solid rgba(10,10,15,0.06); }
          .service-card { grid-template-columns: 48px 1fr; }
          .service-tag-pill { display: none; }
          .nav-desktop { display: none !important; }
        }
      `}</style>

      {/* NOISE */}
      <div className="noise" />

      {/* HEADER */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: isScrolled ? "rgba(250,250,248,0.92)" : "transparent",
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        borderBottom: isScrolled ? "1px solid rgba(10,10,15,0.06)" : "none",
        transition: "all 0.3s",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
            <Image
              src="/logo.png"
              alt="Altora Stack Logo"
              width={28}
              height={28}
              style={{ objectFit: "contain" }}
              className="h-12 w-auto rounded-2xl"

            />
          </Link>
          <nav className="nav-desktop" style={{ display: "flex", gap: 36, alignItems: "center" }}>
            {["Services", "Work", "Pricing", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
          </nav>
          <button onClick={() => setIsBookingOpen(true)} className="btn-primary" style={{ padding: "11px 22px", fontSize: 12, cursor: "pointer" }}>
            Book a Call
          </button>
        </div>
      </header>
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />

      {/* HERO */}
      <section ref={heroRef} style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 32px 80px", position: "relative", overflow: "hidden" }}>
        {/* Background elements */}
        <div style={{ position: "absolute", top: "15%", right: "8%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,53,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "5%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,53,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

        {/* Grid lines */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(10,10,15,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(10,10,15,0.02) 1px, transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="two-col">
          <div>
            <div className="hero-eyebrow">Web Solutions · {contactInfo.address.split(',')[1].trim()}, {contactInfo.address.split(',')[2].split(' ')[1]}</div>
            <h1 className="hero-title">
              We Build<br />
              <em>Digital</em><br />
              <span className="stroke">Products</span><br />
              That Win.
            </h1>
            <p className="hero-body" style={{ marginBottom: 48 }}>
              {contactInfo.description}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#contact" className="btn-primary">Start a Project <ArrowRight size={14} /></a>
              <a href="#work" className="btn-outline">View Our Work</a>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 40 }}>
              {["React", "Next.js", "Node.js", "Shopify", "PostgreSQL", "AWS"].map((p) => (
                <span key={p} style={{ fontFamily: "DM Sans", fontSize: 11, fontWeight: 400, letterSpacing: "0.08em", color: "rgba(10,10,15,0.3)", border: "1px solid rgba(10,10,15,0.1)", borderRadius: "2px", padding: "5px 12px" }}>{p}</span>
              ))}
            </div>
          </div>

          <div>
            {/* Terminal-style card */}
            <div style={{ background: "rgba(10,10,15,0.03)", border: "1px solid rgba(10,10,15,0.08)", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ background: "rgba(10,10,15,0.04)", padding: "12px 18px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(10,10,15,0.06)" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF6B35", opacity: 0.8 }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(10,10,15,0.15)" }} />
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "rgba(10,10,15,0.15)" }} />
                <span style={{ fontFamily: "DM Sans", fontSize: 11, color: "rgba(10,10,15,0.25)", marginLeft: 8, letterSpacing: "0.08em" }}>{contactInfo.companyNameShort.toLowerCase()}.dev ~ status</span>
              </div>
              <div style={{ padding: "28px" }}>
                {[
                  { k: "agency", v: contactInfo.companyName },
                  { k: "location", v: `${contactInfo.address.split(',')[1].trim()}, ${contactInfo.address.split(',')[2].split(' ')[1]}` },
                  { k: "speciality", v: "Full-Stack Web Solutions" },
                  { k: "status", v: "● Accepting projects", accent: true },
                  { k: "founded", v: "2020" },
                  { k: "projects", v: "80+ shipped" },
                ].map(({ k, v, accent }) => (
                  <div key={k} style={{ display: "flex", gap: 16, padding: "7px 0", borderBottom: "1px solid rgba(10,10,15,0.04)", alignItems: "baseline" }}>
                    <span style={{ fontFamily: "DM Sans", fontSize: 12, color: "rgba(10,10,15,0.25)", minWidth: 100, letterSpacing: "0.04em" }}>{k}</span>
                    <span style={{ fontFamily: "DM Sans", fontSize: 13, color: accent ? "#FF6B35" : "rgba(10,10,15,0.7)", letterSpacing: "0.02em" }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", border: "1px solid rgba(255,107,53,0.15)", borderRadius: "2px", background: "rgba(255,107,53,0.04)" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF6B35", boxShadow: "0 0 12px rgba(255,107,53,0.6)", flexShrink: 0 }} />
              <span style={{ fontFamily: "DM Sans", fontSize: 13, fontWeight: 300, color: "rgba(10,10,15,0.5)" }}>
                Currently accepting new clients — <strong style={{ color: "#0A0A0F", fontWeight: 500 }}>limited spots available</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "DM Sans", fontSize: 10, letterSpacing: "0.18em", color: "rgba(10,10,15,0.2)", textTransform: "uppercase" }}>Scroll</span>
          <ChevronDown size={14} color="rgba(10,10,15,0.2)" />
        </div>
      </section>

      {/* METRICS STRIP */}
      <div style={{ borderTop: "1px solid rgba(10,10,15,0.06)", borderBottom: "1px solid rgba(10,10,15,0.06)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", display: "flex" }} className="metrics-strip">
          {METRICS.map((m, i) => (
            <div key={i} className="metric-item" style={{ padding: "44px 48px" }}>
              <div className="metric-num">{counters[i]}<span className="unit">{m.suffix}</span></div>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "center" }} className="two-col">
          <div>
            <div className="eyebrow">About {contactInfo.companyName}</div>
            <h2 className="section-title" style={{ marginBottom: 32 }}>
              More Than Developers.<br />
              <em>Growth Partners.</em>
            </h2>
            <p style={{ fontFamily: "DM Sans", fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: "rgba(10,10,15,0.55)", marginBottom: 20 }}>
              {contactInfo.companyName} is a {contactInfo.businessEntityType.toLowerCase()} web solutions agency based in {contactInfo.address.split(',')[1].trim()}, {contactInfo.address.split(',')[2].split(' ')[1]}. Founded by {contactInfo.contactPerson}, we specialize in building high-performance, scalable digital products for startups, SMBs, and growing enterprises across the US and beyond.
            </p>
            <p style={{ fontFamily: "DM Sans", fontSize: 15, fontWeight: 300, lineHeight: 1.9, color: "rgba(10,10,15,0.55)", marginBottom: 44 }}>
              We combine technical excellence with strategic thinking — because writing clean code isn't enough. Your web presence needs to drive real business outcomes, and we build with that in mind from day one.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {["Custom Web Development", "E-Commerce Platforms", "SaaS Applications", "Performance Optimization", "Cloud Architecture", "Ongoing Maintenance"].map((skill) => (
                <div key={skill} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "DM Sans", fontSize: 13, fontWeight: 300, color: "rgba(10,10,15,0.6)" }}>
                  <div style={{ width: 16, height: 16, borderRadius: "2px", background: "rgba(255,107,53,0.15)", border: "1px solid rgba(255,107,53,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <div style={{ width: 6, height: 6, background: "#FF6B35", borderRadius: "1px" }} />
                  </div>
                  {skill}
                </div>
              ))}
            </div>
            <div style={{ marginTop: 44 }}>
              <a href="#contact" className="btn-primary">Start a Conversation <ArrowRight size={14} /></a>
            </div>
          </div>

          {/* Visual side */}
          <div>
            <div style={{ background: "rgba(10,10,15,0.02)", border: "1px solid rgba(10,10,15,0.08)", borderRadius: "2px", padding: "48px", position: "relative", overflow: "hidden" }}>
              {/* Decorative */}
              <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%", border: "1px solid rgba(255,107,53,0.1)" }} />
              <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", border: "1px solid rgba(255,107,53,0.08)" }} />

              {/* Code block */}
              <div style={{ fontFamily: "monospace", fontSize: 13, lineHeight: 1.9, marginBottom: 36 }}>
                {[
                  { t: `// ${contactInfo.companyName}`, c: "rgba(255,107,53,0.7)" },
                  { t: "const agency = {", c: "rgba(10,10,15,0.5)" },
                  { t: `  name: "${contactInfo.companyName}",`, c: "rgba(10,10,15,0.35)" },
                  { t: `  stack: ["React", "Next.js", "AWS"],`, c: "rgba(10,10,15,0.35)" },
                  { t: `  mission: "Build & scale",`, c: "rgba(10,10,15,0.35)" },
                  { t: `  delivery: "On time, every time"`, c: "rgba(10,10,15,0.35)" },
                  { t: "};", c: "rgba(10,10,15,0.5)" },
                ].map((line, i) => (
                  <div key={i} style={{ color: line.c }}>{line.t}</div>
                ))}
              </div>

              {/* Stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, background: "rgba(10,10,15,0.06)" }}>
                {[{ v: "5+", l: "Years" }, { v: "80+", l: "Projects" }, { v: "TX", l: "Based" }].map(({ v, l }) => (
                  <div key={l} style={{ background: "#FAFAF8", padding: "20px", textAlign: "center" }}>
                    <div style={{ fontFamily: "Syne", fontSize: 26, fontWeight: 800, color: "#FF6B35" }}>{v}</div>
                    <div style={{ fontFamily: "DM Sans", fontSize: 10, color: "rgba(10,10,15,0.3)", marginTop: 4, letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* SERVICES */}
      <section id="services" style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80, marginBottom: 64 }} className="two-col">
            <div>
              <div className="eyebrow">Services</div>
              <h2 className="section-title">What We<br /><em>Build</em></h2>
            </div>
            <p style={{ fontFamily: "DM Sans", fontSize: 16, fontWeight: 300, lineHeight: 1.85, color: "rgba(10,10,15,0.45)", alignSelf: "end", paddingBottom: 8 }}>
              From first pixel to final deployment, we handle every layer of your web presence — beautifully designed, engineered to perform.
            </p>
          </div>

          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="service-card" onMouseEnter={() => setActiveService(i)} onMouseLeave={() => setActiveService(null)}>
                <div className="service-num">0{i + 1}</div>
                <div>
                  <div className="service-name">{s.title}</div>
                  <div className="service-desc-text" style={{ maxHeight: activeService === i ? "200px" : "0", overflow: "hidden", transition: "max-height 0.4s ease", opacity: activeService === i ? 1 : 0 }}>
                    {s.desc}
                    <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
                      {s.points.map((pt) => (
                        <span key={pt} style={{ fontFamily: "DM Sans", fontSize: 11, color: "rgba(10,10,15,0.35)", letterSpacing: "0.06em" }}>— {pt}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="service-tag-pill">{s.tag}</div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="divider" />

      {/* RESULTS */}
      <section id="work" style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ marginBottom: 64 }}>
            <div className="eyebrow">Proven Results</div>
            <h2 className="section-title">Numbers<br /><em>Don't Lie.</em></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "rgba(10,10,15,0.06)" }} className="four-col">
            {RESULTS.map((r, i) => (
              <div key={i} className="result-card" style={{ background: "#FAFAF8" }}>
                <div style={{ fontSize: 28, marginBottom: 20 }}>{r.icon}</div>
                <div className="result-stat-num">{r.stat}</div>
                <div className="result-label">{r.label}</div>
                <div className="result-meta">{r.client} · {r.period}</div>
                <div style={{ marginTop: 20, fontFamily: "DM Sans", fontSize: 10, letterSpacing: "0.12em", color: "rgba(10,10,15,0.2)", textTransform: "uppercase" }}>{r.platform}</div>
              </div>
            ))}
          </div>

          {/* Process */}
          <div style={{ marginTop: 100, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "start" }} className="two-col">
            <div style={{ position: "sticky", top: 120 }}>
              <div className="eyebrow">Our Process</div>
              <h2 className="section-title" style={{ fontSize: 48 }}>Built for<br /><em>Results.</em></h2>
              <p style={{ fontFamily: "DM Sans", fontSize: 15, fontWeight: 300, color: "rgba(10,10,15,0.45)", lineHeight: 1.8, marginTop: 20 }}>
                Every project follows a proven framework that ensures on-time delivery, clear communication, and outcomes that exceed expectations.
              </p>
            </div>
            <div>
              {[
                { n: "01", t: "Discovery & Scope", d: "We learn your business, goals, and technical requirements. You receive a detailed proposal with timeline and fixed pricing." },
                { n: "02", t: "Design & Architecture", d: "UI/UX wireframes and system architecture reviewed and approved before a single line of production code is written." },
                { n: "03", t: "Build & Test", d: "Iterative development with regular check-ins. Comprehensive QA testing across devices, browsers, and edge cases." },
                { n: "04", t: "Launch & Support", d: "Smooth deployment, knowledge transfer, and ongoing support to ensure your product performs at its best." },
              ].map((step, i) => (
                <div key={i} className="process-row">
                  <div className="process-n">{step.n}</div>
                  <div>
                    <div className="process-t">{step.t}</div>
                    <div className="process-d">{step.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* PRICING */}
      <section id="pricing" style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div className="eyebrow" style={{ justifyContent: "center" }}>Pricing</div>
            <h2 className="section-title">Clear, Honest<br /><em>Investment.</em></h2>
            <p style={{ fontFamily: "DM Sans", fontSize: 16, fontWeight: 300, color: "rgba(10,10,15,0.4)", lineHeight: 1.8, maxWidth: 480, margin: "20px auto 0" }}>
              No hidden fees. Transparent pricing aligned with scope and value delivered.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: "rgba(10,10,15,0.06)" }} className="three-col">
            {PRICING.map((p, i) => (
              <div key={i} className={`pricing-card ${p.featured ? "featured" : ""}`}>
                {p.featured && (
                  <div style={{ fontFamily: "Syne", fontSize: 10, fontWeight: 800, letterSpacing: "0.15em", color: "rgba(250,250,248,0.6)", textTransform: "uppercase", marginBottom: 24 }}>★ Most Popular</div>
                )}
                <div className="pricing-name">{p.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 8 }}>
                  {p.price !== "Custom" && <span style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 700, color: p.featured ? "rgba(250,250,248,0.5)" : "rgba(10,10,15,0.3)" }}>$</span>}
                  <div className="pricing-price">{p.price}</div>
                  {p.price !== "Custom" && <span style={{ fontFamily: "DM Sans", fontSize: 13, color: p.featured ? "rgba(250,250,248,0.5)" : "rgba(10,10,15,0.3)" }}>/project</span>}
                </div>
                <div className="pricing-desc">{p.desc}</div>
                <div style={{ height: 1, background: p.featured ? "rgba(250,250,248,0.12)" : "rgba(10,10,15,0.06)", marginBottom: 28 }} />
                <div style={{ flex: 1, marginBottom: 36 }}>
                  {p.features.map((feat, idx) => (
                    <div key={idx} className="pricing-feat">
                      <div style={{ width: 14, height: 14, background: p.featured ? "rgba(250,250,248,0.1)" : "rgba(255,107,53,0.15)", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <div style={{ width: 5, height: 5, background: p.featured ? "#FAFAF8" : "#FF6B35", borderRadius: "1px" }} />
                      </div>
                      {feat}
                    </div>
                  ))}
                </div>
                <a href="#contact" className={p.featured ? "btn-outline" : "btn-primary"} style={{ justifyContent: "center", background: p.featured ? "rgba(250,250,248,0.15)" : undefined, borderColor: p.featured ? "rgba(250,250,248,0.25)" : undefined, color: p.featured ? "#FAFAF8" : undefined }}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* TESTIMONIALS */}
      <section id="testimonials" style={{ padding: "120px 32px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 20 }}>
            <div>
              <div className="eyebrow">Client Feedback</div>
              <h2 className="section-title">Trusted by<br /><em>Builders.</em></h2>
            </div>
            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="#FF6B35" color="#FF6B35" />)}
              <span style={{ fontFamily: "DM Sans", fontSize: 13, color: "rgba(10,10,15,0.35)", marginLeft: 10 }}>5.0 average</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, background: "rgba(10,10,15,0.06)" }} className="three-col">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testi-card" style={{ background: "#FAFAF8" }}>
                <div style={{ display: "flex", gap: 3, marginBottom: 24 }}>
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={12} fill="#FF6B35" color="#FF6B35" />)}
                </div>
                <p className="testi-quote">"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 14, borderTop: "1px solid rgba(10,10,15,0.06)", paddingTop: 20 }}>
                  <div className="avatar">{t.avatar}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                  <div style={{ marginLeft: "auto", fontFamily: "DM Sans", fontSize: 10, color: "rgba(10,10,15,0.25)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{t.platform}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "0 32px 100px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ background: "#FF6B35", borderRadius: "2px", padding: "80px 72px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 40, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(0,0,0,0.06)" }} />
            <div style={{ position: "absolute", bottom: -60, left: "40%", width: 200, height: 200, borderRadius: "50%", background: "rgba(0,0,0,0.04)" }} />
            <div>
              <div style={{ fontFamily: "DM Sans", fontSize: 11, fontWeight: 400, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(250,250,248,0.5)", marginBottom: 16 }}>Ready to Build?</div>
              <h2 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "-0.03em", color: "#FAFAF8", lineHeight: 1.04, margin: 0 }}>
                Let's Turn Your Vision<br />Into a Live Product.
              </h2>
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button onClick={() => setIsBookingOpen(true)} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#FAFAF8", color: "#0A0A0F", border: "none", borderRadius: "4px", padding: "16px 32px", fontFamily: "Syne", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer" }}>
                Book Discovery Call <ArrowRight size={14} />
              </button>
              <a href={`mailto:${contactInfo.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "transparent", color: "#FAFAF8", border: "1px solid rgba(250,250,248,0.25)", borderRadius: "4px", padding: "16px 32px", fontFamily: "Syne", fontSize: 13, fontWeight: 600, cursor: "pointer", textDecoration: "none" }}>
                Send an Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "0 32px 120px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 100 }} className="two-col">
          <div>
            <div className="eyebrow">Contact</div>
            <h2 className="section-title" style={{ fontSize: 48, marginBottom: 28 }}>Get In<br /><em>Touch.</em></h2>
            <p style={{ fontFamily: "DM Sans", fontSize: 15, fontWeight: 300, color: "rgba(10,10,15,0.45)", lineHeight: 1.85, marginBottom: 40 }}>
              Whether you need a sleek marketing site, a complex web application, or an e-commerce platform that converts — we're ready to build it right.
            </p>

            {/* Quote */}
            <div style={{ borderLeft: "2px solid #FF6B35", paddingLeft: 24, marginBottom: 48 }}>
              <p style={{ fontFamily: "DM Sans", fontSize: 14, fontStyle: "italic", color: "rgba(10,10,15,0.5)", lineHeight: 1.75, marginBottom: 10 }}>
                "Good software is built once and works forever. That's our standard."
              </p>
              <p style={{ fontFamily: "DM Sans", fontSize: 12, color: "rgba(10,10,15,0.25)", letterSpacing: "0.04em" }}>— {contactInfo.contactPerson}, {contactInfo.contactPersonRole}, {contactInfo.companyName}</p>
            </div>

            {/* Contact info */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 48 }}>
              {[
                { icon: Mail, text: contactInfo.email, href: `mailto:${contactInfo.email}` },
                { icon: Phone, text: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}` },
                { icon: MapPin, text: contactInfo.address, href: undefined },
              ].map(({ icon: Icon, text, href }) => (
                <div key={text} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "2px", background: "rgba(255,107,53,0.08)", border: "1px solid rgba(255,107,53,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={15} color="#FF6B35" />
                  </div>
                  {href ? (
                    <a href={href} style={{ fontFamily: "DM Sans", fontSize: 14, fontWeight: 300, color: "rgba(10,10,15,0.5)", lineHeight: 1.5, textDecoration: "none", paddingTop: 8 }}>{text}</a>
                  ) : (
                    <span style={{ fontFamily: "DM Sans", fontSize: 14, fontWeight: 300, color: "rgba(10,10,15,0.5)", lineHeight: 1.5, paddingTop: 8 }}>{text}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Next steps */}
            <div>
              <div style={{ fontFamily: "DM Sans", fontSize: 10, letterSpacing: "0.18em", color: "rgba(10,10,15,0.25)", textTransform: "uppercase", marginBottom: 20 }}>What Happens Next</div>
              {[
                { t: "Review", d: "We review your message within 24 hours." },
                { t: "Discovery Call", d: "We schedule a free 30-min project scoping call." },
                { t: "Proposal", d: "You receive a detailed proposal with pricing and timeline." },
              ].map((item, idx) => (
                <div key={idx} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 16 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "2px", background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    <span style={{ fontFamily: "Syne", fontSize: 9, fontWeight: 800, color: "#FF6B35" }}>{idx + 1}</span>
                  </div>
                  <div>
                    <span style={{ fontFamily: "DM Sans", fontSize: 13, fontWeight: 500, color: "rgba(10,10,15,0.7)" }}>{item.t}: </span>
                    <span style={{ fontFamily: "DM Sans", fontSize: 13, fontWeight: 300, color: "rgba(10,10,15,0.35)" }}>{item.d}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "rgba(10,10,15,0.02)", border: "1px solid rgba(10,10,15,0.07)", borderRadius: "2px", padding: "48px" }}>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ marginBottom: 8 }}>
                  <h3 style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 24, color: "#0A0A0F", marginBottom: 8 }}>Start Your Project</h3>
                  <p style={{ fontFamily: "DM Sans", fontSize: 13, fontWeight: 300, color: "rgba(10,10,15,0.35)" }}>Tell us about your project and we'll be in touch shortly.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div><label className="contact-label">First Name</label><input type="text" required className="contact-input" placeholder="Jane" /></div>
                  <div><label className="contact-label">Last Name</label><input type="text" required className="contact-input" placeholder="Smith" /></div>
                </div>
                <div><label className="contact-label">Email</label><input type="email" required className="contact-input" placeholder="jane@company.com" /></div>
                <div>
                  <label className="contact-label">Project Type</label>
                  <select required className="contact-input" style={{ appearance: "none", cursor: "pointer" }}>
                    <option value="">Select a service...</option>
                    {["Web Design & UI/UX", "Full-Stack Development", "E-Commerce Store", "Web Application", "Progressive Web App", "Hosting & Support"].map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="contact-label">Tell Us About Your Project</label>
                  <textarea required className="contact-input" style={{ height: 120, resize: "none" }} placeholder="Describe what you need built, your timeline, and any relevant details..." />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ justifyContent: "center" }}>
                  {isSubmitting ? <><Loader2 size={16} style={{ animation: "spin-slow 1s linear infinite" }} />Sending...</> : <>Send Message <ArrowRight size={14} /></>}
                </button>
              </form>
            ) : (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div style={{ width: 64, height: 64, background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.3)", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                  <CheckCircle size={30} color="#FF6B35" />
                </div>
                <h3 style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, color: "#0A0A0F", marginBottom: 12 }}>Message Sent!</h3>
                <p style={{ fontFamily: "DM Sans", fontSize: 14, fontWeight: 300, color: "rgba(10,10,15,0.45)", lineHeight: 1.75, maxWidth: 280, margin: "0 auto 28px" }}>
                  We've received your message and will respond within 24 hours.
                </p>
                <button onClick={() => setIsSubmitted(false)} style={{ background: "transparent", border: "none", color: "#FF6B35", fontFamily: "Syne", fontWeight: 700, cursor: "pointer", fontSize: 13, letterSpacing: "0.06em", textDecoration: "underline" }}>
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <div className="divider" />
      <footer style={{ padding: "60px 32px 40px", background: "#F4F4F0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 48, paddingBottom: 48, borderBottom: "1px solid rgba(10,10,15,0.06)" }} className="four-col">
            <div>
              <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <Image
                  src="/logo.png"
                  alt="Altora Stack Logo"
                  width={28}
                  height={28}
                  style={{ objectFit: "contain" }}
                  className="h-12 w-auto rounded-2xl"

                />
              </Link>
              <p style={{ fontFamily: "DM Sans", fontSize: 13, fontWeight: 300, color: "rgba(10,10,15,0.3)", lineHeight: 1.7, maxWidth: 220 }}>
                High-performance web solutions built for scale and conversion.
              </p>
            </div>
            <div>
              <h4 style={{ fontFamily: "Syne", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(10,10,15,0.5)", marginBottom: 20 }}>Contact Person</h4>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne", fontWeight: 800, fontSize: 11, color: "#FF6B35" }}>{contactInfo.contactPerson.split(' ').map(n => n[0]).join('')}</div>
                <div>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 13, color: "rgba(10,10,15,0.7)" }}>{contactInfo.contactPerson}</div>
                  <div style={{ fontFamily: "DM Sans", fontSize: 11, color: "rgba(10,10,15,0.3)", marginTop: 2 }}>{contactInfo.contactPersonRole}</div>
                </div>
              </div>
            </div>
            <div>
              <h4 style={{ fontFamily: "Syne", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(10,10,15,0.5)", marginBottom: 20 }}>Get In Touch</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <a href={`mailto:${contactInfo.email}`} className="footer-link" style={{ display: "flex", alignItems: "center", gap: 8 }}><Mail size={13} />{contactInfo.email}</a>
                <a href={`tel:${contactInfo.phone.replace(/[^0-9+]/g, '')}`} className="footer-link" style={{ display: "flex", alignItems: "center", gap: 8 }}><Phone size={13} />{contactInfo.phone}</a>
                <div className="footer-link" style={{ display: "flex", alignItems: "flex-start", gap: 8 }}><MapPin size={13} style={{ flexShrink: 0, marginTop: 1 }} />{contactInfo.address}</div>
              </div>
            </div>
            <div>
              <h4 style={{ fontFamily: "Syne", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(10,10,15,0.5)", marginBottom: 20 }}>Navigation</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {["Services", "Work", "Pricing", "Contact"].map(link => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="footer-link">{link}</a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div style={{ fontFamily: "DM Sans", fontSize: 12, fontWeight: 300, color: "rgba(10,10,15,0.2)" }}>© {new Date().getFullYear()} {contactInfo.companyName}. All rights reserved.</div>
            <div style={{ display: "flex", gap: 24 }}>
              {["Privacy Policy", "Terms", "Cookies Policy"].map(link => (
                <Link key={link} href={`/${link.toLowerCase().replace(" ", "-")}`} className="footer-link" style={{ fontSize: 12 }}>{link}</Link>
              ))}
            </div>
          </div>
        </div>
      </footer >
    </div >
  );
}