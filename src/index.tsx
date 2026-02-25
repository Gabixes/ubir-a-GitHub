import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Servir archivos estáticos
app.use('/static/*', serveStatic({ root: './' }))

// Página principal — ROCA Calzados
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ROCA Calzados</title>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800;900&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<style>
/* ========== RESET & BASE ========== */
*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
:root {
  --black: #0a0a0a;
  --dark: #111111;
  --mid: #1e1e1e;
  --accent: #e8c547;
  --accent2: #ff4d4d;
  --white: #ffffff;
  --gray: #888;
  --light: #f5f5f5;
  --card-bg: #ffffff;
  --shadow: 0 8px 32px rgba(0,0,0,0.10);
  --radius: 4px;
  --transition: 0.35s cubic-bezier(.4,0,.2,1);
}
html { scroll-behavior: smooth; }
body { font-family:'Montserrat',sans-serif; background:var(--light); color:var(--dark); overflow-x:hidden; }
a { text-decoration:none; color:inherit; }
img { display:block; width:100%; }
button { cursor:pointer; font-family:inherit; }

/* ========== SCROLLBAR ========== */
::-webkit-scrollbar { width:6px; }
::-webkit-scrollbar-track { background:var(--light); }
::-webkit-scrollbar-thumb { background:var(--dark); border-radius:3px; }

/* ========== ANUNCIO BANNER ========== */
.announcement {
  background:var(--black);
  color:var(--accent);
  text-align:center;
  padding:10px 20px;
  font-size:12px;
  font-weight:600;
  letter-spacing:2px;
  text-transform:uppercase;
}

/* ========== HEADER ========== */
header {
  position:sticky;
  top:0;
  z-index:1000;
  background:rgba(255,255,255,0.97);
  backdrop-filter:blur(10px);
  border-bottom:1px solid rgba(0,0,0,0.06);
  padding:0 8%;
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:72px;
  transition:var(--transition);
}
header.scrolled {
  box-shadow:0 4px 24px rgba(0,0,0,0.10);
}
.logo {
  display:flex;
  flex-direction:column;
}
.logo-main {
  font-size:26px;
  font-weight:900;
  letter-spacing:4px;
  color:var(--dark);
  line-height:1;
}
.logo-sub {
  font-size:9px;
  font-weight:600;
  letter-spacing:5px;
  color:var(--gray);
  text-transform:uppercase;
}
nav {
  display:flex;
  align-items:center;
  gap:8px;
}
nav a {
  font-size:12px;
  font-weight:700;
  letter-spacing:1.5px;
  text-transform:uppercase;
  color:var(--dark);
  padding:8px 14px;
  border-radius:var(--radius);
  transition:var(--transition);
  position:relative;
}
nav a::after {
  content:'';
  position:absolute;
  bottom:4px; left:50%;
  width:0; height:2px;
  background:var(--accent);
  transition:var(--transition);
  transform:translateX(-50%);
}
nav a:hover::after { width:60%; }
nav a:hover { color:var(--black); }
.header-actions {
  display:flex;
  align-items:center;
  gap:16px;
}
.icon-btn {
  background:none;
  border:none;
  font-size:18px;
  color:var(--dark);
  padding:8px;
  border-radius:50%;
  transition:var(--transition);
  position:relative;
}
.icon-btn:hover {
  background:var(--light);
  transform:scale(1.1);
}
.cart-badge {
  position:absolute;
  top:2px; right:2px;
  background:var(--accent);
  color:var(--black);
  font-size:9px;
  font-weight:800;
  width:16px; height:16px;
  border-radius:50%;
  display:flex;
  align-items:center;
  justify-content:center;
}
.hamburger {
  display:none;
  background:none;
  border:none;
  font-size:22px;
  color:var(--dark);
  padding:8px;
}

/* ========== HERO ========== */
.hero {
  height:100vh;
  min-height:650px;
  position:relative;
  display:flex;
  align-items:center;
  overflow:hidden;
}
.hero-bg {
  position:absolute;
  inset:0;
  background:url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80') center/cover no-repeat;
  transform:scale(1.05);
  transition:transform 8s ease;
  filter:brightness(0.45);
}
.hero:hover .hero-bg { transform:scale(1.0); }
.hero-content {
  position:relative;
  z-index:2;
  padding:0 8%;
  max-width:680px;
}
.hero-badge {
  display:inline-block;
  background:var(--accent);
  color:var(--black);
  font-size:10px;
  font-weight:800;
  letter-spacing:3px;
  text-transform:uppercase;
  padding:6px 16px;
  margin-bottom:24px;
}
.hero h1 {
  font-size:clamp(48px, 7vw, 96px);
  font-weight:900;
  color:var(--white);
  line-height:0.95;
  letter-spacing:-2px;
  text-transform:uppercase;
}
.hero h1 span { color:var(--accent); display:block; }
.hero p {
  font-size:clamp(14px,1.5vw,18px);
  color:rgba(255,255,255,0.75);
  margin:24px 0 36px;
  font-weight:400;
  line-height:1.6;
  max-width:440px;
}
.hero-buttons {
  display:flex;
  gap:16px;
  flex-wrap:wrap;
}
.btn-primary {
  background:var(--white);
  color:var(--black);
  font-weight:800;
  font-size:12px;
  letter-spacing:2px;
  text-transform:uppercase;
  padding:16px 36px;
  border:2px solid var(--white);
  transition:var(--transition);
}
.btn-primary:hover {
  background:var(--accent);
  border-color:var(--accent);
  color:var(--black);
  transform:translateY(-2px);
}
.btn-secondary {
  background:transparent;
  color:var(--white);
  font-weight:700;
  font-size:12px;
  letter-spacing:2px;
  text-transform:uppercase;
  padding:16px 36px;
  border:2px solid rgba(255,255,255,0.4);
  transition:var(--transition);
}
.btn-secondary:hover {
  border-color:var(--white);
  background:rgba(255,255,255,0.08);
  transform:translateY(-2px);
}
.hero-scroll {
  position:absolute;
  bottom:32px;
  left:50%;
  transform:translateX(-50%);
  z-index:2;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:8px;
  color:rgba(255,255,255,0.5);
  font-size:10px;
  letter-spacing:2px;
  text-transform:uppercase;
  animation:bounce 2s infinite;
}
.hero-scroll i { font-size:16px; }
@keyframes bounce {
  0%,100%{ transform:translateX(-50%) translateY(0); }
  50%{ transform:translateX(-50%) translateY(8px); }
}

