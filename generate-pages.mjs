// This script generates service and legal pages
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { dirname } from 'path';

const navHTML = `<div class="page-loader"><div class="loader-content"><div class="loader-logo">SR</div><div class="spinner"></div></div></div>
<div class="nav-overlay" id="navOverlay"></div>
<nav class="navbar" id="navbar"><div class="nav-container"><a href="/" class="logo"><div class="logo-icon">SR</div><span>SR Digital</span></a><div class="nav-links" id="navLinks"><a href="/">Home</a><a href="/about.html">About</a><a href="/services.html">Services</a><a href="/portfolio.html">Portfolio</a><a href="/blog.html">Blog</a><a href="/contact.html">Contact</a><div class="nav-cta-mobile"><a href="tel:+917307111531" class="btn btn-secondary btn-sm">Call Us</a><a href="/contact.html" class="btn btn-primary btn-sm">Consultation</a></div></div><div class="nav-cta"><a href="tel:+917307111531" class="nav-phone"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.88.36 1.76.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c1.05.34 1.93.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>+91 73071 11531</a><a href="/contact.html" class="btn btn-primary btn-sm">Free Consultation</a></div><button class="menu-toggle" id="menuToggle" aria-label="Toggle menu"><span></span><span></span><span></span></button></div></nav>`;

const footerHTML = `<footer class="footer"><div class="container"><div class="footer-grid">
<div class="footer-brand"><div class="footer-logo"><div class="logo-icon">SR</div><span>SR Digital Advertisers</span></div><p>Helping businesses grow through digital marketing.</p></div>
<div class="footer-col"><h5>Company</h5><ul><li><a href="/about.html">About</a></li><li><a href="/portfolio.html">Portfolio</a></li><li><a href="/blog.html">Blog</a></li><li><a href="/contact.html">Contact</a></li></ul></div>
<div class="footer-col"><h5>Services</h5><ul><li><a href="/services/seo.html">SEO</a></li><li><a href="/services/google-ads.html">Google Ads</a></li><li><a href="/services/social-media.html">Social Media</a></li><li><a href="/services/web-development.html">Web Dev</a></li><li><a href="/services/branding.html">Branding</a></li></ul></div>
<div class="footer-col"><h5>Legal</h5><ul><li><a href="/legal/privacy-policy.html">Privacy</a></li><li><a href="/legal/terms.html">Terms</a></li><li><a href="/legal/refund-policy.html">Refund</a></li><li><a href="/legal/cookie-policy.html">Cookies</a></li><li><a href="/legal/disclaimer.html">Disclaimer</a></li></ul></div>
<div class="footer-col"><h5>Contact</h5><ul><li style="color:var(--text-muted);font-size:var(--text-sm);">Sultanpur, UP</li><li><a href="tel:+917307111531">+91 73071 11531</a></li></ul></div>
</div><div class="footer-bottom"><span>© 2024 SR Digital Advertisers. All rights reserved.</span></div></div></footer>
<a href="https://wa.me/917307111531" class="whatsapp-float" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 32 32"><path fill="#fff" d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.9 15.9 0 0016.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.302 22.602c-.392 1.104-1.938 2.02-3.17 2.286-.842.18-1.94.322-5.636-1.212-4.726-1.96-7.768-6.756-8.004-7.07-.226-.314-1.892-2.52-1.892-4.808s1.196-3.41 1.622-3.876c.426-.466.93-.582 1.24-.582.308 0 .618.002.888.016.286.014.668-.108.1046.798.392.938 1.348 3.296 1.466 3.534.118.238.198.516.04.83-.158.314-.236.51-.472.784-.236.276-.496.616-.71.826-.236.236-.482.492-.206.964.274.472 1.222 2.016 2.626 3.264 1.806 1.606 3.328 2.102 3.8 2.34.472.236.748.198 1.024-.118.274-.318 1.18-1.374 1.494-1.846.314-.472.63-.392 1.064-.236.434.158 2.762 1.302 3.234 1.54.472.236.786.354.902.552.118.198.118 1.148-.274 2.254z"/></svg></a>
<button class="back-to-top" id="backToTop" aria-label="Back to top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg></button>
<script type="module" src="/src/js/main.js"></script>`;

