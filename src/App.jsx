import React, { useEffect, useRef, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Monitor,
  Moon,
  Palette,
  Phone,
  Play,
  Plus,
  Search,
  Sparkles,
  Star,
  Sun,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';

// ============================================================================
// 1. REAL BRAND DETAILS, COLORS & DATA CONSTANTS
// ============================================================================
const CONTACT_EMAIL = 'akklinemedia@gmail.com';
const CONTACT_PHONE = '+91 9841663161';
const CONTACT_PHONE_HREF = 'tel:+919841663161';
const WHATSAPP_HREF = 'https://wa.me/919841663161';
const INSTAGRAM_URL = 'https://www.instagram.com/akkurate_digital/';
const FACEBOOK_URL = 'https://www.facebook.com/people/Akkurate/61581308511005/';
const MAPS_URL = 'https://maps.app.goo.gl/YuQcyBhMSEqXGunHA';
const CLIENT_VIDEO_SRC = '/customer_review.mp4';

// Hero media paths (keep exact lowercase filenames inside public/)
const HANDSHAKE_VIDEO_SRC = '/video_1.mp4';
const DARK_HANDSHAKE_VIDEO_SRC = '/dark_theme_effect.mp4';
const HANDSHAKE_MODE = 'scroll'; // Strictly scroll-driven (forward & reverse)
const EXACT_LOGO_SRC = '/logo.jpeg';

const OFFICE_ADDRESS_LINES = [
  '/15, Kalamegam St,',
  'Annai Therasa Nagar,',
  'East Tambaram, Tambaram,',
  'Chennai - 600 059.',
];

const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'solutions', label: 'Solutions', href: '#solutions' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'clients', label: 'Clients', href: '#clients' },
  { id: 'insights', label: 'Blog', href: '#insights' },
  { id: 'industries', label: 'Industries', href: '#industries' },
];

const HERO_CHAPTER_META = [
  { num: '01', label: 'Partnership', anchor: 0.11 },
  { num: '02', label: 'Brand Identity', anchor: 0.36 },
  { num: '03', label: 'Search', anchor: 0.62 },
  { num: '04', label: 'Build', anchor: 0.88 },
];

const LOGO_SWATCHES = [
  { id: 'royal', hex: '#1D349A', shade: '#13246F', label: 'ROYAL' },
  { id: 'cobalt', hex: '#3B82F6', shade: '#1D4ED8', label: 'COBALT' },
  { id: 'sky', hex: '#60A5FA', shade: '#2563EB', label: 'SKY' },
  { id: 'ink', hex: '#1E293B', shade: '#0F172A', label: 'INK' },
];

const BUILD_BREAKPOINTS = [
  { label: '1440', w: 540, h: 332, cols: 3, radius: 18, mobile: false },
  { label: '1024', w: 468, h: 336, cols: 3, radius: 18, mobile: false },
  { label: '768', w: 368, h: 364, cols: 2, radius: 22, mobile: false },
  { label: '390', w: 222, h: 392, cols: 1, radius: 30, mobile: true },
];

// ALL 16 REAL CLIENT BRANDS
const TRUST_COMPANIES = [
  {
    id: 'pentagon-tax',
    name: 'Pentagon Tax Corp',
    sector: 'Tax & Legal Advisory',
    category: 'Finance & Legal',
    location: 'Porur, Chennai',
    description:
      'Tax, accounting, and legal consulting firm supporting businesses with GST registrations, statutory audits, income tax filings, payroll administration, and ongoing compliance.',
    highlights: ['GST & Audits', 'Tax Consulting', 'Registrations'],
  },
  {
    id: 'print-one',
    name: 'Print One',
    sector: 'Digital Printing & Gifting',
    category: 'Lifestyle & Retail',
    location: 'Tambaram, Chennai',
    description:
      'One-stop studio (printone.co.in) for custom digital printing, apparel, drinkware, business stationery, signage, and branded corporate welcome kits and festive hampers.',
    highlights: ['Corporate Gifting', 'Custom Apparel', 'Print Branding'],
  },
  {
    id: 'rajalakshmi-eng',
    name: 'Rajalakshmi Engineering College',
    sector: 'Higher Education',
    category: 'Education',
    location: 'Thandalam, Chennai',
    description:
      'Private engineering institution established in 1997 offering NBA-accredited undergraduate and postgraduate programs with deep industry collaborations and innovation centers.',
    highlights: ['Est. 1997', 'NBA Accredited', 'Industry Ties'],
  },
  {
    id: 'rci-buildcraft',
    name: 'RCI Buildcraft',
    sector: 'Construction & Interiors',
    category: 'Lifestyle & Retail',
    location: 'India',
    description:
      'Construction and architectural build-out enterprise delivering durable residential, commercial, and custom interior spaces with structured project execution.',
    highlights: ['Construction', 'Interior Build-Out', 'Commercial Spaces'],
  },
  {
    id: 'fm-group',
    name: 'FM Group of Companies',
    sector: 'Diversified Business Group',
    category: 'Finance & Legal',
    location: 'Chennai, India',
    description:
      'Heritage multi-vertical business group spanning trading, distribution, and diversified commercial enterprises built on long-standing customer trust.',
    highlights: ['Multi-Vertical', 'Trading', 'Enterprise Group'],
  },
  {
    id: 'freshlymade',
    name: 'The Freshlymade',
    sector: 'Resto-Café & Dining',
    category: 'Lifestyle & Retail',
    location: 'Chennai, India',
    description:
      'Modern resto-café bringing Italian and continental cuisine together—wood-fired pizzas, handmade pastas, continental mains, desserts, and coffee brewed with Lavazza beans.',
    highlights: ['Italian & Café', 'Lavazza Coffee', 'Dine-In & Delivery'],
  },
  {
    id: 'komatsu',
    name: 'Komatsu',
    sector: 'Heavy Machinery & Mining',
    category: 'Finance & Legal',
    location: 'Global · Chennai Ops',
    description:
      'Global manufacturer of construction, mining, and earthmoving equipment—including hydraulic excavators, bulldozers, and industrial solutions with operations in Chennai.',
    highlights: ['Heavy Equipment', 'Manufacturing', 'Global Brand'],
  },
  {
    id: 'mahalashmi-college',
    name: "Mahalashmi Women's College of Arts and Science",
    sector: "Women's Higher Education",
    category: 'Education',
    location: 'Avadi, Chennai',
    description:
      'Established in 1998 to empower women through holistic UG and PG education across arts, science, commerce, computer science, AI, psychology, and career placements.',
    highlights: ['Est. 1998', 'UG & PG Programs', 'Women Empowerment'],
  },
  {
    id: 'vendhar',
    name: 'Vendhar',
    sector: 'Media & Television',
    category: 'Sports & Media',
    location: 'Tamil Nadu, India',
    description:
      '24/7 Tamil general entertainment channel and media brand under the SRM group delivering news, cultural features, interviews, and family programming across audiences.',
    highlights: ['Tamil Television', 'Broadcast Media', '24/7 Programming'],
  },
  {
    id: 'vivaaha-cards',
    name: 'Vivaaha Cards',
    sector: 'Wedding Invitations & Print',
    category: 'Lifestyle & Retail',
    location: 'Tambaram West, Chennai',
    description:
      'Dedicated wedding and event invitation house crafting traditional, floral, and laser-cut invitation cards alongside bespoke printing and handmade gift packaging boxes.',
    highlights: ['Wedding Cards', 'Laser-Cut Designs', 'Gift Boxes'],
  },
  {
    id: 'zebu',
    name: 'Zebu',
    sector: 'Share Broking & Wealth',
    category: 'Finance & Legal',
    location: 'Ashok Nagar, Chennai',
    description:
      'Full-stack financial services and online broking firm built on the promise "Reliable. Always."—simplifying equities, F&O, mutual funds, SIPs, and commodity investing.',
    highlights: ['Online Broking', 'Wealth & SIPs', 'Equity Trading'],
  },
  {
    id: 'grt-hotels',
    name: 'GRT Hotels & Resorts',
    sector: 'Hospitality & Resorts',
    category: 'Hospitality',
    location: 'Chennai & South India',
    description:
      'Renowned South Indian hospitality chain promoted by GRT, spanning business hotels, coastal resorts, hill retreats, and fine-dining destinations across the region.',
    highlights: ['Hotels & Resorts', 'Fine Dining', 'South India'],
  },
  {
    id: 'kiscol-grands',
    name: 'Kiscol Grands',
    sector: 'Luxury Hospitality',
    category: 'Hospitality',
    location: 'Coimbatore, Tamil Nadu',
    description:
      'Contemporary four-star luxury hotel in Coimbatore featuring modern suites, multi-cuisine dining, elegant banquet facilities, and personalized hospitality.',
    highlights: ['4-Star Luxury', 'Suites & Banquets', 'Coimbatore'],
  },
  {
    id: 'rhythmic-beat',
    name: 'Rhythmic Beat Dance Court',
    sector: 'Dance, Fitness & Wellness',
    category: 'Lifestyle & Retail',
    location: 'Chennai, India',
    description:
      "Yuvraaj's Dance School (since 2003), offering Western, Semi-Classical, Bharatanatyam, Zumba, Aerial Yoga, Gymnastics, and Kalaripayattu across multiple Chennai courts.",
    highlights: ['Since 2003', 'Dance & Fitness', 'Multi-Branch'],
  },
  {
    id: 'six-bash-league',
    name: 'Six Bash League',
    sector: 'Sports & Celebrity Cricket',
    category: 'Sports & Media',
    location: 'Chennai, India',
    description:
      'High-energy celebrity cricket tournament bringing franchise teams together with complete league identity systems, custom team emblems, and animated logo reveals.',
    highlights: ['Cricket League', 'Team Branding', 'Motion Reveals'],
  },
  {
    id: 'tails-aboard',
    name: "Tails A'Board",
    sector: 'Pet Resort & Boarding',
    category: 'Hospitality',
    location: 'Chennai, India',
    description:
      'Clean, organized pet resort and boarding sanctuary offering safe overnight stays, day boarding, grooming, and attentive care tailored for beloved pets.',
    highlights: ['Pet Resort', 'Safe Boarding', 'Dog Grooming'],
  },
];

const CAPABILITY_STRIP = [
  { id: 'mkt', label: 'Marketing', sub: 'SEO, AEO, GEO & Ads', icon: Megaphone, goal: 'Growth & SEO' },
  { id: 'dev', label: 'Web & App Dev', sub: 'React, Next.js & Mobile', icon: Monitor, goal: 'Engineering & Apps' },
  { id: 'brand', label: 'Brand Identity', sub: 'Logo Systems & Motion', icon: Palette, goal: 'Branding & UI/UX' },
  { id: 'ai', label: 'AI Automation', sub: 'WhatsApp Bots & CRM', icon: Zap, goal: 'WhatsApp & CRM Automation' },
  { id: 'bi', label: 'Live Analytics', sub: 'GA4, CAPI & BI Dash', icon: BarChart3, goal: 'Growth & SEO' },
  { id: 'linkedin', label: 'LinkedIn Personal Brand', sub: 'Executive Authority & Pipeline', icon: TrendingUp, goal: 'Paid Media & Video' },
];

const CORE_CAPABILITIES = [
  {
    id: 'growth-seo', num: '01', label: 'Growth, SEO & Content', short: 'SEO, AEO, GEO & Copy',
    badge: 'ORGANIC & CONTENT GROWTH', title: 'Rank in Search & AI Answers.',
    desc: 'Technical SEO, structured Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), and persuasive copywriting so your brand earns compounding organic demand.',
    checks: ['Technical SEO & Core Web Vitals', 'AEO schema markup & AI citation clusters', 'Website copy, blogs & sales collateral', 'Local SEO & Google Business Profile growth'],
    kpis: [{ l: 'Organic Lift', v: '+280%' }, { l: 'GEO Score', v: '99/100' }, { l: 'Top-3 KWs', v: '86+' }], goal: 'Growth & SEO',
    accent: 'from-[#1D349A] to-[#2563EB]',
  },
  {
    id: 'paid-video', num: '02', label: 'Paid Media, Social & LinkedIn', short: 'Ads, Reels & Founder Brand',
    badge: 'PERFORMANCE ACQUISITION', title: 'Turn Ad Spend & Social Into Pipeline.',
    desc: 'Full-funnel Google, Meta, and YouTube campaigns paired with Reels production and LinkedIn personal branding to turn attention into qualified B2B and B2C leads.',
    checks: ['Google Search, Display & PMax campaigns', 'Meta & YouTube retargeting funnels', 'Reels, corporate films & product videos', 'LinkedIn Personal Brand, professional visuals & lead generation'],
    kpis: [{ l: 'Blended ROAS', v: '4.6×' }, { l: 'Hook Rate', v: '41%' }, { l: 'CPA Drop', v: '-38%' }], goal: 'Paid Media & Video',
    accent: 'from-[#0B1226] to-[#1D349A]',
  },
  {
    id: 'engineering', num: '03', label: 'Web, App & Cloud Dev', short: 'React, Mobile, APIs & Stores',
    badge: 'PRODUCTION-READY SYSTEMS', title: 'Software Engineered for Real-World Scale.',
    desc: 'We design, build, and scale fast, secure websites, custom web apps, e-commerce platforms, and mobile apps—complete with APIs, payments, and cloud reliability.',
    checks: ['Custom React, Next.js & CMS web builds', 'iOS & Android mobile app development', 'E-commerce, Razorpay & ERP/API sync', 'Cloud hosting, QA & performance monitoring'],
    kpis: [{ l: 'LCP Speed', v: '0.8s' }, { l: 'CLS Shift', v: '0.00' }, { l: 'INP Latency', v: '62ms' }], goal: 'Engineering & Apps',
    accent: 'from-[#0B1226] to-[#334155]',
  },
  {
    id: 'branding', num: '04', label: 'Brand, CRM & Automation', short: 'Identity, WhatsApp & CRO',
    badge: 'IDENTITY & CONVERSION', title: 'Memorable Identity & Instant Follow-Up.',
    desc: 'Clean logo systems and brand guidelines paired with WhatsApp Business automation, CRM pipelines, and GA4 conversion tracking so no lead slips through the cracks.',
    checks: ['Vector logo design & brand guidelines', 'WhatsApp API bots & lead qualification', 'CRM setup, email & sales automation', 'GA4, Meta CAPI & CRO optimization'],
    kpis: [{ l: 'Brand Kits', v: '16+' }, { l: 'Reply Time', v: '< 5s' }, { l: 'Retention', v: '99.4%' }], goal: 'Branding & UI/UX',
    accent: 'from-[#1D349A] to-[#C6A86B]',
  },
];

const BOOKING_DISCIPLINES = [
  { id: 'seo', label: 'SEO, AEO & GEO', goal: 'SEO, AEO & GEO' },
  { id: 'web', label: 'Web & E-Commerce', goal: 'Website & E-Commerce' },
  { id: 'ads', label: 'Paid Ads & LinkedIn', goal: 'Paid Ads & LinkedIn' },
  { id: 'apps', label: 'Mobile Apps & Cloud', goal: 'Mobile Apps & Cloud' },
  { id: 'brand', label: 'Brand Identity', goal: 'Logo & Brand Identity' },
  { id: 'crm', label: 'WhatsApp & CRM Automation', goal: 'WhatsApp & CRM Automation' },
];

const SOLUTIONS_PANELS = [
  { num: '01', short: 'SEO, AEO & GEO', title: 'SEO, AEO & GEO Dominance', desc: 'Capture ready-to-buy organic demand across Google Search, AI answer summaries, and local discovery with clean technical architecture.', bullets: ['On-page & Technical SEO', 'AEO Schema & GEO Citations', 'Local SEO & Google Maps', 'Keyword & Content Strategy'], visual: 'seo', metric: { label: 'Organic Pipeline', value: '+280%' }, goal: 'Growth & SEO', cta: 'Explore SEO' },
  { num: '02', short: 'Website Dev', title: 'Website Design & Development', desc: 'Build fast, responsive, SEO-ready websites designed to convert visitors into qualified leads across desktop, tablet, and mobile.', bullets: ['React & Next.js Builds', 'Mobile-First Responsive UX', 'CMS & Landing Pages', 'Speed & Core Web Vitals'], visual: 'web', metric: { label: 'Load Speed', value: '0.8s' }, goal: 'Engineering & Apps', cta: 'Build Website' },
  { num: '03', short: 'Paid Ads', title: 'Google & Meta Advertising', desc: 'Launch high-performing paid campaigns that generate qualified leads and sales while maximizing return on ad spend.', bullets: ['Google Search & Display Ads', 'Meta & Instagram Lead Ads', 'YouTube In-Stream Campaigns', 'Retargeting & CPA Tuning'], visual: 'ads', metric: { label: 'Avg ROAS', value: '4.6×' }, goal: 'Paid Media & Video', cta: 'Launch Campaigns' },
  { num: '04', short: 'Mobile Apps', title: 'Mobile App Development', desc: 'Develop reliable Android and iOS mobile apps with clean UI, authentication, payment flows, and scalable backend APIs.', bullets: ['iOS & Android Applications', 'React Native Cross-Platform', 'Auth & Payment Gateways', 'App Store Deployment'], visual: 'mobile', metric: { label: 'Platforms', value: 'iOS + Android' }, goal: 'Engineering & Apps', cta: 'Build Your App' },
  { num: '05', short: 'Content & Copy', title: 'Content Writing & Copywriting', desc: 'Create clear, persuasive content that explains your value, earns trust, and moves customers toward action across every stage of the journey.', bullets: ['Website & Landing Page Copy', 'Blogs & SEO Articles', 'Newsletters & Email Content', 'Sales Collateral & Campaign Copy'], visual: 'content', metric: { label: 'Content', value: 'End-to-End' }, goal: 'Growth & SEO', cta: 'Create Better Content' },
  { num: '06', short: 'E-commerce', title: 'E-commerce & Online Stores', desc: 'Launch scalable online stores that simplify product discovery, cart checkout, payments, inventory, and order fulfillment.', bullets: ['Custom Storefront Development', 'Product & Inventory Sync', 'Razorpay & UPI Checkout', 'Order Tracking Dashboards'], visual: 'ecommerce', metric: { label: 'Store Setup', value: 'End-to-End' }, goal: 'Engineering & Apps', cta: 'Launch Your Store' },
  { num: '07', short: 'LinkedIn Brand', title: 'LinkedIn Personal Branding', desc: 'Position founders and executives as trusted industry authorities through strategic thought leadership, professional visuals, and targeted outreach.', bullets: ['Profile & Banner Overhaul', 'Weekly Thought Leadership', 'Professional Visuals & Carousels', 'B2B Lead Generation System'], visual: 'linkedin', metric: { label: 'Pipeline Focus', value: 'B2B' }, goal: 'Paid Media & Video', cta: 'Grow on LinkedIn' },
  { num: '08', short: 'Cloud & APIs', title: 'Cloud, Backend & Data Systems', desc: 'Architect secure cloud computing systems, REST APIs, database setups, and custom integrations built for enterprise reliability.', bullets: ['REST APIs & Microservices', 'Cloud Deployment & Scaling', 'Data Pipelines & Webhooks', 'Security & QA Automation'], visual: 'cloud', metric: { label: 'Reliability', value: '99.99% Uptime' }, goal: 'Engineering & Apps', cta: 'Architect Systems' },
  { num: '09', short: 'Logo & Brand', title: 'Logo & Brand Identity Design', desc: 'Create a memorable, instantly recognizable brand through logo design, typography systems, and practical brand guidelines.', bullets: ['Custom Vector Logo Design', 'Brand Guidelines & Palette', 'UI/UX Design Systems', 'Motion & Logo Reveals'], visual: 'brand', metric: { label: 'Brand Kits', value: '16+' }, goal: 'Branding & UI/UX', cta: 'Build Your Brand' },
  { num: '10', short: 'CRM & Analytics', title: 'WhatsApp Automation, CRM & CRO', desc: 'Automate lead nurturing via WhatsApp API and CRM workflows while tracking conversions accurately with analytics and CRO.', bullets: ['WhatsApp Business API Bots', 'CRM & Email Lead Nurturing', 'GA4, GTM & Meta CAPI Setup', 'CRO & Funnel Optimization'], visual: 'crm', metric: { label: 'Availability', value: '24/7' }, goal: 'WhatsApp & CRM Automation', cta: 'Automate & Track' },
];

const SOLUTION_THEMES = {
  seo:       { neon: '#06B6D4', rgb: '6, 182, 212' },
  web:       { neon: '#3B82F6', rgb: '59, 130, 246' },
  ads:       { neon: '#F59E0B', rgb: '245, 158, 11' },
  mobile:    { neon: '#8B5CF6', rgb: '139, 92, 246' },
  content:   { neon: '#EC4899', rgb: '236, 72, 153' },
  ecommerce: { neon: '#10B981', rgb: '16, 185, 129' },
  linkedin:  { neon: '#0EA5E9', rgb: '14, 165, 233' },
  cloud:     { neon: '#6366F1', rgb: '99, 102, 241' },
  brand:     { neon: '#F97316', rgb: '249, 115, 22' },
  crm:       { neon: '#14B8A6', rgb: '20, 184, 166' },
};

const CLIENT_SPOTLIGHTS = [
  { clientId: 'print-one', summary: '“Their SEO team was great and helped us start from scratch. No matter what product you search for on any medium, our website and products turn up. The team understood our business, improved our online visibility, and helped us reach more customers through organic search.”', name: 'Mr. Ansel Nishan', role: 'Managing Director', scope: 'SEO & Organic Growth' },
  { clientId: 'pentagon-tax', summary: '“We wanted our business and website to appear when people searched online. With SEO and website optimization, the team helped us improve our rankings. Their approach was professional, consistent, and focused on our online presence and visibility.”', name: 'Mr. Indrakumar', role: 'Manager', scope: 'SEO & Web Optimization' },
  { clientId: 'rhythmic-beat', summary: '“We needed our logo and brand name to be revisited because the initial ones were too long. Customers did not read our full names or pay attention to the brand. The team helped us create a stronger, simpler identity that was easier to recognize and remember.”', name: 'Mr. Yuvaraj', role: 'Managing Director', scope: 'Logo & Brand Identity' },
  { clientId: 'grt-hotels', summary: '“We have two hotel chains in Madurai and found it hard to rank both online. Akkurate helped us optimize our Google Business Profiles and improve local visibility, making it easier for customers to find our hotels.”', name: 'Mr. Ravi Balakrishnan', role: 'General Manager', scope: 'Local SEO & Google Business Profile' },
];

const FAQS = [
  {
    num: '01',
    q: 'How does Akkurate combine AI with human strategy?',
    a: 'AI speeds up research, diagnostics, data structuring, and initial iteration cycles—while our senior strategists, designers, and engineers guide brand positioning, creative craft, and final QA so quality never drops.',
  },
  {
    num: '02',
    q: 'What is SEO, AEO, and GEO optimization?',
    a: 'SEO ranks your site in classic search results, AEO (Answer Engine Optimization) structures content for featured snippets and voice answers, and GEO (Generative Engine Optimization) helps AI engines cite your brand accurately.',
  },
  {
    num: '03',
    q: 'How fast can we launch a new brand identity or website?',
    a: 'Logo & brand identity kits typically ship in 2–3 weeks. Custom responsive websites launch in 3–5 weeks depending on integrations. Our 8-step roadmap bundles strategy, design, build, tracking, and live launch.',
  },
  {
    num: '04',
    q: 'How is pricing structured?',
    a: 'We keep pricing transparent with clear deliverables before work begins—whether a one-time brand/web sprint or a monthly performance growth partnership aligned to measurable pipeline outcomes.',
  },
  {
    num: '05',
    q: 'What tech stack do you build with?',
    a: 'React, Next.js, Tailwind CSS, Node.js, native/cross-platform mobile builds, GA4 server-side CAPI, official WhatsApp Business API, Razorpay, HubSpot, Zoho CRM, and Zapier/Make automations.',
  },
  {
    num: '06',
    q: 'Do you provide ongoing support after launch?',
    a: 'Yes. Every partnership includes uptime monitoring, creative refresh sprints, analytics reviews, and direct access to our Chennai team via email, WhatsApp, or scheduled strategy calls.',
  },
];

const ABOUT_PILLARS = [
  { title: 'We Start With Questions, Not Assumptions', desc: 'Before we recommend campaigns or technology, we understand your business, customers, competitors, and goals.' },
  { title: 'We Measure What Matters', desc: 'Clicks and impressions are easy to celebrate. Revenue, qualified leads, customer retention, and business growth are what we care about.' },
  { title: 'Technology Meets Business Strategy', desc: 'From software development and AI to marketing and automation, we bring everything under one roof so teams never work in silos.' },
];

const LOCATIONS = [
  { city: 'Chennai', area: 'West Tambaram' },
  { city: 'Trichy', area: 'Woraiyur' },
  { city: 'Singapore', area: 'Ang Mo Kio' },
];

const BLOG_POSTS = [
  {
    category: 'Digital Marketing',
    readTime: '6 min read',
    title: 'SEO vs AEO vs GEO: What Is the Difference and Which Does Your Business Need?',
    excerpt: 'A practical guide to SEO vs AEO vs GEO, including strategy, examples, common mistakes and actionable next steps.',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=900&q=85',
    alt: 'Search analytics and ranking performance charts on screen',
  },
  {
    category: 'Development',
    readTime: '7 min read',
    title: 'Website Redesign Checklist: SEO, UX, Performance & Conversion',
    excerpt: 'Review architecture, Core Web Vitals, UX, and conversion factors before launching your redesigned website.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=85',
    alt: 'Modern website layout design and UX review on a laptop',
  },
  {
    category: 'Digital Marketing',
    readTime: '5 min read',
    title: 'How AI Search Is Changing Digital Marketing in 2026',
    excerpt: 'Understand how AI search changes visibility in 2026 with practical strategies and examples.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85',
    alt: 'Abstract artificial intelligence network representing AI search',
  },
  {
    category: 'Development',
    readTime: '6 min read',
    title: 'Building Fast, Scalable React & Next.js Web Platforms',
    excerpt: 'Key architecture choices for fast load times, clean SEO rendering, and smooth mobile responsiveness.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=85',
    alt: 'Clean React and Next.js source code inside a developer editor',
  },
  {
    category: 'Digital Marketing',
    readTime: '5 min read',
    title: 'Google Ads vs SEO: Which Is Better for Lead Generation?',
    excerpt: 'Compare paid search and organic SEO to decide when to use each channel for sustainable lead flow.',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=900&q=85',
    alt: 'Paid advertising and organic lead generation campaign metrics',
  },
  {
    category: 'Development',
    readTime: '6 min read',
    title: 'Custom Mobile App vs Progressive Web App: What Should You Build?',
    excerpt: 'Compare cost, speed to launch, push notifications, and maintenance across iOS, Android, and web.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85',
    alt: 'Smartphone showcasing modern mobile application interface',
  },
  {
    category: 'Digital Marketing',
    readTime: '5 min read',
    title: 'Local SEO Guide: Google Business Profile, Content & Reviews',
    excerpt: 'A step-by-step local visibility guide covering Google Business Profile optimization and customer reviews.',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=900&q=85',
    alt: 'Map location pins representing local search and Google Business Profile',
  },
  {
    category: 'Development',
    readTime: '7 min read',
    title: 'API Integrations, Razorpay & Cloud Setup for E-Commerce',
    excerpt: 'How to wire reliable payments, inventory sync, and automated order alerts into your online store.',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=900&q=85',
    alt: 'Digital e-commerce checkout and online payment processing',
  },
  {
    category: 'Digital Marketing',
    readTime: '6 min read',
    title: 'How to Build a B2B Digital Marketing Strategy in 2026',
    excerpt: 'Set clear goals, channels, LinkedIn positioning, and measurable lead-generation steps.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85',
    alt: 'Executive team planning a B2B digital growth strategy',
  },
  {
    category: 'Growth Strategy',
    readTime: '5 min read',
    title: 'How Much Should a Business Invest in Digital Growth?',
    excerpt: 'Understand budgets across development, marketing, and automation so every rupee compounds.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85',
    alt: 'Financial growth analytics and ROI investment dashboard',
  },
];

const FOOTER_COLUMNS = [
  { title: 'Digital Marketing', items: ['GEO', 'AEO', 'SEO', 'Google Ads', 'Meta Ads', 'LinkedIn Ads'] },
  { title: 'Website Development', items: ['App Development', 'Website Development', 'Web App Development', 'CMS Development', 'E-Commerce Service', 'Website Design'] },
  { title: 'Branding', items: ['Logo Design', 'Content Creation', 'UI/UX Design', 'Motion Graphics', 'Explainer Videos', 'Reels Making'] },
];

// ============================================================================
// 2. ERROR BOUNDARY, HOOKS, UNIFIED SECTION EYEBROW & BRAND SVGS
// ============================================================================
class SectionErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' };
  }
  componentDidCatch(error) {
    void error;
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 my-10 rounded-3xl border border-[#1D349A]/20 bg-white text-[#1D349A] text-center max-w-xl mx-auto shadow-sm">
          <div className="font-display font-bold text-xl mb-2">Something interrupted rendering</div>
          <p className="text-sm text-[#475569] mb-5">{this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="px-6 py-2.5 rounded-full bg-[#1D349A] text-white text-sm font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(Boolean(mq.matches));
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

// Unified section eyebrow badge used consistently across every section
function SectionEyebrow({ label, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] ${
        light
          ? 'bg-white/10 border-[#C6A86B]/35 text-[#C6A86B]'
          : 'bg-[var(--surface)] border-[var(--border)] text-[var(--accent)]'
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#C6A86B] shrink-0" />
      {label}
    </span>
  );
}

const AKKURATE_PATH_LEFT =
  'M 35.4 18.4 L 48.0 38.0 L 38.4 52.6 L 12.2 52.6 A 6.8 6.8 0 0 1 12.2 39.0 L 31.8 39.0 L 23.6 26.2 A 7.0 7.0 0 0 1 35.4 18.4 Z';
const AKKURATE_PATH_RIGHT =
  'M 64.6 18.4 A 7.0 7.0 0 0 1 76.4 26.2 L 68.2 39.0 L 87.8 39.0 A 6.8 6.8 0 0 1 87.8 52.6 L 61.6 52.6 L 52.0 38.0 Z';
const AKKURATE_PATH_A =
  'M 50.0 41.0 L 74.2 78.6 A 7.1 7.1 0 0 1 62.2 86.2 L 51.3 69.2 Q 50.9 63.0 56.6 62.1 Q 50.9 61.2 50.0 54.4 Q 49.1 61.2 43.4 62.1 Q 49.1 63.0 48.7 69.2 L 37.8 86.2 A 7.1 7.1 0 0 1 25.8 78.6 Z';
const AKKURATE_DOTS = [
  { cx: 50, cy: 16.5, r: 6.8 },
  { cx: 21.8, cy: 67.2, r: 7.4 },
  { cx: 78.2, cy: 67.2, r: 7.4 },
];

function AkkurateMark({ size = 32, color = '#1D349A', className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <path d={AKKURATE_PATH_LEFT} fill={color} />
      <path d={AKKURATE_PATH_RIGHT} fill={color} />
      <path d={AKKURATE_PATH_A} fill={color} fillRule="evenodd" />
      {AKKURATE_DOTS.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={color} />
      ))}
    </svg>
  );
}

function AkkurateLogo({ size = 28, dark = false, variant = 'default' }) {
  const isNav = variant === 'navbar';
  return (
    <span
      className={`inline-flex items-center justify-center select-none whitespace-nowrap shrink-0 ${
        isNav ? 'gap-3 font-nav' : 'gap-2.5'
      }`}
    >
      <AkkurateMark
        size={size}
        color={dark ? '#C6A86B' : '#1D349A'}
        className={`shrink-0 ${isNav ? 'nav-logo-spin' : ''}`}
      />
      <span className="flex flex-col justify-center leading-none text-left">
        <span
          className={`${
            isNav
              ? 'font-nav font-extrabold text-[18px] sm:text-[20px] tracking-[0.12em]'
              : 'font-display font-bold text-[16px] tracking-[0.10em]'
          } ${dark ? 'text-[#F5F3EE]' : 'text-[#0B1226]'}`}
        >
          AKKURATE
        </span>
        <span
          className={`${
            isNav
              ? 'font-nav font-semibold text-[8.5px] sm:text-[9px] tracking-[0.22em] mt-1'
              : 'font-mono font-bold text-[8.5px] tracking-[0.16em] mt-0.5'
          } ${dark ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}
        >
          DIGITAL SOLUTIONS
        </span>
      </span>
    </span>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.8" r="1.25" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 19.5V12.8H15.8L16.15 10.1H13.5V8.4C13.5 7.62 13.72 7.08 14.84 7.08H16.25V4.68C16 4.65 15.16 4.58 14.18 4.58C12.14 4.58 10.74 5.83 10.74 8.12V10.1H8.4V12.8H10.74V19.5H13.5Z" />
    </svg>
  );
}

function ParticleBurst({ burstKey, color = '#C6A86B' }) {
  if (!burstKey) return null;
  const sparks = Array.from({ length: 12 }, (_, i) => {
    const ang = (i / 12) * Math.PI * 2;
    const dist = 24 + (i % 3) * 12;
    const cols = [color, '#60A5FA', '#E5D3A6', '#FFFFFF'];
    return { i, dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist, c: cols[i % cols.length] };
  });
  return (
    <span key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-30">
      {sparks.map((p) => (
        <span
          key={p.i}
          className="particle-spark absolute w-2 h-2 rounded-full"
          style={{ backgroundColor: p.c, '--tx': `${p.dx.toFixed(1)}px`, '--ty': `${p.dy.toFixed(1)}px` }}
        />
      ))}
    </span>
  );
}

function CompanyBrandSvg({ id, name, uid = 'c', className = 'w-full h-full' }) {
  const p = `${id}-${uid}`;
  switch (id) {
    case 'pentagon-tax':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <g transform="translate(8, 8)">
            <text x="2" y="25" fill="#C8323A" fontFamily="Space Grotesk, Inter, sans-serif" fontWeight="600" fontSize="22" letterSpacing="0.6">PENTAG</text>
            <polygon points="103,7 113,14 113,26 93,26 93,14" fill="none" stroke="#C8323A" strokeWidth="2.4" />
            <circle cx="103" cy="18" r="2.2" fill="#C8323A" />
            <text x="116" y="25" fill="#C8323A" fontFamily="Space Grotesk, Inter, sans-serif" fontWeight="600" fontSize="22" letterSpacing="0.6">N</text>
            <text x="64" y="42" fill="#334155" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13.5" letterSpacing="0.6">TAX C</text>
            <circle cx="111" cy="37.5" r="4.8" fill="none" stroke="#334155" strokeWidth="1.6" />
            <path d="M108 38.5 L111 35 L114 38.5" stroke="#C8323A" strokeWidth="1.5" fill="none" />
            <text x="117" y="42" fill="#334155" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13.5" letterSpacing="0.6">RP</text>
          </g>
        </svg>
      );
    case 'print-one':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <g transform="translate(10, 10)">
            <path d="M16 4 C9 4 4 9.2 4 15.8 C4 23.5 16 36 16 36 C16 36 28 23.5 28 15.8 C28 9.2 23 4 16 4 Z" fill="none" stroke="#0088CC" strokeWidth="4" />
            <circle cx="16" cy="15.5" r="4.2" fill="#F15A24" />
            <text x="36" y="24" fill="#1B3A6B" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="21">PRiNT</text>
            <text x="103" y="24" fill="#F15A24" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="21">ONE</text>
            <text x="37" y="36" fill="#475569" fontFamily="JetBrains Mono, monospace" fontWeight="600" fontSize="8.2" letterSpacing="1.1">www.printone.co.in</text>
          </g>
        </svg>
      );
    case 'rajalakshmi-eng':
      return (
        <svg viewBox="0 0 180 62" className={className} role="img" aria-label={name}>
          <g transform="translate(14, 7)">
            <path d="M4 4 H24 C34 4 38 10 38 18 C38 25 33 30 26 31 L39 48 H26 L15 32 H15 V48 H4 Z" fill="#7B1FA2" />
            <path d="M11 26 C11 20 14 14 18 11 C21 15 24 20 24 26 C24 30 21 32 17.5 32 C14 32 11 30 11 26 Z" fill="#F59E0B" />
            <path d="M14.5 27 C14.5 23 16 19 17.8 17 C19.5 19.5 21 23 21 27 Z" fill="#FEF08A" />
            <text x="48" y="18" fill="#7B1FA2" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="13.5">RAJALAKSHMI</text>
            <text x="48" y="32" fill="#7B1FA2" fontFamily="Space Grotesk, sans-serif" fontWeight="600" fontSize="12.5">ENGINEERING</text>
            <text x="48" y="46" fill="#7B1FA2" fontFamily="Space Grotesk, sans-serif" fontWeight="600" fontSize="12.5">COLLEGE</text>
          </g>
        </svg>
      );
    case 'rci-buildcraft':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <rect x="69" y="8" width="42" height="19" rx="2" fill="#D95B38" />
          <text x="90" y="21.5" textAnchor="middle" fill="#FFFFFF" fontFamily="Georgia, serif" fontWeight="700" fontSize="13" letterSpacing="1.2">RCI</text>
          <text x="90" y="46" textAnchor="middle" fill="#374151" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="22" letterSpacing="1.2">BUILDCRAFT</text>
        </svg>
      );
    case 'fm-group':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <text x="90" y="36" textAnchor="middle" fill="#00994C" fontFamily="Georgia, serif" fontWeight="500" fontSize="34" letterSpacing="3">FM</text>
          <text x="90" y="50" textAnchor="middle" fill="#00994C" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="8.8" letterSpacing="1.6">GROUP OF COMPANIES</text>
        </svg>
      );
    case 'freshlymade':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <circle cx="96" cy="18" r="10.5" fill="#FFD100" />
          <path d="M74 20 H94 C94 27 89.5 31 84 31 C78.5 31 74 27 74 20 Z" fill="none" stroke="#1E293B" strokeWidth="2.2" />
          <path d="M78 24 H90 M79 27 H89" stroke="#1E293B" strokeWidth="1.4" />
          <path d="M79 16 Q80 12 79 9 M84 16 Q85 12 84 9" stroke="#1E293B" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <text x="27" y="41" fill="#1E293B" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="6.5" letterSpacing="1.4">THE</text>
          <text x="90" y="51" textAnchor="middle" fill="#1E293B" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="15.5" letterSpacing="1.4">FRESHLYMADE</text>
        </svg>
      );
    case 'komatsu':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <text x="90" y="39" textAnchor="middle" fill="#1428A0" fontFamily="Space Grotesk, sans-serif" fontWeight="900" fontSize="27" letterSpacing="0.8">KOMATSU</text>
          <polygon points="103,14 114,14 111,22 103,22" fill="#FFFFFF" />
          <rect x="103" y="14" width="12" height="4.5" fill="#1428A0" />
        </svg>
      );
    case 'mahalashmi-college':
      return (
        <svg viewBox="0 0 186 62" className={className} role="img" aria-label={name}>
          <g transform="translate(8, 12)">
            <circle cx="19" cy="19" r="16" fill="#FDE68A" stroke="#7E2252" strokeWidth="2.2" />
            <circle cx="19" cy="19" r="11" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.2" />
            <path d="M12 22 L19 11 L26 22 Z" fill="#7E2252" />
            <text x="42" y="14" fill="#6D1B7B" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="14.5">MAHALASHMI</text>
            <text x="42" y="25.5" fill="#6D1B7B" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="8.6">WOMEN&apos;S COLLEGE OF</text>
            <text x="42" y="36.5" fill="#6D1B7B" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9.4">ARTS AND SCIENCE</text>
          </g>
        </svg>
      );
    case 'vendhar':
      return (
        <svg viewBox="0 0 160 62" className={className} role="img" aria-label={name}>
          <defs>
            <linearGradient id={`${p}-left`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="60%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#BE185D" />
            </linearGradient>
            <linearGradient id={`${p}-right`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9333EA" />
              <stop offset="55%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <circle cx="67" cy="12" r="4.2" fill="#0284C7" />
          <path d="M62 16 L80 41 L71 41 L57 19 Z" fill={`url(#${p}-left)`} />
          <path d="M98 11 L80 41 L72 41 L89 12 Z" fill={`url(#${p}-right)`} />
          <text x="80" y="55" textAnchor="middle" fill="#1E293B" fontFamily="Noto Sans Tamil, Inter, sans-serif" fontWeight="700" fontSize="13.5">வேந்தர்</text>
        </svg>
      );
    case 'vivaaha-cards':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <g transform="translate(18, 9)">
            <path d="M22 22 C10 10 8 3 16 3 C24 3 26 12 22 22 Z" fill="#F59E0B" />
            <path d="M22 22 C6 18 1 13 4 7 C9 3 17 11 22 22 Z" fill="#EA580C" />
            <path d="M22 22 C10 30 3 26 6 20 C9 15 17 18 22 22 Z" fill="#FBBF24" />
            <path d="M22 22 C16 38 11 36 14 29 C16 24 20 22 22 22 Z" fill="#B91C1C" />
            <path d="M22 22 C28 38 22 40 20 33 C19 28 21 23 22 22 Z" fill="#991B1B" />
            <path d="M22 22 C35 30 34 22 29 20 C25 19 23 21 22 22 Z" fill="#D97706" />
            <text x="38" y="25" fill="#8B1E24" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="700" fontSize="22">Vivaaha</text>
            <text x="86" y="42" fill="#9F1239" fontFamily="Georgia, serif" fontWeight="700" fontSize="14.5">Cards</text>
          </g>
        </svg>
      );
    case 'zebu':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <g transform="translate(26, 8)">
            <path d="M4 13 L21 19 L4 25" stroke="#0F4C8A" strokeWidth="4.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="4" y1="30" x2="22" y2="30" stroke="#0F4C8A" strokeWidth="4.6" strokeLinecap="round" />
            <text x="27" y="32" fill="#0F4C8A" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="34" letterSpacing="-1">ebu</text>
            <text x="2" y="46" fill="#00B4D8" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="10.2" letterSpacing="1.1">RELIABLE. ALWAYS.</text>
          </g>
        </svg>
      );
    case 'grt-hotels':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <g transform="translate(34, 10)" stroke="#B91C1C" fill="none" strokeWidth="1.8">
            <path d="M36 8 H8 V28 H36 V18 H22" />
            <path d="M44 28 V8 H68 C73 8 73 18 68 18 H44 M60 18 L72 28" />
            <path d="M78 8 H108 M93 8 V28" />
          </g>
          <text x="90" y="47" textAnchor="middle" fill="#B91C1C" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="8" letterSpacing="0.8">HOTELS &amp; RESORTS</text>
          <text x="90" y="55" textAnchor="middle" fill="#475569" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="5.4" letterSpacing="0.9">— THE PROMISE OF MORE —</text>
        </svg>
      );
    case 'kiscol-grands':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <g transform="translate(18, 9)">
            <polygon points="0,8 12,0 12,42 0,42" fill="#B89C24" />
            <polygon points="15,18 30,6 30,15 19,24 30,33 30,42 15,30" fill="#B89C24" />
            <text x="38" y="21" fill="#B89C24" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="19">KISCOL</text>
            <text x="38" y="36" fill="#64748B" fontFamily="Space Grotesk, sans-serif" fontWeight="600" fontSize="16">GRANDS</text>
            <text x="38" y="45" fill="#94A3B8" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="6.4">FINE LUXURY HOTELS</text>
          </g>
        </svg>
      );
    case 'rhythmic-beat':
      return (
        <svg viewBox="0 0 188 60" className={className} role="img" aria-label={name}>
          <g transform="translate(10, 12)">
            <rect x="0" y="2" width="32" height="32" rx="3" fill="#0284C7" />
            <rect x="3" y="5" width="26" height="22" fill="#FFFFFF" />
            <circle cx="16" cy="11" r="3" fill="#F97316" />
            <path d="M16 14 L11 22 M16 14 L22 19 M16 15 L17 24 M17 24 L23 26 M16 20 L10 17" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
            <text x="39" y="16" fill="#0284C7" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="14.2">RHYTHMIC BEAT</text>
            <text x="39" y="31" fill="#F97316" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="14.2">DANCE COURT</text>
            <line x1="39" y1="35" x2="155" y2="35" stroke="#0284C7" strokeWidth="1.2" strokeOpacity="0.45" />
          </g>
        </svg>
      );
    case 'six-bash-league':
      return (
        <svg viewBox="0 0 140 62" className={className} role="img" aria-label={name}>
          <g transform="translate(36, 4)">
            <polygon points="34,4 58,14 54,40 34,52 14,40 10,14" fill="#6D28D9" stroke="#F59E0B" strokeWidth="3" />
            <line x1="16" y1="10" x2="52" y2="44" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
            <line x1="52" y1="10" x2="16" y2="44" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
            <circle cx="34" cy="14" r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="8" y="21" width="52" height="20" rx="4" fill="#4C1D95" stroke="#FDE68A" strokeWidth="1.5" />
            <text x="34" y="29.5" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="7.4">SIX BASH</text>
            <text x="34" y="37.5" textAnchor="middle" fill="#FDE68A" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="7.2">LEAGUE</text>
          </g>
        </svg>
      );
    case 'tails-aboard':
      return (
        <svg viewBox="0 0 180 60" className={className} role="img" aria-label={name}>
          <g transform="translate(22, 6)">
            <text x="16" y="30" fill="#F26522" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="800" fontSize="30">Tails</text>
            <path d="M98 11 L110 7 M102 18 L116 14 M104 24 L115 24" stroke="#F26522" strokeWidth="2.4" strokeLinecap="round" />
            <text x="30" y="47" fill="#5C3A21" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="16">A&apos;Board</text>
            <circle cx="20" cy="42" r="4" fill="#5C3A21" />
            <circle cx="16" cy="37" r="1.4" fill="#5C3A21" />
            <circle cx="20" cy="35.5" r="1.4" fill="#5C3A21" />
            <circle cx="24" cy="37" r="1.4" fill="#5C3A21" />
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 60" className={className} role="img" aria-label={name}>
          <text x="80" y="36" textAnchor="middle" fill="#1D349A" fontFamily="Space Grotesk, sans-serif" fontWeight="800" fontSize="18">{name}</text>
        </svg>
      );
  }
}

// ============================================================================
// 2B. EXACT /logo.jpeg SILHOUETTE & PIXEL OUTLINE EXTRACTOR (FOR CHAPTER 02)
// ============================================================================
function useExactLogoMask(src) {
  const [data, setData] = useState({ maskUrl: null, outlineUrl: null, error: false });

  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    img.onload = () => {
      if (cancelled) return;
      try {
        const nw = img.naturalWidth || img.width;
        const nh = img.naturalHeight || img.height;
        if (!nw || !nh) {
          setData({ maskUrl: null, outlineUrl: null, error: true });
          return;
        }

        const scale = Math.min(1, 640 / Math.max(nw, nh));
        const w = Math.max(1, Math.round(nw * scale));
        const h = Math.max(1, Math.round(nh * scale));

        const srcCanvas = document.createElement('canvas');
        srcCanvas.width = w;
        srcCanvas.height = h;
        const sCtx = srcCanvas.getContext('2d');
        sCtx.drawImage(img, 0, 0, w, h);
        const srcPixels = sCtx.getImageData(0, 0, w, h).data;

        let minX = w;
        let minY = h;
        let maxX = -1;
        let maxY = -1;
        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            const a = srcPixels[i + 3];
            if (a < 15) continue;
            const luma =
              0.299 * srcPixels[i] + 0.587 * srcPixels[i + 1] + 0.114 * srcPixels[i + 2];
            if (luma < 205) {
              if (x < minX) minX = x;
              if (y < minY) minY = y;
              if (x > maxX) maxX = x;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX < minX || maxY < minY) {
          setData({ maskUrl: null, outlineUrl: null, error: true });
          return;
        }

        const rawW = maxX - minX + 1;
        const rawH = maxY - minY + 1;
        const pad = Math.max(4, Math.round(Math.max(rawW, rawH) * 0.04));
        const cw = rawW + pad * 2;
        const ch = rawH + pad * 2;

        const maskCanvas = document.createElement('canvas');
        maskCanvas.width = cw;
        maskCanvas.height = ch;
        const mCtx = maskCanvas.getContext('2d');
        const mImg = mCtx.createImageData(cw, ch);
        const alphaGrid = new Uint8Array(cw * ch);

        for (let y = 0; y < rawH; y++) {
          for (let x = 0; x < rawW; x++) {
            const si = ((minY + y) * w + (minX + x)) * 4;
            const a = srcPixels[si + 3];
            const luma =
              0.299 * srcPixels[si] + 0.587 * srcPixels[si + 1] + 0.114 * srcPixels[si + 2];
            let outA = 0;
            if (a > 10) {
              if (luma <= 100) outA = 255;
              else if (luma >= 200) outA = 0;
              else outA = Math.round(((200 - luma) / 100) * 255);
            }
            const gy = y + pad;
            const gx = x + pad;
            alphaGrid[gy * cw + gx] = outA;
            const di = (gy * cw + gx) * 4;
            mImg.data[di] = 255;
            mImg.data[di + 1] = 255;
            mImg.data[di + 2] = 255;
            mImg.data[di + 3] = outA;
          }
        }
        mCtx.putImageData(mImg, 0, 0);

        const outCanvas = document.createElement('canvas');
        outCanvas.width = cw;
        outCanvas.height = ch;
        const oCtx = outCanvas.getContext('2d');
        const oImg = oCtx.createImageData(cw, ch);
        const offsets = [
          [-2, 0], [2, 0], [0, -2], [0, 2],
          [-1, -1], [1, -1], [-1, 1], [1, 1],
        ];

        for (let y = 0; y < ch; y++) {
          for (let x = 0; x < cw; x++) {
            const idx = y * cw + x;
            const cur = alphaGrid[idx];
            if (cur < 100) continue;
            let isEdge = false;
            for (let k = 0; k < offsets.length; k++) {
              const nx = x + offsets[k][0];
              const ny = y + offsets[k][1];
              if (nx < 0 || nx >= cw || ny < 0 || ny >= ch || alphaGrid[ny * cw + nx] < 100) {
                isEdge = true;
                break;
              }
            }
            if (isEdge) {
              const di = idx * 4;
              oImg.data[di] = 255;
              oImg.data[di + 1] = 255;
              oImg.data[di + 2] = 255;
              oImg.data[di + 3] = cur;
            }
          }
        }
        oCtx.putImageData(oImg, 0, 0);

        setData({
          maskUrl: maskCanvas.toDataURL('image/png'),
          outlineUrl: outCanvas.toDataURL('image/png'),
          error: false,
        });
      } catch {
        setData({ maskUrl: null, outlineUrl: null, error: true });
      }
    };

    img.onerror = () => {
      if (!cancelled) setData({ maskUrl: null, outlineUrl: null, error: true });
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return data;
}

function logoMaskStyle(url, color) {
  return {
    backgroundColor: color,
    WebkitMaskImage: `url(${url})`,
    maskImage: `url(${url})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  };
}

// ============================================================================
// 2C. MAGNETIC CTA & 10 TOPIC-ANIMATED SOLUTION SCENES
// ============================================================================
function MagneticButton({ children, className = '', onClick, type = 'button', ...rest }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
    setOffset({ x: dx, y: dy });
  };

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 90ms ease-out',
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}

function SolutionForegroundImage({ kind, alt = '', isActive = false }) {
  return (
    <div
      role="img"
      aria-label={alt}
      data-active={isActive ? 'true' : 'false'}
      className={`sol-stage relative w-full overflow-hidden rounded-2xl border bg-[#060A16] select-none ${
        isActive
          ? 'h-36 sm:h-40 xl:h-44 border-[#C6A86B]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
          : 'h-[104px] xl:h-28 border-white/10 opacity-90 group-hover:opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(65% 85% at 78% 18%, rgba(29,52,154,0.48), transparent 70%), radial-gradient(45% 65% at 14% 88%, rgba(198,168,107,0.20), transparent 70%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: 'auto, auto, 24px 24px, 24px 24px',
        }}
      />

      {isActive && (
        <div
          aria-hidden="true"
          className="sol-sheen pointer-events-none absolute inset-y-0 w-1/3 z-20"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(198,168,107,0.16), transparent)',
          }}
        />
      )}

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A86B]/70 to-transparent transition-opacity duration-700 ${
          isActive ? 'opacity-100' : 'opacity-30'
        }`}
      />

      <svg
        viewBox="0 0 420 180"
        className="relative z-10 w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`sol-g-${kind}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5D3A6" />
            <stop offset="50%" stopColor="#C6A86B" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>
          <linearGradient id={`sol-fill-${kind}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C6A86B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#060A16" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* 01. SEO, AEO & GEO */}
        {kind === 'seo' && (
          <g>
            <line x1="28" y1="16" x2="28" y2="160" stroke="#C6A86B" strokeOpacity="0.45" strokeWidth="1.2" className="sol-scan-x" />
            <path d="M28,148 Q112,132 174,98 T296,56 T388,24 L388,156 L28,156 Z" fill={`url(#sol-fill-${kind})`} />
            <path
              d="M28,148 Q112,132 174,98 T296,56 T388,24"
              fill="none"
              stroke={`url(#sol-g-${kind})`}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="460"
              className="sol-draw"
            />
            {[
              { x: 174, y: 98, t: 'SEO' },
              { x: 296, y: 56, t: 'AEO' },
              { x: 388, y: 24, t: '#1 GEO' },
            ].map((pt, i) => (
              <g key={pt.t}>
                <circle cx={pt.x} cy={pt.y} r="10" fill="none" stroke="#C6A86B" strokeOpacity="0.45" className="sol-ping" style={{ animationDelay: `${i * 0.7}s` }} />
                <circle cx={pt.x} cy={pt.y} r="4" fill="#F5F3EE" stroke="#C6A86B" strokeWidth="1.5" />
                <text x={pt.x - (i === 2 ? 32 : 12)} y={pt.y - 11} fill="#E5D3A6" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">{pt.t}</text>
              </g>
            ))}
            <g className="sol-float">
              <rect x="26" y="20" width="164" height="30" rx="15" fill="rgba(10,16,34,0.9)" stroke="rgba(198,168,107,0.45)" />
              <circle cx="42" cy="35" r="4" fill="#C6A86B" className="sol-blink" />
              <text x="54" y="38.5" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">AI CITED · RANK #1</text>
            </g>
          </g>
        )}

        {/* 02. WEBSITE DESIGN & DEVELOPMENT */}
        {kind === 'web' && (
          <g>
            <rect x="34" y="20" width="250" height="140" rx="12" fill="rgba(10,16,34,0.92)" stroke="rgba(255,255,255,0.18)" />
            <line x1="34" y1="42" x2="284" y2="42" stroke="rgba(255,255,255,0.1)" />
            <circle cx="50" cy="31" r="3" fill="#C6A86B" />
            <circle cx="61" cy="31" r="3" fill="#60A5FA" />
            <text x="234" y="34" fill="#C6A86B" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">0.8s LCP</text>
            <rect x="48" y="54" width="136" height="48" rx="8" fill="rgba(29,52,154,0.52)" stroke="rgba(198,168,107,0.45)" className="sol-pulse-soft" />
            <line x1="60" y1="70" x2="140" y2="70" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="60" y1="82" x2="112" y2="82" stroke="#C6A86B" strokeWidth="2" strokeLinecap="round" />
            <rect x="194" y="54" width="76" height="92" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(96,165,250,0.35)" />
            <rect x="204" y="66" width="56" height="18" rx="4" fill="rgba(198,168,107,0.22)" className="sol-bar" />
            <rect x="204" y="92" width="56" height="18" rx="4" fill="rgba(96,165,250,0.22)" className="sol-bar" style={{ animationDelay: '0.4s' }} />
            <rect x="204" y="118" width="56" height="16" rx="4" fill="rgba(255,255,255,0.08)" />
            <rect x="48" y="112" width="136" height="34" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
            <path d="M284,92 L310,92" stroke="#C6A86B" strokeWidth="1.6" strokeDasharray="4 4" className="sol-dash" />
            <g className="sol-float">
              <rect x="312" y="34" width="72" height="124" rx="16" fill="#0B1226" stroke="#C6A86B" strokeOpacity="0.65" strokeWidth="1.5" />
              <rect x="336" y="42" width="24" height="3.5" rx="2" fill="rgba(255,255,255,0.25)" />
              <rect x="322" y="54" width="52" height="34" rx="6" fill={`url(#sol-g-${kind})`} fillOpacity="0.35" />
              <rect x="322" y="96" width="52" height="20" rx="5" fill="rgba(255,255,255,0.06)" />
              <rect x="322" y="124" width="52" height="20" rx="5" fill="rgba(198,168,107,0.2)" />
            </g>
          </g>
        )}

        {/* 03. PAID ADS */}
        {kind === 'ads' && (
          <g>
            <g transform="translate(114, 90)">
              <circle cx="0" cy="0" r="62" fill="none" stroke="rgba(198,168,107,0.25)" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="42" fill="none" stroke="rgba(96,165,250,0.4)" strokeDasharray="6 6" strokeWidth="1.4" className="sol-spin" />
              <circle cx="0" cy="0" r="22" fill="none" stroke="rgba(198,168,107,0.65)" strokeWidth="1.4" />
              <line x1="-68" y1="0" x2="68" y2="0" stroke="rgba(255,255,255,0.12)" />
              <line x1="0" y1="-68" x2="0" y2="68" stroke="rgba(255,255,255,0.12)" />
              <path d="M0,0 L46,-38 A60,60 0 0,1 60,0 Z" fill="rgba(198,168,107,0.2)" className="sol-spin" />
              <circle cx="0" cy="0" r="5" fill="#C6A86B" />
              <circle cx="28" cy="-24" r="3.5" fill="#60A5FA" className="sol-blink" />
              <circle cx="-30" cy="18" r="3.5" fill="#F5F3EE" className="sol-blink" style={{ animationDelay: '0.8s' }} />
            </g>
            <path d="M178,90 L208,90" stroke="#C6A86B" strokeWidth="1.6" strokeDasharray="4 4" className="sol-dash" />
            {[
              { y: 34, w: 162, fill: 0.86, label: 'GOOGLE SEARCH', val: '+3.9×' },
              { y: 78, w: 162, fill: 0.74, label: 'META LEAD ADS', val: '-38% CPA' },
              { y: 122, w: 162, fill: 0.96, label: 'BLENDED ROAS', val: '4.6×' },
            ].map((b, i) => (
              <g key={b.label}>
                <rect x="214" y={b.y} width={b.w} height="28" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(198,168,107,0.3)" />
                <rect
                  x="216"
                  y={b.y + 2}
                  width={Math.round((b.w - 4) * b.fill)}
                  height="24"
                  rx="6"
                  fill={i === 2 ? 'rgba(198,168,107,0.26)' : 'rgba(29,52,154,0.45)'}
                  className="sol-bar"
                  style={{ animationDelay: `${i * 0.35}s` }}
                />
                <text x="224" y={b.y + 17.5} fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8.2" fontWeight="700">{b.label}</text>
                <text x="368" y={b.y + 17.5} textAnchor="end" fill="#E5D3A6" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">{b.val}</text>
              </g>
            ))}
          </g>
        )}

        {/* 04. MOBILE APPS */}
        {kind === 'mobile' && (
          <g>
            <g className="sol-float">
              <rect x="64" y="20" width="84" height="140" rx="18" fill="#0B1226" stroke="#C6A86B" strokeOpacity="0.6" strokeWidth="1.5" />
              <rect x="92" y="28" width="28" height="4" rx="2" fill="rgba(255,255,255,0.25)" />
              <text x="106" y="47" textAnchor="middle" fill="#C6A86B" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">iOS APP</text>
              <rect x="74" y="56" width="64" height="34" rx="8" fill="rgba(29,52,154,0.55)" stroke="rgba(96,165,250,0.4)" />
              <rect x="74" y="98" width="64" height="22" rx="6" fill="rgba(255,255,255,0.06)" />
              <rect x="74" y="126" width="64" height="22" rx="11" fill="rgba(198,168,107,0.28)" stroke="#C6A86B" strokeOpacity="0.6" />
              <text x="106" y="140" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">PAY / AUTH</text>
            </g>
            <path d="M150,70 C186,44 234,44 270,70" fill="none" stroke="#C6A86B" strokeWidth="1.8" strokeDasharray="5 5" className="sol-dash" />
            <path d="M150,114 C186,140 234,140 270,114" fill="none" stroke="#60A5FA" strokeWidth="1.8" strokeDasharray="5 5" className="sol-dash-rev" />
            <circle cx="210" cy="92" r="22" fill="#0A1022" stroke="#C6A86B" strokeWidth="1.5" />
            <circle cx="210" cy="92" r="28" fill="none" stroke="#C6A86B" strokeOpacity="0.3" className="sol-ping" />
            <text x="210" y="95" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">API</text>
            <g className="sol-float-alt">
              <rect x="272" y="20" width="84" height="140" rx="18" fill="#0B1226" stroke="#60A5FA" strokeOpacity="0.55" strokeWidth="1.5" />
              <circle cx="314" cy="30" r="2.5" fill="rgba(255,255,255,0.35)" />
              <text x="314" y="47" textAnchor="middle" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">ANDROID</text>
              <rect x="282" y="56" width="64" height="24" rx="6" fill="rgba(198,168,107,0.22)" />
              <rect x="282" y="88" width="64" height="32" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
              <rect x="282" y="128" width="64" height="20" rx="10" fill="rgba(29,52,154,0.55)" />
              <text x="314" y="141" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">PUSH LIVE</text>
            </g>
          </g>
        )}

        {/* 05. CONTENT & COPYWRITING */}
        {kind === 'content' && (
          <g>
            <rect x="52" y="18" width="224" height="144" rx="12" fill="rgba(10,16,34,0.92)" stroke="rgba(198,168,107,0.38)" />
            <text x="70" y="40" fill="#C6A86B" fontFamily="Plus Jakarta Sans, Inter, sans-serif" fontStyle="normal" fontSize="15" fontWeight="600">
              Narrative That Converts
            </text>
            {[
              { y: 58, w: 176, delay: '0s', col: 'rgba(245,243,238,0.85)' },
              { y: 74, w: 152, delay: '0.45s', col: 'rgba(245,243,238,0.55)' },
              { y: 90, w: 184, delay: '0.9s', col: 'rgba(245,243,238,0.55)' },
              { y: 112, w: 132, delay: '1.35s', col: '#C6A86B' },
              { y: 128, w: 164, delay: '1.8s', col: 'rgba(96,165,250,0.65)' },
            ].map((ln, i) => (
              <rect
                key={i}
                x="70"
                y={ln.y}
                width={ln.w}
                height="6"
                rx="3"
                fill={ln.col}
                className="sol-bar"
                style={{ animationDelay: ln.delay }}
              />
            ))}
            <g className="sol-float">
              <rect x="294" y="34" width="90" height="48" rx="10" fill="rgba(29,52,154,0.38)" stroke="rgba(96,165,250,0.45)" />
              <text x="339" y="54" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">HIGH TRUST</text>
              <text x="339" y="69" textAnchor="middle" fill="#C6A86B" fontFamily="JetBrains Mono, monospace" fontSize="8">SEO READY</text>
            </g>
            <g className="sol-float-alt">
              <rect x="294" y="96" width="90" height="48" rx="10" fill="rgba(198,168,107,0.14)" stroke="rgba(198,168,107,0.55)" />
              <text x="339" y="116" textAnchor="middle" fill="#E5D3A6" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">ACTION CTA</text>
              <text x="339" y="131" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8">CONVERTS</text>
            </g>
          </g>
        )}

        {/* 06. E-COMMERCE */}
        {kind === 'ecommerce' && (
          <g>
            <rect x="28" y="30" width="98" height="120" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)" />
            <rect x="40" y="42" width="74" height="54" rx="8" fill="rgba(29,52,154,0.5)" stroke="rgba(198,168,107,0.35)" />
            <circle cx="77" cy="69" r="14" fill="none" stroke="#C6A86B" strokeWidth="1.6" />
            <text x="77" y="112" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">CATALOG</text>
            <rect x="42" y="122" width="70" height="16" rx="8" fill="rgba(198,168,107,0.25)" />
            <text x="77" y="133" textAnchor="middle" fill="#E5D3A6" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">ADD TO CART</text>
            <path d="M128,90 L164,90" stroke="#C6A86B" strokeWidth="1.8" strokeDasharray="5 4" className="sol-dash" />
            <g className="sol-pulse-soft">
              <rect x="166" y="38" width="106" height="104" rx="14" fill="#0B1226" stroke="#C6A86B" strokeWidth="1.6" />
              <text x="219" y="60" textAnchor="middle" fill="#C6A86B" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">UPI / RAZORPAY</text>
              <circle cx="219" cy="92" r="18" fill="rgba(198,168,107,0.16)" stroke="#C6A86B" strokeWidth="1.6" />
              <path d="M211,92 L217,98 L228,85" fill="none" stroke="#F5F3EE" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="219" y="128" textAnchor="middle" fill="#60A5FA" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">PAID · INSTANT</text>
            </g>
            <path d="M274,90 L306,90" stroke="#60A5FA" strokeWidth="1.8" strokeDasharray="5 4" className="sol-dash" />
            <g className="sol-float">
              <rect x="308" y="42" width="84" height="96" rx="12" fill="rgba(29,52,154,0.35)" stroke="rgba(96,165,250,0.45)" />
              <text x="350" y="66" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">DISPATCHED</text>
              <rect x="320" y="78" width="60" height="8" rx="4" fill="#C6A86B" className="sol-bar" />
              <rect x="320" y="94" width="46" height="8" rx="4" fill="#60A5FA" className="sol-bar" style={{ animationDelay: '0.4s' }} />
              <text x="350" y="122" textAnchor="middle" fill="#E5D3A6" fontFamily="JetBrains Mono, monospace" fontSize="7.5">INVENTORY SYNC</text>
            </g>
          </g>
        )}

        {/* 07. LINKEDIN PERSONAL BRAND */}
        {kind === 'linkedin' && (
          <g>
            <g transform="translate(110, 90)">
              <circle cx="0" cy="0" r="54" fill="none" stroke="rgba(198,168,107,0.22)" className="sol-ping" />
              <circle cx="0" cy="0" r="36" fill="none" stroke="rgba(198,168,107,0.48)" strokeDasharray="4 4" className="sol-spin" />
              <circle cx="0" cy="0" r="24" fill="#0B1226" stroke="#C6A86B" strokeWidth="1.8" />
              <text x="0" y="5" textAnchor="middle" fill="#F5F3EE" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">in</text>
            </g>
            <path d="M156,74 C194,74 198,48 234,48" fill="none" stroke="#C6A86B" strokeWidth="1.6" strokeDasharray="5 5" className="sol-dash" />
            <path d="M156,90 L234,90" fill="none" stroke="#60A5FA" strokeWidth="1.6" strokeDasharray="5 5" className="sol-dash" />
            <path d="M156,106 C194,106 198,132 234,132" fill="none" stroke="#C6A86B" strokeWidth="1.6" strokeDasharray="5 5" className="sol-dash" />
            {[
              { y: 32, t: 'FOUNDER AUTHORITY', sub: 'THOUGHT LEADERSHIP' },
              { y: 74, t: 'EXECUTIVE VISUALS', sub: 'CAROUSELS & DECKS' },
              { y: 116, t: 'INBOUND B2B LEADS', sub: 'DECISION MAKERS' },
            ].map((item, idx) => (
              <g key={item.t} className={idx === 1 ? 'sol-float' : ''}>
                <rect x="236" y={item.y} width="152" height="34" rx="10" fill="rgba(10,16,34,0.9)" stroke={idx === 2 ? '#C6A86B' : 'rgba(255,255,255,0.16)'} />
                <text x="248" y={item.y + 15} fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8.2" fontWeight="700">{item.t}</text>
                <text x="248" y={item.y + 26} fill="#C6A86B" fontFamily="JetBrains Mono, monospace" fontSize="7.2">{item.sub}</text>
              </g>
            ))}
          </g>
        )}

        {/* 08. CLOUD & APIS */}
        {kind === 'cloud' && (
          <g>
            <path d="M96,48 Q210,36 324,48" fill="none" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="5 5" className="sol-dash" />
            <path d="M96,132 Q210,144 324,132" fill="none" stroke="#C6A86B" strokeWidth="1.5" strokeDasharray="5 5" className="sol-dash-rev" />
            <path d="M96,48 L210,90 L324,48 M96,132 L210,90 L324,132" fill="none" stroke="rgba(198,168,107,0.45)" strokeWidth="1.4" strokeDasharray="4 4" className="sol-dash" />
            {[
              { x: 96, y: 48, t: 'REST API' },
              { x: 324, y: 48, t: 'CLOUD CDN' },
              { x: 96, y: 132, t: 'DATABASE' },
              { x: 324, y: 132, t: 'SECURITY' },
            ].map((n) => (
              <g key={n.t}>
                <rect x={n.x - 42} y={n.y - 14} width="84" height="28" rx="14" fill="#0B1226" stroke="rgba(96,165,250,0.45)" />
                <text x={n.x} y={n.y + 3.5} textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">{n.t}</text>
              </g>
            ))}
            <circle cx="210" cy="90" r="34" fill="none" stroke="#C6A86B" strokeOpacity="0.35" strokeDasharray="6 6" className="sol-spin" />
            <circle cx="210" cy="90" r="24" fill="#1D349A" fillOpacity="0.65" stroke="#C6A86B" strokeWidth="1.8" />
            <text x="210" y="88" textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">99.99%</text>
            <text x="210" y="99" textAnchor="middle" fill="#E5D3A6" fontFamily="JetBrains Mono, monospace" fontSize="6.8">UPTIME</text>
          </g>
        )}

        {/* 09. LOGO & BRAND IDENTITY */}
        {kind === 'brand' && (
          <g>
            <g transform="translate(178, 90)">
              <circle cx="0" cy="0" r="64" fill="none" stroke="rgba(198,168,107,0.38)" strokeDasharray="3 6" strokeWidth="1.3" className="sol-spin" />
              <circle cx="0" cy="0" r="44" fill="none" stroke="rgba(96,165,250,0.42)" strokeWidth="1.2" />
              <line x1="-84" y1="0" x2="84" y2="0" stroke="rgba(255,255,255,0.12)" />
              <line x1="0" y1="-74" x2="0" y2="74" stroke="rgba(255,255,255,0.12)" />
              <polygon
                points="0,-44 40,28 -40,28"
                fill="none"
                stroke="#F5F3EE"
                strokeWidth="2.4"
                strokeDasharray="280"
                className="sol-draw"
              />
              <circle cx="0" cy="4" r="6.5" fill="#C6A86B" className="sol-pulse-soft" />
            </g>
            {[
              { hex: '#0B1226', name: 'INK' },
              { hex: '#1D349A', name: 'ROYAL' },
              { hex: '#C6A86B', name: 'GOLD' },
              { hex: '#F6F4EE', name: 'IVORY' },
            ].map((sw, idx) => (
              <g key={sw.name} className="sol-float" style={{ animationDelay: `${idx * 0.25}s` }}>
                <rect x="294" y={28 + idx * 32} width="84" height="22" rx="6" fill={sw.hex} stroke="rgba(255,255,255,0.28)" />
                <text
                  x="336"
                  y={42.5 + idx * 32}
                  textAnchor="middle"
                  fill={sw.hex === '#F6F4EE' || sw.hex === '#C6A86B' ? '#0B1226' : '#F5F3EE'}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="8"
                  fontWeight="700"
                >
                  {sw.name}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* 10. CRM, WHATSAPP & ANALYTICS */}
        {kind === 'crm' && (
          <g>
            <path d="M84,90 C134,90 144,44 210,44 C276,44 286,90 336,90" fill="none" stroke="#C6A86B" strokeWidth="2" strokeDasharray="6 5" className="sol-dash" />
            <path d="M84,90 C134,90 144,136 210,136 C276,136 286,90 336,90" fill="none" stroke="#60A5FA" strokeWidth="2" strokeDasharray="6 5" className="sol-dash" />
            <circle cx="76" cy="90" r="24" fill="none" stroke="#C6A86B" strokeOpacity="0.35" className="sol-ping" />
            {[
              { x: 76, y: 90, t: 'NEW LEAD', accent: '#C6A86B' },
              { x: 210, y: 44, t: 'WHATSAPP AI', accent: '#C6A86B' },
              { x: 210, y: 136, t: 'GA4 + CAPI', accent: '#60A5FA' },
              { x: 344, y: 90, t: 'CRM SYNC', accent: '#E5D3A6' },
            ].map((node) => (
              <g key={node.t}>
                <rect x={node.x - 46} y={node.y - 16} width="92" height="32" rx="16" fill="#0B1226" stroke={node.accent} strokeOpacity="0.65" strokeWidth="1.4" />
                <text x={node.x} y={node.y + 3.5} textAnchor="middle" fill="#F5F3EE" fontFamily="JetBrains Mono, monospace" fontSize="8.2" fontWeight="700">{node.t}</text>
              </g>
            ))}
            <rect x="172" y="79" width="76" height="22" rx="11" fill="rgba(198,168,107,0.18)" stroke="rgba(198,168,107,0.5)" />
            <text x="210" y="93" textAnchor="middle" fill="#E5D3A6" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">&lt; 5s REPLY</text>
          </g>
        )}
      </svg>
    </div>
  );
}

// ============================================================================
// 3. 4-CHAPTER SCROLL-DRIVEN STORYTELLING HERO (BALANCED 4-STAGE PACING)
// ============================================================================
function HeroBrandStage({
  active,
  progress,
  phase,
  onSelectPhase,
  exactLogo,
  swatchIdx,
  onSelectSwatch,
  swatchBurst,
  darkMode,
  reduced,
}) {
  const activeSwatch = LOGO_SWATCHES[swatchIdx];
  const strokeDraw = Math.max(0, Math.min(1, progress / 0.32));
  const fillOpacity = Math.max(0, Math.min(1, (progress - 0.18) / 0.24));

  const cardCls = darkMode
    ? 'bg-[#0A1022]/92 border-[#C6A86B]/30 text-[#F5F3EE]'
    : 'bg-[#FCFBF8]/95 border-[#0B1226]/14 text-[#0B1226]';
  const bodyCls = darkMode ? 'text-[#9BA7C2]' : 'text-[#4E596E]';

  const phaseTabs = [
    { key: '01 GRID', label: 'Vector Blueprint' },
    { key: '02 TOKENS', label: 'Palette & Type' },
    { key: '03 MOCKUPS', label: 'Brand in Use' },
  ];

  const showTokens = phase >= 1;
  const showMockups = phase >= 2;

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-2 px-1 sm:px-3">
      {/* Hidden on mobile to avoid duplicating Chapter 02 pills above */}
      <div
        className={`hidden lg:block relative z-30 w-full max-w-[356px] rounded-full p-1.5 border shadow-lg backdrop-blur-md overflow-hidden ${
          darkMode ? 'bg-[#0A1022]/90 border-[#C6A86B]/30' : 'bg-[#FCFBF8]/95 border-[#0B1226]/12'
        }`}
      >
        <div className="relative grid grid-cols-3">
          <div
            aria-hidden="true"
            style={{
              width: '33.3333%',
              transform: `translate3d(${phase * 100}%, 0, 0)`,
              transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#1D349A] to-[#2563EB] shadow-[0_6px_18px_-4px_rgba(29,52,154,0.55)]"
          />
          {phaseTabs.map((t, i) => (
            <button
              key={t.key}
              type="button"
              onClick={() => onSelectPhase(i)}
              className={`relative z-10 py-1.5 rounded-full font-mono text-[10px] sm:text-[10.5px] font-bold tracking-[0.06em] cursor-pointer transition-colors ${
                phase === i ? 'text-white' : `${bodyCls} hover:text-[#1D349A]`
              }`}
            >
              {t.key}
            </button>
          ))}
        </div>
        {!reduced && (
          <div className="mt-1 mx-3 h-[2px] rounded-full bg-[#1D349A]/15 overflow-hidden">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#C6A86B] via-[#1D349A] to-[#60A5FA]"
              style={{ transform: `scaleX(${Math.max(0.06, Math.min(1, progress)).toFixed(4)})` }}
            />
          </div>
        )}
      </div>

      <div className="relative w-full max-w-[580px] h-[185px] sm:h-[240px] lg:h-[268px] flex items-center justify-center">
        <svg aria-hidden="true" viewBox="0 0 560 360" className="pointer-events-none absolute inset-0 w-full h-full">
          <g stroke={darkMode ? '#C6A86B' : '#1D349A'} fill="none">
            <circle
              cx="280"
              cy="180"
              r="116"
              strokeOpacity={phase === 0 ? '0.42' : '0.20'}
              strokeWidth="1.2"
              strokeDasharray="6 6"
              className={active ? 'hero-compass-spin' : ''}
            />
            <circle
              cx="280"
              cy="180"
              r="152"
              strokeOpacity={phase === 0 ? '0.28' : '0.12'}
              strokeWidth="1"
              strokeDasharray="24 14"
              className={active ? 'hero-compass-rev' : ''}
            />
            <line x1="64" y1="180" x2="496" y2="180" strokeOpacity="0.16" strokeWidth="1" />
            <line x1="280" y1="18" x2="280" y2="342" strokeOpacity="0.16" strokeWidth="1" />
            <rect x="192" y="92" width="176" height="176" rx="18" strokeOpacity={phase === 0 ? '0.32' : '0.10'} strokeDasharray="4 5" />
          </g>
          <text x="196" y="84" fill={darkMode ? '#C6A86B' : '#1D349A'} opacity={phase === 0 ? 0.85 : 0.35} fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
            RATIO 1 : 1.618
          </text>
          <text x="374" y="278" fill={darkMode ? '#9BA7C2' : '#4E596E'} opacity={phase === 0 ? 0.85 : 0.35} fontFamily="JetBrains Mono, monospace" fontSize="9" fontWeight="700">
            GRID 8PX · SVG
          </text>
        </svg>

        <div
          style={{
            opacity: showTokens ? 1 : 0,
            transform: showTokens ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(-24px, 14px, 0) scale(0.92)',
            transition: 'opacity 580ms cubic-bezier(0.22,1,0.36,1), transform 640ms cubic-bezier(0.22,1,0.36,1)',
          }}
          className={`ch3-float-a hidden sm:flex absolute left-0 top-3 z-20 w-[166px] rounded-2xl border p-3.5 shadow-xl backdrop-blur-md flex-col gap-2 ${cardCls}`}
        >
          <div className="flex items-center justify-between font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#C6A86B]">
            <span>Typography</span>
            <span>AA+</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display font-bold text-2xl leading-none">Aa</span>
            <span className="font-serif-lux text-xl leading-none text-[#C6A86B]">Bb</span>
          </div>
          <div className="space-y-0.5 text-[10px] leading-tight">
            <div className="font-semibold">Plus Jakarta Sans</div>
            <div className={bodyCls}>Inter UI</div>
          </div>
          <div className="pt-1.5 border-t border-current/10 flex items-center justify-between font-mono text-[9px] font-bold">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeSwatch.hex }} />
              {activeSwatch.hex}
            </span>
            <span className="text-[#C6A86B]">{activeSwatch.label}</span>
          </div>
        </div>

        <div
          style={{
            opacity: showMockups ? 1 : 0,
            transform: showMockups ? 'translate3d(0, 0, 0) scale(1)' : 'translate3d(24px, -14px, 0) scale(0.92)',
            transition: 'opacity 580ms cubic-bezier(0.22,1,0.36,1), transform 640ms cubic-bezier(0.22,1,0.36,1)',
          }}
          className="ch3-float-b hidden sm:flex absolute right-0 top-3 z-20 flex-col gap-2 w-[178px]"
        >
          <div className="rounded-2xl bg-gradient-to-br from-[#0B1226] via-[#132252] to-[#060B18] border border-[#C6A86B]/45 p-3 text-[#F5F3EE] shadow-2xl space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="w-7 h-7 rounded-lg bg-white/10 border border-[#C6A86B]/35 p-1 flex items-center justify-center">
                {exactLogo.maskUrl ? (
                  <div style={logoMaskStyle(exactLogo.maskUrl, '#C6A86B')} className="w-full h-full" />
                ) : (
                  <AkkurateMark size={18} color="#C6A86B" />
                )}
              </div>
              <span className="font-mono text-[8px] font-bold tracking-[0.16em] text-[#C6A86B]">METAL CARD</span>
            </div>
            <div>
              <div className="font-display font-bold text-[11px] tracking-[0.08em]">AKKURATE</div>
              <div className="font-mono text-[8px] text-white/60">CHENNAI · SINGAPORE</div>
            </div>
          </div>

          <div className={`rounded-xl border px-3 py-2 shadow-lg backdrop-blur-md flex items-center justify-between gap-2 ${cardCls}`}>
            <div
              className="w-8 h-8 rounded-xl p-1.5 shadow-inner flex items-center justify-center shrink-0"
              style={{ backgroundColor: activeSwatch.hex }}
            >
              {exactLogo.maskUrl ? (
                <div style={logoMaskStyle(exactLogo.maskUrl, '#FFFFFF')} className="w-full h-full" />
              ) : (
                <AkkurateMark size={18} color="#FFFFFF" />
              )}
            </div>
            <div className="min-w-0 text-left">
              <div className="font-mono text-[8.5px] font-bold uppercase tracking-wider text-[#C6A86B]">Ready Kit</div>
              <div className="text-[10px] font-semibold truncate">Web · Print · Motion</div>
            </div>
          </div>
        </div>

        <div
          style={{
            transform: showMockups ? 'scale(0.92)' : 'scale(1)',
            transition: 'transform 600ms cubic-bezier(0.22,1,0.36,1)',
          }}
          className="relative z-10 w-36 h-36 sm:w-48 sm:h-48 lg:w-52 lg:h-52 flex items-center justify-center"
        >
          {exactLogo.maskUrl ? (
            <>
              <div
                aria-hidden="true"
                style={{
                  ...logoMaskStyle(exactLogo.outlineUrl, darkMode && swatchIdx === 0 ? '#C6A86B' : activeSwatch.hex),
                  clipPath: `circle(${(strokeDraw * 72).toFixed(1)}% at 50% 50%)`,
                  opacity: phase === 0 ? 1 : darkMode && swatchIdx === 0 ? Math.max(0.55, 1 - fillOpacity * 0.4) : Math.max(0, 1 - fillOpacity),
                }}
                className="absolute inset-0 w-full h-full pointer-events-none z-10 transition-all duration-300"
              />
              <div
                role="img"
                aria-label="Akkurate Digital Solutions logo"
                style={{
                  ...logoMaskStyle(exactLogo.maskUrl, activeSwatch.hex),
                  opacity: phase === 0 ? Math.min(0.22, fillOpacity) : Math.max(0.92, fillOpacity),
                }}
                className="relative z-20 w-full h-full transition-all duration-300"
              />
            </>
          ) : (
            <img
              src={EXACT_LOGO_SRC}
              alt="Akkurate Digital Solutions logo"
              draggable={false}
              className={`w-full h-full object-contain select-none ${darkMode ? 'rounded-2xl bg-white p-3' : 'mix-blend-multiply'}`}
            />
          )}
        </div>

        {exactLogo.error && (
          <div className={`absolute bottom-4 px-3 py-1 rounded-full border font-mono text-[10px] ${cardCls}`}>
            Save your logo as <strong>public/logo.jpeg</strong>
          </div>
        )}
      </div>

      <div className={`relative z-30 rounded-2xl backdrop-blur-md border shadow-xl px-3.5 py-1.5 sm:px-4 sm:py-2 flex items-center gap-3 sm:gap-3.5 ${cardCls}`}>
        <ParticleBurst burstKey={swatchBurst} color={activeSwatch.hex} />
        <span className={`hidden sm:inline font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] pr-1 border-r border-current/15 ${bodyCls}`}>
          Live Palette
        </span>
        {LOGO_SWATCHES.map((sw, idx) => (
          <button
            key={sw.id}
            type="button"
            onClick={() => onSelectSwatch(idx)}
            className={`flex flex-col items-center gap-1 cursor-pointer transition-transform ${swatchIdx === idx ? 'scale-110' : 'opacity-70 hover:opacity-100'}`}
          >
            <span
              className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg shadow-inner border-2 ${
                swatchIdx === idx ? (darkMode ? 'border-[#C6A86B]' : 'border-[#0B1226]') : 'border-white/70'
              }`}
              style={{ backgroundColor: sw.hex }}
            />
            <span className={`font-mono text-[8.5px] sm:text-[9px] font-bold ${bodyCls}`}>{sw.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function HeroSearchStage({ active, progress, searchTab, onSelectTab, darkMode, reduced }) {
  const accentTextCls = darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]';
  const headingCls = darkMode ? 'text-[#F5F3EE]' : 'text-[#0B1226]';
  const bodyCls = darkMode ? 'text-[#9BA7C2]' : 'text-[#4E596E]';
  const cardCls = darkMode
    ? 'bg-[#0A1022]/95 border-[#C6A86B]/28 text-[#F5F3EE]'
    : 'bg-[#FCFBF8]/95 border-[#0B1226]/14 text-[#0B1226]';
  const softTileCls = darkMode
    ? 'bg-[#101830] text-[#C6A86B] border-[#C6A86B]/20'
    : 'bg-[#EDE9DF]/70 text-[#1D349A] border-[#0B1226]/10';

  const geoDashOffset = active && searchTab === 2 ? 2.64 : 263.89;
  const tabLabels = [
    { key: '01 SEO', sub: 'Rankings' },
    { key: '02 AEO', sub: 'Answers' },
    { key: '03 GEO', sub: 'Global AI' },
  ];

  const panelMotion = (idx) => {
    const isAct = searchTab === idx;
    const dir = idx < searchTab ? -26 : idx > searchTab ? 26 : 0;
    return {
      opacity: isAct ? 1 : 0,
      transform: isAct
        ? 'translate3d(0, 0, 0) scale(1)'
        : `translate3d(${dir}px, 10px, 0) scale(0.95)`,
      filter: isAct ? 'blur(0px)' : 'blur(4px)',
      pointerEvents: isAct && active ? 'auto' : 'none',
      transition: reduced
        ? 'opacity 200ms ease'
        : 'opacity 500ms cubic-bezier(0.22,1,0.36,1), transform 580ms cubic-bezier(0.22,1,0.36,1), filter 460ms ease',
    };
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center gap-2 px-1 sm:px-3">
      {/* Hidden on mobile to avoid duplicating Chapter 03 pills above */}
      <div
        className={`hidden lg:block relative z-20 w-full max-w-[356px] rounded-full p-1.5 border shadow-lg backdrop-blur-md overflow-hidden ${
          darkMode ? 'bg-[#0A1022]/90 border-[#C6A86B]/30' : 'bg-[#FCFBF8]/95 border-[#0B1226]/12'
        }`}
      >
        <div className="relative grid grid-cols-3">
          <div
            aria-hidden="true"
            style={{
              width: '33.3333%',
              transform: `translate3d(${searchTab * 100}%, 0, 0)`,
              transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#1D349A] to-[#2563EB] shadow-[0_6px_18px_-4px_rgba(29,52,154,0.55)]"
          />
          {tabLabels.map((t, i) => (
            <button
              key={t.key}
              type="button"
              onClick={() => onSelectTab(i)}
              className={`relative z-10 py-1.5 rounded-full font-mono text-[10.5px] font-bold tracking-[0.06em] cursor-pointer transition-colors ${
                searchTab === i ? 'text-white' : `${bodyCls} hover:text-[#1D349A]`
              }`}
            >
              {t.key}
            </button>
          ))}
        </div>
        {!reduced && (
          <div className="mt-1 mx-3 h-[2px] rounded-full bg-[#1D349A]/15 overflow-hidden">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#C6A86B] via-[#1D349A] to-[#60A5FA]"
              style={{ transform: `scaleX(${Math.max(0.06, Math.min(1, progress)).toFixed(4)})` }}
            />
          </div>
        )}
      </div>

      <div className="relative w-full max-w-[568px] h-[252px] sm:h-[292px] flex items-center justify-center">
        <div aria-hidden="true" className="pointer-events-none hidden sm:block absolute -inset-2">
          <span className={`absolute top-0 left-0 w-4 h-4 border-t border-l rounded-tl-lg ${darkMode ? 'border-[#C6A86B]/55' : 'border-[#1D349A]/30'}`} />
          <span className={`absolute top-0 right-0 w-4 h-4 border-t border-r rounded-tr-lg ${darkMode ? 'border-[#C6A86B]/55' : 'border-[#1D349A]/30'}`} />
          <span className={`absolute bottom-0 left-0 w-4 h-4 border-b border-l rounded-bl-lg ${darkMode ? 'border-[#C6A86B]/55' : 'border-[#1D349A]/30'}`} />
          <span className={`absolute bottom-0 right-0 w-4 h-4 border-b border-r rounded-br-lg ${darkMode ? 'border-[#C6A86B]/55' : 'border-[#1D349A]/30'}`} />
        </div>

        {/* SUB-STAGE 01: SEO */}
        <div style={panelMotion(0)} className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full rounded-3xl p-[1.5px] overflow-hidden shadow-[0_24px_60px_-22px_rgba(5,8,17,0.42)]">
            <div
              aria-hidden="true"
              className="ch3-conic-spin pointer-events-none absolute -inset-[60%]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, #C6A86B 45deg, #1D349A 110deg, transparent 160deg, transparent 360deg)',
              }}
            />

            <div className={`relative rounded-[22px] p-3.5 sm:p-5 space-y-2 sm:space-y-2.5 overflow-hidden ${cardCls}`}>
              {active && searchTab === 0 && (
                <div
                  aria-hidden="true"
                  className="ch3-scan-y pointer-events-none absolute inset-x-0 top-0 h-[1.5px] z-20"
                  style={{
                    background: 'linear-gradient(90deg, transparent, #C6A86B, #60A5FA, transparent)',
                    boxShadow: '0 0 18px 2px rgba(198,168,107,0.55)',
                  }}
                />
              )}

              <div className={`flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full border ${darkMode ? 'bg-[#050811] border-[#C6A86B]/25' : 'bg-[#F6F4EE] border-[#0B1226]/12'}`}>
                <Search className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${accentTextCls}`} />
                <div className="flex items-center min-w-0 overflow-hidden">
                  <span
                    key={`seo-q-${searchTab === 0 && active ? 'on' : 'off'}`}
                    className={`font-mono text-[10.5px] sm:text-[13px] whitespace-nowrap ${searchTab === 0 && active ? 'ch3-type' : ''} ${headingCls}`}
                  >
                    best digital growth agency chennai
                  </span>
                  <span className="ch3-caret ml-0.5 inline-block w-[2px] h-3 bg-[#C6A86B] shrink-0" />
                </div>
              </div>

              <div
                key={`seo-rank-${searchTab === 0 && active ? 'on' : 'off'}`}
                className={`relative rounded-2xl bg-gradient-to-br from-[#0B1226] via-[#152563] to-[#1D349A] text-white p-3 sm:p-3.5 shadow-lg overflow-hidden border border-[#C6A86B]/25 ${searchTab === 0 && active ? 'hero-rank-rise' : ''}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[9.5px] sm:text-[10px] font-bold text-[#C6A86B] uppercase tracking-wider">
                      <span className="ch4-dot-pulse w-1.5 h-1.5 rounded-full bg-[#C6A86B]" />
                      #1 Organic Rank · ↑6 Positions
                    </div>
                    <div className="font-display font-bold text-[14px] sm:text-lg truncate mt-0.5">
                      Akkurate Digital Solutions
                    </div>
                    <div className="font-mono text-[9.5px] sm:text-[10px] text-white/75 mt-0.5">
                      akkurate.in · +280% organic clicks
                    </div>
                  </div>

                  <div className="hidden sm:flex flex-col items-end shrink-0">
                    <svg viewBox="0 0 92 34" className="w-[92px] h-[34px]">
                      <defs>
                        <linearGradient id="akk-seo-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#C6A86B" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#C6A86B" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M2,30 Q22,26 36,20 T68,10 T90,3 L90,34 L2,34 Z" fill="url(#akk-seo-fill)" />
                      <path
                        key={`seo-spark-${searchTab === 0 && active ? 'on' : 'off'}`}
                        d="M2,30 Q22,26 36,20 T68,10 T90,3"
                        fill="none"
                        stroke="#C6A86B"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeDasharray="180"
                        strokeDashoffset="0"
                        className={searchTab === 0 && active ? 'ch3-spark-draw' : ''}
                      />
                      <circle cx="90" cy="3" r="3" fill="#FFFFFF" />
                    </svg>
                    <span className="font-mono text-[9.5px] font-bold text-[#C6A86B]">CTR 9.4%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                {[
                  { rank: '#2', w1: 'w-2/5', w2: 'w-3/4' },
                  { rank: '#3', w1: 'w-1/3', w2: 'w-3/5' },
                ].map((row, rIdx) => (
                  <div
                    key={row.rank}
                    className={`rounded-xl px-3 py-1.5 sm:px-3.5 sm:py-2 flex items-center gap-3 border ${softTileCls}`}
                    style={{
                      opacity: searchTab === 0 && active ? 0.55 - rIdx * 0.14 : 0.85,
                      transform: searchTab === 0 && active ? `translate3d(0, ${rIdx * 2}px, 0)` : 'translate3d(0, -6px, 0)',
                      transition: 'opacity 500ms ease, transform 500ms ease',
                    }}
                  >
                    <span className="font-mono text-[9.5px] sm:text-[10px] font-bold opacity-65">{row.rank}</span>
                    <div className="flex-1 space-y-1">
                      <div className={`h-1.5 sm:h-2 ${row.w1} rounded-full ${darkMode ? 'bg-white/15' : 'bg-[#CBD5E1]'}`} />
                      <div className={`h-1 sm:h-1.5 ${row.w2} rounded-full ${darkMode ? 'bg-white/10' : 'bg-[#CBD5E1]/70'}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {['86+ Top-3 Keywords', 'Schema Verified', '0.8s Vitals'].map((tag) => (
                  <span key={tag} className={`px-2 py-0.5 sm:px-2.5 rounded-full border font-mono text-[8.5px] sm:text-[9px] font-bold ${softTileCls}`}>
                    ✓ {tag}
                  </span>
                ))}
              </div>

              <div aria-hidden="true" className="ch3-lens-drift pointer-events-none hidden sm:flex absolute right-8 bottom-8 z-30 items-center justify-center">
                <div className="relative w-16 h-16 rounded-full border-[3px] border-[#C6A86B] bg-[#C6A86B]/12 backdrop-blur-[1.5px] shadow-[0_12px_30px_rgba(5,8,17,0.3)] flex items-center justify-center">
                  <div className="w-9 h-9 rounded-full border border-white/50" />
                  <span className="absolute w-3.5 h-[1px] bg-[#C6A86B]" />
                  <span className="absolute h-3.5 w-[1px] bg-[#C6A86B]" />
                  <span className="absolute -bottom-5 -right-4 w-3 h-7 rounded-full bg-gradient-to-b from-[#C6A86B] to-[#0B1226] -rotate-45 shadow-md" />
                </div>
              </div>
            </div>
          </div>

          <div className={`ch3-float-a hidden sm:flex absolute -top-2 -right-2 z-30 items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-lg font-mono text-[10px] font-bold ${cardCls}`}>
            <TrendingUp className="w-3 h-3 text-[#C6A86B]" /> +280% Organic
          </div>
        </div>

        {/* SUB-STAGE 02: AEO */}
        <div style={panelMotion(1)} className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full rounded-3xl p-[1.5px] overflow-hidden shadow-[0_24px_60px_-22px_rgba(5,8,17,0.45)]">
            <div
              aria-hidden="true"
              className="ch3-conic-spin pointer-events-none absolute -inset-[60%]"
              style={{
                background:
                  'conic-gradient(from 180deg, transparent 0deg, #C6A86B 50deg, #1D349A 120deg, #60A5FA 165deg, transparent 215deg, transparent 360deg)',
              }}
            />

            <div className={`relative rounded-[22px] p-3.5 sm:p-5 space-y-2 sm:space-y-2.5 overflow-hidden ${cardCls}`}>
              <div className={`rounded-xl border px-3 py-1.5 flex items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[10px] ${darkMode ? 'bg-[#050811] border-white/10 text-[#9BA7C2]' : 'bg-[#F6F4EE] border-[#0B1226]/10 text-[#4E596E]'}`}>
                <span className="truncate">&ldquo;Best web &amp; digital marketing agency in Chennai?&rdquo;</span>
                <span className="shrink-0 text-[#C6A86B] font-bold">AI OVERVIEW</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0B1226] text-[#C6A86B] flex items-center justify-center shadow-md border border-[#C6A86B]/40">
                    <span className="ch3-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#C6A86B]" />
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 relative z-10" />
                  </div>
                  <div>
                    <div className={`font-mono text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider ${accentTextCls}`}>Direct AI Answer</div>
                    <div className={`font-mono text-[9px] sm:text-[9.5px] ${bodyCls}`}>Verified Schema &amp; Citations</div>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 sm:py-1 rounded-full bg-[#0B1226] border border-[#C6A86B]/40 text-[#C6A86B] font-mono text-[9.5px] sm:text-[10px] font-bold shadow">
                  Cited #1
                </span>
              </div>

              <div key={`aeo-lines-${searchTab === 1 && active ? 'on' : 'off'}`} className="space-y-1 text-[12px] sm:text-[14px] leading-[1.45] sm:leading-[1.52]">
                <p className={`${searchTab === 1 && active ? 'ch3-line-reveal' : ''} ${headingCls}`} style={{ animationDelay: '80ms' }}>
                  <strong>Akkurate Digital Solutions</strong> builds fast React websites,
                </p>
                <p className={`${searchTab === 1 && active ? 'ch3-line-reveal' : ''} ${headingCls}`} style={{ animationDelay: '240ms' }}>
                  runs measurable SEO and paid ad campaigns, and sets up
                </p>
                <p className={`${searchTab === 1 && active ? 'ch3-line-reveal' : ''} ${bodyCls}`} style={{ animationDelay: '400ms' }}>
                  instant WhatsApp CRM follow-ups for businesses across India &amp; Singapore.
                </p>
              </div>

              <svg viewBox="0 0 440 30" className="hidden sm:block w-full h-[24px] overflow-visible" aria-hidden="true">
                <path d="M220,0 C220,14 68,10 68,28" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeWidth="1.6" strokeDasharray="6 6" className={searchTab === 1 && active ? 'ch3-dash-flow' : ''} />
                <path d="M220,0 L220,28" fill="none" stroke="#C6A86B" strokeWidth="1.8" strokeDasharray="6 6" className={searchTab === 1 && active ? 'ch3-dash-flow' : ''} />
                <path d="M220,0 C220,14 372,10 372,28" fill="none" stroke={darkMode ? '#60A5FA' : '#1D349A'} strokeWidth="1.6" strokeDasharray="6 6" className={searchTab === 1 && active ? 'ch3-dash-flow' : ''} />
                <circle cx="220" cy="2" r="3.5" fill="#C6A86B" />
              </svg>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {['akkurate.in', 'Google 4.9/5', 'Schema JSON-LD'].map((chip, cIdx) => (
                  <div
                    key={chip}
                    className={`rounded-xl border px-2 py-1 sm:py-1.5 text-center font-mono text-[8.5px] sm:text-[10px] font-bold truncate ${softTileCls} ${searchTab === 1 && active ? 'ch3-line-reveal' : ''}`}
                    style={{ animationDelay: `${460 + cIdx * 120}ms` }}
                  >
                    ✓ {chip}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`ch3-float-b hidden sm:flex absolute -bottom-2 -left-2 z-30 items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-lg font-mono text-[10px] font-bold ${cardCls}`}>
            <Zap className="w-3 h-3 text-[#C6A86B]" /> 98.6% Citation Share
          </div>
        </div>

        {/* SUB-STAGE 03: GEO */}
        <div style={panelMotion(2)} className="absolute inset-0 flex flex-row items-center justify-center gap-3 sm:gap-7">
          <div className="relative w-[150px] h-[150px] sm:w-[232px] sm:h-[232px] shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 260 260" className="ch3-orbit-spin pointer-events-none absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)]" aria-hidden="true">
              <circle cx="130" cy="130" r="122" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="6 10" />
              <circle cx="130" cy="8" r="4" fill="#C6A86B" />
            </svg>
            <svg viewBox="0 0 240 240" className="ch3-orbit-rev pointer-events-none absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)]" aria-hidden="true">
              <circle cx="120" cy="120" r="112" fill="none" stroke="#C6A86B" strokeOpacity="0.42" strokeWidth="1.5" strokeDasharray="28 52" strokeLinecap="round" />
            </svg>

            <div
              className={`relative w-full h-full rounded-full border shadow-[0_24px_60px_-14px_rgba(5,8,17,0.42)] overflow-hidden ${darkMode ? 'border-[#C6A86B]/40' : 'border-[#1D349A]/20'}`}
              style={{
                background: darkMode
                  ? 'radial-gradient(circle at 34% 30%, #152563 0%, #0A1022 58%, #050811 100%)'
                  : 'radial-gradient(circle at 34% 30%, #FCFBF8 0%, #ECE8DE 56%, #D7DFEE 100%)',
              }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle cx="100" cy="100" r="88" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeOpacity="0.24" strokeWidth="1.2" />
                <ellipse cx="100" cy="100" rx="44" ry="88" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeOpacity="0.26" strokeWidth="1.2" />
                <ellipse cx="100" cy="100" rx="72" ry="88" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeOpacity="0.16" strokeWidth="1" />
                <ellipse cx="100" cy="100" rx="88" ry="30" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeOpacity="0.24" strokeWidth="1.1" />
                <ellipse cx="100" cy="100" rx="88" ry="58" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeOpacity="0.14" strokeWidth="1" />

                <path d="M118,118 Q86,52 54,84" fill="none" stroke="#C6A86B" strokeWidth="2.4" strokeDasharray="6 6" strokeLinecap="round" className={searchTab === 2 && active ? 'ch3-dash-flow' : ''} />
                <path d="M118,118 Q138,68 158,88" fill="none" stroke={darkMode ? '#60A5FA' : '#1D349A'} strokeWidth="2.2" strokeDasharray="5 6" strokeLinecap="round" className={searchTab === 2 && active ? 'ch3-dash-flow' : ''} />
                <path d="M118,118 Q106,154 74,142" fill="none" stroke="#C6A86B" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round" className={searchTab === 2 && active ? 'ch3-dash-flow' : ''} />

                {[
                  { x: 118, y: 118, r: 5.5, c: '#C6A86B', label: 'CHN' },
                  { x: 54, y: 84, r: 4, c: '#1D349A', label: 'LDN' },
                  { x: 158, y: 88, r: 4, c: '#60A5FA', label: 'SGP' },
                  { x: 74, y: 142, r: 3.6, c: '#C6A86B', label: 'DXB' },
                ].map((n, i) => (
                  <g key={i}>
                    <circle cx={n.x} cy={n.y} r={n.r * 2.2} fill="none" stroke={n.c} strokeOpacity="0.45" strokeWidth="1.2" />
                    <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} stroke="#FFFFFF" strokeWidth="1.4" />
                    <text x={n.x + 8} y={n.y + 3} fill={darkMode ? '#F5F3EE' : '#0B1226'} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">{n.label}</text>
                  </g>
                ))}
              </svg>
              <div aria-hidden="true" className="pointer-events-none absolute top-4 left-6 w-14 h-10 rounded-full bg-white/30 blur-md" />
            </div>

            <div className={`ch3-float-a hidden sm:flex absolute -top-2 left-0 z-20 items-center gap-1.5 px-2.5 py-1 rounded-full border shadow-md font-mono text-[9.5px] font-bold ${cardCls}`}>
              <span className="ch4-dot-pulse w-1.5 h-1.5 rounded-full bg-[#C6A86B]" /> Chennai → Global AI
            </div>
          </div>

          <div className={`relative rounded-3xl border shadow-[0_24px_56px_-20px_rgba(5,8,17,0.34)] p-3.5 sm:p-5 text-center space-y-2 sm:space-y-2.5 ${cardCls}`}>
            <div className="relative w-20 h-20 sm:w-26 sm:h-26 mx-auto">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <linearGradient id="akk-geo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C6A86B" />
                    <stop offset="100%" stopColor="#1D349A" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="47" fill="none" stroke={darkMode ? '#C6A86B' : '#1D349A'} strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 5" />
                <circle cx="50" cy="50" r="42" fill="none" stroke={darkMode ? '#101830' : '#EDE9DF'} strokeWidth="7.5" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#akk-geo-grad)"
                  strokeWidth="7.5"
                  strokeDasharray="263.89"
                  strokeDashoffset={geoDashOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                  style={{ transition: 'stroke-dashoffset 1000ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
                <text x="50" y="56" textAnchor="middle" fill={darkMode ? '#F5F3EE' : '#0B1226'} fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="27">
                  99
                </text>
              </svg>
            </div>
            <div>
              <div className={`font-mono text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-wider ${accentTextCls}`}>GEO Score</div>
              <div className={`font-mono text-[8.5px] sm:text-[9.5px] mt-0.5 ${bodyCls}`}>+4.2× AI Citations</div>
            </div>
            <div className={`pt-1.5 sm:pt-2 border-t border-current/10 font-mono text-[8px] sm:text-[9px] font-bold ${accentTextCls}`}>
              CHATGPT · GEMINI · PERPLEXITY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroBuildStage({ active, progress, bpIdx, onSelectBp, darkMode, reduced }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hover: false });
  const [sheenKey, setSheenKey] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);
  const activeBp = BUILD_BREAKPOINTS[bpIdx];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobileView(Boolean(mq.matches));
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    setSheenKey((k) => k + 1);
  }, [bpIdx]);

  const onMove = (e) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12, hover: true });
  };
  const onLeave = () => setTilt({ rx: 0, ry: 0, hover: false });

  const autoRx = reduced ? 0 : 4.5 - progress * 4.5;
  const autoRy = reduced ? 0 : -6.5 + progress * 9;
  const rx = tilt.hover ? tilt.rx : autoRx;
  const ry = tilt.hover ? tilt.ry : autoRy;

  const bodyCls = darkMode ? 'text-[#9BA7C2]' : 'text-[#4E596E]';
  const cardCls = darkMode
    ? 'bg-[#0A1022]/92 border-[#C6A86B]/30 text-[#F5F3EE]'
    : 'bg-[#FCFBF8]/95 border-[#0B1226]/14 text-[#0B1226]';

  // Compact height strictly on mobile so mockup never overlaps the CTA button above
  const frameH = isMobileView
    ? Math.min(182, Math.round(activeBp.h * 0.54))
    : Math.min(240, Math.round(activeBp.h * 0.71));

  const viewportMeta = [
    { tag: 'DESKTOP', dims: '1440 × 900', grid: '3-COL FLUID' },
    { tag: 'LAPTOP', dims: '1024 × 768', grid: '3-COL COMPACT' },
    { tag: 'TABLET', dims: '768 × 1024', grid: '2-COL ADAPTIVE' },
    { tag: 'MOBILE', dims: '390 × 844', grid: '1-COL TOUCH' },
  ][bpIdx];

  const vitals = [
    { v: '0.8s', l: 'LCP', frac: 0.96, delay: '0ms' },
    { v: '0.00', l: 'CLS', frac: 1.0, delay: '130ms' },
    { v: '62ms', l: 'INP', frac: 0.94, delay: '260ms' },
  ];

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ perspective: '1300px' }}
      className="relative w-full h-full flex flex-col items-center justify-center gap-2 px-1"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-4 bottom-4 h-24 lg:h-28 overflow-hidden" style={{ perspective: '600px' }}>
        <div
          className="ch4-grid-scroll w-full h-full opacity-55"
          style={{
            transform: 'rotateX(68deg) translateY(10px)',
            transformOrigin: 'bottom center',
            backgroundImage: darkMode
              ? 'linear-gradient(to right, rgba(198,168,107,0.20) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,168,107,0.20) 1px, transparent 1px)'
              : 'linear-gradient(to right, rgba(11,18,38,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,18,38,0.10) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            WebkitMaskImage: 'radial-gradient(ellipse at center bottom, black 25%, transparent 78%)',
            maskImage: 'radial-gradient(ellipse at center bottom, black 25%, transparent 78%)',
          }}
        />
      </div>

      <div className="relative z-10 flex items-center gap-2 font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.12em]">
        <span className={`hidden sm:inline h-px w-6 sm:w-10 ${darkMode ? 'bg-[#C6A86B]/45' : 'bg-[#0B1226]/20'}`} />
        <span className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border ${cardCls}`}>
          {viewportMeta.tag} · {viewportMeta.dims} · <span className="text-[#C6A86B]">{viewportMeta.grid}</span>
        </span>
        <span className={`hidden sm:inline h-px w-6 sm:w-10 ${darkMode ? 'bg-[#C6A86B]/45' : 'bg-[#0B1226]/20'}`} />
      </div>

      <div className="relative z-10 w-full flex items-center justify-center min-h-[186px] lg:min-h-[246px]">
        <div className={`ch3-float-a hidden xl:flex absolute left-1 top-6 z-20 items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-lg font-mono text-[10px] font-bold ${cardCls}`}>
          <span className="ch4-dot-pulse w-1.5 h-1.5 rounded-full bg-[#C6A86B]" /> Edge CDN · 19ms
        </div>
        <div className={`ch3-float-b hidden xl:flex absolute right-1 bottom-8 z-20 items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-lg font-mono text-[10px] font-bold ${cardCls}`}>
          <CheckCircle2 className="w-3 h-3 text-[#C6A86B]" /> Lighthouse 99/100
        </div>

        <div
          style={{
            width: `min(100%, ${activeBp.w}px)`,
            height: `${frameH}px`,
            borderRadius: `${activeBp.radius}px`,
            transform: `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`,
            transition: tilt.hover
              ? 'width 620ms cubic-bezier(0.22,1,0.36,1), height 620ms cubic-bezier(0.22,1,0.36,1), border-radius 460ms ease, transform 140ms ease-out'
              : 'width 620ms cubic-bezier(0.22,1,0.36,1), height 620ms cubic-bezier(0.22,1,0.36,1), border-radius 460ms ease, transform 640ms cubic-bezier(0.22,1,0.36,1)',
            boxShadow: darkMode
              ? '0 32px 72px -18px rgba(0,0,0,0.75), 0 0 0 1px rgba(198,168,107,0.28)'
              : '0 30px 64px -20px rgba(11,18,38,0.38), 0 0 0 1px rgba(11,18,38,0.16)',
          }}
          className="relative bg-[#070C1B] border-[3px] border-[#1E293B] p-2 sm:p-2.5 flex flex-col overflow-hidden"
        >
          <div
            key={`sheen-${sheenKey}`}
            aria-hidden="true"
            className="ch4-glass-sheen pointer-events-none absolute inset-y-0 w-1/3 z-30"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.26), transparent)' }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2 px-2 pb-1.5 text-white/75 shrink-0">
            {activeBp.mobile ? (
              <div className="w-full flex items-center justify-center py-0.5">
                <div className="w-14 h-3 rounded-full bg-black/80 border border-white/10 flex items-center justify-end pr-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6A86B]" />
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FFBD2E]" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <div className="flex-1 max-w-[190px] h-4 rounded-full bg-white/10 text-[8.5px] font-mono flex items-center justify-center gap-1 truncate px-2">
                  <span className="ch4-dot-pulse w-1.5 h-1.5 rounded-full bg-[#C6A86B]" />
                  akkurate.in
                </div>
                <span className="font-mono text-[9px] text-[#C6A86B]">{activeBp.label}px</span>
              </>
            )}
          </div>

          <div className="relative flex-1 rounded-[12px] bg-[#F6F4EE] overflow-hidden p-2 sm:p-3">
            {active && !activeBp.mobile && (
              <div
                aria-hidden="true"
                className="hero-deploy-toast pointer-events-none absolute top-2 right-2 z-30 px-2 py-0.5 rounded-full bg-[#0B1226]/90 text-[#C6A86B] border border-[#C6A86B]/35 font-mono text-[7.5px] font-bold shadow"
              >
                ✓ BUILD LIVE · 19MS
              </div>
            )}

            {active && !activeBp.mobile && (
              <div aria-hidden="true" className="ch4-cursor-hop pointer-events-none absolute top-0 left-0 z-20 flex items-center gap-1">
                <span className="w-3.5 h-3.5 rounded-tl-sm rounded-br-full rounded-tr-full rounded-bl-full bg-[#0B1226] border border-[#C6A86B] shadow-md" />
                <span className="px-1.5 py-0.5 rounded bg-[#0B1226] text-[#C6A86B] font-mono text-[7.5px] font-bold shadow">
                  {bpIdx === 2 ? 'grid-2' : 'grid-3'}
                </span>
              </div>
            )}

            <div className={active ? 'ch4-mini-scroll space-y-2' : 'space-y-2'}>
              <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-white border border-[#0B1226]/10 shadow-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1D349A]" />
                  <span className="h-2 w-10 rounded-full bg-[#0B1226]/80" />
                </div>
                {!activeBp.mobile && (
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-6 rounded-full bg-[#CBD5E1]" />
                    <span className="h-1.5 w-6 rounded-full bg-[#CBD5E1]" />
                    <span className="h-3.5 w-11 rounded-full bg-[#0B1226]" />
                  </div>
                )}
              </div>

              <div className="grid gap-2 transition-all duration-500" style={{ gridTemplateColumns: `repeat(${activeBp.cols}, minmax(0, 1fr))` }}>
                <div className={`${activeBp.cols >= 2 ? 'col-span-2' : 'col-span-1'} rounded-xl bg-gradient-to-br from-[#0B1226] via-[#152563] to-[#1D349A] p-2.5 sm:p-3 text-white flex flex-col justify-between gap-2 relative overflow-hidden`}>
                  <div className="space-y-1.5">
                    <div className="h-2 w-12 rounded-full bg-[#C6A86B]" />
                    <div className="h-3 w-4/5 rounded bg-white/95" />
                    <div className="h-2 w-3/5 rounded bg-white/45" />
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <div className="relative overflow-hidden h-5 w-16 rounded-full bg-[#F6F4EE] text-[#0B1226] flex items-center justify-center font-mono text-[7px] font-bold">
                      LAUNCH
                    </div>
                    <div className="flex items-end gap-1 h-6">
                      {[0.55, 0.9, 0.65, 1, 0.8].map((h, bIdx) => (
                        <span key={bIdx} className="ch4-wave-bar w-1.5 rounded-t bg-[#C6A86B]" style={{ height: `${Math.round(h * 100)}%`, animationDelay: `${bIdx * 180}ms` }} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-[#0B1226]/10 p-2 flex flex-col justify-between gap-1.5 shadow-xs">
                  <div className="w-5 h-5 rounded-lg bg-[#EDE9DF] flex items-center justify-center">
                    <Zap className="w-3 h-3 text-[#1D349A]" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 w-10 rounded bg-[#0B1226]" />
                    <div className="h-1.5 w-full rounded bg-[#CBD5E1]" />
                  </div>
                </div>

                <div className="rounded-xl bg-white border border-[#0B1226]/10 p-2 flex flex-col justify-between gap-1.5 shadow-xs">
                  <div className="w-5 h-5 rounded-lg bg-[#EDE9DF] flex items-center justify-center">
                    <TrendingUp className="w-3 h-3 text-[#1D349A]" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 w-12 rounded bg-[#C6A86B]" />
                    <div className="h-1.5 w-4/5 rounded bg-[#CBD5E1]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {activeBp.mobile && (
            <div className="shrink-0 pt-1 flex justify-center">
              <span className="w-12 h-1 rounded-full bg-white/40" />
            </div>
          )}
        </div>
      </div>

      <div className="relative z-20 flex flex-wrap items-center justify-center gap-2.5 sm:gap-5">
        <div className={`relative rounded-full p-1 border shadow-md backdrop-blur-md overflow-hidden ${darkMode ? 'bg-[#0A1022]/90 border-[#C6A86B]/30' : 'bg-[#FCFBF8]/95 border-[#0B1226]/14'}`}>
          <div className="relative grid grid-cols-4 w-[198px] sm:w-[232px]">
            <div
              aria-hidden="true"
              style={{
                width: '25%',
                transform: `translate3d(${bpIdx * 100}%, 0, 0)`,
                transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="absolute inset-y-0 left-0 rounded-full bg-[#1D349A] shadow"
            />
            {BUILD_BREAKPOINTS.map((bp, i) => (
              <button
                key={bp.label}
                type="button"
                onClick={() => onSelectBp(i)}
                className={`relative z-10 py-1 rounded-full font-mono text-[9.5px] sm:text-[10.5px] font-bold cursor-pointer transition-colors ${bpIdx === i ? 'text-white' : bodyCls}`}
              >
                {bp.label}
              </button>
            ))}
          </div>
          {!reduced && (
            <div className="mt-0.5 mx-2 h-[2px] rounded-full bg-[#1D349A]/15 overflow-hidden">
              <div className="h-full origin-left bg-gradient-to-r from-[#C6A86B] to-[#1D349A]" style={{ transform: `scaleX(${Math.max(0.06, Math.min(1, progress)).toFixed(4)})` }} />
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {vitals.map((cw) => {
            const circ = 169.65;
            const dash = active ? circ * (1 - cw.frac) : circ;
            return (
              <div key={cw.l} className={`relative w-11 h-11 sm:w-14 sm:h-14 rounded-full border shadow-md flex items-center justify-center ${darkMode ? 'bg-[#0A1022] border-[#C6A86B]/30' : 'bg-[#FCFBF8] border-[#0B1226]/12'}`}>
                <svg viewBox="0 0 64 64" className="w-full h-full">
                  <defs>
                    <linearGradient id={`akk-cwv-${cw.l}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#C6A86B" />
                      <stop offset="100%" stopColor="#1D349A" />
                    </linearGradient>
                  </defs>
                  <circle cx="32" cy="32" r="27" fill="none" stroke={darkMode ? '#101830' : '#EDE9DF'} strokeWidth="4.5" />
                  <circle
                    cx="32"
                    cy="32"
                    r="27"
                    fill="none"
                    stroke={`url(#akk-cwv-${cw.l})`}
                    strokeWidth="4.5"
                    strokeDasharray={circ}
                    strokeDashoffset={dash}
                    strokeLinecap="round"
                    transform="rotate(-90 32 32)"
                    style={{ transition: `stroke-dashoffset 880ms cubic-bezier(0.22,1,0.36,1) ${cw.delay}` }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                  <span className={`font-mono text-[8.5px] sm:text-[9.5px] font-bold ${darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}>{cw.v}</span>
                  <span className={`font-mono text-[6.5px] sm:text-[7px] font-bold mt-0.5 ${bodyCls}`}>{cw.l}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ScrollStoryHero({ darkMode, reduced, onOpenBooking }) {
  const runwayRef = useRef(null);
  const videoRef = useRef(null);
  const scrubBarRef = useRef(null);

  const targetTimeRef = useRef(0);
  const displayTimeRef = useRef(0);
  const durationRef = useRef(0);
  const lastIssuedSeekRef = useRef(-1);
  const scrollRafRef = useRef(0);
  const scrubRafRef = useRef(0);
  const lastTsRef = useRef(0);
  const lastReactPRef = useRef(-1);
  const initDoneRef = useRef(false);
  const primedRef = useRef(false);
  const savedFractionRef = useRef(null);
  const activeVideoSrc = darkMode ? DARK_HANDSHAKE_VIDEO_SRC : HANDSHAKE_VIDEO_SRC;

  const [progress, setProgress] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [swatchBurst, setSwatchBurst] = useState(0);
  const [manualBrandPhase, setManualBrandPhase] = useState(null);
  const [manualSearchTab, setManualSearchTab] = useState(null);
  const [manualBpIdx, setManualBpIdx] = useState(null);
  const [reducedChapter, setReducedChapter] = useState(0);
  const [isMobileHero, setIsMobileHero] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobileHero(Boolean(mq.matches));
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const exactLogo = useExactLogoMask(EXACT_LOGO_SRC);

  useEffect(() => {
    const v = videoRef.current;

    const paintScrubBar = (time, dur) => {
      if (!scrubBarRef.current || dur <= 0) return;
      const frac = Math.max(0, Math.min(1, time / Math.max(0.001, dur - 0.05)));
      scrubBarRef.current.style.transform = `scaleX(${frac.toFixed(4)})`;
    };

    const runScrub = () => {
      if (HANDSHAKE_MODE !== 'scroll' || reduced || isMobileHero || scrubRafRef.current) return;
      lastTsRef.current = 0;

      const step = (now) => {
        scrubRafRef.current = 0;
        const vid = videoRef.current;
        const dur = durationRef.current;
        if (!vid || dur <= 0) return;

        const dt = lastTsRef.current
          ? Math.min(0.05, Math.max(0.001, (now - lastTsRef.current) / 1000))
          : 1 / 60;
        lastTsRef.current = now;

        const target = targetTimeRef.current;
        const diff = target - displayTimeRef.current;
        const alpha = 1 - Math.exp(-8.5 * dt);

        if (Math.abs(diff) > 0.003) {
          displayTimeRef.current += diff * alpha;
        } else {
          displayTimeRef.current = target;
        }

        const nextTime = Math.max(0, Math.min(dur - 0.05, displayTimeRef.current));
        paintScrubBar(nextTime, dur);

        if (vid.readyState >= 1 && !vid.seeking && Math.abs(nextTime - lastIssuedSeekRef.current) > 0.006) {
          lastIssuedSeekRef.current = nextTime;
          try {
            vid.currentTime = nextTime;
          } catch {}
        }

        if (Math.abs(target - displayTimeRef.current) > 0.003) {
          scrubRafRef.current = requestAnimationFrame(step);
        } else {
          lastTsRef.current = 0;
        }
      };

      scrubRafRef.current = requestAnimationFrame(step);
    };

    const onSeeked = () => {
      const vid = videoRef.current;
      const dur = durationRef.current;
      if (!vid || dur <= 0 || reduced || HANDSHAKE_MODE !== 'scroll') return;
      const desired = Math.max(0, Math.min(dur - 0.05, displayTimeRef.current));
      if (!vid.seeking && Math.abs(desired - lastIssuedSeekRef.current) > 0.01) {
        lastIssuedSeekRef.current = desired;
        try {
          vid.currentTime = desired;
        } catch {}
      }
      if (Math.abs(targetTimeRef.current - displayTimeRef.current) > 0.003) {
        runScrub();
      }
    };

    v?.addEventListener('seeked', onSeeked);

    if (reduced) {
      return () => {
        v?.removeEventListener('seeked', onSeeked);
        if (scrubRafRef.current) {
          cancelAnimationFrame(scrubRafRef.current);
          scrubRafRef.current = 0;
        }
      };
    }

    const compute = () => {
      scrollRafRef.current = 0;
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / scrollable));

      const vp = Math.max(0, Math.min(1, p / 0.22));
      if (isMobileHero) {
        if (scrubBarRef.current) {
          scrubBarRef.current.style.transform = `scaleX(${vp.toFixed(4)})`;
        }
      } else if (durationRef.current > 0 && HANDSHAKE_MODE === 'scroll') {
        targetTimeRef.current = Math.max(0, Math.min(durationRef.current - 0.05, vp * durationRef.current));
        runScrub();
      }

      if (Math.abs(p - lastReactPRef.current) > 0.001) {
        lastReactPRef.current = p;
        setProgress(p);
      }
    };

    const onScroll = () => {
      if (!scrollRafRef.current) {
        scrollRafRef.current = requestAnimationFrame(compute);
      }
    };

    const unlockMobile = () => {
      if (primedRef.current) return;
      const vid = videoRef.current;
      if (!vid) return;
      primedRef.current = true;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (isMobileHero) return;
            vid.pause();
            const dur = durationRef.current;
            if (dur > 0) {
              const target = Math.max(0, Math.min(dur - 0.05, targetTimeRef.current));
              displayTimeRef.current = target;
              lastIssuedSeekRef.current = target;
              vid.currentTime = target;
              paintScrubBar(target, dur);
            }
          })
          .catch(() => {});
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('touchstart', unlockMobile, { once: true, passive: true });

    return () => {
      v?.removeEventListener('seeked', onSeeked);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('touchstart', unlockMobile);
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
      if (scrubRafRef.current) cancelAnimationFrame(scrubRafRef.current);
    };
  }, [reduced, isMobileHero]);

  useEffect(() => {
    const v = videoRef.current;
    if (durationRef.current > 0) {
      savedFractionRef.current = Math.max(0, Math.min(1, displayTimeRef.current / durationRef.current));
    } else if (v && Number.isFinite(v.duration) && v.duration > 0) {
      savedFractionRef.current = Math.max(0, Math.min(1, v.currentTime / v.duration));
    }

    initDoneRef.current = false;
    durationRef.current = 0;
    lastIssuedSeekRef.current = -1;
    setVideoError(false);

    if (v) {
      v.load();
    }
  }, [activeVideoSrc]);

  const handleVideoReady = () => {
    const v = videoRef.current;
    if (!v || !Number.isFinite(v.duration) || v.duration <= 0) return;
    if (initDoneRef.current && durationRef.current > 0) return;

    initDoneRef.current = true;
    durationRef.current = v.duration;
    v.muted = true;
    if (isMobileHero && !reduced) {
   v.play().catch(() => {});
   setVideoError(false);
   return;
 }
 v.pause();
    setVideoError(false);

    let liveVp = savedFractionRef.current;
    if (liveVp === null) {
      if (!reduced) {
        const el = runwayRef.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
          const p = Math.max(0, Math.min(1, -rect.top / scrollable));
          liveVp = Math.max(0, Math.min(1, p / 0.22));
        } else {
          liveVp = 0;
        }
      } else {
        liveVp = 0.62;
      }
    }
    savedFractionRef.current = null;

    const clamped = Math.max(0, Math.min(v.duration - 0.05, liveVp * v.duration));
    targetTimeRef.current = clamped;
    displayTimeRef.current = clamped;
    lastIssuedSeekRef.current = clamped;

    if (scrubBarRef.current) {
      scrubBarRef.current.style.transform = `scaleX(${liveVp.toFixed(4)})`;
    }

    try {
      v.currentTime = clamped;
    } catch {}
  };

  const effectiveP = reduced ? HERO_CHAPTER_META[reducedChapter].anchor : progress;
  const activeChapter = effectiveP < 0.245 ? 0 : effectiveP < 0.495 ? 1 : effectiveP < 0.745 ? 2 : 3;

  // Mobile only: play smoothly on Chapter 01, pause on Chapters 02–04
  useEffect(() => {
    if (!isMobileHero || reduced) return;
    const v = videoRef.current;
    if (!v) return;
    if (activeChapter === 0) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [activeChapter, isMobileHero, reduced, activeVideoSrc]);

  const chOpacity = (idx) => {
    const ranges = [
      [0.0, 0.0, 0.22, 0.255],
      [0.235, 0.265, 0.47, 0.505],
      [0.485, 0.515, 0.72, 0.755],
      [0.735, 0.765, 1.0, 1.01],
    ];
    const [a, b, c, d] = ranges[idx];
    if (effectiveP < a || effectiveP > d) return 0;
    if (effectiveP < b) return Math.max(0, (effectiveP - a) / Math.max(0.001, b - a));
    if (effectiveP > c) return Math.max(0, 1 - (effectiveP - c) / Math.max(0.001, d - c));
    return 1;
  };

  const brandProg = Math.max(0, Math.min(1, (effectiveP - 0.25) / 0.235));
  const autoBrandPhase = brandProg < 0.34 ? 0 : brandProg < 0.68 ? 1 : 2;
  const brandPhase = manualBrandPhase !== null ? manualBrandPhase : autoBrandPhase;

  const searchProg = Math.max(0, Math.min(1, (effectiveP - 0.50) / 0.235));
  const autoSearchTab = searchProg < 0.34 ? 0 : searchProg < 0.68 ? 1 : 2;
  const searchTab = manualSearchTab !== null ? manualSearchTab : autoSearchTab;

  const buildProg = Math.max(0, Math.min(1, (effectiveP - 0.75) / 0.22));
  const autoBpIdx = buildProg < 0.25 ? 0 : buildProg < 0.50 ? 1 : buildProg < 0.75 ? 2 : 3;
  const bpIdx = manualBpIdx !== null ? manualBpIdx : autoBpIdx;

  const jumpToChapter = (idx) => {
    if (reduced) {
      setReducedChapter(idx);
      return;
    }
    const el = runwayRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + (window.scrollY || 0);
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + HERO_CHAPTER_META[idx].anchor * scrollable, behavior: 'smooth' });
  };

  const c1Op = chOpacity(0);
  const c2Op = chOpacity(1);
  const c3Op = chOpacity(2);
  const c4Op = chOpacity(3);

  const badgeCls = darkMode
    ? 'bg-[#0A1022]/90 border-[#C6A86B]/30 text-[#C6A86B]'
    : 'bg-[#FCFBF8]/95 border-[#0B1226]/14 text-[#1D349A]';
  const headingCls = darkMode ? 'text-[#F5F3EE]' : 'text-[#0B1226]';
  const accentTextCls = darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]';
  const bodyCls = darkMode ? 'text-[#9BA7C2]' : 'text-[#4E596E]';
  const sectionBg = darkMode ? '#050811' : '#F6F4EE';

  const lightVideoMask = {
    WebkitMaskImage:
      'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
    WebkitMaskComposite: 'source-in',
    maskImage:
      'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
    maskComposite: 'intersect',
  };

  return (
    <section
      id="hero"
      ref={runwayRef}
      className={reduced ? 'relative w-full' : 'relative w-full h-[480vh] sm:h-[680vh] md:h-[1080vh]'}
      style={{ backgroundColor: sectionBg }}
    >
      <div
        className={reduced ? 'relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-center' : 'sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-center'}
        style={{ backgroundColor: sectionBg, transition: 'background-color 350ms ease' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: darkMode
              ? 'radial-gradient(62% 55% at 72% 46%, rgba(29,52,154,0.28), transparent 72%), radial-gradient(45% 40% at 18% 82%, rgba(198,168,107,0.08), transparent 70%)'
              : 'radial-gradient(60% 50% at 70% 48%, rgba(29,52,154,0.07), transparent 70%), radial-gradient(40% 40% at 15% 85%, rgba(198,168,107,0.08), transparent 70%)',
          }}
        />

        {/* Main Content Grid — Mobile Stacked With Dedicated Non-Overlapping Slots; Desktop Untouched */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-[70px] pb-4 lg:pt-[72px] lg:pb-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-start lg:items-center">
          {/* LEFT NARRATIVE COLUMN */}
          <div className="lg:col-span-5 relative h-[215px] sm:h-[250px] lg:h-auto lg:min-h-[260px] flex items-center">
            <div style={{ opacity: c1Op, transform: `translate3d(0, ${(1 - c1Op) * 18}px, 0)`, pointerEvents: activeChapter === 0 ? 'auto' : 'none' }} className="absolute inset-x-0 space-y-2.5 sm:space-y-4">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] sm:text-[10.5px] font-bold tracking-[0.18em] ${badgeCls}`}>
                <span className="w-5 h-5 rounded-full bg-[#1D349A] text-white text-[10px] flex items-center justify-center">01</span>
                PARTNERSHIP
              </div>
              <h1 className={`font-display font-bold text-[28px] sm:text-5xl lg:text-[54px] tracking-[-0.03em] leading-[1.05] ${headingCls}`}>
                AI Speed.
                <br />
                Human Strategy.
                <br />
                <span className={`font-serif-lux font-bold ${accentTextCls}`}>AKKURATE</span> Results.
              </h1>
              <p className={`text-[13.5px] sm:text-[16px] leading-[1.55] max-w-md ${bodyCls}`}>
                We combine AI-assisted workflows with senior engineering, design, and marketing to bring you faster launches and measurable ROI.
              </p>
            </div>

            <div style={{ opacity: c2Op, transform: `translate3d(0, ${(1 - c2Op) * 18}px, 0)`, pointerEvents: activeChapter === 1 ? 'auto' : 'none' }} className="absolute inset-x-0 space-y-2.5 sm:space-y-4">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] sm:text-[10.5px] font-bold tracking-[0.18em] ${badgeCls}`}>
                <span className="w-5 h-5 rounded-full bg-[#1D349A] text-white text-[10px] flex items-center justify-center">02</span>
                BRAND IDENTITY
              </div>
              <h2 className={`font-display font-bold text-[28px] sm:text-5xl lg:text-[52px] tracking-[-0.03em] leading-[1.06] ${headingCls}`}>
                Precision Brand
                <br />
                <span className={`font-serif-lux font-bold ${accentTextCls}`}>Identity Systems</span>
              </h2>
              <p className={`text-[13.5px] sm:text-[15.5px] leading-[1.55] max-w-md ${bodyCls}`}>
                {brandPhase === 0
                  ? 'Every logo is drafted on a balanced vector grid so it stays sharp on mobile screens, websites, and print.'
                  : brandPhase === 1
                    ? 'Paired with clear color tokens and typography rules so your team stays visually consistent everywhere.'
                    : 'Delivered ready-to-use across business cards, web favicons, packaging, and social media kits.'}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {['01 Grid', '02 Tokens', '03 Mockups'].map((step, i) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setManualBrandPhase(i)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] font-bold cursor-pointer transition-all ${
                      brandPhase === i
                        ? 'bg-[#1D349A] text-white border-[#1D349A] shadow-sm scale-105'
                        : darkMode
                          ? 'bg-[#0A1022]/80 border-[#C6A86B]/25 text-[#9BA7C2]'
                          : 'bg-[#FCFBF8]/80 border-[#0B1226]/14 text-[#4E596E]'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${brandPhase === i ? 'ch4-dot-pulse bg-[#C6A86B]' : 'bg-current opacity-40'}`} />
                    {step}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ opacity: c3Op, transform: `translate3d(0, ${(1 - c3Op) * 18}px, 0)`, pointerEvents: activeChapter === 2 ? 'auto' : 'none' }} className="absolute inset-x-0 space-y-2.5 sm:space-y-4">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] sm:text-[10.5px] font-bold tracking-[0.18em] ${badgeCls}`}>
                <span className="w-5 h-5 rounded-full bg-[#1D349A] text-white text-[10px] flex items-center justify-center">03</span>
                SEARCH
              </div>
              <h2 className={`font-display font-bold text-[28px] sm:text-5xl lg:text-[50px] tracking-[-0.03em] leading-[1.06] ${headingCls}`}>
                Precision SEO, AEO
                <br />
                <span className={`font-serif-lux font-bold ${accentTextCls}`}>&amp; GEO Visibility</span>
              </h2>
              <p className={`text-[13.5px] sm:text-[15.5px] leading-[1.55] max-w-md ${bodyCls}`}>
                {searchTab === 0
                  ? 'Win top Google positions with fast page speeds, clean technical SEO, and content buyers actually search for.'
                  : searchTab === 1
                    ? 'Format your site with clear schema so Google AI Overviews and voice search recommend your business first.'
                    : 'Get cited across ChatGPT, Gemini, and Perplexity when decision-makers compare vendors in your industry.'}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {['01 SEO', '02 AEO', '03 GEO'].map((step, i) => (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setManualSearchTab(i)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] font-bold cursor-pointer transition-all ${
                      searchTab === i
                        ? 'bg-[#1D349A] text-white border-[#1D349A] shadow-sm scale-105'
                        : darkMode
                          ? 'bg-[#0A1022]/80 border-[#C6A86B]/25 text-[#9BA7C2]'
                          : 'bg-[#FCFBF8]/80 border-[#0B1226]/14 text-[#4E596E]'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${searchTab === i ? 'ch4-dot-pulse bg-[#C6A86B]' : 'bg-current opacity-40'}`} />
                    {step}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ opacity: c4Op, transform: `translate3d(0, ${(1 - c4Op) * 18}px, 0)`, pointerEvents: activeChapter === 3 ? 'auto' : 'none' }} className="absolute inset-x-0 space-y-2.5 sm:space-y-4">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] sm:text-[10.5px] font-bold tracking-[0.18em] ${badgeCls}`}>
                <span className="w-5 h-5 rounded-full bg-[#1D349A] text-white text-[10px] flex items-center justify-center">04</span>
                BUILD
              </div>
              <h2 className={`font-display font-bold text-[28px] sm:text-5xl lg:text-[52px] tracking-[-0.03em] leading-[1.06] ${headingCls}`}>
                High-Velocity Web
                <br />
                <span className={`font-serif-lux font-bold ${accentTextCls}`}>Experiences</span>
              </h2>
              <p className={`text-[13.5px] sm:text-[15.5px] leading-[1.55] max-w-md ${bodyCls}`}>
                Sub-second websites and web apps built to convert visitors smoothly across 1440px desktops, tablets, and mobile phones.
              </p>
              <div className="pt-0.5 flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={() => onOpenBooking()}
                  className="relative overflow-hidden inline-flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#0B1226] hover:bg-[#1D349A] text-[#F5F3EE] text-[13px] sm:text-[14px] font-semibold shadow-lg transition cursor-pointer border border-[#C6A86B]/45"
                >
                  <span aria-hidden="true" className="ch4-btn-sheen pointer-events-none absolute inset-y-0 w-1/3" style={{ background: 'linear-gradient(90deg, transparent, rgba(198,168,107,0.32), transparent)' }} />
                  <span className="relative z-10 inline-flex items-center gap-2">
                    Book a Strategy Call <ArrowRight className="w-4 h-4 text-[#C6A86B]" />
                  </span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL STAGE COLUMN — Clean Bounded Height on Mobile (No Overlap), Desktop Untouched */}
          <div className="lg:col-span-7 relative w-full h-[305px] sm:h-[375px] lg:h-[min(500px,calc(100dvh-112px))] overflow-hidden lg:overflow-visible flex items-center justify-center">
            <div style={{ pointerEvents: activeChapter === 0 ? 'auto' : 'none' }} className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div
                style={{
                  opacity: c1Op,
                  transform: `scale(${0.95 + c1Op * 0.05})`,
                  ...lightVideoMask,
                }}
                className={
                  darkMode
                    ? 'relative w-full max-w-[700px] aspect-video mix-blend-lighten overflow-hidden'
                    : 'relative w-full max-w-[700px] aspect-video mix-blend-multiply overflow-hidden'
                }
              >
                {!videoError ? (
                  <video
                    ref={videoRef}
                    src={activeVideoSrc}
                    muted
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    onLoadedMetadata={handleVideoReady}
                    onLoadedData={handleVideoReady}
                    onCanPlay={handleVideoReady}
                    onError={() => setVideoError(true)}
                    style={{
                      filter: darkMode
                        ? 'brightness(1.04) contrast(1.06) saturate(1.05)'
                        : 'brightness(1.06) contrast(1.07) saturate(1.08)',
                      transform: 'translateZ(0)',
                      willChange: 'transform',
                      backfaceVisibility: 'hidden',
                    }}
                    className="w-full h-full object-cover object-center select-none"
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center rounded-2xl border px-4 font-mono text-xs text-center ${badgeCls}`}>
                    Place your animation at <strong>public{activeVideoSrc}</strong> and refresh.
                  </div>
                )}
              </div>

              {!reduced && !videoError && (
                <div style={{ opacity: c1Op }} className="pointer-events-none shrink-0 w-40 sm:w-52 h-[2px] rounded-full bg-[#1D349A]/15 overflow-hidden">
                  <div ref={scrubBarRef} className="h-full origin-left rounded-full bg-gradient-to-r from-[#C6A86B] to-[#1D349A]" style={{ transform: 'scaleX(0)' }} />
                </div>
              )}
            </div>

            <div
              style={{
                opacity: c2Op,
                transform: `translate3d(0, ${(1 - c2Op) * 16}px, 0) scale(${0.95 + c2Op * 0.05})`,
                pointerEvents: activeChapter === 1 ? 'auto' : 'none',
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <HeroBrandStage
                active={activeChapter === 1}
                progress={brandProg}
                phase={brandPhase}
                onSelectPhase={(i) => setManualBrandPhase(i)}
                exactLogo={exactLogo}
                swatchIdx={swatchIdx}
                onSelectSwatch={(idx) => {
                  setSwatchIdx(idx);
                  setSwatchBurst(Date.now());
                }}
                swatchBurst={swatchBurst}
                darkMode={darkMode}
                reduced={reduced}
              />
            </div>

            <div
              style={{
                opacity: c3Op,
                transform: `translate3d(0, ${(1 - c3Op) * 16}px, 0) scale(${0.95 + c3Op * 0.05})`,
                pointerEvents: activeChapter === 2 ? 'auto' : 'none',
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <HeroSearchStage
                active={activeChapter === 2}
                progress={searchProg}
                searchTab={searchTab}
                onSelectTab={(i) => setManualSearchTab(i)}
                darkMode={darkMode}
                reduced={reduced}
              />
            </div>

            <div
              style={{
                opacity: c4Op,
                transform: `translate3d(0, ${(1 - c4Op) * 16}px, 0) scale(${0.95 + c4Op * 0.05})`,
                pointerEvents: activeChapter === 3 ? 'auto' : 'none',
              }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <HeroBuildStage
                active={activeChapter === 3}
                progress={buildProg}
                bpIdx={bpIdx}
                onSelectBp={(i) => setManualBpIdx(i)}
                darkMode={darkMode}
                reduced={reduced}
              />
            </div>
          </div>
        </div>

        {/* Right Side Vertical Chapter Rail (Desktop Only) */}
        <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-3">
          {HERO_CHAPTER_META.map((ch, idx) => {
            const isAct = activeChapter === idx;
            return (
              <button
                key={ch.num}
                type="button"
                onClick={() => jumpToChapter(idx)}
                title={`${ch.num} · ${ch.label}`}
                aria-label={`Jump to chapter ${ch.num} ${ch.label}`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  isAct
                    ? darkMode ? 'w-2 h-9 bg-[#C6A86B]' : 'w-2 h-9 bg-[#1D349A]'
                    : darkMode ? 'w-2 h-2 bg-[#C6A86B]/35 hover:bg-[#C6A86B]/70' : 'w-2 h-2 bg-[#1D349A]/30 hover:bg-[#1D349A]/60'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============== END OF PART 1 (PASTE PART 2 DIRECTLY BELOW) ==============
// ============================================================================
// 3B. INTERACTIVE ABOUT US SECTION (#about)
// ============================================================================
const ABOUT_MONTHS = [
  {
    m: 'M1',
    h: 36,
    lift: '+18%',
    roas: '2.1×',
    note: 'Audit & Tracking Live',
    detail: 'Full technical SEO audit, GA4 server-side CAPI setup, and conversion funnel baseline across web and CRM.',
    stats: [
      { l: 'Qualified Leads', v: '1.3×' },
      { l: 'CPA Drop', v: '-12%' },
      { l: 'Lead Reply', v: '< 15s' },
    ],
  },
  {
    m: 'M2',
    h: 48,
    lift: '+31%',
    roas: '2.8×',
    note: 'Brand & Funnel Launch',
    detail: 'High-speed landing pages, refreshed visual identity, and structured Google & Meta acquisition campaigns go live.',
    stats: [
      { l: 'Qualified Leads', v: '1.8×' },
      { l: 'CPA Drop', v: '-19%' },
      { l: 'Lead Reply', v: '< 10s' },
    ],
  },
  {
    m: 'M3',
    h: 44,
    lift: '+42%',
    roas: '3.2×',
    note: 'Creative Hook Testing',
    detail: 'Rapid Reels, ad-copy, and landing page A/B sprints isolate top-converting hooks and cut wasted ad spend.',
    stats: [
      { l: 'Qualified Leads', v: '2.2×' },
      { l: 'CPA Drop', v: '-26%' },
      { l: 'Lead Reply', v: '< 8s' },
    ],
  },
  {
    m: 'M4',
    h: 68,
    lift: '+59%',
    roas: '3.9×',
    note: 'AI WhatsApp Sync',
    detail: 'Official WhatsApp API bots qualify inbound inquiries in seconds and route hot prospects straight into your CRM.',
    stats: [
      { l: 'Qualified Leads', v: '2.9×' },
      { l: 'CPA Drop', v: '-32%' },
      { l: 'Lead Reply', v: '< 5s' },
    ],
  },
  {
    m: 'M5',
    h: 78,
    lift: '+74%',
    roas: '4.3×',
    note: 'SEO / AEO Scaling',
    detail: 'Authority content clusters and structured schema capture top organic rankings and AI answer citations.',
    stats: [
      { l: 'Qualified Leads', v: '3.5×' },
      { l: 'CPA Drop', v: '-35%' },
      { l: 'Lead Reply', v: '< 5s' },
    ],
  },
  {
    m: 'M6',
    h: 96,
    lift: '+88%',
    roas: '4.6×',
    note: 'Peak Compounding Lift',
    detail: 'Organic search, paid retargeting, LinkedIn authority, and automated follow-ups compound into predictable revenue.',
    stats: [
      { l: 'Qualified Leads', v: '4.2×' },
      { l: 'CPA Drop', v: '-38%' },
      { l: 'Lead Reply', v: '< 5s' },
    ],
  },
];

const ABOUT_CARD_STYLES = {
  mkt: { metric: '+280% ORGANIC', code: '01' },
  dev: { metric: '0.8S LOAD TIME', code: '02' },
  brand: { metric: '16+ BRAND KITS', code: '03' },
  ai: { metric: '< 5S AI REPLY', code: '04' },
  bi: { metric: 'LIVE CAPI / GA4', code: '05' },
  linkedin: { metric: 'B2B PIPELINE', code: '06' },
};

const ABOUT_CARD_IMAGES = {
  mkt: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-sfM2ByRp_LCl4uV28AFtYlFZnqGv-2GhHdc9ReqZ8w&s=10',
  // Replace the 4 URLs below by right-clicking each Pinterest image → "Copy image address" (i.pinimg.com/...)
  dev: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCZcO372wXxwFEmkwgi0Eek7VdDfNBDfKmTf9MeH0NLA&s=10',
  brand: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbKHKDagQnpmEo3M_eh5-bfpSmZjz4Bpkf_vy9Mv7VZA&s=10',
  ai: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFTqI1nQKjzbm7PgXDBvTThnR3loNMGHI_c9LwrRDJOROKKoWlIdaUN24&s=10',
  bi: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA96Ts1oDXwGwJ72QiHAqUbxajxHBkasOs5IHe-hwBNg&s=10',
  linkedin: 'https://media.licdn.com/dms/image/v2/D5612AQHtWkhFHTWSOw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1710753718823?e=2147483647&v=beta&t=5cG0SEe0wDrjh6LfE99wRD_6wC_CoRdeyEXsmZQ15xs',
};

function AboutSection({ darkMode, reduced, onOpenBooking }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [count, setCount] = useState({ lift: 0, roas: 0, speed: 0 });
  const [hoveredBar, setHoveredBar] = useState(5);
  const [hoveredCap, setHoveredCap] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setCount({ lift: 88, roas: 4.6, speed: 54 });
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1250;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      setCount({
        lift: Math.round(88 * ease),
        roas: Number((4.6 * ease).toFixed(1)),
        speed: Math.round(54 * ease),
      });
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced]);

  const handleCardMove = (e) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / Math.max(1, r.width);
    const py = (e.clientY - r.top) / Math.max(1, r.height);
    setTilt({ rx: (0.5 - py) * 7, ry: (px - 0.5) * 9, mx: px * 100, my: py * 100, active: true });
  };

  const resetCardTilt = () => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }));
  const activeMonth = ABOUT_MONTHS[hoveredBar];
  const activeCapStyle = hoveredCap ? ABOUT_CARD_STYLES[hoveredCap] : null;

  return (
    <section id="about" ref={sectionRef} className="scroll-mt-24 py-6 lg:py-7 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
        <div
          className="lg:col-span-5 flex flex-col"
          style={{
            perspective: '1100px',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translate3d(0,0,0)' : 'translate3d(-24px, 16px, 0)',
            transition: 'opacity 680ms ease, transform 760ms cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <div
            onPointerMove={handleCardMove}
            onPointerLeave={resetCardTilt}
            style={{
              transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: tilt.active ? 'transform 110ms ease-out' : 'transform 560ms cubic-bezier(0.22,1,0.36,1)',
            }}
            className="relative h-full flex-1 flex flex-col justify-between gap-3 overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0B1226] via-[#12204D] to-[#060B18] text-[#F5F3EE] p-4 sm:p-5 shadow-[0_28px_70px_-20px_rgba(5,8,17,0.62)] border border-[#C6A86B]/30"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-300" style={{ opacity: tilt.active ? 1 : 0.45, background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(198,168,107,0.24), transparent 65%)` }} />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.1]" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-[#C6A86B]/35 backdrop-blur-sm font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#C6A86B]">
                <span className="w-2 h-2 rounded-full bg-[#C6A86B] ch4-dot-pulse" />
                {hoveredCap ? activeCapStyle?.metric : 'LIVE GROWTH LIFT'}
              </span>
              <span className="font-mono text-[10.5px] font-semibold text-white/70">{activeMonth.m} · {activeMonth.roas}</span>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <div className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] leading-none">
                  {inView && hoveredBar !== 5 ? activeMonth.lift : `+${count.lift}%`}
                </div>
                <div className="text-[12px] text-[#E5D3A6] mt-1 font-semibold">{activeMonth.note}</div>
              </div>
              <div className="text-right px-3 py-1.5 rounded-2xl bg-white/6 border border-[#C6A86B]/25 backdrop-blur-sm">
                <div className="font-display font-bold text-xl text-[#C6A86B] leading-none">{hoveredBar !== 5 ? activeMonth.roas : `${count.roas}×`}</div>
                <div className="text-[10px] text-white/75 mt-0.5">Blended ROAS</div>
              </div>
            </div>

            <div className="relative z-10 rounded-2xl bg-white/[0.045] border border-white/10 p-3 space-y-2">
              <p className="text-[12px] text-[#CBD5E1] leading-[1.5]">
                {activeMonth.detail}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                {activeMonth.stats.map((st) => (
                  <div key={st.l} className="rounded-xl bg-[#060B18]/55 border border-white/8 px-2 py-1.5 text-center">
                    <div className="font-display font-bold text-[14px] text-[#C6A86B] leading-none">{st.v}</div>
                    <div className="font-mono text-[8px] uppercase tracking-wider text-white/65 mt-1 truncate">{st.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex items-end gap-2 h-16 sm:h-[72px]">
                {ABOUT_MONTHS.map((bar, i) => {
                  const isAct = hoveredBar === i;
                  return (
                    <button
                      key={bar.m}
                      type="button"
                      onMouseEnter={() => setHoveredBar(i)}
                      onFocus={() => setHoveredBar(i)}
                      aria-label={`${bar.m}: ${bar.lift} growth lift`}
                      className="group flex-1 h-full flex flex-col justify-end items-center gap-1 cursor-pointer outline-none"
                    >
                      <span
                        style={{
                          height: inView ? `${bar.h}%` : '8%',
                          transition: `height 700ms cubic-bezier(0.22,1,0.36,1) ${i * 75}ms, background 220ms ease, transform 220ms ease`,
                          transform: isAct ? 'scaleY(1.04)' : 'scaleY(1)',
                          transformOrigin: 'bottom',
                        }}
                        className={`w-full rounded-t-xl ${
                          isAct ? 'bg-gradient-to-t from-[#C6A86B] to-[#F1E2BE] shadow-[0_0_20px_rgba(198,168,107,0.45)]' : 'bg-white/18 group-hover:bg-white/32'
                        }`}
                      />
                      <span className={`font-mono text-[9.5px] font-bold transition-colors ${isAct ? 'text-[#C6A86B]' : 'text-white/50'}`}>{bar.m}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between gap-3 pt-2.5 border-t border-white/12 text-[12px] text-white/85">
              <span><strong className="text-[#C6A86B]">{count.speed}% faster turnaround</strong> uniting AI workflows with senior human execution.</span>
              <span className="shrink-0 w-8 h-8 rounded-full bg-white/8 border border-[#C6A86B]/30 flex items-center justify-center"><TrendingUp className="w-3.5 h-3.5 text-[#C6A86B]" /></span>
            </div>
          </div>
        </div>

        <div
          className="lg:col-span-7 flex flex-col justify-between space-y-3"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translate3d(0,0,0)' : 'translate3d(24px, 16px, 0)',
            transition: 'opacity 680ms ease 100ms, transform 760ms cubic-bezier(0.22,1,0.36,1) 100ms',
          }}
        >
          <div className="space-y-2.5">
            <SectionEyebrow label="About Us" />

            <h2 className="font-display font-bold text-2xl sm:text-4xl xl:text-[40px] leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
              Bored of campaigns?
              <br />
              <span className="font-serif-lux font-bold text-[var(--accent)]">
                We engineer compounding growth.
              </span>
            </h2>

            <p className="text-[14px] sm:text-[14.5px] text-[var(--muted)] leading-[1.58] max-w-2xl">
              From software architecture and AI automation to brand identity and performance marketing, every growth discipline operates under one roof—quietly synchronized around revenue.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 pt-0.5">
            {CAPABILITY_STRIP.map((item, idx) => {
              const Icon = item.icon;
              const st = ABOUT_CARD_STYLES[item.id] || { metric: 'BESPOKE', code: `0${idx + 1}` };
              const imgUrl = ABOUT_CARD_IMAGES[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredCap(item.id)}
                  onMouseLeave={() => setHoveredCap(null)}
                  onClick={() => onOpenBooking(item.goal)}
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'translate3d(0,0,0)' : 'translate3d(0, 16px, 0)',
                    transition: `opacity 560ms ease ${140 + idx * 65}ms, transform 620ms cubic-bezier(0.22,1,0.36,1) ${140 + idx * 65}ms, border-color 280ms ease`,
                  }}
                  className="group relative overflow-hidden text-left rounded-2xl border border-[var(--border)] hover:border-[#C6A86B] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[142px] bg-[var(--surface)] shadow-sm"
                >
                  {/* Full-Bleed Clear Image (~75% Visible) */}
                  {imgUrl && (
                    <img
                      src={imgUrl}
                      alt={item.label}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  )}

                  {/* Top Row: Icon + Number */}
                  <div className="relative z-10 flex items-center justify-between p-2 pb-0">
                    <div
                      className={`w-6 h-6 rounded-lg backdrop-blur-md border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
                        darkMode
                          ? 'bg-[#060B18]/65 border-white/20 text-[#C6A86B]'
                          : 'bg-white/80 border-white/90 text-[#1D349A] shadow-xs'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span
                      className={`px-1.5 py-0.5 rounded-full backdrop-blur-md border font-mono text-[8.5px] font-bold tracking-[0.12em] ${
                        darkMode
                          ? 'bg-[#060B18]/65 border-white/15 text-white/90'
                          : 'bg-white/80 border-white/90 text-[#0B1226] shadow-xs'
                      }`}
                    >
                      {st.code}
                    </span>
                  </div>

                  {/* Compact Bottom Text Strip (~25% Height, Light Frosted Blur Only Behind Text) */}
                  <div
                    className={`relative z-10 mt-auto px-2.5 py-2 backdrop-blur-md border-t ${
                      darkMode
                        ? 'bg-[#060B18]/72 border-white/15'
                        : 'bg-white/78 border-white/75'
                    }`}
                  >
                    <div
                      className={`font-display font-bold text-[12.5px] leading-tight truncate ${
                        darkMode ? 'text-white' : 'text-[#0B1226]'
                      }`}
                    >
                      {item.label}
                    </div>
                    <div
                      className={`text-[10.5px] mt-0.5 leading-tight truncate ${
                        darkMode ? 'text-white/80' : 'text-[#334155]'
                      }`}
                    >
                      {item.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-3 pt-4 pb-1 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-3.5 md:pt-4">
        {ABOUT_PILLARS.map((pillar, idx) => (
          <article key={pillar.title} className="lux-card snap-center shrink-0 w-[82vw] max-w-[300px] md:w-auto md:max-w-none rounded-2xl p-3.5">
            <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[var(--accent)]">0{idx + 1} · PRINCIPLE</span>
            <h3 className="font-display font-bold text-[15px] leading-snug text-[var(--ink)] mt-1">{pillar.title}</h3>
            <p className="text-[12.5px] leading-relaxed text-[var(--muted)] mt-1">{pillar.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// ============================================================================
// 3B-2. SCROLL-DRIVEN CORE GROWTH SYSTEM (#services) — NO PROGRESS LINES
// ============================================================================
function CoreGrowthSection({ darkMode, reduced, onOpenBooking }) {
  const runwayRef = useRef(null);
  const titleBoxRefs = useRef([]);
  const titleAccentRefs = useRef([]);
  const cardRefs = useRef([]);

  const targetPRef = useRef(0);
  const displayPRef = useRef(0);
  const activeIdxRef = useRef(0);
  const rafRef = useRef(0);
  const lastTsRef = useRef(0);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(Boolean(mq.matches));
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const useStickyStage = isDesktop && !reduced;
  const pillarAnchors = [0.04, 0.355, 0.665, 0.96];

  useEffect(() => {
    if (!useStickyStage) return;

    const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const getStagePos = (p) => {
      if (p <= 0.08) return 0;
      if (p < 0.31) return easeInOut((p - 0.08) / 0.23);
      if (p <= 0.40) return 1;
      if (p < 0.62) return 1 + easeInOut((p - 0.40) / 0.22);
      if (p <= 0.71) return 2;
      if (p < 0.92) return 2 + easeInOut((p - 0.71) / 0.21);
      return 3;
    };

    const paintFrame = (p) => {
      const stagePos = getStagePos(p);
      const nextActive = Math.max(0, Math.min(CORE_CAPABILITIES.length - 1, Math.round(stagePos)));

      if (nextActive !== activeIdxRef.current) {
        activeIdxRef.current = nextActive;
        setActiveIdx(nextActive);
      }

      for (let i = 0; i < CORE_CAPABILITIES.length; i++) {
        const focus = Math.max(0, 1 - Math.abs(i - stagePos));
        const boxEl = titleBoxRefs.current[i];
        if (boxEl) {
          const shiftX = Math.round(focus * 10);
          boxEl.style.transform = `translate3d(${shiftX}px, 0, 0)`;
        }

        const accentEl = titleAccentRefs.current[i];
        if (accentEl) {
          accentEl.style.transform = `scaleY(${focus.toFixed(3)})`;
          accentEl.style.opacity = focus.toFixed(3);
        }
      }

      for (let i = 0; i < CORE_CAPABILITIES.length; i++) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        const delta = i - stagePos;
        let ty = 0;
        let sc = 1;
        let op = 1;

        if (delta > 0) {
          const clamped = Math.min(1, delta);
          ty = clamped * 440;
          sc = 1 - clamped * 0.035;
          op = Math.max(0, 1 - clamped * 1.12);
        } else if (delta < 0) {
          const depth = Math.min(3, -delta);
          ty = -depth * 14;
          sc = 1 - depth * 0.032;
          op = Math.max(0.36, 1 - depth * 0.22);
        }

        const isSettledFront = Math.abs(delta) < 0.006;
        cardEl.style.transform = isSettledFront
          ? 'translate3d(0, 0, 0)'
          : `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
        cardEl.style.opacity = op.toFixed(3);
        cardEl.style.pointerEvents = Math.abs(delta) < 0.45 || delta < 0 ? 'auto' : 'none';
      }
    };

    const readScrollTarget = () => {
      const el = runwayRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const tick = (now) => {
      rafRef.current = 0;
      const dt = lastTsRef.current
        ? Math.min(0.05, Math.max(0.001, (now - lastTsRef.current) / 1000))
        : 1 / 60;
      lastTsRef.current = now;

      const target = targetPRef.current;
      const diff = target - displayPRef.current;
      const alpha = 1 - Math.exp(-11.5 * dt);

      if (Math.abs(diff) > 0.00025) {
        displayPRef.current += diff * alpha;
        paintFrame(displayPRef.current);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        displayPRef.current = target;
        paintFrame(target);
        lastTsRef.current = 0;
      }
    };

    const startLoop = () => {
      targetPRef.current = readScrollTarget();
      if (!rafRef.current) {
        lastTsRef.current = 0;
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const initialP = readScrollTarget();
    targetPRef.current = initialP;
    displayPRef.current = initialP;
    paintFrame(initialP);

    window.addEventListener('scroll', startLoop, { passive: true });
    window.addEventListener('resize', startLoop, { passive: true });

    return () => {
      window.removeEventListener('scroll', startLoop);
      window.removeEventListener('resize', startLoop);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [useStickyStage]);

  const jumpToPillar = (idx) => {
    if (!useStickyStage) {
      const cardEl = document.getElementById(`core-pillar-card-${idx}`);
      cardEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const el = runwayRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + (window.scrollY || 0);
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: top + pillarAnchors[idx] * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="services"
      ref={runwayRef}
      className={
        useStickyStage
          ? 'relative w-full lg:h-[420vh] border-y border-[var(--border)] bg-[var(--card)]/60'
          : 'scroll-mt-24 py-10 sm:py-14 border-y border-[var(--border)] bg-[var(--card)]/60'
      }
    >
      <div
        className={
        useStickyStage
          ? 'lg:sticky lg:top-0 lg:h-[100dvh] w-full flex items-start overflow-hidden'
          : 'w-full'
      }
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pt-[82px] lg:pb-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-3 lg:mb-2.5">
            <div className="space-y-1 max-w-2xl">
              <SectionEyebrow label="Core Growth System" />
              <h2 className="font-display font-bold text-2xl sm:text-3xl xl:text-[36px] tracking-[-0.03em] leading-[1.08] text-[var(--ink)]">
              Must-Haves to Scale
              <br />
              <span className="font-serif-lux font-bold text-[var(--accent)]">
                Your Enterprise
              </span>
            </h2>
            </div>

            {useStickyStage && (
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] font-mono text-[10px] font-bold tracking-[0.16em] text-[var(--accent)] shrink-0">
                PILLAR 0{activeIdx + 1} / 0{CORE_CAPABILITIES.length}
              </div>
            )}
          </div>

          {!useStickyStage && (
            <div className="lg:hidden grid grid-cols-2 gap-2 mb-5">
              {CORE_CAPABILITIES.map((cap, idx) => (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => jumpToPillar(idx)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border bg-[var(--card)] border-[var(--border)] text-[var(--ink)] hover:border-[#C6A86B] text-[12px] font-bold leading-tight text-center transition cursor-pointer"
                >
                  <span className="font-mono text-[10px] text-[var(--accent)] shrink-0">{cap.num}</span>
                  <span className="truncate">{cap.label}</span>
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-2">
              {CORE_CAPABILITIES.map((cap, idx) => {
                const isAct = activeIdx === idx;
                const isDone = idx < activeIdx;

                return (
                  <button
                    key={cap.id}
                    ref={(el) => {
                      titleBoxRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => jumpToPillar(idx)}
                    className={`group relative overflow-hidden text-left px-3.5 py-2.5 rounded-2xl border transition-[background-color,border-color,box-shadow,opacity] duration-300 cursor-pointer ${
                      isAct
                        ? 'lux-card border-[#C6A86B]/85 shadow-[0_16px_36px_-20px_rgba(198,168,107,0.35)] opacity-100'
                        : isDone
                          ? 'bg-[var(--card)]/85 border-[var(--border)] opacity-90 hover:opacity-100 hover:border-[#C6A86B]/45'
                          : 'bg-[var(--card)]/60 border-[var(--border)]/60 opacity-75 hover:opacity-100 hover:bg-[var(--card)] hover:border-[#C6A86B]/40'
                    }`}
                  >
                    <span
                      ref={(el) => {
                        titleAccentRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      style={{ transform: idx === 0 ? 'scaleY(1)' : 'scaleY(0)', opacity: idx === 0 ? 1 : 0 }}
                      className="absolute left-0 inset-y-2.5 w-[3px] rounded-r-full bg-gradient-to-b from-[#C6A86B] to-[#1D349A] origin-center"
                    />

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-[10.5px] font-bold px-2 py-1 rounded-lg shrink-0 transition-colors duration-300 ${
                            isAct
                              ? 'bg-[#0B1226] text-[#C6A86B] border border-[#C6A86B]/45'
                              : isDone
                                ? 'bg-[var(--surface)] text-[#C6A86B] border border-[#C6A86B]/25'
                                : 'bg-[var(--surface)] text-[var(--accent)]'
                          }`}
                        >
                          {cap.num}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display font-bold text-[13.5px] text-[var(--ink)] truncate">
                            {cap.label}
                          </div>
                          <div className="text-[11px] text-[var(--muted)] truncate">
                            {cap.short}
                          </div>
                        </div>
                      </div>

                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                          isAct
                            ? 'text-[#C6A86B] translate-x-0.5 opacity-100'
                            : 'text-[var(--muted)] opacity-40 group-hover:opacity-100'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              {useStickyStage ? (
                <div className="relative h-[min(365px,calc(100dvh-195px))] min-h-[315px] overflow-hidden -mx-3 px-3 pt-6 pb-1">
                  <div className="relative w-full h-full">
                    {CORE_CAPABILITIES.map((cap, idx) => {
                      const isFront = activeIdx === idx;
                      return (
                        <article
                          key={cap.id}
                          ref={(el) => {
                            cardRefs.current[idx] = el;
                          }}
                          onClick={!isFront && idx < activeIdx ? () => jumpToPillar(idx) : undefined}
                          style={{
                            zIndex: 10 + idx,
                            transform: idx === 0 ? 'translate3d(0, 0, 0)' : 'translate3d(0, 440px, 0)',
                            opacity: idx === 0 ? 1 : 0,
                            backfaceVisibility: 'hidden',
                          }}
                          className={`lux-card absolute inset-0 rounded-[24px] p-4 xl:p-5 flex flex-col justify-between overflow-hidden will-change-transform transition-[border-color,box-shadow] duration-300 ${
                            isFront
                              ? 'border-[#C6A86B]/75 shadow-[0_24px_56px_-24px_rgba(5,8,17,0.38)]'
                              : 'cursor-pointer border-[var(--border)] hover:border-[#C6A86B]/60'
                          }`}
                        >
                          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1D349A] via-[#C6A86B] to-transparent" />
                          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-12 blur-3xl" style={{ background: darkMode ? '#C6A86B' : '#1D349A' }} />

                          <div className="relative z-10 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] font-mono text-[9.5px] font-bold tracking-[0.14em] text-[var(--accent)]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C6A86B] ch4-dot-pulse" />
                              {cap.num} · {cap.badge}
                            </span>
                            <span className="font-mono text-[10.5px] font-semibold text-[var(--muted)]">
                              {idx + 1} / {CORE_CAPABILITIES.length}
                            </span>
                          </div>

                          <div className="relative z-10 space-y-1">
                            <h3 className="font-display font-bold text-xl xl:text-[26px] tracking-[-0.025em] leading-[1.12] text-[var(--ink)]">
                              {cap.title}
                            </h3>
                            <p className="text-[13px] xl:text-[13.5px] text-[var(--muted)] leading-[1.52] max-w-2xl">
                              {cap.desc}
                            </p>
                          </div>

                          <div className="relative z-10 grid grid-cols-2 gap-2">
                            {cap.checks.map((ck) => (
                              <div
                                key={ck}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-[12px] font-medium text-[var(--ink)]"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                                <span className="truncate">{ck}</span>
                              </div>
                            ))}
                          </div>

                          <div className="relative z-10 flex items-center justify-between gap-4 pt-3 border-t border-[var(--border)]">
                            <div className="flex flex-wrap gap-5">
                              {cap.kpis.map((k) => (
                                <div key={k.l}>
                                  <div className="font-display font-bold text-lg xl:text-[22px] text-[var(--accent)] leading-none">
                                    {k.v}
                                  </div>
                                  <div className="text-[10px] font-semibold text-[var(--muted)] mt-1">
                                    {k.l}
                                  </div>
                                </div>
                              ))}
                            </div>

                            <MagneticButton
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenBooking(cap.goal);
                              }}
                              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[12px] font-semibold shadow-lg transition cursor-pointer border shrink-0 ${
                                darkMode
                                  ? 'bg-[#C6A86B] text-[#050811] hover:bg-[#E5D3A6] border-[#C6A86B]'
                                  : 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#1D349A] border-[#C6A86B]/40'
                              }`}
                            >
                              Configure Pillar <ArrowRight className="w-4 h-4" />
                            </MagneticButton>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {CORE_CAPABILITIES.map((cap, idx) => (
                    <article
                      id={`core-pillar-card-${idx}`}
                      key={cap.id}
                      className="lux-card relative overflow-hidden rounded-[24px] p-5 sm:p-6 space-y-4"
                    >
                      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#1D349A] via-[#C6A86B] to-transparent" />
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--accent)]">
                          {cap.num} · {cap.badge}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[var(--muted)]">
                          {idx + 1} / {CORE_CAPABILITIES.length}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="font-display font-bold text-2xl sm:text-3xl leading-[1.12] text-[var(--ink)]">
                          {cap.title}
                        </h3>
                        <p className="text-[14px] text-[var(--muted)] leading-[1.6]">{cap.desc}</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {cap.checks.map((ck) => (
                          <div
                            key={ck}
                            className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-[13px] font-medium text-[var(--ink)]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                            <span>{ck}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[var(--border)]">
                        <div className="flex flex-wrap gap-5">
                          {cap.kpis.map((k) => (
                            <div key={k.l}>
                              <div className="font-display font-bold text-2xl text-[var(--accent)]">{k.v}</div>
                              <div className="text-[11px] font-semibold text-[var(--muted)]">{k.l}</div>
                            </div>
                          ))}
                        </div>
                        <MagneticButton
                          onClick={() => onOpenBooking(cap.goal)}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-md transition cursor-pointer border ${
                            darkMode
                              ? 'bg-[#C6A86B] text-[#050811] hover:bg-[#E5D3A6] border-[#C6A86B]'
                              : 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#1D349A] border-[#C6A86B]/40'
                          }`}
                        >
                          Configure Pillar <ArrowRight className="w-4 h-4" />
                        </MagneticButton>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3B-3. FUTURISTIC 4-CARD PHYSICAL FLOW SOLUTIONS STAGE (#solutions)
// ============================================================================
function SolutionsStageSection({ darkMode, reduced, onOpenBooking }) {
  const [solState, setSolState] = useState({ active: 0, prev: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  // Mobile-only touch swipe state
  const touchStartRef = useRef({ x: 0, y: 0, locking: null });
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const total = SOLUTIONS_PANELS.length;
  const activeIdx = solState.active;
  const prevIdx = solState.prev;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktop(Boolean(mq.matches));
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const selectIndex = (nextIdx) => {
    const normalized = ((nextIdx % total) + total) % total;
    setSolState((s) => (s.active === normalized ? s : { active: normalized, prev: s.active }));
  };

  const stepBy = (dir) => selectIndex(activeIdx + dir);

  const handleTouchStart = (e) => {
    if (!e.touches?.[0]) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      locking: null,
    };
    setIsDragging(true);
    setDragX(0);
  };

  const handleTouchMove = (e) => {
    if (!e.touches?.[0]) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    const dy = e.touches[0].clientY - touchStartRef.current.y;

    if (!touchStartRef.current.locking) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        touchStartRef.current.locking = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      }
    }

    if (touchStartRef.current.locking === 'x') {
      setDragX(Math.max(-130, Math.min(130, dx)));
    }
  };

  const handleTouchEnd = () => {
    if (touchStartRef.current.locking === 'x') {
      if (dragX <= -42) stepBy(1);
      else if (dragX >= 42) stepBy(-1);
    }
    setIsDragging(false);
    setDragX(0);
    touchStartRef.current.locking = null;
  };

  const getRel = (idx, center) => {
    let d = (idx - center) % total;
    if (d > total / 2) d -= total;
    if (d <= -total / 2) d += total;
    return d;
  };

  const getSlotGeometry = (rel) => {
    if (rel === 0) {
      return {
        left: '16.4%',
        width: '50.8%',
        transform: 'perspective(1300px) translate3d(0, 0px, 0) scale(1) rotateY(0deg)',
        opacity: 1,
        zIndex: 35,
        interactive: true,
      };
    }
    if (rel === -1) {
      return {
        left: '0%',
        width: '15.2%',
        transform: 'perspective(1300px) translate3d(0, 8px, 0) scale(0.97) rotateY(3.2deg)',
        opacity: 0.94,
        zIndex: 22,
        interactive: true,
      };
    }
    if (rel === 1) {
      return {
        left: '68.4%',
        width: '15.2%',
        transform: 'perspective(1300px) translate3d(0, 8px, 0) scale(0.97) rotateY(-2.6deg)',
        opacity: 0.96,
        zIndex: 24,
        interactive: true,
      };
    }
    if (rel === 2) {
      return {
        left: '84.8%',
        width: '15.2%',
        transform: 'perspective(1300px) translate3d(0, 14px, 0) scale(0.94) rotateY(-4.8deg)',
        opacity: 0.88,
        zIndex: 18,
        interactive: true,
      };
    }
    if (rel === -2) {
      return {
        left: '-17.5%',
        width: '15%',
        transform: 'perspective(1300px) translate3d(0, 20px, 0) scale(0.88) rotateY(6deg)',
        opacity: 0,
        zIndex: 10,
        interactive: false,
      };
    }
    if (rel === 3) {
      return {
        left: '102.5%',
        width: '15%',
        transform: 'perspective(1300px) translate3d(0, 20px, 0) scale(0.88) rotateY(-6deg)',
        opacity: 0,
        zIndex: 10,
        interactive: false,
      };
    }
    return {
      left: rel < 0 ? '-24%' : '108%',
      width: '14%',
      transform: 'perspective(1300px) translate3d(0, 24px, 0) scale(0.84)',
      opacity: 0,
      zIndex: 1,
      interactive: false,
    };
  };

  // Mobile 3-card peek deck: Previous (-1), Active (0), Next (+1)
  const mobileSlides = [-1, 0, 1].map((offset) => {
    const idx = (activeIdx + offset + total) % total;
    return { offset, idx, panel: SOLUTIONS_PANELS[idx] };
  });

  return (
    <section id="solutions" className="scroll-mt-24 py-6 lg:py-7 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-3">
        <div className="space-y-1">
          <SectionEyebrow label="Solutions" />
          <h2 className="font-display font-bold text-2xl sm:text-3xl xl:text-[38px] text-[var(--ink)] leading-tight">
            Built to Fit.{' '}
            <span className="font-serif-lux font-bold text-[var(--accent)]">
              Engineered to Scale.
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2 self-start lg:self-end">
          <span className="lg:hidden font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">
            Swipe ↔
          </span>
          <span className="font-mono text-xs font-bold text-[var(--muted)] shrink-0 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)]">
            {String(activeIdx + 1).padStart(2, '0')} <span className="opacity-50">/</span>{' '}
            {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {isDesktop ? (
          <div
            className="relative w-full h-[430px] xl:h-[455px] overflow-hidden -mx-1 px-1 py-1.5"
            aria-live="polite"
          >
            {SOLUTIONS_PANELS.map((p, idx) => {
              const rel = getRel(idx, activeIdx);
              const prevRel = getRel(idx, prevIdx);
              const isActive = rel === 0;
              const isSide = rel === -1 || rel === 1 || rel === 2;
              const geom = getSlotGeometry(rel);

              const isWrapping =
                reduced ||
                Math.abs(rel - prevRel) > 4 ||
                ((rel < -2 || rel > 3) && (prevRel < -2 || prevRel > 3) && Math.sign(rel) !== Math.sign(prevRel));

              const theme = SOLUTION_THEMES[p.visual] || { neon: '#3B82F6', rgb: '59, 130, 246' };
              const cardBg = darkMode
                ? `linear-gradient(175deg, rgba(${theme.rgb}, ${isActive ? '0.24' : '0.15'}) 0%, rgba(${theme.rgb}, 0.06) 44%, #080E1F 100%)`
                : `linear-gradient(175deg, rgba(${theme.rgb}, ${isActive ? '0.18' : '0.13'}) 0%, rgba(${theme.rgb}, 0.05) 48%, #FCFBF8 100%)`;

              return (
                <article
                  key={p.num}
                  data-active={isActive ? 'true' : 'false'}
                  data-wrapping={isWrapping ? 'true' : 'false'}
                  onClick={isSide ? () => selectIndex(idx) : undefined}
                  role={isSide ? 'button' : undefined}
                  tabIndex={isSide ? 0 : -1}
                  aria-hidden={!geom.interactive}
                  aria-current={isActive ? 'step' : undefined}
                  onKeyDown={(e) => {
                    if (isSide && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      selectIndex(idx);
                    }
                  }}
                  style={{
                    left: geom.left,
                    width: geom.width,
                    transform: geom.transform,
                    opacity: geom.opacity,
                    zIndex: geom.zIndex,
                    pointerEvents: geom.interactive ? 'auto' : 'none',
                    background: cardBg,
                    borderColor: isActive
                      ? `rgba(${theme.rgb}, ${darkMode ? '0.72' : '0.52'})`
                      : `rgba(${theme.rgb}, ${darkMode ? '0.30' : '0.24'})`,
                    boxShadow: isActive
                      ? `0 30px 72px -24px rgba(${theme.rgb}, ${darkMode ? '0.46' : '0.30'}), inset 0 1px 0 rgba(255,255,255,${darkMode ? '0.12' : '0.95'})`
                      : `0 16px 38px -22px rgba(${theme.rgb}, ${darkMode ? '0.24' : '0.16'}), inset 0 1px 0 rgba(255,255,255,${darkMode ? '0.08' : '0.85'})`,
                  }}
                  className={`sol-orbit-card group absolute top-1.5 bottom-1.5 overflow-hidden rounded-3xl border text-[var(--ink)] flex flex-col justify-between ${
                    isActive ? 'p-4 xl:p-5' : 'p-3 xl:p-3.5 cursor-pointer hover:brightness-[1.03]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      background: `linear-gradient(90deg, rgba(${theme.rgb}, 0.25) 0%, ${theme.neon} 50%, rgba(${theme.rgb}, 0.25) 100%)`,
                      boxShadow: `0 0 ${isActive ? '22px 2px' : '14px 1px'} rgba(${theme.rgb}, ${isActive ? '0.85' : '0.55'})`,
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px] z-20 transition-all duration-700"
                  />

                  <span
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(90% 42% at 50% 0%, rgba(${theme.rgb}, ${isActive ? '0.30' : '0.20'}), transparent 72%)`,
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-32 z-0 transition-opacity duration-700"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-1.5 shrink-0 mb-2 pt-0.5">
                    <div
                      style={{
                        borderColor: `rgba(${theme.rgb}, 0.35)`,
                        backgroundColor: darkMode ? `rgba(${theme.rgb}, 0.14)` : `rgba(${theme.rgb}, 0.10)`,
                      }}
                      className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border min-w-0"
                    >
                      <span
                        style={{ color: darkMode ? theme.neon : '#0B1226' }}
                        className="font-mono text-[10.5px] font-bold shrink-0"
                      >
                        {p.num}
                      </span>
                      <span
                        style={{ color: darkMode ? '#F5F3EE' : '#0B1226' }}
                        className={`font-mono text-[9.5px] font-bold uppercase tracking-wider truncate transition-all duration-500 ${
                          isActive ? 'max-w-[200px] opacity-100' : 'max-w-0 opacity-0'
                        }`}
                      >
                        {p.short}
                      </span>
                    </div>

                    <div className="relative flex items-center justify-end shrink-0">
                      <span
                        style={{
                          borderColor: `rgba(${theme.rgb}, 0.55)`,
                          color: theme.neon,
                          boxShadow: `0 0 14px -4px rgba(${theme.rgb}, 0.65)`,
                        }}
                        className={`px-2.5 py-0.5 rounded-full bg-[#070C1B] border font-mono text-[9px] font-bold tracking-[0.14em] transition-all duration-500 ${
                          isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none absolute'
                        }`}
                      >
                        ACTIVE
                      </span>
                      <span
                        style={{
                          borderColor: `rgba(${theme.rgb}, 0.38)`,
                          color: darkMode ? theme.neon : '#0B1226',
                        }}
                        className={`w-6 h-6 rounded-full bg-white/75 dark:bg-white/5 border flex items-center justify-center transition-all duration-500 ${
                          isActive
                            ? 'opacity-0 scale-75 rotate-45 pointer-events-none absolute'
                            : 'opacity-100 scale-100 group-hover:scale-110'
                        }`}
                      >
                        <Plus className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 shrink-0">
                    <SolutionForegroundImage kind={p.visual} alt={p.title} isActive={isActive} />
                  </div>

                  <div className="relative z-10 flex-1 flex flex-col justify-between pt-2.5 min-h-0">
                    <div
                      style={{
                        transition: isActive
                          ? 'opacity 520ms cubic-bezier(0.22,1,0.36,1) 180ms, transform 600ms cubic-bezier(0.22,1,0.36,1) 180ms'
                          : 'opacity 140ms ease, transform 180ms ease',
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? 'translate3d(0, 0, 0)' : 'translate3d(0, 12px, 0)',
                      }}
                      className={`flex flex-col justify-between gap-2 h-full ${
                        isActive ? 'relative pointer-events-auto' : 'absolute inset-0 pointer-events-none'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <h3 className="font-display font-bold text-xl xl:text-[22px] leading-tight tracking-[-0.025em] text-[var(--ink)]">
                          {p.title}
                        </h3>
                        <p className="text-[12.5px] xl:text-[13px] text-[var(--muted)] leading-snug max-w-2xl">
                          {p.desc}
                        </p>
                      </div>

                      <div
                        style={{ borderColor: `rgba(${theme.rgb}, 0.22)` }}
                        className="grid grid-cols-2 gap-x-4 gap-y-1 py-1.5 border-y"
                      >
                        {p.bullets.map((b) => (
                          <div key={b} className="flex items-center gap-2 text-[11.5px] xl:text-[12px] font-medium text-[var(--ink)]">
                            <span style={{ color: theme.neon }} className="font-bold shrink-0">✓</span>
                            <span className="truncate">{b}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <div
                            style={{ color: darkMode ? theme.neon : '#0B1226' }}
                            className="font-display font-bold text-xl xl:text-2xl leading-none"
                          >
                            {p.metric.value}
                          </div>
                          <div className="text-[10.5px] text-[var(--muted)] mt-0.5">{p.metric.label}</div>
                        </div>
                        <MagneticButton
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenBooking(p.goal);
                          }}
                          style={{
                            borderColor: `rgba(${theme.rgb}, 0.55)`,
                            boxShadow: `0 12px 28px -10px rgba(${theme.rgb}, 0.45)`,
                          }}
                          className={`inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer border shrink-0 ${
                            darkMode
                              ? 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#132044]'
                              : 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#1D349A]'
                          }`}
                        >
                          {p.cta || 'Get a Quote'}
                          <ArrowRight style={{ color: theme.neon }} className="w-3.5 h-3.5" />
                        </MagneticButton>
                      </div>
                    </div>

                    <div
                      style={{
                        transition: !isActive
                          ? 'opacity 460ms ease 240ms, transform 520ms cubic-bezier(0.22,1,0.36,1) 240ms'
                          : 'opacity 120ms ease',
                        opacity: isActive ? 0 : 1,
                        transform: isActive ? 'translate3d(0, 8px, 0)' : 'translate3d(0, 0, 0)',
                      }}
                      className={`flex flex-col justify-end gap-1.5 mt-auto pb-0.5 ${
                        isActive ? 'absolute inset-x-0 bottom-0 pointer-events-none' : 'relative'
                      }`}
                    >
                      <span
                        style={{ color: darkMode ? theme.neon : '#0B1226' }}
                        className="font-mono text-[9px] font-bold tracking-[0.12em] uppercase truncate"
                      >
                        {p.metric.value}
                      </span>
                      <h3 className="font-display font-bold text-[13.5px] leading-snug text-[var(--ink)]">
                        {p.short}
                      </h3>
                      <p className="text-[11px] text-[var(--muted)] line-clamp-3 leading-snug">
                        {p.desc}
                      </p>
                      <div
                        style={{ color: darkMode ? theme.neon : '#1D349A' }}
                        className="pt-1 inline-flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-wider group-hover:translate-x-0.5 transition-transform duration-300"
                      >
                        {rel === -1 ? (
                          <>
                            <ChevronLeft className="w-3 h-3" /> Focus
                          </>
                        ) : (
                          <>
                            Inspect <ArrowRight className="w-3 h-3" />
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* MOBILE-ONLY SWIPE CAROUSEL WITH PREV & NEXT CARD PREVIEWS */
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            className="relative -mx-4 overflow-hidden py-1 touch-pan-y select-none"
            aria-live="polite"
          >
            <div className="relative h-[505px] sm:h-[520px] w-full">
              {mobileSlides.map(({ offset, idx, panel }) => {
                const isAct = offset === 0;
                const th = SOLUTION_THEMES[panel.visual] || { neon: '#3B82F6', rgb: '59, 130, 246' };
                const baseShiftPct = offset * 97;

                return (
                  <article
                    key={`${panel.num}-${offset}`}
                    onClick={!isAct ? () => selectIndex(idx) : undefined}
                    role={!isAct ? 'button' : undefined}
                    tabIndex={!isAct ? 0 : -1}
                    style={{
                      left: '8.5%',
                      width: '83%',
                      transform: `translate3d(calc(${baseShiftPct}% + ${dragX}px), 0, 0) scale(${isAct ? 1 : 0.93})`,
                      opacity: isAct ? 1 : 0.62,
                      zIndex: isAct ? 20 : 10,
                      transition: isDragging
                        ? 'none'
                        : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
                      backgroundColor: darkMode ? '#080E1F' : '#FCFBF8',
                      background: darkMode
                        ? `linear-gradient(175deg, rgba(${th.rgb}, ${isAct ? '0.24' : '0.14'}) 0%, rgba(${th.rgb}, 0.06) 44%, #080E1F 100%)`
                        : `linear-gradient(175deg, rgba(${th.rgb}, ${isAct ? '0.18' : '0.12'}) 0%, rgba(${th.rgb}, 0.05) 48%, #FCFBF8 100%)`,
                      borderColor: isAct
                        ? `rgba(${th.rgb}, ${darkMode ? '0.68' : '0.48'})`
                        : `rgba(${th.rgb}, ${darkMode ? '0.28' : '0.22'})`,
                    }}
                    className={`absolute top-0 bottom-0 rounded-3xl border p-4 flex flex-col justify-between overflow-hidden shadow-lg ${
                      !isAct ? 'cursor-pointer' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        background: `linear-gradient(90deg, rgba(${th.rgb}, 0.25) 0%, ${th.neon} 50%, rgba(${th.rgb}, 0.25) 100%)`,
                        boxShadow: `0 0 18px 1px rgba(${th.rgb}, 0.75)`,
                      }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px]"
                    />

                    <div className="space-y-3 pt-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--ink)] truncate">
                          {panel.num} · {panel.short}
                        </span>
                        <span
                          style={{ color: th.neon, borderColor: `rgba(${th.rgb}, 0.5)` }}
                          className="px-2 py-0.5 rounded-full bg-[#070C1B] border font-mono text-[8.5px] font-bold shrink-0"
                        >
                          {isAct ? 'ACTIVE' : offset < 0 ? 'PREV' : 'NEXT'}
                        </span>
                      </div>

                      <SolutionForegroundImage kind={panel.visual} alt={panel.title} isActive={isAct} />

                      <div className="space-y-1">
                        <h3 className="font-display font-bold text-lg text-[var(--ink)] leading-snug">
                          {panel.title}
                        </h3>
                        <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-3">
                          {panel.desc}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-1 py-2 border-y border-[var(--border)]">
                        {panel.bullets.slice(0, 3).map((b) => (
                          <div key={b} className="flex items-center gap-2 text-[11.5px] font-medium text-[var(--ink)]">
                            <span style={{ color: th.neon }} className="font-bold shrink-0">✓</span>
                            <span className="truncate">{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2">
                      <div>
                        <div className="font-display font-bold text-xl text-[var(--ink)] leading-none">
                          {panel.metric.value}
                        </div>
                        <div className="text-[10px] text-[var(--muted)] mt-0.5">{panel.metric.label}</div>
                      </div>
                      <MagneticButton
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenBooking(panel.goal);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1226] text-[#F5F3EE] text-[11.5px] font-semibold border border-[#C6A86B]/40 cursor-pointer shrink-0"
                      >
                        {panel.cta || 'Get a Quote'} <ArrowRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous solution"
            className="w-9 h-9 shrink-0 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[#C6A86B] transition flex items-center justify-center cursor-pointer active:scale-90"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 flex items-center justify-center gap-1.5 min-w-0">
            {SOLUTIONS_PANELS.map((p, idx) => {
              const th = SOLUTION_THEMES[p.visual] || { neon: '#C6A86B' };
              const isCur = activeIdx === idx;
              return (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => selectIndex(idx)}
                  aria-label={`Move ${p.title} to center`}
                  aria-current={isCur ? 'step' : undefined}
                  style={isCur ? { backgroundColor: th.neon } : undefined}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCur ? 'w-8 shadow-sm' : 'w-2 bg-[var(--border)] hover:bg-[#C6A86B]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next solution"
            className="w-9 h-9 shrink-0 rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--ink)] hover:border-[#C6A86B] transition flex items-center justify-center cursor-pointer active:scale-90"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3C. WORK & GROWTH SHOWCASE (#work) — BESPOKE METHODOLOGY + LIVE COLOR VAULT
// ============================================================================
const WHAT_WE_DO_STEPS = [
  {
    num: '01',
    tag: 'ORGANIC GROWTH',
    label: 'SEO, AEO & GEO',
    desc: 'Capture high-intent search demand with technical audits, authority content clusters, and AI citation dominance.',
    outcome: '+280% Organic Lift',
    timeline: 'Weeks 1–4',
    goal: 'Growth & SEO',
  },
  {
    num: '02',
    tag: 'WEB ENGINEERING',
    label: 'Web Platform Development',
    desc: 'Design and ship responsive React, Next.js, and CMS websites built for conversion, SEO readiness, and sub-second speed.',
    outcome: '0.8s Load Speed',
    timeline: 'Weeks 2–5',
    goal: 'Engineering & Apps',
  },
  {
    num: '03',
    tag: 'PAID ACQUISITION',
    label: 'Google, YouTube & Meta Ads',
    desc: 'Scale predictable leads and sales through structured Google Search, YouTube, Meta, and retargeting funnels.',
    outcome: '4.6× Blended ROAS',
    timeline: 'Live in 7 Days',
    goal: 'Paid Media & Video',
  },
  {
    num: '04',
    tag: 'AUTOMATION & CRM',
    label: 'WhatsApp & CRM Automation',
    desc: 'Engage every inbound inquiry immediately on WhatsApp with automated qualification, CRM sync, and follow-up flows.',
    outcome: '< 5s Lead Reply',
    timeline: 'Weeks 2–3',
    goal: 'WhatsApp & CRM Automation',
  },
  {
    num: '05',
    tag: 'EXECUTIVE MEDIA',
    label: 'Social, Video & LinkedIn',
    desc: 'Combine Reels, corporate films, copywriting, and LinkedIn executive positioning to win trust across decision-makers.',
    outcome: '+3.8× Executive Reach',
    timeline: 'Monthly Sprints',
    goal: 'Paid Media & Video',
  },
  {
    num: '06',
    tag: 'BRAND SYSTEMS',
    label: 'Logo & Identity Design',
    desc: 'Craft distinctive geometric logos, color palettes, typography systems, and brand books across digital and print.',
    outcome: '16+ Flagship Kits',
    timeline: 'Weeks 1–3',
    goal: 'Branding & UI/UX',
  },
  {
    num: '07',
    tag: 'MOBILE ENGINEERING',
    label: 'Mobile App Development',
    desc: 'Build reliable cross-platform and native mobile apps with authentication, notifications, and Razorpay checkout.',
    outcome: 'iOS + Android',
    timeline: 'Weeks 4–8',
    goal: 'Engineering & Apps',
  },
  {
    num: '08',
    tag: 'CLOUD & DATA',
    label: 'Cloud, APIs & Data Setup',
    desc: 'Connect your stack with scalable cloud hosting, custom REST APIs, database architecture, and GA4 CAPI tracking.',
    outcome: '99.99% Uptime',
    timeline: 'Production-Ready',
    goal: 'Engineering & Apps',
  },
];

function MethodologyIcon({ num, darkMode }) {
  const stroke = darkMode ? '#E2E8F0' : '#0B1226';
  const accent = darkMode ? '#C6A86B' : '#1D349A';
  const gold = '#C6A86B';

  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-5 h-5" aria-hidden="true">
      {num === '01' && (
        <>
          <circle cx="16" cy="16" r="10.5" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.85" />
          <path d="M10.5 20.5 L15 15.5 L18.5 17.8 L24 11" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="11" r="2.1" fill={gold} />
          <line x1="23.8" y1="23.8" x2="29.5" y2="29.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {num === '02' && (
        <>
          <rect x="4.5" y="7" width="27" height="22" rx="4" stroke={stroke} strokeWidth="1.4" />
          <line x1="4.5" y1="13" x2="31.5" y2="13" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.45" />
          <circle cx="8.5" cy="10" r="1" fill={gold} />
          <circle cx="12" cy="10" r="1" fill={accent} />
          <rect x="8.5" y="16.5" width="11" height="8.5" rx="1.8" stroke={accent} strokeWidth="1.4" />
          <line x1="22.5" y1="18" x2="27.5" y2="18" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="22.5" y1="22" x2="26.2" y2="22" stroke={gold} strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {num === '03' && (
        <>
          <circle cx="18" cy="18" r="11.5" stroke={stroke} strokeWidth="1.3" strokeOpacity="0.7" />
          <circle cx="18" cy="18" r="6.8" stroke={accent} strokeWidth="1.4" strokeDasharray="3 2.5" />
          <circle cx="18" cy="18" r="2.2" fill={gold} />
          <path d="M23.5 12.5 L30 6 M25.5 6 H30 V10.5" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {num === '04' && (
        <>
          <path d="M11 12.5 L18 18 L25 12.5 M18 18 V26" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="11" cy="11" r="3.2" stroke={stroke} strokeWidth="1.4" />
          <circle cx="25" cy="11" r="3.2" stroke={stroke} strokeWidth="1.4" />
          <circle cx="18" cy="26.5" r="3.2" stroke={stroke} strokeWidth="1.4" />
          <circle cx="18" cy="18" r="2.5" fill={gold} />
        </>
      )}
      {num === '05' && (
        <>
          <rect x="5.5" y="7.5" width="25" height="21" rx="4.5" stroke={stroke} strokeWidth="1.4" />
          <path d="M15.2 13.6 L22.6 18 L15.2 22.4 Z" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M26 5.5 A 5.5 5.5 0 0 1 31.5 11" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="10.5" cy="12" r="1.3" fill={gold} />
        </>
      )}
      {num === '06' && (
        <>
          <circle cx="18" cy="18" r="11.5" stroke={stroke} strokeWidth="1.2" strokeDasharray="2.5 3" strokeOpacity="0.6" />
          <polygon points="18,9 26.5,24.5 9.5,24.5" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="18" cy="19.5" r="2.4" fill={gold} />
          <circle cx="18" cy="9" r="1.4" fill={accent} />
          <circle cx="26.5" cy="24.5" r="1.4" fill={accent} />
          <circle cx="9.5" cy="24.5" r="1.4" fill={accent} />
        </>
      )}
      {num === '07' && (
        <>
          <rect x="10.5" y="4.5" width="15" height="27" rx="3.8" stroke={stroke} strokeWidth="1.4" />
          <line x1="15.5" y1="8.2" x2="20.5" y2="8.2" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.55" />
          <rect x="13.5" y="12" width="9" height="7" rx="1.6" stroke={accent} strokeWidth="1.4" />
          <line x1="13.8" y1="22.8" x2="22.2" y2="22.8" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.6" />
          <circle cx="18" cy="27.2" r="1.3" fill={gold} />
        </>
      )}
      {num === '08' && (
        <>
          <polygon points="18,6 29.5,12 18,18 6.5,12" stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M6.5 18 L18 24 L29.5 18" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 24 L18 30 L29.5 24" stroke={stroke} strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="18" cy="12" r="1.8" fill={gold} />
        </>
      )}
    </svg>
  );
}

function MethodologyMiniAnim({ num, darkMode, active }) {
  const accent = darkMode ? '#60A5FA' : '#1D349A';
  const gold = '#C6A86B';
  const muted = darkMode ? 'rgba(255,255,255,0.18)' : 'rgba(11,18,38,0.13)';
  const ink = darkMode ? '#E2E8F0' : '#0B1226';

  return (
    <div
      data-running={active ? 'true' : 'false'}
      aria-hidden="true"
      className={`meth-anim-stage flex-1 max-w-[168px] h-10 rounded-xl border px-2 flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        active ? 'opacity-100' : 'opacity-0'
      } ${
        darkMode
          ? 'bg-[#070D1F]/90 border-white/10'
          : 'bg-[#F3F6FB] border-[#1D349A]/12'
      }`}
    >
      <svg viewBox="0 0 156 36" fill="none" className="w-full h-full">
        {num === '01' && (
          <g>
            {[
              { x: 14, h: 10, d: '0s', c: muted },
              { x: 30, h: 15, d: '0.25s', c: muted },
              { x: 46, h: 19, d: '0.5s', c: accent },
              { x: 62, h: 25, d: '0.75s', c: gold },
            ].map((b) => (
              <rect
                key={b.x}
                x={b.x}
                y={31 - b.h}
                width="9"
                height={b.h}
                rx="2.5"
                fill={b.c}
                className="m-bar"
                style={{ animationDelay: b.d }}
              />
            ))}
            <path
              d="M16,25 L34,19 L50,14 L67,8 L108,8"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="160"
              className="m-draw"
            />
            <circle cx="108" cy="8" r="5" stroke={gold} strokeOpacity="0.45" className="m-ping" />
            <circle cx="108" cy="8" r="2.6" fill={gold} />
            <text x="119" y="12" fill={ink} fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">#1</text>
            <text x="82" y="27" fill={accent} fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">SEO · GEO</text>
          </g>
        )}

        {num === '02' && (
          <g>
            <rect x="8" y="4" width="84" height="28" rx="4" stroke={muted} strokeWidth="1.2" />
            <circle cx="15" cy="9" r="1.4" fill="#EF4444" />
            <circle cx="20" cy="9" r="1.4" fill="#F59E0B" />
            <circle cx="25" cy="9" r="1.4" fill="#10B981" />
            <rect x="13" y="14" width="36" height="14" rx="2.5" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1" className="m-slide-x" />
            <rect x="54" y="14" width="32" height="6" rx="2" fill={gold} fillOpacity="0.55" />
            <rect x="54" y="22" width="24" height="6" rx="2" fill={muted} />
            <path d="M95,18 L112,18" stroke={gold} strokeWidth="1.4" strokeDasharray="4 3" className="m-dash" />
            <rect x="115" y="6" width="32" height="24" rx="5" stroke={accent} strokeWidth="1.2" className="m-slide-y" />
            <rect x="120" y="11" width="22" height="6" rx="1.5" fill={accent} fillOpacity="0.45" />
            <rect x="120" y="20" width="16" height="4" rx="1.5" fill={gold} />
          </g>
        )}

        {num === '03' && (
          <g>
            <path d="M10,7 C38,7 44,18 72,18" stroke={accent} strokeWidth="1.4" strokeDasharray="5 4" className="m-dash" />
            <path d="M10,18 L72,18" stroke={gold} strokeWidth="1.5" strokeDasharray="5 4" className="m-dash" />
            <path d="M10,29 C38,29 44,18 72,18" stroke={accent} strokeWidth="1.4" strokeDasharray="5 4" className="m-dash" />
            <circle cx="72" cy="18" r="7" stroke={gold} strokeOpacity="0.45" className="m-ping" />
            <circle cx="72" cy="18" r="4" fill={accent} stroke={gold} strokeWidth="1.2" />
            <rect x="86" y="7" width="60" height="22" rx="6" fill={accent} fillOpacity="0.12" stroke={gold} strokeOpacity="0.55" />
            <rect x="90" y="22" width="52" height="3.5" rx="1.75" fill={gold} className="m-bar" />
            <text x="116" y="17.5" textAnchor="middle" fill={ink} fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">4.6× ROAS</text>
          </g>
        )}

        {num === '04' && (
          <g>
            <rect x="8" y="8" width="32" height="20" rx="6" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="1.2" />
            <circle cx="18" cy="18" r="2" fill="#10B981" />
            <circle cx="24" cy="18" r="2" fill="#10B981" />
            <circle cx="30" cy="18" r="2" fill="#10B981" />
            <path d="M42,18 C58,8 78,8 94,18" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 4" className="m-dash" />
            <path d="M42,18 C58,28 78,28 94,18" stroke={accent} strokeWidth="1.4" strokeDasharray="5 4" className="m-dash" />
            <circle cx="68" cy="18" r="3" fill={gold} className="m-ping" />
            <rect x="96" y="8" width="52" height="20" rx="10" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.2" />
            <path d="M105,18 L108,21 L114,15" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="129" y="21" textAnchor="middle" fill={ink} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">CRM</text>
          </g>
        )}

        {num === '05' && (
          <g>
            <circle cx="24" cy="18" r="11" fill={accent} fillOpacity="0.15" stroke={gold} strokeWidth="1.2" />
            <polygon points="21,13 21,23 29,18" fill={accent} />
            {[
              { x: 46, h: 10, d: '0s' },
              { x: 56, h: 20, d: '0.2s' },
              { x: 66, h: 14, d: '0.4s' },
              { x: 76, h: 24, d: '0.6s' },
              { x: 86, h: 18, d: '0.8s' },
              { x: 96, h: 22, d: '1.0s' },
              { x: 106, h: 12, d: '1.2s' },
            ].map((w, idx) => (
              <rect
                key={w.x}
                x={w.x}
                y={30 - w.h}
                width="5"
                height={w.h}
                rx="2.5"
                fill={idx % 2 === 0 ? accent : gold}
                className="m-bar"
                style={{ animationDelay: w.d }}
              />
            ))}
            <rect x="118" y="9" width="28" height="18" rx="5" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.1" />
            <text x="132" y="21" textAnchor="middle" fill={ink} fontFamily="Space Grotesk, sans-serif" fontSize="9.5" fontWeight="700">in</text>
          </g>
        )}

        {num === '06' && (
          <g>
            <g transform="translate(36, 18)">
              <circle cx="0" cy="0" r="13" stroke={gold} strokeOpacity="0.55" strokeDasharray="3 3" strokeWidth="1.2" className="m-spin" />
              <polygon points="0,-9 9,7 -9,7" stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
              <circle cx="0" cy="1.5" r="2.3" fill={gold} />
            </g>
            <path d="M55,18 L72,18" stroke={muted} strokeWidth="1.2" strokeDasharray="3 3" className="m-dash" />
            {[
              { x: 76, c: '#0B1226', d: '0s' },
              { x: 94, c: '#1D349A', d: '0.3s' },
              { x: 112, c: '#C6A86B', d: '0.6s' },
              { x: 130, c: '#60A5FA', d: '0.9s' },
            ].map((sw) => (
              <rect
                key={sw.x}
                x={sw.x}
                y="9"
                width="14"
                height="18"
                rx="4"
                fill={sw.c}
                stroke={darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(11,18,38,0.12)'}
                className="m-slide-y"
                style={{ animationDelay: sw.d }}
              />
            ))}
          </g>
        )}

        {num === '07' && (
          <g>
            <rect x="20" y="4" width="24" height="28" rx="5" stroke={accent} strokeWidth="1.3" className="m-slide-y" />
            <rect x="24" y="9" width="16" height="7" rx="2" fill={accent} fillOpacity="0.35" />
            <rect x="24" y="19" width="16" height="4" rx="1.5" fill={gold} />
            <path d="M48,14 L106,14" stroke={gold} strokeWidth="1.4" strokeDasharray="4 4" className="m-dash" />
            <path d="M106,22 L48,22" stroke={accent} strokeWidth="1.4" strokeDasharray="4 4" className="m-dash" />
            <circle cx="77" cy="18" r="5" fill={darkMode ? '#0A1022' : '#FFFFFF'} stroke={gold} strokeWidth="1.2" />
            <circle cx="77" cy="18" r="2" fill={accent} />
            <rect x="110" y="4" width="24" height="28" rx="5" stroke={gold} strokeWidth="1.3" className="m-slide-y" style={{ animationDelay: '0.7s' }} />
            <rect x="114" y="9" width="16" height="5" rx="1.5" fill={gold} fillOpacity="0.6" />
            <rect x="114" y="17" width="16" height="9" rx="2" fill={accent} fillOpacity="0.3" />
          </g>
        )}

        {num === '08' && (
          <g>
            <path d="M26,11 L74,18 L126,11 M26,25 L74,18 L126,25" stroke={accent} strokeWidth="1.3" strokeDasharray="4 4" className="m-dash" />
            <circle cx="26" cy="11" r="4" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.2" />
            <circle cx="26" cy="25" r="4" fill={gold} fillOpacity="0.25" stroke={gold} strokeWidth="1.2" />
            <circle cx="126" cy="11" r="4" fill={gold} fillOpacity="0.25" stroke={gold} strokeWidth="1.2" />
            <circle cx="126" cy="25" r="4" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.2" />
            <circle cx="74" cy="18" r="10" stroke="#10B981" strokeOpacity="0.4" className="m-ping" />
            <circle cx="74" cy="18" r="6" fill={accent} stroke={gold} strokeWidth="1.3" />
            <circle cx="74" cy="18" r="2.2" fill="#10B981" />
          </g>
        )}
      </svg>
    </div>
  );
}

function useScrollEmergence(threshold = 0.14) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { threshold, rootMargin: '0px 0px -6% 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function CaseStudyPlate({ id, metric, category, darkMode }) {
  const plateBg = darkMode ? '#0B1326' : '#FFFFFF';
  const gridStroke = darkMode ? 'rgba(255,255,255,0.045)' : 'rgba(15,23,42,0.045)';
  const frameBg = darkMode ? '#111C38' : '#F8FAFC';
  const frameStroke = darkMode ? 'rgba(255,255,255,0.14)' : '#CBD5E1';
  const subtleFill = darkMode ? 'rgba(255,255,255,0.08)' : '#E2E8F0';
  const inkText = darkMode ? '#F8FAFC' : '#0F172A';

  return (
    <div
      style={{ backgroundColor: plateBg }}
      className="relative w-full h-full overflow-hidden select-none"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(65% 70% at 85% 15%, ${
            id === 'coll-web'
              ? 'rgba(59,130,246,0.16)'
              : id === 'coll-ga4'
                ? 'rgba(249,171,0,0.18)'
                : id === 'coll-ads'
                  ? 'rgba(16,185,129,0.15)'
                  : id === 'coll-logo'
                    ? 'rgba(244,63,94,0.15)'
                    : id === 'coll-social'
                      ? 'rgba(221,42,123,0.16)'
                      : 'rgba(14,165,233,0.16)'
          }, transparent 70%), linear-gradient(to right, ${gridStroke} 1px, transparent 1px), linear-gradient(to bottom, ${gridStroke} 1px, transparent 1px)`,
          backgroundSize: 'auto, 20px 20px, 20px 20px',
        }}
      />

      {id === 'coll-web' && (
        <svg viewBox="0 0 420 165" className="relative z-10 w-full h-full pb-9" preserveAspectRatio="xMidYMid meet">
          <rect x="22" y="14" width="268" height="126" rx="11" fill={frameBg} stroke={frameStroke} strokeWidth="1.2" />
          <path d="M22,25 A11,11 0 0,1 33,14 H279 A11,11 0 0,1 290,25 V34 H22 Z" fill={darkMode ? '#182648' : '#EEF2F6'} />
          <circle cx="36" cy="24" r="3.5" fill="#FF5F56" />
          <circle cx="48" cy="24" r="3.5" fill="#FFBD2E" />
          <circle cx="60" cy="24" r="3.5" fill="#27C93F" />
          <rect x="86" y="19" width="124" height="10" rx="5" fill={darkMode ? '#0B1326' : '#FFFFFF'} />
          <text x="148" y="26.5" textAnchor="middle" fill="#64748B" fontFamily="JetBrains Mono, monospace" fontSize="6.5">akkurate.digital</text>

          <defs>
            <clipPath id="vault-web-clip">
              <rect x="26" y="36" width="260" height="100" rx="6" />
            </clipPath>
          </defs>
          <g clipPath="url(#vault-web-clip)">
            <g className="vault-scroll-y">
              <rect x="34" y="42" width="152" height="54" rx="8" fill="#1D4ED8" />
              <rect x="44" y="52" width="84" height="7" rx="3.5" fill="#FFFFFF" />
              <rect x="44" y="64" width="60" height="5" rx="2.5" fill="#93C5FD" />
              <rect x="44" y="75" width="52" height="14" rx="7" fill="#10B981" />
              <text x="70" y="84.5" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">LAUNCH</text>
              <circle cx="96" cy="82" r="8" fill="none" stroke="#34D399" strokeWidth="1.8" className="vault-click-ring" />

              <rect x="194" y="42" width="84" height="54" rx="8" fill={darkMode ? '#0F1A36' : '#FFFFFF'} stroke={frameStroke} />
              <rect x="204" y="52" width="38" height="6" rx="3" fill="#3B82F6" />
              <rect x="204" y="64" width="12" height="24" rx="3" fill="#93C5FD" className="vault-bar-grow" />
              <rect x="220" y="58" width="12" height="30" rx="3" fill="#3B82F6" className="vault-bar-grow" style={{ animationDelay: '0.3s' }} />
              <rect x="236" y="52" width="12" height="36" rx="3" fill="#10B981" className="vault-bar-grow" style={{ animationDelay: '0.6s' }} />
              <rect x="252" y="48" width="12" height="40" rx="3" fill="#F59E0B" className="vault-bar-grow" style={{ animationDelay: '0.9s' }} />

              <rect x="34" y="104" width="116" height="38" rx="7" fill={darkMode ? '#162244' : '#FFFFFF'} stroke={frameStroke} />
              <circle cx="50" cy="123" r="8" fill="#FEF3C7" />
              <circle cx="50" cy="123" r="4" fill="#F59E0B" />
              <rect x="64" y="116" width="68" height="5" rx="2.5" fill={subtleFill} />
              <rect x="64" y="126" width="46" height="4" rx="2" fill={subtleFill} />

              <rect x="158" y="104" width="120" height="38" rx="7" fill={darkMode ? '#162244' : '#FFFFFF'} stroke={frameStroke} />
              <circle cx="174" cy="123" r="8" fill="#DCFCE7" />
              <circle cx="174" cy="123" r="4" fill="#10B981" />
              <rect x="188" y="116" width="72" height="5" rx="2.5" fill={subtleFill} />
              <rect x="188" y="126" width="54" height="4" rx="2" fill={subtleFill} />
            </g>

            <g className="vault-cursor">
              <path d="M36,64 L36,78 L40,74 L44,80 L46,79 L42,73 L47,73 Z" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.2" />
            </g>
          </g>

          <g className="vault-float">
            <rect x="304" y="24" width="96" height="106" rx="12" fill={darkMode ? '#111C38' : '#FFFFFF'} stroke={frameStroke} />
            <circle cx="352" cy="64" r="24" fill="none" stroke={subtleFill} strokeWidth="5" />
            <circle cx="352" cy="64" r="24" fill="none" stroke="#10B981" strokeWidth="5" strokeDasharray="142 160" strokeLinecap="round" transform="rotate(-90 352 64)" />
            <text x="352" y="68" textAnchor="middle" fill="#10B981" fontFamily="Space Grotesk, sans-serif" fontSize="14" fontWeight="700">99</text>
            <text x="352" y="104" textAnchor="middle" fill={inkText} fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">CORE VITALS</text>
            <text x="352" y="117" textAnchor="middle" fill="#10B981" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">0.8s FAST</text>
          </g>
        </svg>
      )}

      {id === 'coll-ga4' && (
        <svg viewBox="0 0 260 165" className="relative z-10 w-full h-full pb-9" preserveAspectRatio="xMidYMid meet">
          <rect x="16" y="16" width="228" height="118" rx="12" fill={frameBg} stroke={frameStroke} />
          <rect x="28" y="26" width="6" height="12" rx="3" fill="#F9AB00" />
          <rect x="37" y="22" width="6" height="16" rx="3" fill="#E37400" />
          <text x="50" y="34" fill={inkText} fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">GA4 LIVE</text>
          <circle cx="216" cy="30" r="4" fill="#10B981" className="ch4-dot-pulse" />
          <text x="206" y="33" textAnchor="end" fill="#10B981" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">SYNCED</text>

          {[
            { x: 32, h: 32, c: '#FCD34D', d: '0s' },
            { x: 54, h: 46, c: '#FBBF24', d: '0.25s' },
            { x: 76, h: 38, c: '#F59E0B', d: '0.5s' },
            { x: 98, h: 56, c: '#F97316', d: '0.75s' },
            { x: 120, h: 66, c: '#EA580C', d: '1s' },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={116 - b.h}
              width="14"
              height={b.h}
              rx="4"
              fill={b.c}
              className="vault-bar-grow"
              style={{ animationDelay: b.d }}
            />
          ))}

          <path d="M36,102 Q84,84 128,54 T224,44" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 4" className="vault-dash" />
          <circle cx="224" cy="44" r="4" fill="#10B981" />

          <g className="vault-float">
            <rect x="148" y="64" width="84" height="52" rx="9" fill={darkMode ? '#0F1A36' : '#FFFFFF'} stroke="#10B981" strokeOpacity="0.6" />
            <circle cx="163" cy="80" r="6" fill="#DCFCE7" />
            <path d="M160,80 L162.5,82.5 L166.5,77.5" fill="none" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
            <text x="174" y="83" fill={inkText} fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">CRM LEAD</text>
            <rect x="158" y="94" width="62" height="5" rx="2.5" fill="#3B82F6" />
            <rect x="158" y="103" width="44" height="4" rx="2" fill={subtleFill} />
          </g>
        </svg>
      )}

      {id === 'coll-ads' && (
        <svg viewBox="0 0 300 165" className="relative z-10 w-full h-full pb-9" preserveAspectRatio="xMidYMid meet">
          <rect x="16" y="18" width="132" height="114" rx="11" fill={frameBg} stroke={frameStroke} />
          <rect x="26" y="28" width="26" height="3.5" rx="1.75" fill="#4285F4" />
          <rect x="55" y="28" width="26" height="3.5" rx="1.75" fill="#EA4335" />
          <rect x="84" y="28" width="26" height="3.5" rx="1.75" fill="#FBBC05" />
          <rect x="113" y="28" width="25" height="3.5" rx="1.75" fill="#34A853" />

          <rect x="26" y="40" width="20" height="11" rx="3" fill="#DCFCE7" />
          <text x="36" y="48" textAnchor="middle" fill="#15803D" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">Ad</text>
          <rect x="52" y="42" width="78" height="7" rx="3.5" fill="#2563EB" />
          <rect x="26" y="58" width="108" height="5" rx="2.5" fill={subtleFill} />
          <rect x="26" y="68" width="88" height="5" rx="2.5" fill={subtleFill} />

          <path d="M28,112 L52,102 L78,106 L104,88 L134,82" fill="none" stroke="#34A853" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="134" cy="82" r="3.5" fill="#34A853" />
          <text x="28" y="124" fill="#34A853" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">CTR +9.4%</text>

          <path d="M148,74 L166,74" stroke="#0866FF" strokeWidth="2" strokeDasharray="4 4" className="vault-dash" />

          <g className="vault-float">
            <rect x="166" y="18" width="118" height="114" rx="11" fill="#0866FF" />
            <text x="178" y="37" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontSize="10" fontWeight="700">Meta Ads</text>
            <circle cx="268" cy="33" r="4" fill="#34D399" className="ch4-dot-pulse" />
            <rect x="178" y="48" width="94" height="44" rx="8" fill="rgba(255,255,255,0.16)" />
            <text x="225" y="69" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk, sans-serif" fontSize="18" fontWeight="800">4.6×</text>
            <text x="225" y="83" textAnchor="middle" fill="#BFDBFE" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">BLENDED ROAS</text>
            <rect x="178" y="102" width="94" height="18" rx="9" fill="#FFFFFF" />
            <text x="225" y="114" textAnchor="middle" fill="#0866FF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">ACTIVE CAMPAIGN</text>
          </g>
        </svg>
      )}

      {id === 'coll-logo' && (
        <svg viewBox="0 0 260 165" className="relative z-10 w-full h-full pb-9" preserveAspectRatio="xMidYMid meet">
          <rect x="16" y="16" width="144" height="118" rx="11" fill={frameBg} stroke={frameStroke} />
          <g transform="translate(88, 75)">
            <circle cx="0" cy="0" r="40" fill="none" stroke={darkMode ? 'rgba(96,165,250,0.28)' : '#CBD5E1'} strokeDasharray="3 4" />
            <line x1="-36" y1="-28" x2="36" y2="-28" stroke="#3B82F6" strokeWidth="1" />
            <circle cx="-36" cy="-28" r="2.8" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.4" />
            <circle cx="36" cy="-28" r="2.8" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.4" />

            <polygon points="0,-28 28,22 -28,22" fill="rgba(59,130,246,0.16)" stroke="#2563EB" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="0" cy="4" r="9" fill="#F43F5E" />
            <circle cx="0" cy="4" r="4" fill="#FBBF24" />

            <g className="vault-pen-trace">
              <path d="M0,0 L7,13 L0,10 L-7,13 Z" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="2.2" fill="#F59E0B" />
            </g>
          </g>

          {[
            { y: 20, hex: '#2563EB', label: 'ROYAL' },
            { y: 48, hex: '#F43F5E', label: 'CORAL' },
            { y: 76, hex: '#F59E0B', label: 'AMBER' },
            { y: 104, hex: '#10B981', label: 'MINT' },
          ].map((sw, idx) => (
            <g key={sw.label} className="vault-float" style={{ animationDelay: `${idx * 0.25}s` }}>
              <rect x="172" y={sw.y} width="72" height="22" rx="6" fill={sw.hex} />
              <text x="208" y={sw.y + 14} textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">{sw.label}</text>
            </g>
          ))}
        </svg>
      )}

      {id === 'coll-social' && (
        <svg viewBox="0 0 220 310" className="relative z-10 w-full h-full pb-12" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vault-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="45%" stopColor="#DD2A7B" />
              <stop offset="78%" stopColor="#8134AF" />
              <stop offset="100%" stopColor="#515BD4" />
            </linearGradient>
          </defs>

          <rect x="34" y="16" width="152" height="258" rx="26" fill="#0F172A" stroke={darkMode ? 'rgba(255,255,255,0.22)' : '#334155'} strokeWidth="2.5" />
          <rect x="42" y="24" width="136" height="242" rx="20" fill="url(#vault-ig-grad)" />
          <rect x="88" y="31" width="44" height="8" rx="4" fill="#0F172A" />

          <circle cx="110" cy="126" r="24" fill="rgba(255,255,255,0.24)" stroke="#FFFFFF" strokeWidth="1.6" />
          <polygon points="104,116 104,136 122,126" fill="#FFFFFF" />

          <g transform="translate(154, 152)">
            <path d="M0,4 C-4,-2 -12,-1 -12,5 C-12,11 0,18 0,18 C0,18 12,11 12,5 C12,-1 4,-2 0,4 Z" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.2" transform="scale(0.85)" />
            <text x="0" y="26" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">24.8K</text>
            <circle cx="0" cy="44" r="8" fill="rgba(255,255,255,0.24)" />
            <text x="0" y="61" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">1.2K</text>
          </g>

          {[0, 1, 2].map((hIdx) => (
            <g
              key={hIdx}
              transform={`translate(${146 - hIdx * 10}, ${150 + hIdx * 8})`}
              className="vault-heart-up"
              style={{ animationDelay: `${hIdx * 1.05}s` }}
            >
              <path d="M0,3 C-3,-1 -8,0 -8,4 C-8,8 0,13 0,13 C0,13 8,8 8,4 C8,0 3,-1 0,3 Z" fill={hIdx === 1 ? '#FDE047' : '#FB7185'} />
            </g>
          ))}

          <rect x="52" y="216" width="74" height="6" rx="3" fill="rgba(255,255,255,0.9)" />
          <rect x="52" y="227" width="54" height="4.5" rx="2.25" fill="rgba(255,255,255,0.65)" />
          <rect x="52" y="246" width="116" height="4" rx="2" fill="rgba(255,255,255,0.3)" />
          <rect x="52" y="246" width="116" height="4" rx="2" fill="#FFFFFF" className="vault-sweep" />
        </svg>
      )}

      {id === 'coll-mobile' && (
        <svg viewBox="0 0 460 165" className="relative z-10 w-full h-full pb-9" preserveAspectRatio="xMidYMid meet">
          <rect x="20" y="18" width="188" height="114" rx="10" fill={frameBg} stroke={frameStroke} strokeWidth="1.2" />
          <rect x="28" y="28" width="172" height="16" rx="4" fill="#1E293B" />
          <circle cx="38" cy="36" r="2.5" fill="#FF5F56" />
          <circle cx="46" cy="36" r="2.5" fill="#FFBD2E" />
          <circle cx="54" cy="36" r="2.5" fill="#27C93F" />
          <text x="190" y="39" textAnchor="end" fill="#38BDF8" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">1440px</text>
          <rect x="28" y="50" width="84" height="44" rx="6" fill="#2563EB" />
          <rect x="118" y="50" width="82" height="44" rx="6" fill="#10B981" fillOpacity="0.22" stroke="#10B981" />
          <rect x="28" y="100" width="172" height="24" rx="6" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" />

          <path d="M210,74 L236,74" stroke="#0EA5E9" strokeWidth="2.2" strokeDasharray="5 4" className="vault-dash" />

          <g className="vault-float">
            <rect x="238" y="24" width="104" height="108" rx="12" fill={frameBg} stroke="#0EA5E9" strokeWidth="1.4" />
            <text x="290" y="38" textAnchor="middle" fill="#0EA5E9" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">768px TABLET</text>
            <rect x="248" y="45" width="84" height="36" rx="6" fill="#0EA5E9" />
            <rect x="248" y="87" width="39" height="36" rx="6" fill="#8B5CF6" fillOpacity="0.25" stroke="#8B5CF6" />
            <rect x="293" y="87" width="39" height="36" rx="6" fill="#10B981" fillOpacity="0.25" stroke="#10B981" />
          </g>

          <path d="M344,74 L370,74" stroke="#10B981" strokeWidth="2.2" strokeDasharray="5 4" className="vault-dash" />

          <g className="vault-float" style={{ animationDelay: '0.6s' }}>
            <rect x="372" y="28" width="66" height="104" rx="14" fill="#0F172A" stroke="#10B981" strokeWidth="1.6" />
            <rect x="394" y="34" width="22" height="3" rx="1.5" fill="#475569" />
            <text x="405" y="47" textAnchor="middle" fill="#34D399" fontFamily="JetBrains Mono, monospace" fontSize="6.5" fontWeight="700">390px</text>
            <rect x="380" y="53" width="50" height="30" rx="6" fill="#F43F5E" />
            <rect x="380" y="88" width="50" height="16" rx="5" fill="#38BDF8" />
            <rect x="380" y="109" width="50" height="14" rx="7" fill="#10B981" />
          </g>
        </svg>
      )}

      <div
        className={`absolute top-2.5 left-2.5 z-20 px-2.5 py-0.5 rounded-full backdrop-blur-md border font-mono text-[9px] font-bold tracking-[0.12em] uppercase ${
          darkMode
            ? 'bg-[#070C1B]/75 border-white/15 text-[#F5F3EE]'
            : 'bg-white/85 border-[#0B1226]/12 text-[#0B1226] shadow-xs'
        }`}
      >
        {metric || category}
      </div>
    </div>
  );
}

const DELIVERY_WORKFLOW_STEPS = [
  {
    num: '01',
    tag: 'ORGANIC GROWTH',
    label: 'SEO, AEO & GEO',
    desc: 'Capture high-intent search demand with technical audits, authority content clusters, and AI citation dominance.',
    outcome: '+280% Organic Lift',
    timeline: 'Weeks 1–4',
    goal: 'SEO, AEO & GEO',
  },
  {
    num: '02',
    tag: 'WEB ENGINEERING',
    label: 'Web Platform Development',
    desc: 'Design and ship responsive React, Next.js, and CMS websites built for conversion, SEO readiness, and sub-second speed.',
    outcome: '0.8s Load Speed',
    timeline: 'Weeks 2–5',
    goal: 'Website & E-Commerce',
  },
  {
    num: '03',
    tag: 'PAID ACQUISITION',
    label: 'Google, YouTube & Meta Ads',
    desc: 'Scale predictable leads and sales through structured Google Search, YouTube, Meta, and retargeting funnels.',
    outcome: '4.6× Blended ROAS',
    timeline: 'Live in 7 Days',
    goal: 'Paid Ads & LinkedIn',
  },
  {
    num: '04',
    tag: 'AUTOMATION & CRM',
    label: 'WhatsApp & CRM Automation',
    desc: 'Engage every inbound inquiry immediately on WhatsApp with automated qualification, CRM sync, and follow-up flows.',
    outcome: '< 5s Lead Reply',
    timeline: 'Weeks 2–3',
    goal: 'WhatsApp & CRM Automation',
  },
  {
    num: '05',
    tag: 'EXECUTIVE MEDIA',
    label: 'Social, Video & LinkedIn',
    desc: 'Combine Reels, corporate films, copywriting, and LinkedIn executive positioning to win trust across decision-makers.',
    outcome: '+3.8× Executive Reach',
    timeline: 'Monthly Sprints',
    goal: 'Paid Ads & LinkedIn',
  },
  {
    num: '06',
    tag: 'BRAND SYSTEMS',
    label: 'Logo & Identity Design',
    desc: 'Craft distinctive geometric logos, color palettes, typography systems, and brand books across digital and print.',
    outcome: '16+ Flagship Kits',
    timeline: 'Weeks 1–3',
    goal: 'Logo & Brand Identity',
  },
  {
    num: '07',
    tag: 'MOBILE ENGINEERING',
    label: 'Mobile App Development',
    desc: 'Build reliable cross-platform and native mobile apps with authentication, notifications, and Razorpay checkout.',
    outcome: 'iOS + Android',
    timeline: 'Weeks 4–8',
    goal: 'Mobile Apps & Cloud',
  },
  {
    num: '08',
    tag: 'CLOUD & DATA',
    label: 'Cloud, APIs & Data Setup',
    desc: 'Connect your stack with scalable cloud hosting, custom REST APIs, database architecture, and GA4 CAPI tracking.',
    outcome: '99.99% Uptime',
    timeline: 'Production-Ready',
    goal: 'Mobile Apps & Cloud',
  },
];

function GrowthShowcaseSection({ darkMode, onOpenBooking }) {
  const [activeStep, setActiveStep] = useState(0);
  const [flippedCards, setFlippedCards] = useState({});
  const [mosaicRef, mosaicVisible] = useScrollEmergence(0.12);
  const methodRef = useRef(null);
  const [methodInView, setMethodInView] = useState(false);

  useEffect(() => {
    const el = methodRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMethodInView(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setMethodInView(entry.isIntersecting);
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleStepPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
  };

  const currentStep = DELIVERY_WORKFLOW_STEPS[activeStep];

  const mosaicCards = [
    {
      id: 'coll-web',
      title: 'High-Speed Web Builds',
      category: 'Web Engineering',
      summary: 'Fast React & Next.js sites built to convert visitors into leads.',
      metric: '0.8s LCP',
      boxCls: 'col-span-2 sm:col-span-8 row-span-1',
      from: 'translate3d(-36px, 14px, 0) scale(0.97)',
      delay: '0ms',
    },
    {
      id: 'coll-ga4',
      title: 'GA4 & CRM Tracking',
      category: 'Analytics & Attribution',
      summary: 'Clean conversion tracking, CRM sync, and weekly performance reports.',
      metric: '100% Tracked',
      boxCls: 'col-span-1 sm:col-span-4 row-span-1',
      from: 'translate3d(36px, -14px, 0) scale(0.97)',
      delay: '65ms',
    },
    {
      id: 'coll-ads',
      title: 'Google & Meta Ad Funnels',
      category: 'Paid Acquisition',
      summary: 'Targeted search, Meta, and retargeting ads optimized for ROAS.',
      metric: '4.6× ROAS',
      boxCls: 'col-span-1 sm:col-span-5 row-span-1',
      from: 'translate3d(-36px, 0px, 0) scale(0.97)',
      delay: '110ms',
    },
    {
      id: 'coll-logo',
      title: 'Brand Identity Systems',
      category: 'Logo & Guidelines',
      summary: 'Memorable marks, color palettes, and ready-to-use brand books.',
      metric: '16+ Kits',
      boxCls: 'col-span-1 sm:col-span-4 row-span-1',
      from: 'translate3d(0px, 28px, 0) scale(0.97)',
      delay: '150ms',
    },
    {
      id: 'coll-social',
      title: 'Social Media & Reels',
      category: 'Short-Form Video',
      summary: 'Scroll-stopping Reels and LinkedIn content that build buyer trust.',
      metric: '+3.8× Reach',
      boxCls: 'col-span-1 sm:col-span-3 sm:row-span-2 sm:col-start-10 sm:row-start-2',
      from: 'translate3d(36px, 20px, 0) scale(0.97)',
      delay: '185ms',
    },
    {
      id: 'coll-mobile',
      title: 'Multi-Device UX',
      category: 'Responsive Design',
      summary: 'Clean layouts tested across desktop, tablet, and smartphone screens.',
      metric: '98+ Score',
      boxCls: 'col-span-2 sm:col-span-9 row-span-1',
      from: 'translate3d(-24px, 32px, 0) scale(0.97)',
      delay: '215ms',
    },
  ];

  return (
    <section id="work" className="scroll-mt-24 py-4 space-y-8">
      <div
        ref={methodRef}
        style={{
          background: darkMode
            ? 'radial-gradient(60% 55% at 14% 10%, rgba(29,52,154,0.38), transparent 68%), radial-gradient(48% 50% at 88% 88%, rgba(198,168,107,0.16), transparent 70%), linear-gradient(155deg, #040814 0%, #0A1430 50%, #050916 100%)'
            : 'radial-gradient(56% 52% at 12% 8%, rgba(29,52,154,0.12), transparent 68%), radial-gradient(50% 48% at 90% 90%, rgba(198,168,107,0.22), transparent 70%), linear-gradient(155deg, #E2E9F5 0%, #ECEFF6 48%, #E6E1D5 100%)',
        }}
        className="relative overflow-hidden border-y border-[var(--border)] py-6 lg:py-7"
      >
        <div
          aria-hidden="true"
          className="meth-ribbon pointer-events-none absolute -inset-x-24 top-1/4 h-[260px] blur-3xl"
          style={{
            background: darkMode
              ? 'linear-gradient(90deg, transparent, rgba(59,130,246,0.20), rgba(198,168,107,0.16), transparent)'
              : 'linear-gradient(90deg, transparent, rgba(29,52,154,0.11), rgba(198,168,107,0.18), transparent)',
          }}
        />
        <div
          aria-hidden="true"
          className="meth-ambient pointer-events-none absolute -inset-x-24 -top-20 h-[420px]"
          style={{
            background: darkMode
              ? 'radial-gradient(45% 65% at 22% 20%, rgba(29,52,154,0.28), transparent 72%), radial-gradient(38% 60% at 80% 15%, rgba(198,168,107,0.12), transparent 72%)'
              : 'radial-gradient(46% 65% at 20% 18%, rgba(29,52,154,0.09), transparent 72%), radial-gradient(40% 60% at 82% 14%, rgba(198,168,107,0.16), transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: darkMode
              ? 'radial-gradient(rgba(198,168,107,0.22) 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.032) 1px, transparent 1px)'
              : 'radial-gradient(rgba(29,52,154,0.16) 1px, transparent 1px), linear-gradient(to right, rgba(11,18,38,0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,18,38,0.042) 1px, transparent 1px)',
            backgroundSize: '46px 46px, 46px 46px, 46px 46px',
            WebkitMaskImage: 'radial-gradient(ellipse 84% 78% at 50% 48%, #000 35%, transparent 100%)',
            maskImage: 'radial-gradient(ellipse 84% 78% at 50% 48%, #000 35%, transparent 100%)',
          }}
        />

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A86B]/65 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C6A86B]/45 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div className="space-y-1.5 max-w-2xl">
              <SectionEyebrow label="01 — Methodology" />
              <h2 className="font-display font-bold text-2xl sm:text-3xl xl:text-[36px] leading-[1.08] tracking-[-0.03em] text-[var(--ink)]">
                From Strategy to{' '}
                <span className="font-serif-lux font-bold text-[var(--accent)]">
                  Scalable Revenue
                </span>
              </h2>
              <p className="text-[13.5px] sm:text-[14px] text-[var(--muted)] leading-[1.5]">
                An eight-part operating architecture built for founders and teams that want clear execution and measurable returns.
              </p>
            </div>

            <MagneticButton
              onClick={() => onOpenBooking(currentStep.goal)}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-lg transition cursor-pointer shrink-0 border ${
                darkMode
                  ? 'bg-[#C6A86B] text-[#050811] hover:bg-[#E5D3A6] border-[#C6A86B]'
                  : 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#1D349A] border-[#C6A86B]/45'
              }`}
            >
              Book a Strategy Call <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <div className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-2.5">
            {DELIVERY_WORKFLOW_STEPS.map((st, idx) => {
              const isSel = activeStep === idx;
              const popDelay = methodInView ? `${idx * 95}ms` : '0ms';

              return (
                <article
                  key={st.num}
                  data-selected={isSel ? 'true' : 'false'}
                  onPointerMove={handleStepPointerMove}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveStep(idx);
                    }
                  }}
                  style={{
                    opacity: methodInView ? 1 : 0,
                    transform: methodInView
                      ? 'translate3d(0, 0, 0) scale(1)'
                      : 'translate3d(0, 26px, 0) scale(0.92)',
                    transition: methodInView
                      ? `opacity 460ms cubic-bezier(0.22, 1, 0.36, 1) ${popDelay}, transform 620ms cubic-bezier(0.22, 1.18, 0.36, 1) ${popDelay}, border-color 260ms ease, box-shadow 300ms ease`
                      : 'opacity 220ms ease, transform 240ms ease',
                  }}
                  className={`meth-card group shrink-0 snap-center w-[84vw] max-w-[300px] sm:w-auto sm:max-w-none overflow-hidden rounded-[18px] border p-3.5 flex flex-col justify-between min-h-[168px] cursor-pointer backdrop-blur-md hover:-translate-y-0.5 will-change-transform ${
                    darkMode
                      ? isSel
                        ? 'bg-[#0C152E]/95 border-[#C6A86B]/70 shadow-[0_22px_50px_-24px_rgba(0,0,0,0.9)] text-[#F5F3EE]'
                        : 'bg-[#091124]/90 border-white/12 hover:border-[#C6A86B]/50 text-[#F5F3EE]'
                      : isSel
                        ? 'bg-[#FFFFFF] border-[#1D349A]/40 shadow-[0_20px_44px_-24px_rgba(11,18,38,0.22)] text-[#0B1226]'
                        : 'bg-[#FFFFFF]/92 border-[#0B1226]/10 hover:border-[#C6A86B]/75 shadow-[0_12px_28px_-20px_rgba(11,18,38,0.16)] text-[#0B1226]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1D349A] via-[#C6A86B] to-transparent origin-left transition-transform duration-500 ${
                      isSel ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />

                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-8 h-8 shrink-0 rounded-lg border flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                          darkMode
                            ? 'bg-[#101C3B] border-[#C6A86B]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                            : 'bg-[#F3F6FB] border-[#1D349A]/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]'
                        }`}
                      >
                        <MethodologyIcon num={st.num} darkMode={darkMode} />
                      </div>

                      <MethodologyMiniAnim num={st.num} darkMode={darkMode} active={methodInView} />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--accent)] min-w-0 truncate">
                          <span>{st.num}</span>
                          <span className="w-2 h-px bg-[#C6A86B]/70 shrink-0" />
                          <span className="truncate">{st.tag}</span>
                        </div>
                        <span className="font-mono text-[8px] font-semibold uppercase tracking-[0.1em] text-[var(--muted)] shrink-0">
                          {st.timeline}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-[15px] leading-snug text-[var(--ink)]">
                        {st.label}
                      </h3>

                      <p className="text-[11.5px] text-[var(--muted)] leading-[1.45]">
                        {st.desc}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 pt-2 mt-2 border-t border-[var(--border)] flex items-center justify-between gap-2">
                    <span className={`font-mono text-[10px] font-bold truncate ${darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}>
                      {st.outcome}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveStep(idx);
                        onOpenBooking(st.goal);
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--ink)] hover:text-[var(--accent)] cursor-pointer shrink-0"
                    >
                      <span>Get a Quote</span>
                      <ArrowRight className="w-3 h-3 text-[#C6A86B] transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part B: Private Portfolio Vault */}
      <div ref={mosaicRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`relative overflow-hidden rounded-[28px] p-5 lg:p-6 border transition-colors duration-500 ${
            darkMode
              ? 'bg-[#060B18] text-[#F5F3EE] border-[#C6A86B]/25 shadow-[0_32px_80px_-24px_rgba(5,8,17,0.75)]'
              : 'bg-gradient-to-br from-[#FCFBF8] via-[#F5F2EA] to-[#ECE7DC] text-[#0B1226] border-[#0B1226]/12 shadow-[0_28px_70px_-28px_rgba(11,18,38,0.16)]'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: darkMode
                ? 'radial-gradient(55% 60% at 88% 12%, rgba(29,52,154,0.32), transparent 65%), radial-gradient(40% 50% at 10% 90%, rgba(198,168,107,0.12), transparent 65%)'
                : 'radial-gradient(55% 60% at 88% 12%, rgba(29,52,154,0.08), transparent 65%), radial-gradient(40% 50% at 10% 90%, rgba(198,168,107,0.14), transparent 65%)',
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            <div className="lg:col-span-4 flex flex-col justify-between space-y-5">
              <div className="space-y-3.5">
                <SectionEyebrow label="Private Portfolio Vault" light={darkMode} />

                <h2 className={`font-display font-bold text-3xl sm:text-4xl leading-[1.06] tracking-[-0.025em] ${darkMode ? 'text-white' : 'text-[#0B1226]'}`}>
                  Selected Work &amp;{' '}
                  <span className={`font-serif-lux font-bold ${darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}>
                    Live Deliverables
                  </span>
                </h2>

                <ul className={`space-y-1.5 text-xs sm:text-[13px] pt-1 ${darkMode ? 'text-[#B8C4DF]' : 'text-[#4E596E]'}`}>
                  {[
                    'High-speed React & Next.js websites and stores',
                    'End-to-end WhatsApp, email & CRM automation',
                    'Real-time KPI dashboards & executive monitoring',
                    'Inbuilt AI assistants, smart search & chatbots',
                    'Custom AI-powered web and mobile applications',
                    'Server-side GA4, Meta CAPI & attribution setup',
                    'Mobile-first UX tested across all viewports',
                    'High-intent paid ads & complete brand kits',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${darkMode ? 'bg-[#C6A86B]' : 'bg-[#1D349A]'}`} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t ${darkMode ? 'border-white/10' : 'border-[#0B1226]/12'}`}>
                <span className={`font-mono text-[10px] uppercase tracking-wider ${darkMode ? 'text-white/55' : 'text-[#4E596E]'}`}>
                  Click any card to flip
                </span>
                <MagneticButton
                  onClick={() => onOpenBooking('Case Study Walkthrough')}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold shadow-md transition cursor-pointer ${
                    darkMode
                      ? 'bg-[#F5F3EE] text-[#060B18] hover:bg-[#C6A86B]'
                      : 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#1D349A]'
                  }`}
                >
                  Book a Strategy Call <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-12 gap-2.5 sm:gap-3 auto-rows-[122px] sm:auto-rows-[136px] lg:auto-rows-[148px] xl:auto-rows-[160px]">
              {mosaicCards.map((cs) => {
                const isFlipped = Boolean(flippedCards[cs.id]);
                const toggleFlip = () =>
                  setFlippedCards((prev) => ({ ...prev, [cs.id]: !prev[cs.id] }));

                return (
                  <div
                    key={cs.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    onClick={toggleFlip}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleFlip();
                      }
                    }}
                    style={{
                      perspective: '1200px',
                      opacity: mosaicVisible ? 1 : 0,
                      transform: mosaicVisible
                        ? 'translate3d(0px, 0px, 0) scale(1)'
                        : cs.from,
                      transition: `opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) ${mosaicVisible ? cs.delay : '0ms'}, transform 660ms cubic-bezier(0.22, 1, 0.36, 1) ${mosaicVisible ? cs.delay : '0ms'}`,
                    }}
                    className={`${cs.boxCls} mobile-collage-card group relative h-full min-h-0 cursor-pointer outline-none will-change-transform`}
                  >
                    <div
                      className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      }}
                    >
                      <div
                        style={{ backfaceVisibility: 'hidden' }}
                        className={`absolute inset-0 rounded-2xl border transition-all duration-300 overflow-hidden ${
                          darkMode
                            ? 'border-white/15 group-hover:border-[#C6A86B]/70 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.8)]'
                            : 'border-[#0B1226]/12 group-hover:border-[#1D349A]/45 shadow-[0_12px_28px_-16px_rgba(11,18,38,0.18)]'
                        }`}
                      >
                        <CaseStudyPlate id={cs.id} metric={cs.metric} category={cs.category} darkMode={darkMode} />

                        <div
                          className={`absolute inset-x-2 bottom-2 z-20 rounded-xl px-3 py-1.5 backdrop-blur-md border flex items-center justify-between gap-2 transition-colors ${
                            darkMode
                              ? 'bg-[#070C1B]/72 border-white/15 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.65)]'
                              : 'bg-white/75 border-white/85 shadow-[0_8px_20px_-10px_rgba(11,18,38,0.22)]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className={`font-mono text-[8.5px] font-bold uppercase tracking-[0.13em] truncate ${darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}>
                              {cs.category}
                            </div>
                            <h3 className={`font-display font-bold text-xs sm:text-[13.5px] truncate leading-tight ${darkMode ? 'text-white' : 'text-[#0B1226]'}`}>
                              {cs.title}
                            </h3>
                          </div>
                          <span className={`shrink-0 font-mono text-[9.5px] font-bold ${darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}>
                            Flip ↻
                          </span>
                        </div>
                      </div>

                      <div
                        style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                        className={`absolute inset-0 rounded-2xl border px-4 py-3 flex flex-col justify-between text-left overflow-hidden ${
                          darkMode
                            ? 'border-[#C6A86B]/55 bg-[#0A1022] text-[#F5F3EE]'
                            : 'border-[#1D349A]/35 bg-[#FFFFFF] text-[#0B1226] shadow-md'
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <div className={`flex items-center justify-between gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] ${darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}>
                            <span className="truncate">{cs.category}</span>
                            <span className="shrink-0">Return ↻</span>
                          </div>
                          <h3 className="font-display font-bold text-xs sm:text-sm truncate">{cs.title}</h3>
                          <p className={`text-[11px] leading-snug ${darkMode ? 'text-[#B8C4DF]' : 'text-[#4E596E]'}`}>{cs.summary}</p>
                        </div>

                        <div className={`flex items-center justify-between gap-2 pt-2 border-t ${darkMode ? 'border-white/10' : 'border-[#0B1226]/10'}`}>
                          <span className={`font-mono text-[10px] font-bold truncate ${darkMode ? 'text-[#C6A86B]' : 'text-[#1D349A]'}`}>
                            {cs.metric}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenBooking(cs.category);
                            }}
                            className={`shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold transition cursor-pointer ${
                              darkMode
                                ? 'bg-[#F5F3EE] text-[#060B18] hover:bg-[#C6A86B]'
                                : 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#1D349A]'
                            }`}
                          >
                            Get a Quote <ArrowRight className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3D. EDITORIAL SPOTLIGHT TESTIMONIALS READER (#clients)
// ============================================================================
function TestimonialsCollageSection({ darkMode, reduced }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const total = CLIENT_SPOTLIGHTS.length;
  const activeCard = CLIENT_SPOTLIGHTS[activeIdx];
  const activeClient = TRUST_COMPANIES.find((c) => c.id === activeCard.clientId);
  const videoSrc = activeCard.videoUrl || CLIENT_VIDEO_SRC;

  const cleanQuote = activeCard.summary.replace(/^[“"]|[”"]$/g, '').trim();
  const splitPoint = cleanQuote.indexOf('. ');
  const leadSentence = splitPoint !== -1 ? cleanQuote.slice(0, splitPoint + 1) : cleanQuote;
  const supportingStory = splitPoint !== -1 ? cleanQuote.slice(splitPoint + 2) : '';

  const paused = reduced || isPaused || videoPlaying;

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setActiveIdx((i) => (i + 1) % total);
    }, 7500);
    return () => clearTimeout(timer);
  }, [activeIdx, paused, total]);

  const goPrev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIdx((i) => (i + 1) % total);

  return (
    <section id="clients" className="scroll-mt-24 py-6 lg:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-3.5">
        <div className="space-y-1 max-w-2xl">
          <SectionEyebrow label="Client Testimonials" />
          <h2 className="font-display font-bold text-2xl sm:text-3xl xl:text-[38px] tracking-[-0.03em] leading-[1.06] text-[var(--ink)]">
            Real Stories.{' '}
            <span className="font-serif-lux font-bold text-[var(--accent)]">
              Verified Results.
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['Trustpilot 4.8/5', 'Google 4.9/5', '99.8% Client Retention'].map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] text-[11px] font-semibold"
            >
              <Star className="w-3 h-3 fill-current text-[#C6A86B]" />
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <div className="relative w-full max-w-[205px] sm:max-w-[225px] lg:max-w-[235px] aspect-[9/16] max-h-[340px] sm:max-h-[405px] rounded-[24px] overflow-hidden shadow-[0_28px_70px_-24px_rgba(5,8,17,0.45)] border border-[#C6A86B]/35 bg-[#060B18]">
            <div className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#060B18]/75 border border-[#C6A86B]/40 backdrop-blur-md font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5F3EE]">
              <span className={`w-1.5 h-1.5 rounded-full ${videoPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-[#C6A86B]'}`} />
              {videoPlaying ? 'Now Playing' : 'Client Film'}
            </div>

            {!videoError ? (
              <video
                src={`${videoSrc}#t=0.001`}
                controls
                playsInline
                preload="metadata"
                onPlay={() => setVideoPlaying(true)}
                onPause={() => setVideoPlaying(false)}
                onEnded={() => setVideoPlaying(false)}
                onError={() => setVideoError(true)}
                aria-label="Client review video"
                className="w-full h-full object-cover block"
              />
            ) : (
              <div className="w-full h-full bg-[#0B1226] text-[#F5F3EE] p-6 flex flex-col items-center justify-center text-center gap-3">
                <Play className="w-8 h-8 text-[#C6A86B]" />
                <div className="font-display font-bold text-lg">Client Review Video</div>
                <p className="text-[13px] text-[#B8C4DF]">
                  Place <strong>customer_review.mp4</strong> inside <strong>public/</strong>.
                </p>
              </div>
            )}
          </div>
        </div>

        <div
          className="lg:col-span-8 flex flex-col justify-between gap-3.5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <article className="lux-card relative flex-1 min-h-[235px] sm:min-h-[260px] rounded-[24px] p-4 sm:p-6 overflow-hidden flex flex-col justify-between">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2.5px] bg-[var(--border)] overflow-hidden">
              {!reduced && (
                <div
                  key={`prog-${activeIdx}`}
                  className={`h-full bg-gradient-to-r from-[#1D349A] via-[#C6A86B] to-[#E5D3A6] testi-progress-bar ${
                    paused ? 'testi-progress-paused' : ''
                  }`}
                />
              )}
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-15 blur-3xl" style={{ background: darkMode ? '#C6A86B' : '#1D349A' }} />

            <span aria-hidden="true" className="pointer-events-none select-none absolute top-8 right-6 font-serif-lux text-[120px] leading-none text-[#C6A86B]/12">
              &ldquo;
            </span>

            <div key={activeCard.clientId} className="relative z-10 flex-1 flex flex-col justify-between gap-4">
              <div className="testi-reveal flex flex-wrap items-center justify-between gap-3" style={{ animationDelay: '0ms' }}>
                <div className="flex items-center gap-3">
                  {activeClient && (
                    <div className="w-32 sm:w-36 h-10 rounded-xl bg-white border border-[#0B1226]/10 px-3 py-1 flex items-center justify-center shadow-xs">
                      <CompanyBrandSvg id={activeClient.id} name={activeClient.name} uid={`hero-sp-${activeIdx}`} />
                    </div>
                  )}
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                    <CheckCircle2 className="w-3 h-3 text-[#C6A86B]" />
                    {activeCard.scope}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[var(--muted)]">
                  <span>{paused ? 'READING PAUSED' : 'SPOTLIGHT'}</span>
                  <span className="text-[#C6A86B]">0{activeIdx + 1} / 0{total}</span>
                </div>
              </div>

              <div className="space-y-2.5 my-auto py-1 max-w-2xl">
                <blockquote
                  className="testi-reveal font-serif-lux font-bold text-[19px] sm:text-[23px] lg:text-[25px] leading-[1.28] tracking-[-0.02em] text-[var(--ink)]"
                  style={{ animationDelay: '90ms' }}
                >
                  &ldquo;{leadSentence}&rdquo;
                </blockquote>

                {supportingStory && (
                  <p
                    className="testi-reveal text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[var(--muted)] border-l-2 border-[#C6A86B]/55 pl-3.5"
                    style={{ animationDelay: '180ms' }}
                  >
                    {supportingStory}
                  </p>
                )}
              </div>

              <div
                className="testi-reveal pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4"
                style={{ animationDelay: '250ms' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#0B1226] border border-[#C6A86B]/45 text-[#C6A86B] font-display font-bold text-xs flex items-center justify-center shrink-0">
                    {activeCard.name
                      .replace(/^Mr\.\s*|^Ms\.\s*|^Mrs\.\s*/i, '')
                      .split(' ')
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div>
                    <div className="font-display font-bold text-[14.5px] text-[var(--ink)] leading-snug">
                      {activeCard.name}
                    </div>
                    <div className="text-[12px] text-[var(--muted)]">
                      {activeCard.role}
                      {activeClient ? ` · ${activeClient.name}` : ''}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous client story"
                    className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--border)] hover:border-[#C6A86B] text-[var(--ink)] flex items-center justify-center cursor-pointer transition active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next client story"
                    className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--border)] hover:border-[#C6A86B] text-[var(--ink)] flex items-center justify-center cursor-pointer transition active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {CLIENT_SPOTLIGHTS.map((item, idx) => {
              const client = TRUST_COMPANIES.find((c) => c.id === item.clientId);
              const isAct = activeIdx === idx;
              return (
                <button
                  key={item.clientId}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isAct}
                  className={`group relative overflow-hidden text-left rounded-2xl p-2.5 border transition-all duration-300 cursor-pointer ${
                    isAct
                      ? 'lux-card border-[#C6A86B] -translate-y-0.5 shadow-[0_14px_30px_-16px_rgba(198,168,107,0.4)]'
                      : 'bg-[var(--card)]/65 border-[var(--border)] hover:border-[#C6A86B]/55 hover:bg-[var(--card)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#1D349A] via-[#C6A86B] to-transparent origin-left transition-transform duration-500 ${
                      isAct ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-75'
                    }`}
                  />
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className={`font-mono text-[9px] font-bold ${isAct ? 'text-[#C6A86B]' : 'text-[var(--muted)]'}`}>
                      0{idx + 1}
                    </span>
                    <span className={`w-1.5 h-1.5 rounded-full transition-colors ${isAct ? 'bg-[#C6A86B]' : 'bg-[var(--border)]'}`} />
                  </div>
                  <div className="font-display font-bold text-[12px] text-[var(--ink)] truncate">
                    {client?.name || item.name}
                  </div>
                  <div className="text-[10px] text-[var(--muted)] truncate mt-0.5">
                    {item.scope}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3E. COMPACT HORIZONTAL INSIGHTS & BRIEFINGS CAROUSEL (#insights)
// ============================================================================
function InsightCardImage({ src, alt, category, readTime, index, darkMode }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative w-full h-[132px] sm:h-[144px] overflow-hidden bg-[#0B1226] shrink-0">
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 select-none"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-4 text-center"
          style={{
            background:
              'radial-gradient(65% 75% at 80% 20%, rgba(29,52,154,0.55), transparent 70%), linear-gradient(135deg, #060B18 0%, #101A36 100%)',
          }}
        >
          <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#C6A86B]">
            BRIEFING {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-serif-lux italic text-base text-[#F5F3EE] mt-0.5">
            {category}
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18]/75 via-[#060B18]/10 to-[#060B18]/30"
      />

      <div className="absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between gap-2">
        <span
          className={`px-2 py-0.5 rounded-full backdrop-blur-md border font-mono text-[9px] font-bold uppercase tracking-[0.12em] ${
            darkMode
              ? 'bg-[#060B18]/75 border-[#C6A86B]/40 text-[#E5D3A6]'
              : 'bg-white/88 border-white/90 text-[#0B1226] shadow-xs'
          }`}
        >
          {category}
        </span>

        <span className="px-2 py-0.5 rounded-full bg-[#060B18]/70 border border-white/15 backdrop-blur-md font-mono text-[8.5px] font-semibold text-white/90">
          {readTime}
        </span>
      </div>

      <span className="absolute bottom-2 left-3 z-10 font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#E5D3A6]">
        NOTE {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  );
}

function InsightsCarouselSection({ darkMode, onOpenBooking }) {
  const railRef = useRef(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const [scrollState, setScrollState] = useState({ pct: 0, canPrev: false, canNext: true });

  const syncScrollState = () => {
    const el = railRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const left = el.scrollLeft;
    setScrollState({
      pct: Math.max(0, Math.min(1, left / max)),
      canPrev: left > 8,
      canNext: left < max - 8,
    });
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => window.removeEventListener('resize', syncScrollState);
  }, []);

  const scrollByCards = (dir) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.82, 360);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onMouseDown = (e) => {
    const el = railRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onMouseMove = (e) => {
    const el = railRef.current;
    if (!el || !dragRef.current.active) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - dragRef.current.startX;
    if (Math.abs(delta) > 6) dragRef.current.moved = true;
    el.scrollLeft = dragRef.current.scrollLeft - delta * 1.15;
  };

  const endDrag = () => {
    dragRef.current.active = false;
  };

  return (
    <section id="insights" className="scroll-mt-24 py-12 sm:py-14 border-t border-[var(--border)] bg-[var(--bg)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <SectionEyebrow label="Our Insights" />
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.025em] leading-[1.08] text-[var(--ink)]">
              Executive{' '}
              <span className="font-serif-lux italic font-medium text-[var(--accent)]">
                Briefings &amp; Notes
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
          
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!scrollState.canPrev}
              aria-label="Scroll briefings left"
              className="w-9 h-9 rounded-full bg-[var(--card)] border border-[var(--border)] hover:border-[#C6A86B] disabled:opacity-35 disabled:pointer-events-none text-[var(--ink)] flex items-center justify-center cursor-pointer transition active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!scrollState.canNext}
              aria-label="Scroll briefings right"
              className="w-9 h-9 rounded-full bg-[var(--card)] border border-[var(--border)] hover:border-[#C6A86B] disabled:opacity-35 disabled:pointer-events-none text-[var(--ink)] flex items-center justify-center cursor-pointer transition active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 z-20 transition-opacity duration-300"
            style={{
              opacity: scrollState.canNext ? 1 : 0,
              background: darkMode
                ? 'linear-gradient(90deg, transparent, #050811)'
                : 'linear-gradient(90deg, transparent, #F6F4EE)',
            }}
          />

          <div
            ref={railRef}
            onScroll={syncScrollState}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
            className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 sm:px-6 lg:px-8 pt-1 pb-2 cursor-grab active:cursor-grabbing select-none"
          >
            {BLOG_POSTS.map((post, idx) => (
              <article
                key={post.title}
                className="group lux-card snap-start shrink-0 w-[280px] sm:w-[315px] lg:w-[335px] rounded-[20px] overflow-hidden flex flex-col justify-between hover:border-[#C6A86B]/70 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div>
                  <InsightCardImage
                    src={post.image}
                    alt={post.alt}
                    category={post.category}
                    readTime={post.readTime}
                    index={idx}
                    darkMode={darkMode}
                  />

                  <div className="p-4 space-y-1.5">
                    <h3 className="font-display font-bold text-[15px] sm:text-[15.5px] leading-snug text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-[12px] text-[var(--muted)] leading-[1.55] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-3.5 pt-2.5 border-t border-[var(--border)] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      if (!dragRef.current.moved) onOpenBooking(post.category);
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Read Brief
                    <ArrowRight className="w-3 h-3 text-[#C6A86B] transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                  <span className="font-mono text-[9.5px] font-semibold text-[var(--muted)]">
                    {String(idx + 1).padStart(2, '0')} / {String(BLOG_POSTS.length).padStart(2, '0')}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
}

// ============================================================================
// 3F. FOOTER GIANT WORDMARK — COMPACTED TO FIT WITH FOOTER IN ONE SCREEN
// ============================================================================
function AkkurateCenteredVector({ fill }) {
  return (
    <g transform="translate(-50, -50)">
      <path d={AKKURATE_PATH_LEFT} fill={fill} />
      <path d={AKKURATE_PATH_RIGHT} fill={fill} />
      <path d={AKKURATE_PATH_A} fill={fill} fillRule="evenodd" />
      {AKKURATE_DOTS.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={fill} />
      ))}
    </g>
  );
}

function FooterWordmarkStage({ darkMode, reduced }) {
  const stageRef = useRef(null);
  const exteriorGroupRef = useRef(null);
  const exteriorSpinRef = useRef(null);
  const leadInteriorGroupRef = useRef(null);
  const leadInteriorSpinRef = useRef(null);
  const streamOpacityRef = useRef(null);

  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const raw = (vh - rect.top) / (vh * 0.72);
      const p = Math.max(0, Math.min(1, raw));
      const eased = 1 - Math.pow(1 - p, 3);

      const entryP = Math.max(0, Math.min(1, eased / 0.58));
      const travelX = 76 + entryP * 195;
      const spinDeg = entryP * 360;
      const extOpacity = entryP < 0.42 ? 1 : Math.max(0, 1 - (entryP - 0.42) / 0.44);

      if (exteriorGroupRef.current) {
        exteriorGroupRef.current.setAttribute('transform', `translate(${travelX.toFixed(1)}, 116) scale(1.52)`);
        exteriorGroupRef.current.style.opacity = extOpacity.toFixed(3);
      }
      if (exteriorSpinRef.current) {
        exteriorSpinRef.current.setAttribute('transform', `rotate(${spinDeg.toFixed(1)})`);
      }

      if (leadInteriorGroupRef.current) {
        leadInteriorGroupRef.current.setAttribute('transform', `translate(${travelX.toFixed(1)}, 116) scale(1.52)`);
      }
      if (leadInteriorSpinRef.current) {
        leadInteriorSpinRef.current.setAttribute('transform', `rotate(${spinDeg.toFixed(1)})`);
      }

      const streamOp = Math.max(0.18, Math.min(1, (eased - 0.16) / 0.48));
      if (streamOpacityRef.current) {
        streamOpacityRef.current.style.opacity = streamOp.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const baseFill = darkMode ? '#0B142E' : '#0B1226';
  const outlineColor = darkMode ? 'rgba(198,168,107,0.52)' : 'rgba(29,52,154,0.34)';
  const tileOffsets = [0, 190, 380, 570, 760, 950];

  return (
    <div
      ref={stageRef}
      className="relative overflow-hidden bg-[var(--bg)] pt-6 sm:pt-8 pb-4 border-t border-[var(--border)]"
    >
      <div className="relative z-10 max-w-[820px] xl:max-w-[900px] mx-auto px-3 sm:px-6 text-center">
        <svg
          viewBox="0 0 1200 225"
          className="w-full h-auto block select-none overflow-visible"
          role="img"
          aria-label="AKKURATE Digital Solutions"
        >
          <defs>
            <mask id="akk-wordmark-mask" maskUnits="userSpaceOnUse">
              <rect x="0" y="0" width="1200" height="225" fill="black" />
              <text
                x="600"
                y="184"
                textAnchor="middle"
                fill="white"
                fontFamily="Space Grotesk, system-ui, sans-serif"
                fontWeight="700"
                fontSize="194"
                letterSpacing="-5"
              >
                AKKURATE
              </text>
            </mask>

            <linearGradient id="wm-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5E4BA" />
              <stop offset="50%" stopColor="#C6A86B" />
              <stop offset="100%" stopColor="#E8C97E" />
            </linearGradient>

            <linearGradient id="wm-sapphire-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D349A" />
            </linearGradient>

            <linearGradient id="wm-base-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={darkMode ? '#0C1532' : '#0B1226'} />
              <stop offset="55%" stopColor={darkMode ? '#132459' : '#162869'} />
              <stop offset="100%" stopColor={darkMode ? '#091126' : '#0B1226'} />
            </linearGradient>
          </defs>

          <text
            x="600"
            y="184"
            textAnchor="middle"
            fill="url(#wm-base-grad)"
            fontFamily="Space Grotesk, system-ui, sans-serif"
            fontWeight="700"
            fontSize="194"
            letterSpacing="-5"
          >
            AKKURATE
          </text>

          <g mask="url(#akk-wordmark-mask)">
            <rect x="0" y="0" width="1200" height="225" fill={baseFill} opacity="0.2" />

            <g ref={streamOpacityRef} style={{ opacity: reduced ? 1 : 0.2 }}>
              <g className={reduced ? '' : 'wm-stream-loop'}>
                {[0, 1140].map((repeatX) =>
                  tileOffsets.map((xOff, i) => {
                    const cx = repeatX + xOff + 95;
                    const cy = i % 2 === 0 ? 114 : 122;
                    const fillUrl = i % 2 === 0 ? 'url(#wm-gold-grad)' : 'url(#wm-sapphire-grad)';
                    return (
                      <g key={`${repeatX}-${xOff}`} transform={`translate(${cx}, ${cy}) scale(1.56)`}>
                        <g className={reduced ? '' : i % 2 === 0 ? 'wm-spin-cw' : 'wm-spin-ccw'}>
                          <AkkurateCenteredVector fill={fillUrl} />
                        </g>
                      </g>
                    );
                  })
                )}
              </g>

              <g className={reduced ? '' : 'wm-hero-sweep'}>
                <g transform="translate(190, 116) scale(1.62)">
                  <g className={reduced ? '' : 'wm-spin-cw'}>
                    <AkkurateCenteredVector fill="#FFFFFF" />
                  </g>
                </g>
              </g>
            </g>

            {!reduced && (
              <g ref={leadInteriorGroupRef} transform="translate(76, 116) scale(1.52)">
                <g ref={leadInteriorSpinRef}>
                  <AkkurateCenteredVector fill="url(#wm-gold-grad)" />
                </g>
              </g>
            )}
          </g>

          <text
            x="600"
            y="184"
            textAnchor="middle"
            fill="none"
            stroke={outlineColor}
            strokeWidth="1.6"
            fontFamily="Space Grotesk, system-ui, sans-serif"
            fontWeight="700"
            fontSize="194"
            letterSpacing="-5"
          >
            AKKURATE
          </text>

          {!reduced && (
            <g ref={exteriorGroupRef} transform="translate(76, 116) scale(1.52)">
              <g ref={exteriorSpinRef}>
                <AkkurateCenteredVector fill={darkMode ? '#C6A86B' : '#1D349A'} />
              </g>
            </g>
          )}
        </svg>

        <p className="font-serif-lux italic text-base sm:text-lg text-[var(--muted)] mt-1.5">
          Digital Solutions — Engineered for category leaders.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 4. MAIN APPLICATION
// ============================================================================
function ScrollTextTransitions() {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const targets = document.querySelectorAll(
      'main h1, main h2, main h3, main p, main li, footer h1, footer h2, footer h3, footer h4, footer p, footer li'
    );

    const eligible = Array.from(targets).filter((el) => {
      if (!el.textContent?.trim()) return false;
      if (el.closest('#hero, .marquee-wrap, button, [data-no-scroll-fade]')) return false;
      return true;
    });

    if (!eligible.length) return;

    eligible.forEach((el) => el.classList.add('scroll-copy-reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('scroll-copy-visible', entry.isIntersecting);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    eligible.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      eligible.forEach((el) => {
        el.classList.remove('scroll-copy-reveal', 'scroll-copy-visible');
      });
    };
  }, []);

  return null;
}

function AkkurateApp() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [darkMode, setDarkMode] = useState(false);
  const [themeRipple, setThemeRipple] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedClient, setSelectedClient] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const [holding, setHolding] = useState(false);
  const [holdProg, setHoldProg] = useState(0);
  const [holdBurst, setHoldBurst] = useState(0);
  const holdRafRef = useRef(0);
  const holdStartRef = useRef(0);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatSelectedTopics, setChatSelectedTopics] = useState([]);
  const [chatMsgs, setChatMsgs] = useState([
    {
      from: 'bot',
      text: 'Hi! Select a service below or type your requirement — we will send it straight to our WhatsApp team.',
    },
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (chatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMsgs, chatOpen]);

  const buildWhatsAppUrl = (extraText = '') => {
    const topicsLine = chatSelectedTopics.length
      ? `Services: ${chatSelectedTopics.join(', ')}`
      : 'Services: General Inquiry';
    const userNotes = chatMsgs
      .filter((m) => m.from === 'user' && !chatSelectedTopics.includes(m.text))
      .map((m) => m.text);
    if (extraText.trim()) userNotes.push(extraText.trim());
    const detailsLine = userNotes.length ? `\nDetails: ${userNotes.join(' | ')}` : '';
    const fullMessage = `Hi Akkurate Digital Solutions,\n${topicsLine}${detailsLine}`;
    return `${WHATSAPP_HREF}?text=${encodeURIComponent(fullMessage)}`;
  };

  const handleChatTopicClick = (label) => {
    const alreadyPicked = chatSelectedTopics.includes(label);
    const nextTopics = alreadyPicked
      ? chatSelectedTopics.filter((t) => t !== label)
      : [...chatSelectedTopics, label];
    setChatSelectedTopics(nextTopics);

    if (!alreadyPicked) {
      setChatMsgs((prev) => [
        ...prev,
        { from: 'user', text: label },
        {
          from: 'bot',
          text: `Added "${label}". Type any extra details below or tap "Send on WhatsApp" to connect directly with our team.`,
        },
      ]);
    }
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setChatMsgs((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      {
        from: 'bot',
        text: 'Got it! Tap "Send on WhatsApp" below to deliver your message directly to our team.',
      },
    ]);
    setChatInput('');
  };
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingSent, setBookingSent] = useState(false);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', phone: '', goals: ['Growth & SEO'] });

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setScrollProgress(Math.max(0, Math.min(1, (window.scrollY || 0) / max)));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveNav(e.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const themeTransitionRef = useRef(false);

  const toggleTheme = (e) => {
    if (themeTransitionRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const maxR = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );
    const nextDark = !darkMode;

    if (typeof document !== 'undefined' && document.startViewTransition && !prefersReducedMotion) {
      themeTransitionRef.current = true;
      document.documentElement.classList.add('theme-transitioning');

      const tr = document.startViewTransition(() => {
        flushSync(() => {
          setDarkMode(nextDark);
        });
      });

      tr.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${cx}px ${cy}px)`,
                `circle(${maxR}px at ${cx}px ${cy}px)`,
              ],
            },
            {
              duration: 1500,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});

      tr.finished.finally(() => {
        document.documentElement.classList.remove('theme-transitioning');
        themeTransitionRef.current = false;
      });
    } else {
      setDarkMode(nextDark);
    }
  };

  useEffect(() => {
    if (!selectedClient && !bookingOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedClient(null);
        setBookingOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedClient, bookingOpen]);

  const openBooking = (goal = null) => {
    if (goal) setBookingForm((f) => ({ ...f, goals: [goal] }));
    setBookingStep(1);
    setBookingSent(false);
    setBookingOpen(true);
    setChatOpen(false);
    setMenuOpen(false);
  };

  const startHoldAudit = () => {
    setHolding(true);
    holdStartRef.current = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - holdStartRef.current) / 1100);
      setHoldProg(p);
      if (p >= 1) {
        setHolding(false);
        setHoldProg(0);
        setHoldBurst(Date.now());
        openBooking('Priority Growth Audit');
        return;
      }
      holdRafRef.current = requestAnimationFrame(tick);
    };
    holdRafRef.current = requestAnimationFrame(tick);
  };

  const stopHoldAudit = () => {
    if (holdRafRef.current) cancelAnimationFrame(holdRafRef.current);
    holdRafRef.current = 0;
    setHolding(false);
    setHoldProg(0);
  };

  const clientIdx = selectedClient ? TRUST_COMPANIES.findIndex((c) => c.id === selectedClient.id) : -1;

  const nameOk = bookingForm.name.trim().length >= 2;
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingForm.email.trim());
  const phoneOk = bookingForm.phone.replace(/\D/g, '').length >= 10;

  const themeVars = darkMode
    ? {
        '--bg': '#050811',
        '--card': '#0A1022',
        '--surface': '#101830',
        '--ink': '#F5F3EE',
        '--muted': '#9BA7C2',
        '--accent': '#C6A86B',
        '--accent-blue': '#60A5FA',
        '--border': 'rgba(198,168,107,0.20)',
        '--hairline': 'rgba(255,255,255,0.08)',
      }
    : {
        '--bg': '#F6F4EE',
        '--card': '#FCFBF8',
        '--surface': '#EDE9DF',
        '--ink': '#0B1226',
        '--muted': '#4E596E',
        '--accent': '#1D349A',
        '--accent-blue': '#1D349A',
        '--border': 'rgba(11,18,38,0.11)',
        '--hairline': 'rgba(11,18,38,0.07)',
      };

  return (
    <div style={themeVars} className="relative min-h-screen w-full overflow-x-clip bg-[var(--bg)] text-[var(--ink)] transition-colors duration-500 antialiased selection:bg-[#1D349A] selection:text-white">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Noto+Sans+Tamil:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
      />
      <style>{`
        html { scroll-behavior: smooth; }
        body {
          font-family: 'Inter', 'Plus Jakarta Sans', system-ui, sans-serif;
          margin: 0;
          -webkit-font-smoothing: antialiased;
        }
        .font-display {
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
          letter-spacing: -0.03em;
        }
        .font-serif-lux {
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
          font-style: normal !important;
          font-weight: 700 !important;
          letter-spacing: -0.03em;
        }
        .font-nav {
          font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
        }
        .font-mono {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
        }

        /* Restrained scroll copy transitions: fade in on entry, fade out on exit. */
        .scroll-copy-reveal {
          opacity: 0;
          transform: translate3d(0, 9px, 0);
          transition:
            opacity 560ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: opacity, transform;
        }
        .scroll-copy-reveal.scroll-copy-visible {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
        @media (prefers-reduced-motion: reduce) {
          .scroll-copy-reveal,
          .scroll-copy-reveal.scroll-copy-visible {
            opacity: 1;
            transform: none;
            transition: none;
            will-change: auto;
          }
        }

        /* Navbar Logo: One Smooth Complete 360° Spin Every 7 Seconds */
        @keyframes navLogoSpin7s {
          0% { transform: rotate(0deg); }
          18% { transform: rotate(360deg); }
          100% { transform: rotate(360deg); }
        }
        .nav-logo-spin {
          transform-origin: center;
          animation: navLogoSpin7s 7s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        /* Utilize Full Laptop/Desktop Width So Every Section Fits at 100% Zoom */
        @media (min-width: 1024px) {
          .max-w-7xl {
            max-width: min(95vw, 1440px);
          }
        }

        .lux-card {
          background: var(--card);
          border: 1px solid var(--border);
          box-shadow: ${darkMode
            ? '0 24px 60px -28px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.06)'
            : '0 20px 50px -28px rgba(11,18,38,0.14), inset 0 1px 0 rgba(255,255,255,0.9)'};
        }

        .liquid-glass {
          background: ${darkMode
            ? 'linear-gradient(135deg, rgba(10,16,34,0.82) 0%, rgba(5,8,17,0.74) 100%)'
            : 'linear-gradient(135deg, rgba(252,251,248,0.86) 0%, rgba(246,244,238,0.78) 100%)'};
          backdrop-filter: blur(24px) saturate(160%);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid ${darkMode ? 'rgba(198,168,107,0.22)' : 'rgba(11,18,38,0.10)'};
          box-shadow: 0 14px 40px -18px rgba(5,8,17,0.26), inset 0 1px 0 ${darkMode ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.95)'};
        }

        .nav-top-canopy {
          background: ${darkMode
            ? 'radial-gradient(42% 110% at 18% 0%, rgba(29,52,154,0.38), transparent 72%), radial-gradient(38% 110% at 82% 0%, rgba(198,168,107,0.20), transparent 72%), linear-gradient(180deg, rgba(5,8,17,0.98) 0%, rgba(5,8,17,0.92) 34%, rgba(5,8,17,0.62) 68%, rgba(5,8,17,0) 100%)'
            : 'radial-gradient(42% 110% at 18% 0%, rgba(29,52,154,0.16), transparent 72%), radial-gradient(38% 110% at 82% 0%, rgba(198,168,107,0.20), transparent 72%), linear-gradient(180deg, rgba(246,244,238,0.99) 0%, rgba(246,244,238,0.92) 34%, rgba(246,244,238,0.58) 68%, rgba(246,244,238,0) 100%)'};
          backdrop-filter: blur(20px) saturate(165%);
          -webkit-backdrop-filter: blur(20px) saturate(165%);
          -webkit-mask-image: linear-gradient(180deg, #000 0%, #000 62%, transparent 100%);
          mask-image: linear-gradient(180deg, #000 0%, #000 62%, transparent 100%);
        }

        .lux-grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E");
        }

        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        @keyframes marqueeL { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-l { animation: marqueeL 38s linear infinite; }
        .marquee-wrap:hover .marquee-l { animation-play-state: paused; }
        @keyframes marqueeR { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .marquee-r { animation: marqueeR 42s linear infinite; }
        .marquee-wrap:hover .marquee-r { animation-play-state: paused; }
        .mask-fade-x {
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%);
        }

        @keyframes particleFly {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0.2); opacity: 0; }
        }
        .particle-spark { animation: particleFly 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }

        /* Hero Chapter 02-04 Animations */
        @keyframes ch3ScanY {
          0%, 100% { transform: translateY(-10%); opacity: 0; }
          18% { opacity: 0.75; }
          50% { transform: translateY(230px); opacity: 0.8; }
          82% { opacity: 0.2; }
        }
        .ch3-scan-y { animation: ch3ScanY 4.4s ease-in-out infinite; }
        @keyframes ch3LensDrift {
          0%, 100% { transform: translate3d(0px, 0px, 0) rotate(-6deg); }
          33% { transform: translate3d(-40px, -24px, 0) rotate(2deg); }
          66% { transform: translate3d(-12px, 12px, 0) rotate(-3deg); }
        }
        .ch3-lens-drift { animation: ch3LensDrift 8s ease-in-out infinite; }
        @keyframes ch3TypeReveal { 0% { clip-path: inset(0 100% 0 0); } 100% { clip-path: inset(0 0% 0 0); } }
        .ch3-type { animation: ch3TypeReveal 1.3s steps(32, end) forwards; }
        @keyframes ch3Caret { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .ch3-caret { animation: ch3Caret 0.9s step-end infinite; }
        @keyframes ch3ConicSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .ch3-conic-spin { animation: ch3ConicSpin 10s linear infinite; }
        .ch3-orbit-spin { animation: ch3ConicSpin 24s linear infinite; }
        @keyframes ch3OrbitRev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        .ch3-orbit-rev { animation: ch3OrbitRev 18s linear infinite; }
        @keyframes ch3DashFlow { from { stroke-dashoffset: 48; } to { stroke-dashoffset: 0; } }
        .ch3-dash-flow { animation: ch3DashFlow 1.8s linear infinite; }
        @keyframes ch3PulseRing { 0% { transform: scale(0.8); opacity: 0.65; } 100% { transform: scale(2.1); opacity: 0; } }
        .ch3-pulse-ring { animation: ch3PulseRing 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
        @keyframes ch3LineReveal { 0% { opacity: 0; transform: translate3d(0, 10px, 0); filter: blur(4px); } 100% { opacity: 1; transform: translate3d(0, 0, 0); filter: blur(0); } }
        .ch3-line-reveal { animation: ch3LineReveal 640ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes ch3FloatA { 0%, 100% { transform: translate3d(0, 0px, 0); } 50% { transform: translate3d(0, -5px, 0); } }
        @keyframes ch3FloatB { 0%, 100% { transform: translate3d(0, 0px, 0); } 50% { transform: translate3d(0, 5px, 0); } }
        .ch3-float-a { animation: ch3FloatA 5.5s ease-in-out infinite; }
        .ch3-float-b { animation: ch3FloatB 6s ease-in-out infinite; }
        @keyframes ch3SparkDraw { 0% { stroke-dashoffset: 180; opacity: 0.25; } 100% { stroke-dashoffset: 0; opacity: 1; } }
        .ch3-spark-draw { animation: ch3SparkDraw 1.2s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @keyframes ch4GridScroll { from { background-position: 0 0; } to { background-position: 0 36px; } }
        .ch4-grid-scroll { animation: ch4GridScroll 3.8s linear infinite; }
        @keyframes ch4GlassSheen { 0% { transform: translateX(-140%) skewX(-18deg); opacity: 0; } 25% { opacity: 0.45; } 100% { transform: translateX(240%) skewX(-18deg); opacity: 0; } }
        .ch4-glass-sheen { animation: ch4GlassSheen 1000ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @keyframes ch4MiniScroll { 0%, 18% { transform: translate3d(0, 0, 0); } 50%, 66% { transform: translate3d(0, -34px, 0); } 100% { transform: translate3d(0, 0, 0); } }
        .ch4-mini-scroll { animation: ch4MiniScroll 8s ease-in-out infinite; }
        @keyframes ch4WaveBar { 0%, 100% { transform: scaleY(0.6); } 50% { transform: scaleY(1); } }
        .ch4-wave-bar { transform-origin: bottom; animation: ch4WaveBar 2.6s ease-in-out infinite; }
        @keyframes ch4CursorHop { 0%, 100% { transform: translate3d(14px, 24px, 0); opacity: 0.9; } 30% { transform: translate3d(96px, 56px, 0); opacity: 1; } 62% { transform: translate3d(148px, 128px, 0); opacity: 1; } 85% { transform: translate3d(42px, 142px, 0); opacity: 0.9; } }
        .ch4-cursor-hop { animation: ch4CursorHop 6.5s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
        @keyframes ch4BtnSheen { 0% { transform: translateX(-120%) skewX(-20deg); } 55%, 100% { transform: translateX(220%) skewX(-20deg); } }
        .ch4-btn-sheen { animation: ch4BtnSheen 4.2s ease-in-out infinite; }
        @keyframes ch4DotPulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.85); } }
        .ch4-dot-pulse { animation: ch4DotPulse 2.2s ease-in-out infinite; }

        @keyframes heroCompassSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes heroCompassRev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes heroRankRise {
          0% { transform: translate3d(0, 14px, 0) scale(0.97); opacity: 0.55; }
          100% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
        }
        @keyframes heroDeployToast {
          0%, 10% { transform: translate3d(0, -14px, 0); opacity: 0; }
          20%, 82% { transform: translate3d(0, 0, 0); opacity: 1; }
          95%, 100% { transform: translate3d(0, -10px, 0); opacity: 0; }
        }
        .hero-compass-spin { transform-box: fill-box; transform-origin: center; animation: heroCompassSpin 32s linear infinite; }
        .hero-compass-rev { transform-box: fill-box; transform-origin: center; animation: heroCompassRev 24s linear infinite; }
        .hero-rank-rise { animation: heroRankRise 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        .hero-deploy-toast { animation: heroDeployToast 5.4s ease-in-out infinite; }

        /* Physical Center-of-Attraction Solutions Choreography */
        .sol-orbit-card {
          transition:
            left 780ms cubic-bezier(0.22, 1, 0.36, 1),
            width 780ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 780ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 560ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 520ms ease,
            box-shadow 640ms ease;
          will-change: left, width, transform, opacity;
        }
        .sol-orbit-card[data-wrapping="true"] {
          transition: none !important;
        }
        .sol-stage {
          transition:
            height 740ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 560ms ease,
            opacity 480ms ease;
        }

        @keyframes solDash { from { stroke-dashoffset: 40; } to { stroke-dashoffset: 0; } }
        @keyframes solDashRev { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 40; } }
        @keyframes solDraw {
          0% { stroke-dashoffset: 460; opacity: 0.35; }
          45%, 85% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0.9; }
        }
        @keyframes solSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes solPing {
          0% { transform: scale(0.75); opacity: 0.7; }
          100% { transform: scale(1.85); opacity: 0; }
        }
        @keyframes solFloat {
          0%, 100% { transform: translate3d(0, 0px, 0); }
          50% { transform: translate3d(0, -5px, 0); }
        }
        @keyframes solFloatAlt {
          0%, 100% { transform: translate3d(0, 0px, 0); }
          50% { transform: translate3d(0, 5px, 0); }
        }
        @keyframes solBar {
          0%, 100% { transform: scaleX(0.86); opacity: 0.8; }
          50% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes solScanX {
          0% { transform: translateX(0px); opacity: 0; }
          15% { opacity: 0.75; }
          85% { opacity: 0.75; }
          100% { transform: translateX(355px); opacity: 0; }
        }
        @keyframes solSheen {
          0% { transform: translateX(-140%) skewX(-18deg); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateX(320%) skewX(-18deg); opacity: 0; }
        }
        @keyframes solPulseSoft {
          0%, 100% { opacity: 0.85; }
          50% { opacity: 1; }
        }
        .sol-dash { animation: solDash 2.6s linear infinite; }
        .sol-dash-rev { animation: solDashRev 2.6s linear infinite; }
        .sol-draw { animation: solDraw 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
        .sol-spin { transform-box: fill-box; transform-origin: center; animation: solSpin 18s linear infinite; }
        .sol-ping { transform-box: fill-box; transform-origin: center; animation: solPing 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
        .sol-float { animation: solFloat 5.2s ease-in-out infinite; }
        .sol-float-alt { animation: solFloatAlt 5.6s ease-in-out infinite; }
        .sol-bar { transform-box: fill-box; transform-origin: left center; animation: solBar 3.4s ease-in-out infinite; }
        .sol-scan-x { animation: solScanX 5.2s ease-in-out infinite; }
        .sol-sheen { animation: solSheen 1.5s cubic-bezier(0.22, 1, 0.36, 1) 180ms forwards; }
        .sol-pulse-soft { animation: solPulseSoft 3.6s ease-in-out infinite; }
        .sol-blink { animation: ch4DotPulse 2.4s ease-in-out infinite; }
        .sol-stage[data-active="false"] .sol-dash,
        .sol-stage[data-active="false"] .sol-dash-rev,
        .sol-stage[data-active="false"] .sol-draw,
        .sol-stage[data-active="false"] .sol-scan-x {
          animation-duration: 7s;
          opacity: 0.65;
        }

        /* 01 — Methodology Executive Backdrop, One-by-One Pop & Box Micro-Animations */
        .meth-card {
          --mx: 50%;
          --my: 0%;
          position: relative;
        }
        .meth-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          transition: opacity 360ms ease;
          background: radial-gradient(
            260px circle at var(--mx) var(--my),
            ${darkMode ? 'rgba(198, 168, 107, 0.16)' : 'rgba(29, 52, 154, 0.10)'},
            transparent 72%
          );
        }
        .meth-card:hover::before,
        .meth-card[data-selected="true"]::before {
          opacity: 1;
        }
        @keyframes methAmbientDrift {
          0%, 100% { transform: translate3d(-4%, 0, 0) scale(1); opacity: 0.78; }
          50% { transform: translate3d(4%, -2%, 0) scale(1.06); opacity: 1; }
        }
        @keyframes methRibbonSweep {
          0% { transform: translate3d(-18%, 0, 0) rotate(-6deg); opacity: 0.35; }
          50% { transform: translate3d(14%, -4%, 0) rotate(-4deg); opacity: 0.65; }
          100% { transform: translate3d(-18%, 0, 0) rotate(-6deg); opacity: 0.35; }
        }
        .meth-ambient { animation: methAmbientDrift 16s ease-in-out infinite; }
        .meth-ribbon { animation: methRibbonSweep 20s ease-in-out infinite; }

        @keyframes mBarPulse {
          0%, 100% { transform: scaleY(0.55); opacity: 0.65; }
          50% { transform: scaleY(1); opacity: 1; }
        }
        @keyframes mDashFlow { from { stroke-dashoffset: 32; } to { stroke-dashoffset: 0; } }
        @keyframes mDrawLine {
          0% { stroke-dashoffset: 160; opacity: 0.35; }
          55%, 90% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0.85; }
        }
        @keyframes mSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes mPingSoft {
          0% { transform: scale(0.7); opacity: 0.85; }
          100% { transform: scale(2.0); opacity: 0; }
        }
        @keyframes mSlideX {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(10px); }
        }
        @keyframes mSlideY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .m-bar { transform-box: fill-box; transform-origin: bottom; animation: mBarPulse 2.6s ease-in-out infinite; }
        .m-dash { animation: mDashFlow 1.8s linear infinite; }
        .m-draw { animation: mDrawLine 3.8s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
        .m-spin { transform-box: fill-box; transform-origin: center; animation: mSpinSlow 14s linear infinite; }
        .m-ping { transform-box: fill-box; transform-origin: center; animation: mPingSoft 2.4s ease-out infinite; }
        .m-slide-x { animation: mSlideX 3.2s ease-in-out infinite; }
        .m-slide-y { animation: mSlideY 3.0s ease-in-out infinite; }
        .meth-anim-stage[data-running="false"] * { animation-play-state: paused !important; }

        /* Private Portfolio Vault — Real-Time Usage Animations */
        @keyframes vaultScrollY {
          0%, 15% { transform: translateY(0px); }
          50%, 65% { transform: translateY(-22px); }
          100% { transform: translateY(0px); }
        }
        @keyframes vaultCursor {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          35% { transform: translate(62px, 18px) scale(1); }
          44% { transform: translate(62px, 18px) scale(0.86); }
          52% { transform: translate(62px, 18px) scale(1); }
          80% { transform: translate(124px, -10px) scale(1); }
        }
        @keyframes vaultClickRing {
          0%, 40% { transform: scale(0.4); opacity: 0; }
          46% { transform: scale(0.8); opacity: 0.9; }
          68%, 100% { transform: scale(2.1); opacity: 0; }
        }
        @keyframes vaultBarGrow {
          0%, 100% { transform: scaleY(0.72); }
          50% { transform: scaleY(1); }
        }
        @keyframes vaultHeartUp {
          0% { transform: translate(0px, 14px) scale(0.6); opacity: 0; }
          25% { opacity: 1; }
          75% { opacity: 0.9; }
          100% { transform: translate(-8px, -54px) scale(1.15); opacity: 0; }
        }
        @keyframes vaultPenTrace {
          0%, 100% { transform: translate(0px, -28px); }
          33% { transform: translate(26px, 18px); }
          66% { transform: translate(-26px, 18px); }
        }
        @keyframes vaultSweep {
          0% { transform: scaleX(0.15); }
          85% { transform: scaleX(0.95); }
          100% { transform: scaleX(0.15); }
        }
        @keyframes vaultDash { from { stroke-dashoffset: 36; } to { stroke-dashoffset: 0; } }
        @keyframes vaultFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .vault-scroll-y { animation: vaultScrollY 6.5s ease-in-out infinite; }
        .vault-cursor { animation: vaultCursor 5.4s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
        .vault-click-ring { transform-box: fill-box; transform-origin: center; animation: vaultClickRing 5.4s ease-out infinite; }
        .vault-bar-grow { transform-box: fill-box; transform-origin: bottom; animation: vaultBarGrow 3.4s ease-in-out infinite; }
        .vault-heart-up { animation: vaultHeartUp 3.2s ease-out infinite; }
        .vault-pen-trace { animation: vaultPenTrace 4.8s ease-in-out infinite; }
        .vault-sweep { transform-box: fill-box; transform-origin: left center; animation: vaultSweep 5.5s linear infinite; }
        .vault-dash { animation: vaultDash 2.2s linear infinite; }
        .vault-float { animation: vaultFloat 4.2s ease-in-out infinite; }

        /* Editorial Testimonial Reader */
        @keyframes testiReveal {
          0% { opacity: 0; transform: translate3d(0, 12px, 0); filter: blur(3px); }
          100% { opacity: 1; transform: translate3d(0, 0, 0); filter: blur(0); }
        }
        @keyframes testiReadProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .testi-reveal { animation: testiReveal 620ms cubic-bezier(0.22, 1, 0.36, 1) both; }
        .testi-progress-bar { transform-origin: left center; animation: testiReadProgress 7500ms linear forwards; }
        .testi-progress-paused { animation-play-state: paused; }

        /* Footer Wordmark — Spinning & Gliding Akkurate Logo Masked Inside Letters */
        @keyframes wmSpinCw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes wmSpinCcw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes wmStreamLoop { from { transform: translateX(0px); } to { transform: translateX(-1140px); } }
        @keyframes wmHeroSweep {
          0% { transform: translateX(0px); }
          50% { transform: translateX(780px); }
          100% { transform: translateX(0px); }
        }
        .wm-spin-cw { animation: wmSpinCw 9s linear infinite; }
        .wm-spin-ccw { animation: wmSpinCcw 13s linear infinite; }
        .wm-stream-loop { animation: wmStreamLoop 16s linear infinite; }
        .wm-hero-sweep { animation: wmHeroSweep 11s ease-in-out infinite; }

        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none;
          mix-blend-mode: normal;
        }
        ::view-transition-old(root) {
          z-index: 1;
        }
        ::view-transition-new(root) {
          z-index: 9999;
        }
        .theme-transitioning *,
        .theme-transitioning *::before,
        .theme-transitioning *::after {
          transition: none !important;
        }
        @media (prefers-reduced-motion: reduce) {
          .nav-logo-spin, .marquee-l, .marquee-r, .particle-spark,
          .ch3-scan-y, .ch3-lens-drift, .ch3-type, .ch3-caret,
          .ch3-conic-spin, .ch3-orbit-spin, .ch3-orbit-rev, .ch3-dash-flow,
          .ch3-pulse-ring, .ch3-line-reveal, .ch3-float-a, .ch3-float-b,
          .ch3-spark-draw, .ch4-grid-scroll, .ch4-glass-sheen, .ch4-mini-scroll,
          .ch4-wave-bar, .ch4-cursor-hop, .ch4-btn-sheen, .ch4-dot-pulse,
          .hero-compass-spin, .hero-compass-rev, .hero-rank-rise, .hero-deploy-toast,
          .sol-dash, .sol-dash-rev, .sol-draw, .sol-spin, .sol-ping,
          .sol-float, .sol-float-alt, .sol-bar, .sol-scan-x, .sol-sheen,
          .sol-pulse-soft, .sol-blink, .meth-ambient, .meth-ribbon,
          .m-bar, .m-dash, .m-draw, .m-spin, .m-ping, .m-slide-x, .m-slide-y,
          .vault-scroll-y, .vault-cursor, .vault-click-ring, .vault-bar-grow,
          .vault-heart-up, .vault-pen-trace, .vault-sweep, .vault-dash, .vault-float,
          .testi-reveal, .testi-progress-bar,
          .wm-spin-cw, .wm-spin-ccw, .wm-stream-loop, .wm-hero-sweep { animation: none !important; }
        }

        /* MOBILE-ONLY COMPACTNESS & SMOOTH TRANSITIONS (Desktop Untouched) */
        @media (max-width: 767px) {
          section[id] {
            scroll-margin-top: 72px;
          }
          /* Prevent wide horizontal fly-ins from clipping on narrow screens */
          .mobile-collage-card {
            transform-origin: center center;
          }
          /* Keep 3D flip crisp on touch devices */
          .mobile-collage-card > div {
            transition-duration: 520ms !important;
          }
        }
      `}</style>

      {/* Subtle Fixed Film Grain Overlay */}
      <div aria-hidden="true" className="lux-grain pointer-events-none fixed inset-0 z-[55] mix-blend-overlay opacity-70" />

      {/* Razor-thin Top Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none bg-transparent">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#C6A86B] via-[#1D349A] to-[#60A5FA]"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </div>

      {themeRipple && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[999] pointer-events-none"
          style={{
            backgroundColor: themeRipple.color,
            clipPath: `circle(${themeRipple.r}px at ${themeRipple.x}px ${themeRipple.y}px)`,
            transition: 'clip-path 480ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      )}

      {/* MONTSERRAT LIQUID GLASS NAVBAR — PROPERLY ARRANGED & OPTICALLY CENTERED */}
      <header className="font-nav fixed top-0 inset-x-0 z-50 pt-2 px-3 sm:px-6 pointer-events-none">
        <div
          aria-hidden="true"
          className="nav-top-canopy pointer-events-none absolute top-0 inset-x-0 h-[84px]"
        />

        <div className="pointer-events-auto relative z-10 max-w-7xl mx-auto h-[54px] sm:h-[62px] px-4 sm:px-6 lg:px-7 rounded-full liquid-glass grid grid-cols-[1fr_auto] lg:grid-cols-[240px_1fr_240px] items-center gap-3 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-1/2 rounded-b-full bg-gradient-to-b from-white/25 to-transparent" />

          {/* Left Slot: Centered Logo + Name with 7-Second Spin */}
          <div className="relative z-10 flex items-center justify-start lg:justify-center">
            <a
              href="#hero"
              className="inline-flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-[1.02]"
              aria-label="Akkurate Digital Solutions"
            >
              <AkkurateLogo size={34} dark={darkMode} variant="navbar" />
            </a>
          </div>

          {/* Center Slot: Evenly Distributed Montserrat Navigation Links */}
          <nav
            className="relative z-10 hidden lg:flex items-center justify-center gap-1 xl:gap-1.5 min-w-0"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={l.href}
                className={`font-nav whitespace-nowrap shrink-0 px-3 xl:px-3.5 py-2 rounded-full text-[13px] xl:text-[13.5px] font-bold tracking-[0.02em] leading-none transition ${
                  activeNav === l.id
                    ? 'bg-[var(--surface)] text-[var(--accent)] border border-[var(--border)]'
                    : 'text-[var(--ink)] border border-transparent hover:text-[var(--accent)]'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right Slot: Theme Toggle + Private Inquiry CTA + Mobile Menu */}
          <div className="relative z-10 flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              className="w-9 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--accent)] flex items-center justify-center hover:border-[#C6A86B] hover:scale-105 transition cursor-pointer shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => openBooking()}
              className={`hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full font-nav text-[12.5px] font-bold tracking-[0.03em] shadow-md transition cursor-pointer border ${
                darkMode
                  ? 'bg-[#C6A86B] text-[#050811] hover:bg-[#E5D3A6] border-[#C6A86B]'
                  : 'bg-[#0B1226] text-[#F5F3EE] hover:bg-[#1D349A] border-[#C6A86B]/35'
              }`}
            >
              Private Inquiry
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              className="lg:hidden w-9 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] flex items-center justify-center cursor-pointer shrink-0"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="font-nav pointer-events-auto relative z-10 lg:hidden max-w-7xl mx-auto mt-2.5 rounded-3xl p-4 liquid-glass space-y-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.id}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block font-nav px-4 py-3 rounded-2xl text-[14.5px] font-bold text-[var(--ink)] hover:bg-[var(--surface)]"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => openBooking()}
              className="w-full mt-2 py-3.5 rounded-full bg-[#0B1226] text-[#F5F3EE] border border-[#C6A86B]/40 font-nav text-[13.5px] font-bold cursor-pointer"
            >
              Private Inquiry
            </button>
          </div>
        )}
      </header>

      <main>
        <ScrollTextTransitions />
        {/* 1. 4-CHAPTER SCROLL-DRIVEN STORYTELLING HERO */}
        <ScrollStoryHero darkMode={darkMode} reduced={prefersReducedMotion} onOpenBooking={() => openBooking()} />

        {/* 2. REAL CLIENT LOGO MARQUEE BAND */}
        <div className="py-5 border-y border-[var(--border)] bg-[var(--card)] overflow-hidden mask-fade-x marquee-wrap">
          <div className="flex w-max marquee-l">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-4 pr-4">
                {TRUST_COMPANIES.map((c, idx) => (
                  <button
                    key={`${dup}-${c.id}`}
                    type="button"
                    onClick={() => setSelectedClient(c)}
                    className="w-40 h-14 px-3 py-1.5 rounded-2xl bg-white border border-[#0B1226]/10 shadow-xs shrink-0 hover:border-[#C6A86B] flex items-center justify-center cursor-pointer transition"
                  >
                    <CompanyBrandSvg id={c.id} name={c.name} uid={`mq-${dup}-${idx}`} />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 3. ABOUT / IMPACT SPLIT */}
        <AboutSection darkMode={darkMode} reduced={prefersReducedMotion} onOpenBooking={openBooking} />

        {/* 4. CORE GROWTH SYSTEM (#services) */}
        <CoreGrowthSection darkMode={darkMode} reduced={prefersReducedMotion} onOpenBooking={openBooking} />

        {/* 5. SOLUTIONS — FUTURISTIC 4-CARD PHYSICAL FLOW */}
        <SolutionsStageSection darkMode={darkMode} reduced={prefersReducedMotion} onOpenBooking={openBooking} />

        {/* 6. WORK, METHODOLOGY & PRIVATE PORTFOLIO VAULT */}
        <GrowthShowcaseSection darkMode={darkMode} onOpenBooking={openBooking} />

        {/* 7. 16 REAL CLIENTS MARQUEE DIRECTORY */}
        <section className="py-10 lg:py-12 border-y border-[var(--border)] bg-[var(--card)]/60 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="space-y-1.5">
              <SectionEyebrow label="Our Clients" />
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--ink)]">
                16 Real Brands Powered by{' '}
                <span className="font-serif-lux italic font-medium text-[var(--accent)]">Akkurate.</span>
              </h2>
            </div>

            <div className="space-y-3.5 mask-fade-x marquee-wrap">
              <div className="flex w-max marquee-l">
                {[0, 1].map((dup) => (
                  <div key={`r1-${dup}`} className="flex shrink-0 items-stretch gap-4 pr-4">
                    {TRUST_COMPANIES.map((c, idx) => (
                      <button
                        key={`r1-${dup}-${c.id}`}
                        type="button"
                        onClick={() => setSelectedClient(c)}
                        className="w-64 shrink-0 rounded-2xl bg-white border border-[#0B1226]/12 p-3.5 flex flex-col justify-between gap-2.5 text-left shadow-xs hover:border-[#C6A86B] hover:-translate-y-0.5 transition cursor-pointer"
                      >
                        <div className="h-11 w-full flex items-center justify-center">
                          <CompanyBrandSvg id={c.id} name={c.name} uid={`dir1-${dup}-${idx}`} />
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#0B1226]/10">
                          <span className="text-[11px] font-semibold text-[#4E596E] truncate">{c.location}</span>
                          <span className="font-mono text-[10.5px] font-bold text-[#1D349A] shrink-0">Profile →</span>
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>

              <div className="flex w-max marquee-r">
                {[0, 1].map((dup) => (
                  <div key={`r2-${dup}`} className="flex shrink-0 items-stretch gap-4 pr-4">
                    {[...TRUST_COMPANIES].reverse().map((c, idx) => (
                      <button
                        key={`r2-${dup}-${c.id}`}
                        type="button"
                        onClick={() => setSelectedClient(c)}
                        className="w-64 shrink-0 rounded-2xl bg-white border border-[#0B1226]/12 p-3.5 flex flex-col justify-between gap-2.5 text-left shadow-xs hover:border-[#C6A86B] hover:-translate-y-0.5 transition cursor-pointer"
                      >
                        <div className="h-11 w-full flex items-center justify-center">
                          <CompanyBrandSvg id={c.id} name={c.name} uid={`dir2-${dup}-${idx}`} />
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#0B1226]/10">
                          <span className="text-[11px] font-semibold text-[#4E596E] truncate">{c.sector}</span>
                          <span className="font-mono text-[10.5px] font-bold text-[#1D349A] shrink-0">Profile →</span>
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. TESTIMONIALS — EDITORIAL SPOTLIGHT READER */}
        <TestimonialsCollageSection darkMode={darkMode} reduced={prefersReducedMotion} />

        {/* 9. INSIGHTS / BLOG — COMPACT HORIZONTAL EDITORIAL RAIL */}
        <InsightsCarouselSection darkMode={darkMode} onOpenBooking={openBooking} />

        {/* 10. ACROSS GEOGRAPHIES */}
        <section id="industries" className="scroll-mt-24 py-10 border-t border-[var(--border)] bg-[var(--card)]/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 lg:max-w-[48%]">
              <SectionEyebrow label="Across Geographies" />
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[var(--ink)]">Industries, Integrations &amp; Global Reach</h2>
              <p className="text-sm text-[var(--muted)] max-w-xl">Incorporate our tools into your everyday operations with connected marketing, payment, analytics, and CRM workflows.</p>
              <div className="flex flex-wrap gap-2 pt-1.5">
                {['Google Analytics 4', 'Google Ads', 'Meta', 'WhatsApp Business API', 'Razorpay', 'CRM & Webhooks'].map((tool) => (
                  <span key={tool} className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] font-mono text-[10.5px] font-semibold text-[var(--accent)]">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:w-1/2 space-y-2.5">
              <div className="flex items-center justify-between gap-2 px-0.5">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                  <span className="w-5 h-px bg-[#C6A86B]" />
                  Client Locations
                </span>
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                  Regions We Actively Serve
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {LOCATIONS.map((loc, idx) => (
                <div
                  key={loc.city}
                  className={`lux-card rounded-2xl p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 ${
                    idx === 2
                      ? 'col-span-2 col-start-2 sm:col-span-1 sm:col-start-auto'
                      : 'col-span-2 sm:col-span-1'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-[#C6A86B] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-display font-bold text-[13px] sm:text-[15px] text-[var(--ink)] truncate">
                      {loc.city}
                    </div>
                    <div className="text-[11px] sm:text-[12.5px] text-[var(--muted)] truncate">
                      {loc.area}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            </div>
          </div>
        </section>

        {/* 11. FAQ ACCORDION — 2-COLUMN DESKTOP FIT */}
        <section id="faq" className="scroll-mt-24 py-10 lg:py-12 border-t border-[var(--border)] bg-[var(--bg)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="text-center space-y-1.5">
              <SectionEyebrow label="FAQ" />
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[var(--ink)]">
                Questions We{' '}
                <span className="font-serif-lux italic font-medium text-[var(--accent)]">Often Hear</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-start">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.num} className={`lux-card rounded-2xl overflow-hidden transition-colors ${isOpen ? 'border-[#C6A86B]/60' : ''}`}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : idx)} className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] font-bold text-[var(--accent)] bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1 rounded-lg shrink-0">{item.num}</span>
                        <span className="font-display font-bold text-[15.5px] text-[var(--ink)]">{item.q}</span>
                      </div>
                      <Plus className={`w-5 h-5 text-[#C6A86B] shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <p className="px-5 pb-4 sm:pl-[4rem] text-[14.5px] text-[var(--muted)] leading-[1.65]">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 12. SOVEREIGN OBSIDIAN PRE-CTA WITH HOLD-TO-CONFIRM */}
        <section className="relative overflow-hidden py-14 sm:py-16 px-4 bg-[#060B18] text-[#F5F3EE] text-center border-t border-[#C6A86B]/25">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(60% 70% at 50% 0%, rgba(29,52,154,0.42), transparent 72%), radial-gradient(40% 50% at 50% 100%, rgba(198,168,107,0.14), transparent 70%)',
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto space-y-5">
            <SectionEyebrow label="Private Strategy Briefing" light />
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.06] tracking-[-0.025em]">
              Ready to Turn Digital Into a{' '}
              <span className="font-serif-lux italic font-medium text-[#C6A86B]">Predictable Asset?</span>
            </h2>
            <p className="text-base sm:text-lg text-[#B8C4DF] max-w-xl mx-auto">
              Reserve a confidential 30-minute architecture call or hold below to unlock a priority growth audit.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <MagneticButton
                onClick={() => openBooking()}
                className="px-8 py-3.5 rounded-full bg-[#F5F3EE] text-[#060B18] hover:bg-[#C6A86B] text-[14.5px] font-bold shadow-xl transition cursor-pointer"
              >
                Book Strategy Briefing →
              </MagneticButton>
              <button
                type="button"
                onPointerDown={startHoldAudit}
                onPointerUp={stopHoldAudit}
                onPointerLeave={stopHoldAudit}
                onPointerCancel={stopHoldAudit}
                className="relative overflow-hidden select-none touch-none px-7 py-3.5 rounded-full border border-[#C6A86B]/55 text-[#F5F3EE] text-[14px] font-semibold cursor-pointer hover:border-[#C6A86B]"
              >
                <ParticleBurst burstKey={holdBurst} color="#C6A86B" />
                <span aria-hidden="true" className="absolute inset-y-0 left-0 bg-[#C6A86B]/30" style={{ width: `${(holdProg * 100).toFixed(1)}%` }} />
                <span className="relative z-10">{holding ? `Unlocking… ${((1 - holdProg) * 1.1).toFixed(1)}s` : 'Hold for Priority Audit'}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 13 + 14. GIANT WORDMARK + COMPACT EDITORIAL FOOTER (FITS TOGETHER IN ONE SCREEN) */}
      <FooterWordmarkStage darkMode={darkMode} reduced={prefersReducedMotion} />

      <footer className="bg-[var(--card)] text-[var(--ink)] border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 py-5 sm:gap-6 sm:py-7">
            <div className="lg:col-span-3 space-y-3">
              <AkkurateLogo size={28} dark={darkMode} />
              <p className="text-[13px] text-[var(--muted)] leading-[1.6] max-w-xs">
                Digital systems, brand architecture, and performance engineering built for compounding enterprise growth.
              </p>
              <div className="flex items-center gap-2 pt-0.5">
                {[
                  { href: INSTAGRAM_URL, label: 'Instagram', icon: <InstagramIcon className="w-4 h-4" />, ext: true },
                  { href: FACEBOOK_URL, label: 'Facebook', icon: <FacebookIcon className="w-4 h-4" />, ext: true },
                  { href: `mailto:${CONTACT_EMAIL}`, label: 'Email', icon: <Mail className="w-4 h-4" />, ext: false },
                  { href: MAPS_URL, label: 'Google Maps', icon: <MapPin className="w-4 h-4" />, ext: true },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.ext ? '_blank' : undefined}
                    rel={s.ext ? 'noopener noreferrer' : undefined}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-full bg-[var(--surface)] border border-[var(--border)] hover:border-[#C6A86B] text-[var(--ink)] hover:text-[var(--accent)] flex items-center justify-center transition"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)] mb-2.5">Quick Links</h4>
              <ul className="space-y-1.5 text-[13px] text-[var(--muted)] font-medium">
                <li><a href="#industries" className="hover:text-[var(--ink)] transition">Industries</a></li>
                <li><a href="#insights" className="hover:text-[var(--ink)] transition">Blog</a></li>
                <li><a href="#faq" className="hover:text-[var(--ink)] transition">FAQ</a></li>
                <li><a href="/privacy-policy" className="hover:text-[var(--ink)] transition">Privacy Policy</a></li>
                <li><a href="/terms-and-conditions" className="hover:text-[var(--ink)] transition">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 gap-5">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title}>
                  <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--accent)] mb-2.5">{col.title}</h4>
                  <ul className="space-y-1.5 text-[13px] text-[var(--muted)] font-medium">
                    {col.items.map((item) => (
                      <li key={item}>
                        <button type="button" onClick={() => openBooking(item)} className="text-left hover:text-[var(--ink)] transition cursor-pointer">
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="lg:col-span-3 space-y-2 text-[13px] text-[var(--muted)] font-medium">
              <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)] mb-2.5">Contact</h4>
              <a href={CONTACT_PHONE_HREF} className="flex items-center gap-2 hover:text-[var(--ink)] transition whitespace-nowrap">
                <Phone className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" /> {CONTACT_PHONE}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-[var(--ink)] transition whitespace-nowrap">
                <Mail className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" /> {CONTACT_EMAIL}
              </a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 pt-0.5 hover:text-[var(--ink)] transition">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-1 text-[var(--accent)]" />
                <span className="leading-[1.5]">
                  {OFFICE_ADDRESS_LINES.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < OFFICE_ADDRESS_LINES.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
              </a>
            </div>
          </div>

          <div className="border-t border-[var(--border)] py-3.5 pr-0 sm:pr-16 pb-16 sm:pb-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[var(--muted)] font-medium">
            <span>© 2026 Akkurate Digital Solutions.</span>
            <span>Digital Growth · Development · Brand Systems</span>
          </div>
        </div>
      </footer>

      {/* 15. BOTTOM-RIGHT CONCIERGE CHAT */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
        {chatOpen && (
          <div className="w-[calc(100vw-2rem)] sm:w-[360px] rounded-3xl bg-[var(--card)] border border-[#C6A86B]/35 shadow-2xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-[#0B1226] text-[#F5F3EE] px-4 py-3 flex items-center justify-between border-b border-[#C6A86B]/25">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <div className="font-display font-bold text-[14px] leading-tight">Akkurate Concierge</div>
                  <div className="font-mono text-[9.5px] text-[#C6A86B]">WhatsApp · {CONTACT_PHONE}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close chat"
                className="p-1 rounded-full hover:bg-white/10 cursor-pointer text-[#C6A86B] transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages & App Service Chips */}
            <div className="p-3.5 space-y-2.5 max-h-64 overflow-y-auto bg-[var(--bg)]">
              {chatMsgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[12.5px] leading-relaxed ${
                      m.from === 'user'
                        ? 'bg-[#0B1226] text-[#F5F3EE]'
                        : 'bg-[var(--card)] text-[var(--ink)] border border-[var(--border)]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              <div className="pt-1 space-y-1.5">
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[var(--muted)]">
                  Select Services
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {BOOKING_DISCIPLINES.map((item) => {
                    const isPicked = chatSelectedTopics.includes(item.label);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleChatTopicClick(item.label)}
                        className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold cursor-pointer transition ${
                          isPicked
                            ? 'bg-[#0B1226] text-[#F5F3EE] border-[#C6A86B]'
                            : 'bg-[var(--card)] border-[var(--border)] hover:border-[#C6A86B] text-[var(--accent)]'
                        }`}
                      >
                        {isPicked ? '✓ ' : '+ '}
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div ref={chatEndRef} />
            </div>

            {/* Message Input */}
            <form onSubmit={handleChatSubmit} className="px-3 pt-2.5 pb-2 border-t border-[var(--border)] bg-[var(--card)] flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 min-w-0 px-3.5 py-2 rounded-full bg-[var(--bg)] border border-[var(--border)] focus:border-[#C6A86B] text-[12.5px] text-[var(--ink)] placeholder:text-[var(--muted)] outline-none"
              />
              <button
                type="submit"
                aria-label="Add message"
                className="w-8 h-8 shrink-0 rounded-full bg-[#0B1226] hover:bg-[#1D349A] text-[#C6A86B] flex items-center justify-center cursor-pointer transition"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Action Footer: Direct WhatsApp Delivery + Strategy Call */}
            <div className="px-3 pb-3 pt-1 bg-[var(--card)] flex gap-2">
              <a
                href={buildWhatsAppUrl(chatInput)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[#052E16] text-[12px] font-bold text-center transition shadow-sm"
              >
                Send on WhatsApp →
              </a>
              <button
                type="button"
                onClick={() => openBooking(chatSelectedTopics[0] || null)}
                className="px-3.5 py-2.5 rounded-full bg-[#0B1226] text-[#F5F3EE] border border-[#C6A86B]/35 text-[11.5px] font-semibold cursor-pointer hover:bg-[#1D349A] transition shrink-0"
              >
                Book Call
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setChatOpen((o) => !o)}
          aria-label="Quick chat"
          className="w-13 h-13 rounded-full bg-[#0B1226] hover:bg-[#1D349A] text-[#C6A86B] border border-[#C6A86B]/45 shadow-2xl flex items-center justify-center cursor-pointer transition hover:scale-105"
        >
          {chatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </button>
      </div>

      {/* CLIENT PROFILE MODAL */}
      {selectedClient && typeof document !== 'undefined' && createPortal(
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#050811]/80 backdrop-blur-md" onClick={() => setSelectedClient(null)}>
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-md rounded-3xl bg-[#FCFBF8] text-[#0B1226] border border-[#C6A86B]/35 p-7 text-center shadow-2xl space-y-4">
            <button type="button" aria-label="Close" onClick={() => setSelectedClient(null)} className="absolute top-4 right-4 p-2 rounded-full bg-[#EDE9DF] cursor-pointer"><X className="w-4 h-4" /></button>
            <div className="w-full max-w-[230px] h-20 rounded-2xl mx-auto bg-white border border-[#0B1226]/10 px-4 py-2 flex items-center justify-center">
              <CompanyBrandSvg id={selectedClient.id} name={selectedClient.name} uid="modal" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#EDE9DF] text-[#1D349A] font-mono text-[11px] font-bold">{selectedClient.sector} · {selectedClient.location}</div>
            <h3 className="font-display font-bold text-2xl">{selectedClient.name}</h3>
            <p className="text-[14.5px] text-[#4E596E] leading-[1.65]">{selectedClient.description}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {selectedClient.highlights.map((h) => <span key={h} className="px-3 py-1 rounded-full bg-[#EDE9DF] text-[12px] font-semibold">{h}</span>)}
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <button type="button" onClick={() => setSelectedClient(TRUST_COMPANIES[(clientIdx - 1 + TRUST_COMPANIES.length) % TRUST_COMPANIES.length])} className="px-4 py-2 rounded-full border border-[#0B1226]/20 text-[13px] font-semibold cursor-pointer">← Prev</button>
              <button type="button" onClick={() => setSelectedClient(TRUST_COMPANIES[(clientIdx + 1) % TRUST_COMPANIES.length])} className="px-4 py-2 rounded-full bg-[#0B1226] text-[#F5F3EE] text-[13px] font-semibold cursor-pointer">Next →</button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* MULTI-STEP PRIVATE BRIEFING MODAL */}
      {bookingOpen && typeof document !== 'undefined' && createPortal(
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#050811]/80 backdrop-blur-md" onClick={() => setBookingOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-lg rounded-3xl bg-[#FCFBF8] text-[#0B1226] border border-[#C6A86B]/35 p-7 shadow-2xl space-y-5">
            <button type="button" aria-label="Close" onClick={() => setBookingOpen(false)} className="absolute top-4 right-4 p-2 rounded-full bg-[#EDE9DF] cursor-pointer"><X className="w-4 h-4" /></button>
            {!bookingSent ? (
              <>
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#1D349A]">Step {bookingStep} / 3 · Private Briefing</div>
                {bookingStep === 1 && (
                  <div className="space-y-3.5">
                    <h3 className="font-display font-bold text-2xl">Executive Details</h3>
                    <input type="text" placeholder="Full Name" value={bookingForm.name} onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#0B1226]/15 bg-white text-[14.5px] outline-none focus:border-[#1D349A]" />
                    <input type="email" placeholder="Work Email" value={bookingForm.email} onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#0B1226]/15 bg-white text-[14.5px] outline-none focus:border-[#1D349A]" />
                    <input type="tel" placeholder="Phone / WhatsApp (10+ digits)" value={bookingForm.phone} onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-[#0B1226]/15 bg-white text-[14.5px] outline-none focus:border-[#1D349A]" />
                    <div className="flex flex-wrap gap-3 font-mono text-[11.5px] font-semibold">
                      <span className={nameOk ? 'text-[#1D349A]' : 'text-[#94A3B8]'}>✓ Name</span>
                      <span className={emailOk ? 'text-[#1D349A]' : 'text-[#94A3B8]'}>✓ Email</span>
                      <span className={phoneOk ? 'text-[#1D349A]' : 'text-[#94A3B8]'}>✓ Phone</span>
                    </div>
                    <button type="button" disabled={!(nameOk && emailOk && phoneOk)} onClick={() => setBookingStep(2)} className="w-full py-3.5 rounded-full bg-[#0B1226] disabled:opacity-40 text-[#F5F3EE] text-[14px] font-semibold cursor-pointer">Next: Select Scope →</button>
                  </div>
                )}
                {bookingStep === 2 && (
                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-2xl">Select Disciplines</h3>
                    <div className="flex flex-wrap gap-2">
                      {CAPABILITY_STRIP.map((c) => {
                        const sel = bookingForm.goals.includes(c.goal);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setBookingForm((f) => ({ ...f, goals: sel ? f.goals.filter((g) => g !== c.goal) : [...f.goals, c.goal] }))}
                            className={`px-4 py-2 rounded-full border text-[13px] font-semibold cursor-pointer transition ${sel ? 'bg-[#0B1226] text-[#F5F3EE] border-[#C6A86B]' : 'bg-[#EDE9DF] border-transparent text-[#0B1226]'}`}
                          >
                            {c.label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setBookingStep(1)} className="px-5 py-3 rounded-full border border-[#0B1226]/20 text-[14px] font-semibold cursor-pointer">← Back</button>
                      <button type="button" onClick={() => setBookingStep(3)} className="flex-1 py-3 rounded-full bg-[#0B1226] text-[#F5F3EE] text-[14px] font-semibold cursor-pointer">Review →</button>
                    </div>
                  </div>
                )}
                {bookingStep === 3 && (
                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-2xl">Confirm Briefing</h3>
                    <div className="rounded-2xl bg-[#EDE9DF]/70 border border-[#0B1226]/10 p-4 space-y-1.5 text-[14px]">
                      <div><strong>Name:</strong> {bookingForm.name}</div>
                      <div><strong>Email:</strong> {bookingForm.email}</div>
                      <div><strong>Phone:</strong> {bookingForm.phone}</div>
                      <div><strong>Scope:</strong> {bookingForm.goals.join(', ') || 'General Growth'}</div>
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setBookingStep(2)} className="px-5 py-3 rounded-full border border-[#0B1226]/20 text-[14px] font-semibold cursor-pointer">← Back</button>
                      <button type="button" onClick={() => setBookingSent(true)} className="flex-1 py-3 rounded-full bg-[#0B1226] text-[#F5F3EE] border border-[#C6A86B]/40 text-[14px] font-semibold cursor-pointer">Confirm Briefing ✓</button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#C6A86B] mx-auto" />
                <h3 className="font-display font-bold text-2xl">Briefing Confirmed</h3>
                <p className="text-[14.5px] text-[#4E596E]">A senior partner will follow up shortly from <strong>{CONTACT_EMAIL}</strong>.</p>
                <button type="button" onClick={() => setBookingOpen(false)} className="px-6 py-2.5 rounded-full bg-[#0B1226] text-[#F5F3EE] text-[14px] font-semibold cursor-pointer">Done</button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default function App() {
  return (
    <SectionErrorBoundary>
      <AkkurateApp />
    </SectionErrorBoundary>
  );
}