/* ========== STATS BAND ========== */
.stats-band {
  background:var(--black);
  color:var(--white);
  display:grid;
  grid-template-columns:repeat(4,1fr);
  text-align:center;
}
.stat-item {
  padding:32px 20px;
  border-right:1px solid rgba(255,255,255,0.06);
}
.stat-item:last-child { border-right:none; }
.stat-num {
  font-size:36px;
  font-weight:900;
  color:var(--accent);
  line-height:1;
}
.stat-label {
  font-size:10px;
  font-weight:600;
  letter-spacing:2px;
  text-transform:uppercase;
  color:var(--gray);
  margin-top:6px;
}

/* ========== SECTION TITLES ========== */
.section { padding:80px 8%; }
.section-header {
  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  margin-bottom:48px;
  gap:20px;
  flex-wrap:wrap;
}
.section-label {
  font-size:10px;
  font-weight:700;
  letter-spacing:3px;
  text-transform:uppercase;
  color:var(--accent);
  margin-bottom:8px;
}
.section-title {
  font-size:clamp(28px,4vw,42px);
  font-weight:900;
  color:var(--dark);
  letter-spacing:-1px;
  line-height:1.1;
}
.section-link {
  font-size:11px;
  font-weight:700;
  letter-spacing:2px;
  text-transform:uppercase;
  color:var(--dark);
  display:flex;
  align-items:center;
  gap:8px;
  border-bottom:2px solid var(--dark);
  padding-bottom:2px;
  white-space:nowrap;
  transition:var(--transition);
}
.section-link:hover { color:var(--accent); border-color:var(--accent); }

/* ========== FILTER TABS ========== */
.filter-tabs {
  display:flex;
  gap:8px;
  flex-wrap:wrap;
  margin-bottom:40px;
}
.filter-tab {
  background:none;
  border:2px solid rgba(0,0,0,0.12);
  color:var(--gray);
  font-size:11px;
  font-weight:700;
  letter-spacing:1.5px;
  text-transform:uppercase;
  padding:10px 22px;
  border-radius:2px;
  transition:var(--transition);
}
.filter-tab:hover, .filter-tab.active {
  background:var(--dark);
  border-color:var(--dark);
  color:var(--white);
}

/* ========== PRODUCT GRID ========== */
.products {
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(260px,1fr));
  gap:24px;
}
.product-card {
  background:var(--card-bg);
  position:relative;
  overflow:hidden;
  transition:var(--transition);
  cursor:pointer;
}
.product-card:hover {
  transform:translateY(-6px);
  box-shadow:0 20px 48px rgba(0,0,0,0.14);
}
.product-image-wrap {
  position:relative;
  overflow:hidden;
  height:280px;
  background:#f0f0f0;
}
.product-image-wrap img {
  height:100%;
  object-fit:cover;
  transition:transform 0.6s ease;
}
.product-card:hover .product-image-wrap img { transform:scale(1.08); }
.product-tag {
  position:absolute;
  top:14px; left:14px;
  font-size:9px;
  font-weight:800;
  letter-spacing:2px;
  text-transform:uppercase;
  padding:5px 12px;
  z-index:1;
}
.tag-new { background:var(--dark); color:var(--white); }
.tag-sale { background:var(--accent2); color:var(--white); }
.tag-hot { background:var(--accent); color:var(--black); }
.product-actions {
  position:absolute;
  top:14px; right:14px;
  display:flex;
  flex-direction:column;
  gap:8px;
  opacity:0;
  transform:translateX(12px);
  transition:var(--transition);
  z-index:1;
}
.product-card:hover .product-actions { opacity:1; transform:translateX(0); }
.action-btn {
  width:38px; height:38px;
  background:var(--white);
  border:none;
  border-radius:50%;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:14px;
  color:var(--dark);
  transition:var(--transition);
  box-shadow:0 2px 12px rgba(0,0,0,0.12);
}
.action-btn:hover { background:var(--dark); color:var(--white); }
.quick-add {
  position:absolute;
  bottom:0; left:0; right:0;
  background:var(--dark);
  color:var(--white);
  border:none;
  padding:14px;
  font-size:11px;
  font-weight:700;
  letter-spacing:2px;
  text-transform:uppercase;
  transform:translateY(100%);
  transition:var(--transition);
}
.product-card:hover .quick-add { transform:translateY(0); }
.quick-add:hover { background:var(--accent); color:var(--black); }
.product-info { padding:18px 16px 20px; }
.product-brand {
  font-size:9px;
  font-weight:700;
  letter-spacing:2px;
  text-transform:uppercase;
  color:var(--gray);
  margin-bottom:6px;
}
.product-name {
  font-size:15px;
  font-weight:700;
  color:var(--dark);
  margin-bottom:10px;
}
.product-price-row {
  display:flex;
  align-items:center;
  gap:10px;
}
.price-current {
  font-size:18px;
  font-weight:800;
  color:var(--dark);
}
.price-original {
  font-size:13px;
  font-weight:500;
  color:var(--gray);
  text-decoration:line-through;
}
.price-badge {
  font-size:9px;
  font-weight:800;
  background:var(--accent2);
  color:var(--white);
  padding:3px 8px;
  letter-spacing:1px;
}
.product-sizes {
  display:flex;
  gap:6px;
  margin-top:12px;
  flex-wrap:wrap;
}
.size-pill {
  font-size:10px;
  font-weight:600;
  padding:4px 10px;
  border:1px solid rgba(0,0,0,0.15);
  color:var(--gray);
  transition:var(--transition);
  cursor:pointer;
}
.size-pill:hover { border-color:var(--dark); color:var(--dark); }