function makePage(filepath, title, metaDesc, breadcrumb, heading, content) {
  const dir = dirname(filepath);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><meta name="robots" content="index, follow" />
  <title>${title}</title>
  <meta name="description" content="${metaDesc}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/src/css/variables.css" /><link rel="stylesheet" href="/src/css/reset.css" /><link rel="stylesheet" href="/src/css/base.css" /><link rel="stylesheet" href="/src/css/components.css" /><link rel="stylesheet" href="/src/css/animations.css" /><link rel="stylesheet" href="/src/css/home.css" /><link rel="stylesheet" href="/src/css/responsive.css" />
</head>
<body>
  ${navHTML}
  <section class="page-hero"><div class="container">
    <nav class="breadcrumb" data-animate="fade-up"><a href="/">Home</a><span class="separator">/</span>${breadcrumb}<span class="current">${heading}</span></nav>
    <h1 data-animate="fade-up">${heading}</h1>
  </div></section>
  <section class="section"><div class="container">${content}</div></section>
  <section class="section lead-gen"><div class="container" style="text-align:center;max-width:700px;">
    <h2 data-animate="fade-up" style="margin-bottom:var(--space-4);">Ready to Get <span class="gradient-text">Started?</span></h2>
    <p data-animate="fade-up" style="margin-bottom:var(--space-8);color:var(--text-secondary);">Contact us today for a free consultation and let's grow your business together.</p>
    <a href="/contact.html" class="btn btn-primary btn-lg" data-animate="fade-up">Get Free Consultation</a>
  </div></section>
  ${footerHTML}
</body>
</html>`;
  writeFileSync(filepath, html);
  console.log(`Created: ${filepath}`);
}

// ---- SERVICE PAGES ----
const servicesBreadcrumb = `<a href="/services.html">Services</a><span class="separator">/</span>`;

makePage('services/seo.html',
  'SEO Services | SR Digital Advertisers — Rank Higher on Google',
  'Professional SEO services in Sultanpur. On-page, off-page, technical SEO, local SEO & content optimization to boost your Google rankings.',
  servicesBreadcrumb, 'SEO Services',
  `<div class="grid grid-2" style="align-items:center;gap:var(--space-16);margin-bottom:var(--space-16);">
    <div data-animate="fade-right"><h2 style="margin-bottom:var(--space-4);">Dominate Google Search with <span class="gradient-text">Expert SEO</span></h2><p style="margin-bottom:var(--space-4);">Our proven SEO strategies help businesses rank higher on Google, drive organic traffic, and generate qualified leads. We use white-hat techniques that deliver sustainable, long-term results.</p><p>From technical SEO audits to content optimization and link building, we cover every aspect of search engine optimization to ensure your website gets the visibility it deserves.</p></div>
    <div data-animate="fade-left"><div class="glass-card" style="text-align:center;padding:var(--space-12);"><div style="font-size:5rem;margin-bottom:var(--space-4);">🔍</div><div class="stat-number" style="font-size:var(--text-4xl);">Top 3</div><p style="color:var(--text-muted);">Average Google ranking for our clients</p></div></div>
  </div>
  <div class="section-header" data-animate="fade-up"><h2 class="section-title">Our SEO <span class="gradient-text">Services</span></h2></div>
  <div class="grid grid-3">
    <div class="service-card" data-animate="fade-up"><div class="icon-wrapper"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div><h4>On-Page SEO</h4><p>Title tags, meta descriptions, content optimization, header hierarchy, internal linking, and image optimization.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><div class="icon-wrapper"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></div><h4>Off-Page SEO</h4><p>Quality backlink building, guest posting, brand mentions, and authority building across the web.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><div class="icon-wrapper"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div><h4>Technical SEO</h4><p>Site speed optimization, mobile responsiveness, schema markup, crawlability, and Core Web Vitals.</p></div>
    <div class="service-card" data-animate="fade-up"><div class="icon-wrapper"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div><h4>Local SEO</h4><p>Google My Business optimization, local citations, review management, and local keyword targeting.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><div class="icon-wrapper"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div><h4>Content SEO</h4><p>Keyword research, content strategy, blog optimization, and topic cluster development.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><div class="icon-wrapper"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></div><h4>SEO Audits</h4><p>Comprehensive website audits identifying issues and opportunities for ranking improvement.</p></div>
  </div>`
);

makePage('services/google-ads.html',
  'Google Ads Management | SR Digital Advertisers — Maximize ROI',
  'Expert Google Ads management services. PPC campaigns, search ads, display ads, remarketing & shopping ads to drive instant leads and sales.',
  servicesBreadcrumb, 'Google Ads Services',
  `<div class="grid grid-2" style="align-items:center;gap:var(--space-16);margin-bottom:var(--space-16);">
    <div data-animate="fade-right"><h2 style="margin-bottom:var(--space-4);">Instant Visibility with <span class="gradient-text">Google Ads</span></h2><p style="margin-bottom:var(--space-4);">Get your business in front of potential customers at the exact moment they're searching for your products or services. Our data-driven Google Ads management maximizes your ROI while minimizing wasted ad spend.</p><p>From keyword research to ad copywriting, bid management, and conversion tracking — we handle everything to ensure your campaigns deliver exceptional results.</p></div>
    <div data-animate="fade-left"><div class="glass-card" style="text-align:center;padding:var(--space-12);"><div style="font-size:5rem;margin-bottom:var(--space-4);">💰</div><div class="stat-number" style="font-size:var(--text-4xl);">340%</div><p style="color:var(--text-muted);">Average ROI for our Google Ads clients</p></div></div>
  </div>
  <div class="section-header" data-animate="fade-up"><h2 class="section-title">Google Ads <span class="gradient-text">Solutions</span></h2></div>
  <div class="grid grid-3">
    <div class="service-card" data-animate="fade-up"><h4>Search Campaigns</h4><p>Text ads on Google Search targeting high-intent keywords to capture leads actively searching for your services.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><h4>Display Campaigns</h4><p>Visual banner ads across Google's Display Network to build brand awareness and reach new audiences.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><h4>Remarketing</h4><p>Re-engage visitors who've shown interest in your business with targeted follow-up ads that drive conversions.</p></div>
    <div class="service-card" data-animate="fade-up"><h4>Shopping Ads</h4><p>Showcase your products directly in Google Search results with images, prices, and store information.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><h4>YouTube Ads</h4><p>Video advertising on YouTube to reach your audience with engaging visual content at scale.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><h4>Performance Max</h4><p>AI-powered campaigns that optimize across all Google channels for maximum conversions.</p></div>
  </div>`
);

makePage('services/social-media.html',
  'Social Media Marketing | SR Digital Advertisers — Build Your Brand',
  'Expert social media marketing services in Sultanpur. Facebook, Instagram, LinkedIn management, content creation, and paid social campaigns.',
  servicesBreadcrumb, 'Social Media Marketing',
  `<div class="grid grid-2" style="align-items:center;gap:var(--space-16);margin-bottom:var(--space-16);">
    <div data-animate="fade-right"><h2 style="margin-bottom:var(--space-4);">Build a Powerful <span class="gradient-text">Social Media Presence</span></h2><p style="margin-bottom:var(--space-4);">Social media is where your customers are. We create compelling content, manage your social profiles, and run targeted campaigns to build your brand, engage your audience, and drive sales.</p><p>From strategy development to content creation, community management, and paid social ads — we deliver a complete social media solution tailored to your business goals.</p></div>
    <div data-animate="fade-left"><div class="glass-card" style="text-align:center;padding:var(--space-12);"><div style="font-size:5rem;margin-bottom:var(--space-4);">📱</div><div class="stat-number" style="font-size:var(--text-4xl);">180%</div><p style="color:var(--text-muted);">Average engagement increase</p></div></div>
  </div>
  <div class="section-header" data-animate="fade-up"><h2 class="section-title">Platforms We <span class="gradient-text">Cover</span></h2></div>
  <div class="grid grid-4">
    <div class="service-card" data-animate="fade-up" style="text-align:center;"><div style="font-size:2.5rem;margin-bottom:var(--space-3);">📘</div><h4>Facebook</h4><p>Page management, content creation, community engagement, and Facebook Ads campaigns.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100" style="text-align:center;"><div style="font-size:2.5rem;margin-bottom:var(--space-3);">📸</div><h4>Instagram</h4><p>Visual storytelling, reels, stories, influencer partnerships, and Instagram advertising.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200" style="text-align:center;"><div style="font-size:2.5rem;margin-bottom:var(--space-3);">💼</div><h4>LinkedIn</h4><p>B2B marketing, thought leadership content, company page management, and LinkedIn Ads.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="300" style="text-align:center;"><div style="font-size:2.5rem;margin-bottom:var(--space-3);">🐦</div><h4>Twitter/X</h4><p>Real-time engagement, brand conversations, trending topics, and Twitter advertising.</p></div>
  </div>`
);

makePage('services/web-development.html',
  'Website Design & Development | SR Digital Advertisers',
  'Professional website design and development services. Fast, responsive, SEO-optimized websites that convert visitors into customers.',
  servicesBreadcrumb, 'Website Development',
  `<div class="grid grid-2" style="align-items:center;gap:var(--space-16);margin-bottom:var(--space-16);">
    <div data-animate="fade-right"><h2 style="margin-bottom:var(--space-4);">Stunning Websites That <span class="gradient-text">Convert</span></h2><p style="margin-bottom:var(--space-4);">Your website is your digital storefront. We design and develop beautiful, fast, and conversion-optimized websites that represent your brand professionally and drive business growth.</p><p>Every website we build is mobile-responsive, SEO-friendly, and designed to convert visitors into customers.</p></div>
    <div data-animate="fade-left"><div class="glass-card" style="text-align:center;padding:var(--space-12);"><div style="font-size:5rem;margin-bottom:var(--space-4);">🌐</div><div class="stat-number" style="font-size:var(--text-4xl);">50+</div><p style="color:var(--text-muted);">Websites designed & delivered</p></div></div>
  </div>
  <div class="section-header" data-animate="fade-up"><h2 class="section-title">Web Development <span class="gradient-text">Services</span></h2></div>
  <div class="grid grid-3">
    <div class="service-card" data-animate="fade-up"><h4>Business Websites</h4><p>Professional corporate websites that showcase your brand, services, and build credibility.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><h4>E-commerce Stores</h4><p>Online stores with secure payment, product management, and optimized checkout flows.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><h4>Landing Pages</h4><p>High-converting landing pages designed specifically for ad campaigns and lead generation.</p></div>
    <div class="service-card" data-animate="fade-up"><h4>WordPress Development</h4><p>Custom WordPress websites with easy-to-use CMS for content management and updates.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><h4>Web Applications</h4><p>Custom web applications built for your specific business processes and workflows.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><h4>Website Maintenance</h4><p>Ongoing support, security updates, performance optimization, and content updates.</p></div>
  </div>`
);

makePage('services/branding.html',
  'Branding & Creative Design | SR Digital Advertisers',
  'Professional branding and creative design services. Logo design, brand identity, visual assets, and complete brand guidelines.',
  servicesBreadcrumb, 'Branding Services',
  `<div class="grid grid-2" style="align-items:center;gap:var(--space-16);margin-bottom:var(--space-16);">
    <div data-animate="fade-right"><h2 style="margin-bottom:var(--space-4);">Create a <span class="gradient-text">Memorable Brand</span></h2><p style="margin-bottom:var(--space-4);">Your brand is more than just a logo. It's the feeling people get when they interact with your business. We create comprehensive brand identities that resonate with your audience and set you apart from competitors.</p><p>From logo design to brand guidelines, social media templates, and marketing collateral — we build brands that people remember and trust.</p></div>
    <div data-animate="fade-left"><div class="glass-card" style="text-align:center;padding:var(--space-12);"><div style="font-size:5rem;margin-bottom:var(--space-4);">🎨</div><div class="stat-number" style="font-size:var(--text-4xl);">100+</div><p style="color:var(--text-muted);">Brands designed & launched</p></div></div>
  </div>
  <div class="section-header" data-animate="fade-up"><h2 class="section-title">Branding <span class="gradient-text">Solutions</span></h2></div>
  <div class="grid grid-3">
    <div class="service-card" data-animate="fade-up"><h4>Logo Design</h4><p>Unique, memorable logos that capture your brand essence and work across all mediums.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><h4>Brand Identity</h4><p>Complete brand identity systems including colors, typography, imagery, and brand voice.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><h4>Social Media Design</h4><p>Branded templates for posts, stories, ads, and profile assets across all platforms.</p></div>
    <div class="service-card" data-animate="fade-up"><h4>Marketing Collateral</h4><p>Business cards, brochures, flyers, banners, and promotional materials.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="100"><h4>Packaging Design</h4><p>Eye-catching product packaging that stands out on shelves and online.</p></div>
    <div class="service-card" data-animate="fade-up" data-delay="200"><h4>Brand Guidelines</h4><p>Comprehensive brand manuals ensuring consistency across all touchpoints.</p></div>
  </div>`
);

// ---- LEGAL PAGES ----
function makeLegalPage(filepath, title, metaDesc, heading, content) {
  makePage(filepath, title, metaDesc, `<a href="/legal/privacy-policy.html">Legal</a><span class="separator">/</span>`, heading,
    `<div style="max-width:800px;margin:0 auto;" data-animate="fade-up">
      <div class="glass-card" style="padding:var(--space-10);">
        <p style="color:var(--text-muted);font-size:var(--text-sm);margin-bottom:var(--space-6);">Last updated: December 2024</p>
        ${content}
      </div>
    </div>`
  );
}

makeLegalPage('legal/privacy-policy.html',
  'Privacy Policy | SR Digital Advertisers', 'Privacy Policy for SR Digital Advertisers.', 'Privacy Policy',
  `<h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">1. Information We Collect</h2>
  <p style="margin-bottom:var(--space-4);">We collect personal information you provide directly to us, such as your name, email address, phone number, and business name when you fill out contact forms, subscribe to newsletters, or request consultations.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">2. How We Use Your Information</h2>
  <p style="margin-bottom:var(--space-4);">We use the information we collect to provide our digital marketing services, respond to your inquiries, send marketing communications (with your consent), and improve our website and services.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">3. Information Sharing</h2>
  <p style="margin-bottom:var(--space-4);">We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist us in operating our website and conducting our business.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">4. Data Security</h2>
  <p style="margin-bottom:var(--space-4);">We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">5. Contact Us</h2>
  <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:srdigitaladvertisers@gmail.com" style="color:var(--accent-blue-light);">srdigitaladvertisers@gmail.com</a> or call <a href="tel:+917307111531" style="color:var(--accent-blue-light);">+91 73071 11531</a>.</p>`
);