/* ========== PROMO BANNER ========== */
.promo-banner {
  margin:0 8%;
  background:var(--black);
  display:grid;
  grid-template-columns:1fr 1fr;
  overflow:hidden;
  min-height:320px;
}
.promo-text {
  padding:60px 48px;
  display:flex;
  flex-direction:column;
  justify-content:center;
}
.promo-label {
  font-size:10px;
  font-weight:700;
  letter-spacing:3px;
  text-transform:uppercase;
  color:var(--accent);
  margin-bottom:16px;
}
.promo-title {
  font-size:clamp(28px,3.5vw,44px);
  font-weight:900;
  color:var(--white);
  line-height:1.05;
  letter-spacing:-1px;
}
.promo-subtitle { color:rgba(255,255,255,0.5); margin:14px 0 28px; font-size:14px; }
.btn-accent {
  display:inline-flex;
  align-items:center;
  gap:10px;
  background:var(--accent);
  color:var(--black);
  font-weight:800;
  font-size:12px;
  letter-spacing:2px;
  text-transform:uppercase;
  padding:16px 32px;
  border:none;
  align-self:flex-start;
  transition:var(--transition);
}
.btn-accent:hover { background:var(--white); transform:translateY(-2px); }
.promo-image {
  position:relative;
  overflow:hidden;
}
.promo-image img {
  height:100%;
  object-fit:cover;
  filter:brightness(0.7) saturate(0.8);
  transition:transform 0.6s ease;
}
.promo-banner:hover .promo-image img { transform:scale(1.05); }

/* ========== CATEGORIES ========== */
.categories {
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:16px;
}
.cat-card {
  position:relative;
  height:360px;
  overflow:hidden;
  cursor:pointer;
}
.cat-card:first-child {
  grid-row:span 2;
  height:100%;
}
.cat-card img {
  height:100%;
  object-fit:cover;
  transition:transform 0.6s ease;
  filter:brightness(0.6);
}
.cat-card:hover img { transform:scale(1.07); filter:brightness(0.5); }
.cat-overlay {
  position:absolute;
  inset:0;
  display:flex;
  flex-direction:column;
  justify-content:flex-end;
  padding:28px;
  background:linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%);
}
.cat-name {
  font-size:22px;
  font-weight:800;
  color:var(--white);
  letter-spacing:1px;
  text-transform:uppercase;
}
.cat-count {
  font-size:11px;
  font-weight:600;
  color:rgba(255,255,255,0.6);
  letter-spacing:2px;
  margin-top:4px;
}
.cat-link {
  display:inline-flex;
  align-items:center;
  gap:8px;
  font-size:10px;
  font-weight:700;
  letter-spacing:2px;
  text-transform:uppercase;
  color:var(--accent);
  margin-top:12px;
  opacity:0;
  transition:var(--transition);
}
.cat-card:hover .cat-link { opacity:1; }

/* ========== ABOUT ========== */
.about-section {
  background:var(--dark);
  color:var(--white);
  padding:100px 8%;
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:80px;
  align-items:center;
}
.about-label {
  font-size:10px;
  font-weight:700;
  letter-spacing:3px;
  text-transform:uppercase;
  color:var(--accent);
  margin-bottom:16px;
}
.about-title {
  font-size:clamp(32px,4vw,52px);
  font-weight:900;
  line-height:1.05;
  letter-spacing:-1px;
  margin-bottom:24px;
}
.about-text {
  color:rgba(255,255,255,0.6);
  font-size:15px;
  line-height:1.8;
  margin-bottom:32px;
}
.about-features {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:20px;
  margin-bottom:36px;
}
.feature-item {
  display:flex;
  align-items:flex-start;
  gap:12px;
}
.feature-icon {
  width:36px; height:36px;
  background:rgba(232,197,71,0.12);
  border:1px solid rgba(232,197,71,0.2);
  border-radius:2px;
  display:flex;
  align-items:center;
  justify-content:center;
  color:var(--accent);
  font-size:15px;
  flex-shrink:0;
}
.feature-text { font-size:12px; color:rgba(255,255,255,0.65); line-height:1.5; }
.feature-text strong { color:var(--white); display:block; margin-bottom:2px; font-size:13px; }
.about-image {
  position:relative;
  height:500px;
  overflow:hidden;
}
.about-image img {
  height:100%;
  object-fit:cover;
  filter:brightness(0.8) saturate(0.7);
}
.about-image-badge {
  position:absolute;
  bottom:24px; left:24px;
  background:var(--accent);
  color:var(--black);
  padding:16px 20px;
}
.badge-num { font-size:36px; font-weight:900; line-height:1; }
.badge-txt { font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; }

/* ========== TESTIMONIALS ========== */
.testimonials { background:var(--light); padding:80px 8%; }
.reviews-grid {
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(280px,1fr));
  gap:20px;
  margin-top:48px;
}
.review-card {
  background:var(--white);
  padding:28px;
  border-left:3px solid var(--accent);
  transition:var(--transition);
}
.review-card:hover { box-shadow:var(--shadow); transform:translateY(-4px); }
.review-stars { color:var(--accent); font-size:12px; margin-bottom:14px; }
.review-text { font-size:14px; line-height:1.7; color:#444; margin-bottom:20px; font-style:italic; }
.reviewer {
  display:flex;
  align-items:center;
  gap:12px;
}
.reviewer-avatar {
  width:40px; height:40px;
  border-radius:50%;
  background:var(--dark);
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:16px;
  font-weight:800;
  color:var(--accent);
  flex-shrink:0;
}
.reviewer-name { font-size:13px; font-weight:700; }
.reviewer-loc { font-size:11px; color:var(--gray); margin-top:2px; }

/* ========== NEWSLETTER ========== */
.newsletter {
  background:var(--accent);
  padding:64px 8%;
  text-align:center;
}
.newsletter h2 {
  font-size:clamp(24px,3vw,40px);
  font-weight:900;
  color:var(--black);
  letter-spacing:-1px;
  margin-bottom:12px;
}
.newsletter p { font-size:14px; color:rgba(0,0,0,0.6); margin-bottom:32px; }
.newsletter-form {
  display:flex;
  max-width:480px;
  margin:0 auto;
  gap:0;
}
.newsletter-form input {
  flex:1;
  padding:16px 22px;
  border:2px solid var(--black);
  font-size:13px;
  font-family:inherit;
  outline:none;
  background:var(--white);
}
.newsletter-form button {
  padding:16px 28px;
  background:var(--black);
  color:var(--white);
  border:2px solid var(--black);
  font-size:11px;
  font-weight:800;
  letter-spacing:2px;
  text-transform:uppercase;
  transition:var(--transition);
  white-space:nowrap;
}
.newsletter-form button:hover { background:var(--dark); }

/* ========== FOOTER ========== */
footer {
  background:var(--black);
  color:var(--white);
  padding:64px 8% 24px;
}
.footer-grid {
  display:grid;
  grid-template-columns:2fr 1fr 1fr 1fr;
  gap:48px;
  padding-bottom:48px;
  border-bottom:1px solid rgba(255,255,255,0.06);
}
.footer-brand .logo-main { font-size:24px; }
.footer-brand .logo-sub { margin-top:4px; margin-bottom:16px; }
.footer-brand p { font-size:13px; color:rgba(255,255,255,0.45); line-height:1.7; max-width:280px; }
.footer-socials {
  display:flex;
  gap:10px;
  margin-top:20px;
}
.social-btn {
  width:36px; height:36px;
  border:1px solid rgba(255,255,255,0.15);
  background:none;
  color:rgba(255,255,255,0.5);
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:14px;
  transition:var(--transition);
  border-radius:2px;
}
.social-btn:hover { background:var(--accent); border-color:var(--accent); color:var(--black); }
.footer-col h4 {
  font-size:11px;
  font-weight:700;
  letter-spacing:2px;
  text-transform:uppercase;
  color:var(--white);
  margin-bottom:20px;
}
.footer-col ul { list-style:none; display:flex; flex-direction:column; gap:10px; }
.footer-col ul a {
  font-size:13px;
  color:rgba(255,255,255,0.45);
  transition:var(--transition);
}
.footer-col ul a:hover { color:var(--accent); padding-left:4px; }
.footer-bottom {
  padding-top:24px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:12px;
}
.footer-copy { font-size:12px; color:rgba(255,255,255,0.3); }
.footer-methods { display:flex; gap:8px; }
.pay-method {
  background:rgba(255,255,255,0.07);
  border:1px solid rgba(255,255,255,0.1);
  padding:6px 12px;
  font-size:11px;
  font-weight:700;
  color:rgba(255,255,255,0.5);
  border-radius:3px;
}

/* ========== CART DRAWER ========== */
.cart-overlay {
  position:fixed;
  inset:0;
  background:rgba(0,0,0,0.5);
  z-index:2000;
  opacity:0;
  pointer-events:none;
  transition:var(--transition);
}
.cart-overlay.open { opacity:1; pointer-events:all; }
.cart-drawer {
  position:fixed;
  top:0; right:0; bottom:0;
  width:min(420px, 100vw);
  background:var(--white);
  z-index:2001;
  transform:translateX(100%);
  transition:var(--transition);
  display:flex;
  flex-direction:column;
  box-shadow:-8px 0 40px rgba(0,0,0,0.15);
}
.cart-drawer.open { transform:translateX(0); }
.cart-header {
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:24px 24px 20px;
  border-bottom:1px solid var(--light);
}
.cart-header h3 { font-size:16px; font-weight:800; letter-spacing:1px; }
.cart-close {
  background:none;
  border:none;
  font-size:22px;
  color:var(--gray);
  padding:4px;
  line-height:1;
  transition:var(--transition);
}
.cart-close:hover { color:var(--dark); transform:rotate(90deg); }
.cart-items {
  flex:1;
  overflow-y:auto;
  padding:16px 24px;
}
.cart-empty {
  text-align:center;
  padding:60px 24px;
  color:var(--gray);
}
.cart-empty i { font-size:48px; margin-bottom:16px; color:rgba(0,0,0,0.1); }
.cart-empty p { font-size:14px; }
.cart-item {
  display:grid;
  grid-template-columns:80px 1fr auto;
  gap:14px;
  padding:16px 0;
  border-bottom:1px solid var(--light);
  align-items:start;
}
.cart-item-img {
  width:80px; height:80px;
  object-fit:cover;
  background:var(--light);
}
.cart-item-name { font-size:13px; font-weight:700; margin-bottom:4px; }
.cart-item-detail { font-size:11px; color:var(--gray); margin-bottom:10px; }
.cart-item-qty {
  display:flex;
  align-items:center;
  gap:0;
  border:1px solid rgba(0,0,0,0.12);
  width:fit-content;
}
.qty-btn {
  width:28px; height:28px;
  background:none;
  border:none;
  font-size:16px;
  color:var(--dark);
  display:flex;
  align-items:center;
  justify-content:center;
  transition:var(--transition);
}
.qty-btn:hover { background:var(--light); }
.qty-val { font-size:13px; font-weight:700; padding:0 10px; min-width:28px; text-align:center; }
.cart-item-price { font-size:15px; font-weight:800; }
.cart-item-remove { font-size:14px; color:var(--gray); padding:4px; margin-top:2px; }
.cart-item-remove:hover { color:var(--accent2); }
.cart-footer { padding:20px 24px; border-top:1px solid var(--light); background:var(--white); }
.cart-subtotal {
  display:flex;
  justify-content:space-between;
  margin-bottom:6px;
}
.cart-subtotal span { font-size:13px; color:var(--gray); }
.cart-total {
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:20px;
  padding-top:12px;
  border-top:2px solid var(--dark);
}
.cart-total span:first-child { font-size:13px; font-weight:700; }
.cart-total span:last-child { font-size:22px; font-weight:900; }
.btn-checkout {
  display:block;
  width:100%;
  background:var(--dark);
  color:var(--white);
  padding:16px;
  font-size:12px;
  font-weight:800;
  letter-spacing:2px;
  text-transform:uppercase;
  border:none;
  transition:var(--transition);
  margin-bottom:10px;
}
.btn-checkout:hover { background:var(--accent); color:var(--black); }
.btn-continue {
  display:block;
  width:100%;
  background:none;
  border:2px solid rgba(0,0,0,0.12);
  color:var(--dark);
  padding:13px;
  font-size:11px;
  font-weight:700;
  letter-spacing:1.5px;
  text-transform:uppercase;
  transition:var(--transition);
}
.btn-continue:hover { border-color:var(--dark); }

/* ========== TOAST ========== */
.toast {
  position:fixed;
  bottom:32px; left:50%;
  transform:translateX(-50%) translateY(100px);
  background:var(--dark);
  color:var(--white);
  padding:14px 24px;
  font-size:13px;
  font-weight:600;
  border-left:4px solid var(--accent);
  z-index:3000;
  transition:transform 0.4s cubic-bezier(.4,0,.2,1);
  white-space:nowrap;
  box-shadow:0 8px 32px rgba(0,0,0,0.2);
}
.toast.show { transform:translateX(-50%) translateY(0); }

/* ========== MOBILE MENU ========== */
.mobile-menu {
  display:none;
  position:fixed;
  inset:0;
  background:var(--white);
  z-index:1500;
  flex-direction:column;
  padding:80px 8% 40px;
}
.mobile-menu.open { display:flex; }
.mobile-menu a {
  font-size:28px;
  font-weight:800;
  letter-spacing:-1px;
  text-transform:uppercase;
  padding:14px 0;
  border-bottom:1px solid var(--light);
  transition:var(--transition);
}
.mobile-menu a:hover { color:var(--accent); padding-left:8px; }
.mobile-menu-close {
  position:absolute;
  top:24px; right:8%;
  background:none;
  border:none;
  font-size:26px;
  color:var(--dark);
  padding:8px;
}

/* ========== RESPONSIVE ========== */
@media(max-width:1024px){
  .footer-grid { grid-template-columns:1fr 1fr; gap:32px; }
  .categories { grid-template-columns:1fr 1fr; }
  .cat-card:first-child { grid-column:span 2; height:320px; }
  .about-section { grid-template-columns:1fr; gap:40px; }
  .about-image { height:340px; order:-1; }
  .stats-band { grid-template-columns:repeat(2,1fr); }
  .stat-item:nth-child(2) { border-right:none; }
  .promo-banner { grid-template-columns:1fr; }
  .promo-image { height:220px; }
}
@media(max-width:768px){
  header { padding:0 5%; }
  nav { display:none; }
  .hamburger { display:block; }
  .hero h1 { font-size:40px; }
  .section { padding:60px 5%; }
  .promo-banner { margin:0 5%; }
  .newsletter-form { flex-direction:column; }
  .newsletter-form input,
  .newsletter-form button { width:100%; }
  .footer-grid { grid-template-columns:1fr; gap:32px; }
  .footer-bottom { flex-direction:column; text-align:center; }
  .categories { grid-template-columns:1fr; }
  .cat-card:first-child { grid-column:auto; height:300px; }
  .stats-band { grid-template-columns:1fr 1fr; }
  .about-section { padding:60px 5%; }
}
@media(max-width:480px){
  .products { grid-template-columns:1fr 1fr; gap:12px; }
  .product-image-wrap { height:200px; }
  .hero-buttons { flex-direction:column; }
  .btn-primary, .btn-secondary { text-align:center; }
  .reviews-grid { grid-template-columns:1fr; }
  .section-header { flex-direction:column; align-items:flex-start; }
}
</style>
</head>
<body>

<!-- ANUNCIO -->
<div class="announcement">
  <i class="fas fa-truck"></i> &nbsp; ENVÍO GRATIS en compras +$49.990 &nbsp;·&nbsp; <i class="fas fa-shield-alt"></i> &nbsp; CAMBIOS GRATIS 30 días
</div>

<!-- HEADER -->
<header id="header">
  <div class="logo">
    <span class="logo-main">ROCA</span>
    <span class="logo-sub">Calzados</span>
  </div>
  <nav>
    <a href="#inicio">Inicio</a>
    <a href="#tienda">Tienda</a>
    <a href="#categorias">Categorías</a>
    <a href="#nosotros">Nosotros</a>
    <a href="#contacto">Contacto</a>
  </nav>
  <div class="header-actions">
    <button class="icon-btn" title="Buscar"><i class="fas fa-search"></i></button>
    <button class="icon-btn" id="cartBtn" title="Carrito">
      <i class="fas fa-shopping-bag"></i>
      <span class="cart-badge" id="cartCount">0</span>
    </button>
    <button class="hamburger" id="hamburgerBtn"><i class="fas fa-bars"></i></button>
  </div>
</header>

<!-- MENU MOBILE -->
<div class="mobile-menu" id="mobileMenu">
  <button class="mobile-menu-close" id="mobileClose"><i class="fas fa-times"></i></button>
  <a href="#inicio" onclick="closeMobileMenu()">Inicio</a>
  <a href="#tienda" onclick="closeMobileMenu()">Tienda</a>
  <a href="#categorias" onclick="closeMobileMenu()">Categorías</a>
  <a href="#nosotros" onclick="closeMobileMenu()">Nosotros</a>
  <a href="#contacto" onclick="closeMobileMenu()">Contacto</a>
</div>

<!-- HERO -->
<section class="hero" id="inicio">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <span class="hero-badge">Nueva Colección 2026</span>
    <h1>Pisá<span>Diferente.</span></h1>
    <p>Diseño urbano, comodidad real. Encontrá el estilo que te representa en cada paso.</p>
    <div class="hero-buttons">
      <button class="btn-primary" onclick="scrollToSection('tienda')">Ver Colección</button>
      <button class="btn-secondary" onclick="scrollToSection('nosotros')">Nuestra Historia</button>
    </div>
  </div>
  <div class="hero-scroll">
    <span>Scroll</span>
    <i class="fas fa-chevron-down"></i>
  </div>
</section>

<!-- STATS -->
<div class="stats-band">
  <div class="stat-item">
    <div class="stat-num">+15K</div>
    <div class="stat-label">Clientes Felices</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">200+</div>
    <div class="stat-label">Modelos Únicos</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">12</div>
    <div class="stat-label">Años de Calidad</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">98%</div>
    <div class="stat-label">Satisfacción</div>
  </div>
</div>

<!-- TIENDA -->
<section class="section" id="tienda">
  <div class="section-header">
    <div>
      <p class="section-label">Lo Mejor de la Temporada</p>
      <h2 class="section-title">Nuestra Colección</h2>
    </div>
    <a href="#" class="section-link">Ver todo <i class="fas fa-arrow-right"></i></a>
  </div>

  <div class="filter-tabs" id="filterTabs">
    <button class="filter-tab active" data-filter="todos">Todos</button>
    <button class="filter-tab" data-filter="mujer">Mujer</button>
    <button class="filter-tab" data-filter="hombre">Hombre</button>
    <button class="filter-tab" data-filter="unisex">Unisex</button>
    <button class="filter-tab" data-filter="oferta">Ofertas</button>
  </div>

  <div class="products" id="productGrid">
    <!-- Renderizado por JS -->
  </div>
</section>

<!-- PROMO BANNER -->
<div class="promo-banner">
  <div class="promo-text">
    <p class="promo-label">Oferta Limitada</p>
    <h2 class="promo-title">Hasta 40% OFF<br>en Zapatillas</h2>
    <p class="promo-subtitle">Solo hasta el 28 de febrero. No te lo pierdas.</p>
    <button class="btn-accent" onclick="filterProducts('oferta')">
      Aprovechar oferta <i class="fas fa-arrow-right"></i>
    </button>
  </div>
  <div class="promo-image">
    <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80" alt="Promo">
  </div>
</div>

<!-- CATEGORIAS -->
<section class="section" id="categorias">
  <div class="section-header">
    <div>
      <p class="section-label">Explorá por Estilo</p>
      <h2 class="section-title">Categorías</h2>
    </div>
  </div>
  <div class="categories">
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80" alt="Mujer">
      <div class="cat-overlay">
        <span class="cat-name">Mujer</span>
        <span class="cat-count">87 Productos</span>
        <a href="#" class="cat-link">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80" alt="Hombre">
      <div class="cat-overlay">
        <span class="cat-name">Hombre</span>
        <span class="cat-count">64 Productos</span>
        <a href="#" class="cat-link">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80" alt="Zapatillas">
      <div class="cat-overlay">
        <span class="cat-name">Zapatillas</span>
        <span class="cat-count">42 Productos</span>
        <a href="#" class="cat-link">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80" alt="Sandalias">
      <div class="cat-overlay">
        <span class="cat-name">Sandalias</span>
        <span class="cat-count">35 Productos</span>
        <a href="#" class="cat-link">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
  </div>
</section>

<!-- ABOUT -->
<section class="about-section" id="nosotros">
  <div>
    <p class="about-label">Nuestra Historia</p>
    <h2 class="about-title">Desde siempre<br>marcando tendencia</h2>
    <p class="about-text">ROCA Calzados nació hace más de 12 años con una sola misión: combinar diseño auténtico, comodidad real y estilo urbano para quienes pisan fuerte todos los días. Cada par tiene identidad propia.</p>
    <div class="about-features">
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-leaf"></i></div>
        <div class="feature-text"><strong>Materiales Premium</strong>Cuero genuino y telas sustentables seleccionadas.</div>
      </div>
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-hand-sparkles"></i></div>
        <div class="feature-text"><strong>Hecho a Mano</strong>Detalles artesanales en cada producto.</div>
      </div>
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-recycle"></i></div>
        <div class="feature-text"><strong>Sustentable</strong>Comprometidos con el medio ambiente.</div>
      </div>
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-medal"></i></div>
        <div class="feature-text"><strong>Garantía 1 Año</strong>Calidad certificada en cada par.</div>
      </div>
    </div>
    <button class="btn-primary" style="background:var(--accent);border-color:var(--accent);color:var(--black)">Conocé más <i class="fas fa-arrow-right" style="margin-left:8px"></i></button>
  </div>
  <div class="about-image">
    <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80" alt="ROCA Calzados">
    <div class="about-image-badge">
      <div class="badge-num">+12</div>
      <div class="badge-txt">Años en el<br>mercado</div>
    </div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="testimonials">
  <div class="section-header">
    <div>
      <p class="section-label">Lo que dicen nuestros clientes</p>
      <h2 class="section-title">Reseñas Reales</h2>
    </div>
  </div>
  <div class="reviews-grid">
    <div class="review-card">
      <div class="review-stars">★★★★★</div>
      <p class="review-text">"Compré las zapatillas urbanas y son increíbles. Súper cómodas desde el primer día, el material es top. Las uso para todo."</p>
      <div class="reviewer">
        <div class="reviewer-avatar">V</div>
        <div>
          <div class="reviewer-name">Valentina M.</div>
          <div class="reviewer-loc">Buenos Aires</div>
        </div>
      </div>
    </div>
    <div class="review-card">
      <div class="review-stars">★★★★★</div>
      <p class="review-text">"Excelente calidad y envío rapidísimo. Llegaron en 2 días perfectamente embaladas. Volvería a comprar sin dudarlo."</p>
      <div class="reviewer">
        <div class="reviewer-avatar">F</div>
        <div>
          <div class="reviewer-name">Fernando R.</div>
          <div class="reviewer-loc">Córdoba</div>
        </div>
      </div>
    </div>
    <div class="review-card">
      <div class="review-stars">★★★★☆</div>
      <p class="review-text">"Las sandalias plataforma son un golazo. Me las puse en una salida nocturna y recibí mil comentarios. ROCA no falla."</p>
      <div class="reviewer">
        <div class="reviewer-avatar">L</div>
        <div>
          <div class="reviewer-name">Lucía P.</div>
          <div class="reviewer-loc">Rosario</div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- NEWSLETTER -->
<div class="newsletter" id="contacto">
  <h2>Suscribite y recibí 15% OFF</h2>
  <p>Enterate primero de nuevos modelos, ofertas exclusivas y mucho más.</p>
  <form class="newsletter-form" onsubmit="handleNewsletter(event)">
    <input type="email" placeholder="tu@email.com" required>
    <button type="submit">Suscribirme</button>
  </form>
</div>

<!-- FOOTER -->
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="logo">
        <span class="logo-main">ROCA</span>
        <span class="logo-sub">Calzados</span>
      </div>
      <p>Diseño, comodidad y estilo urbano para quienes pisan fuerte todos los días. Calidad que se nota desde el primer paso.</p>
      <div class="footer-socials">
        <button class="social-btn" title="Instagram"><i class="fab fa-instagram"></i></button>
        <button class="social-btn" title="Facebook"><i class="fab fa-facebook-f"></i></button>
        <button class="social-btn" title="TikTok"><i class="fab fa-tiktok"></i></button>
        <button class="social-btn" title="WhatsApp"><i class="fab fa-whatsapp"></i></button>
      </div>
    </div>
    <div class="footer-col">
      <h4>Tienda</h4>
      <ul>
        <li><a href="#">Novedades</a></li>
        <li><a href="#">Zapatillas</a></li>
        <li><a href="#">Sandalias</a></li>
        <li><a href="#">Botas</a></li>
        <li><a href="#">Ofertas</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Ayuda</h4>
      <ul>
        <li><a href="#">Guía de Talles</a></li>
        <li><a href="#">Envíos</a></li>
        <li><a href="#">Cambios y Devoluciones</a></li>
        <li><a href="#">Seguí tu Pedido</a></li>
        <li><a href="#">FAQ</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contacto</h4>
      <ul>
        <li><a href="#"><i class="fas fa-envelope" style="margin-right:8px;color:var(--accent)"></i>hola@roca.com.ar</a></li>
        <li><a href="#"><i class="fab fa-whatsapp" style="margin-right:8px;color:var(--accent)"></i>+54 9 11 5555-1234</a></li>
        <li><a href="#"><i class="fas fa-map-marker-alt" style="margin-right:8px;color:var(--accent)"></i>Buenos Aires, AR</a></li>
        <li><a href="#"><i class="fas fa-clock" style="margin-right:8px;color:var(--accent)"></i>Lun–Vie 9:00–18:00</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p class="footer-copy">© 2026 ROCA Calzados. Todos los derechos reservados.</p>
    <div class="footer-methods">
      <span class="pay-method">VISA</span>
      <span class="pay-method">MC</span>
      <span class="pay-method">AMEX</span>
      <span class="pay-method">MP</span>
    </div>
  </div>
</footer>

<!-- CART OVERLAY -->
<div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>
<div class="cart-drawer" id="cartDrawer">
  <div class="cart-header">
    <h3>Mi Carrito (<span id="cartItemCount">0</span>)</h3>
    <button class="cart-close" onclick="closeCart()">×</button>
  </div>
  <div class="cart-items" id="cartItems"></div>
  <div class="cart-footer" id="cartFooter" style="display:none">
    <div class="cart-subtotal">
      <span>Subtotal</span>
      <span id="cartSubtotal">$0</span>
    </div>
    <div class="cart-subtotal">
      <span>Envío</span>
      <span style="color:#27ae60;font-weight:700">GRATIS</span>
    </div>
    <div class="cart-total">
      <span>TOTAL</span>
      <span id="cartTotalAmount">$0</span>
    </div>
    <button class="btn-checkout">Ir a Pagar <i class="fas fa-arrow-right" style="margin-left:8px"></i></button>
    <button class="btn-continue" onclick="closeCart()">Seguir Comprando</button>
  </div>
</div>

<!-- TOAST -->
<div class="toast" id="toast"></div>

<script>
// ========== PRODUCTOS DATA ==========
const PRODUCTS = [
  {
    id:1, name:'Sandalia Plataforma',brand:'ROCA',
    price:39990, originalPrice:null, tag:'new',
    category:'mujer',
    img:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80',
    sizes:['36','37','38','39','40']
  },
  {
    id:2, name:'Zapatilla Urbana Pro',brand:'ROCA',
    price:54990, originalPrice:74990, tag:'sale',
    category:'unisex',
    img:'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
    sizes:['38','39','40','41','42','43']
  },
  {
    id:3, name:'Sandalia Casual',brand:'ROCA',
    price:32990, originalPrice:null, tag:'hot',
    category:'mujer',
    img:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80',
    sizes:['35','36','37','38','39']
  },
  {
    id:4, name:'Sneaker Street',brand:'ROCA',
    price:62990, originalPrice:89990, tag:'sale',
    category:'hombre',
    img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    sizes:['39','40','41','42','43','44']
  },
  {
    id:5, name:'Bota Urbana',brand:'ROCA',
    price:79990, originalPrice:null, tag:'new',
    category:'hombre',
    img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80',
    sizes:['39','40','41','42','43']
  },
  {
    id:6, name:'Ballerina Classic',brand:'ROCA',
    price:28990, originalPrice:38990, tag:'sale',
    category:'mujer',
    img:'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80',
    sizes:['35','36','37','38','39','40']
  },
  {
    id:7, name:'Runner X1',brand:'ROCA',
    price:69990, originalPrice:null, tag:'hot',
    category:'unisex',
    img:'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
    sizes:['38','39','40','41','42']
  },
  {
    id:8, name:'Mocasín Premium',brand:'ROCA',
    price:44990, originalPrice:55990, tag:'sale',
    category:'hombre',
    img:'https://images.unsplash.com/photo-1600267165805-7b84a60c4f45?w=600&q=80',
    sizes:['39','40','41','42','43']
  }
];

let cart = [];
let currentFilter = 'todos';

// ========== FORMAT PRICE ==========
function fmt(n){ return '$' + n.toLocaleString('es-AR'); }

// ========== RENDER PRODUCTS ==========
function renderProducts(filter){
  const grid = document.getElementById('productGrid');
  const filtered = filter==='todos' ? PRODUCTS :
    filter==='oferta' ? PRODUCTS.filter(p=>p.tag==='sale') :
    PRODUCTS.filter(p=>p.category===filter);

  if(filtered.length===0){
    grid.innerHTML = '<p style="color:var(--gray);grid-column:1/-1;text-align:center;padding:40px">No hay productos en esta categoría.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const tagClass = p.tag==='new'?'tag-new':p.tag==='sale'?'tag-sale':'tag-hot';
    const tagText = p.tag==='new'?'Nuevo':p.tag==='sale'?'Oferta':'Hot';
    const discount = p.originalPrice ? Math.round((1 - p.price/p.originalPrice)*100) : null;
    return \`
    <div class="product-card" data-id="\${p.id}">
      <div class="product-image-wrap">
        <img src="\${p.img}" alt="\${p.name}" loading="lazy">
        <span class="product-tag \${tagClass}">\${tagText}</span>
        <div class="product-actions">
          <button class="action-btn" title="Me gusta" onclick="event.stopPropagation();likeProduct(\${p.id})">
            <i class="far fa-heart"></i>
          </button>
          <button class="action-btn" title="Vista rápida" onclick="event.stopPropagation();quickView(\${p.id})">
            <i class="far fa-eye"></i>
          </button>
        </div>
        <button class="quick-add" onclick="event.stopPropagation();addToCart(\${p.id})">
          <i class="fas fa-shopping-bag" style="margin-right:8px"></i>Agregar al Carrito
        </button>
      </div>
      <div class="product-info">
        <div class="product-brand">\${p.brand}</div>
        <div class="product-name">\${p.name}</div>
        <div class="product-price-row">
          <span class="price-current">\${fmt(p.price)}</span>
          \${p.originalPrice ? \`<span class="price-original">\${fmt(p.originalPrice)}</span><span class="price-badge">-\${discount}%</span>\` : ''}
        </div>
        <div class="product-sizes">
          \${p.sizes.slice(0,4).map(s=>\`<span class="size-pill">\${s}</span>\`).join('')}
          \${p.sizes.length>4 ? '<span class="size-pill">+'+( p.sizes.length-4)+'</span>' : ''}
        </div>
      </div>
    </div>\`;
  }).join('');
}

// ========== FILTER ==========
function filterProducts(filter){
  currentFilter = filter;
  document.querySelectorAll('.filter-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.filter===filter);
  });
  renderProducts(filter);
  document.getElementById('tienda').scrollIntoView({behavior:'smooth'});
}

document.getElementById('filterTabs').addEventListener('click', e => {
  const tab = e.target.closest('.filter-tab');
  if(tab) filterProducts(tab.dataset.filter);
});

// ========== CART ==========
function addToCart(id){
  const product = PRODUCTS.find(p=>p.id===id);
  const existing = cart.find(i=>i.id===id);
  if(existing){ existing.qty++; }
  else { cart.push({...product, qty:1}); }
  updateCart();
  showToast(\`\${product.name} agregado al carrito 🛒\`);
}

function removeFromCart(id){
  cart = cart.filter(i=>i.id!==id);
  updateCart();
  renderCartItems();
}

function changeQty(id, delta){
  const item = cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) removeFromCart(id);
  else { updateCart(); renderCartItems(); }
}

function updateCart(){
  const total = cart.reduce((a,b)=>a+b.qty,0);
  document.getElementById('cartCount').textContent = total;
  document.getElementById('cartItemCount').textContent = total;
}

function renderCartItems(){
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if(cart.length===0){
    container.innerHTML = \`
      <div class="cart-empty">
        <i class="fas fa-shopping-bag"></i>
        <p>Tu carrito está vacío.</p>
      </div>\`;
    footer.style.display='none';
    return;
  }
  footer.style.display='block';
  container.innerHTML = cart.map(item => \`
    <div class="cart-item">
      <img class="cart-item-img" src="\${item.img}" alt="\${item.name}">
      <div>
        <div class="cart-item-name">\${item.name}</div>
        <div class="cart-item-detail">Talle: —</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(\${item.id},-1)">−</button>
          <span class="qty-val">\${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(\${item.id},1)">+</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
        <button class="icon-btn cart-item-remove" onclick="removeFromCart(\${item.id})" style="font-size:14px;padding:4px;color:var(--gray)">
          <i class="fas fa-times"></i>
        </button>
        <span class="cart-item-price">\${fmt(item.price * item.qty)}</span>
      </div>
    </div>\`).join('');
  const subtotal = cart.reduce((a,b)=>a+b.price*b.qty,0);
  document.getElementById('cartSubtotal').textContent = fmt(subtotal);
  document.getElementById('cartTotalAmount').textContent = fmt(subtotal);
}

function openCart(){
  renderCartItems();
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartDrawer').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeCart(){
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.body.style.overflow='';
}
document.getElementById('cartBtn').addEventListener('click', openCart);

// ========== LIKE & QUICKVIEW ==========
function likeProduct(id){
  showToast('¡Agregado a favoritos ❤️');
}
function quickView(id){
  const p = PRODUCTS.find(x=>x.id===id);
  showToast(\`Vista rápida: \${p.name}\`);
}

// ========== TOAST ==========
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 3000);
}

// ========== NEWSLETTER ==========
function handleNewsletter(e){
  e.preventDefault();
  showToast('¡Suscripción exitosa! 15% OFF en tu próxima compra 🎉');
  e.target.reset();
}

// ========== SCROLL EFFECTS ==========
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 40);
});

// ========== MOBILE MENU ==========
document.getElementById('hamburgerBtn').addEventListener('click', ()=>{
  document.getElementById('mobileMenu').classList.add('open');
  document.body.style.overflow='hidden';
});
document.getElementById('mobileClose').addEventListener('click', closeMobileMenu);
function closeMobileMenu(){
  document.getElementById('mobileMenu').classList.remove('open');
  document.body.style.overflow='';
}

// ========== SCROLL TO ==========
function scrollToSection(id){
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}

// ========== INIT ==========
renderProducts('todos');
</script>
</body>
</html>`)
})

// API simple
app.get('/api/products', (c) => {
  return c.json({
    products: [
      { id:1, name:'Sandalia Plataforma', price:39990, category:'mujer' },
      { id:2, name:'Zapatilla Urbana Pro', price:54990, category:'unisex' },
      { id:3, name:'Sandalia Casual', price:32990, category:'mujer' },
      { id:4, name:'Sneaker Street', price:62990, category:'hombre' },
    ]
  })
})

export default app