makeLegalPage('legal/terms.html',
  'Terms & Conditions | SR Digital Advertisers', 'Terms and Conditions for SR Digital Advertisers services.', 'Terms & Conditions',
  `<h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">1. Acceptance of Terms</h2>
  <p style="margin-bottom:var(--space-4);">By accessing and using the SR Digital Advertisers website and services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">2. Services</h2>
  <p style="margin-bottom:var(--space-4);">SR Digital Advertisers provides digital marketing services including but not limited to SEO, Google Ads management, social media marketing, web development, and branding. Service scope and deliverables will be defined in individual service agreements.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">3. Payment Terms</h2>
  <p style="margin-bottom:var(--space-4);">Payment terms will be specified in individual service agreements. All fees are quoted in Indian Rupees (INR) unless otherwise specified.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">4. Intellectual Property</h2>
  <p style="margin-bottom:var(--space-4);">All content, designs, and materials created by SR Digital Advertisers remain our property until full payment is received, after which ownership transfers to the client as specified in the service agreement.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">5. Limitation of Liability</h2>
  <p>SR Digital Advertisers shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the fees paid for the specific service in question.</p>`
);

makeLegalPage('legal/refund-policy.html',
  'Refund Policy | SR Digital Advertisers', 'Refund policy for SR Digital Advertisers digital marketing services.', 'Refund Policy',
  `<h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">1. Refund Eligibility</h2>
  <p style="margin-bottom:var(--space-4);">We strive for 100% client satisfaction. Refund requests will be considered on a case-by-case basis within 7 days of service commencement, provided that no significant work has been delivered.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">2. Non-Refundable Services</h2>
  <p style="margin-bottom:var(--space-4);">Ad spend (Google Ads, Meta Ads, etc.) paid directly to advertising platforms is non-refundable. Custom design work and completed deliverables are also non-refundable once approved by the client.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">3. How to Request a Refund</h2>
  <p style="margin-bottom:var(--space-4);">To request a refund, please email us at <a href="mailto:srdigitaladvertisers@gmail.com" style="color:var(--accent-blue-light);">srdigitaladvertisers@gmail.com</a> with your service details and reason for the refund request. We will respond within 3 business days.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">4. Processing Time</h2>
  <p>Approved refunds will be processed within 7-10 business days and returned to the original payment method.</p>`
);

makeLegalPage('legal/cookie-policy.html',
  'Cookie Policy | SR Digital Advertisers', 'Cookie policy explaining how SR Digital Advertisers uses cookies on the website.', 'Cookie Policy',
  `<h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">1. What Are Cookies</h2>
  <p style="margin-bottom:var(--space-4);">Cookies are small text files stored on your device when you visit our website. They help us improve your browsing experience and understand how visitors use our site.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">2. Types of Cookies We Use</h2>
  <p style="margin-bottom:var(--space-4);"><strong>Essential Cookies:</strong> Required for the website to function properly, such as session management and security features.</p>
  <p style="margin-bottom:var(--space-4);"><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website through tools like Google Analytics.</p>
  <p style="margin-bottom:var(--space-4);"><strong>Marketing Cookies:</strong> Used to track visitors across websites for the purpose of displaying relevant advertisements.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">3. Managing Cookies</h2>
  <p>You can control and manage cookies through your browser settings. Please note that disabling certain cookies may affect the functionality of our website.</p>`
);

makeLegalPage('legal/disclaimer.html',
  'Disclaimer | SR Digital Advertisers', 'Legal disclaimer for SR Digital Advertisers website and services.', 'Disclaimer',
  `<h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">1. General Disclaimer</h2>
  <p style="margin-bottom:var(--space-4);">The information provided on the SR Digital Advertisers website is for general informational purposes only. While we strive to keep the information up to date and accurate, we make no representations or warranties of any kind.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">2. Results Disclaimer</h2>
  <p style="margin-bottom:var(--space-4);">Results from digital marketing campaigns vary based on numerous factors including industry, competition, budget, and market conditions. Past results showcased in case studies and testimonials do not guarantee similar outcomes for future clients.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">3. External Links</h2>
  <p style="margin-bottom:var(--space-4);">Our website may contain links to external websites that are not operated by us. We have no control over the content and practices of these sites and are not responsible for their privacy policies or content.</p>
  <h2 style="font-size:var(--text-2xl);margin-bottom:var(--space-4);">4. Professional Advice</h2>
  <p>The content on this website does not constitute professional business or marketing advice. For advice specific to your situation, please contact us for a personalized consultation.</p>`
);

console.log('All pages generated successfully!');
