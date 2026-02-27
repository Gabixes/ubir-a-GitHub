import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './' }))

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ROCA Calzados – Posadas, Misiones</title>
<meta name="description" content="Zapatería tradicional en el microcentro de Posadas, Misiones. Calzado para toda la familia: hombre, mujer, niños. Crédito solo con DNI. Bolívar 1931 y Córdoba 2032.">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;800;900&display=swap" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
<style>
*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
:root {
  --black: #0a0a0a;
  --dark: #111111;
  --accent: #e8c547;
  --accent2: #ff4d4d;
  --white: #ffffff;
  --gray: #888;
  --light: #f5f5f5;
  --shadow: 0 8px 32px rgba(0,0,0,0.10);
  --transition: 0.35s cubic-bezier(.4,0,.2,1);
}
html { scroll-behavior:smooth; }
body { font-family:'Montserrat',sans-serif; background:var(--light); color:var(--dark); overflow-x:hidden; }
a { text-decoration:none; color:inherit; }
img { display:block; width:100%; }
button { cursor:pointer; font-family:inherit; }
::-webkit-scrollbar { width:6px; }
::-webkit-scrollbar-track { background:var(--light); }
::-webkit-scrollbar-thumb { background:var(--dark); border-radius:3px; }

/* ANNOUNCEMENT */
.announcement {
  background:var(--black); color:var(--accent);
  text-align:center; padding:10px 20px;
  font-size:12px; font-weight:600; letter-spacing:2px; text-transform:uppercase;
}

/* HEADER */
header {
  position:sticky; top:0; z-index:1000;
  background:rgba(255,255,255,0.97); backdrop-filter:blur(10px);
  border-bottom:1px solid rgba(0,0,0,0.06);
  padding:0 8%; display:flex; align-items:center;
  justify-content:space-between; height:72px; transition:var(--transition);
}
header.scrolled { box-shadow:0 4px 24px rgba(0,0,0,0.10); }
.logo { display:flex; flex-direction:column; }
.logo-main { font-size:26px; font-weight:900; letter-spacing:4px; color:var(--dark); line-height:1; }
.logo-sub { font-size:9px; font-weight:600; letter-spacing:5px; color:var(--gray); text-transform:uppercase; }
nav { display:flex; align-items:center; gap:8px; }
nav a {
  font-size:12px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase;
  color:var(--dark); padding:8px 14px; border-radius:4px; transition:var(--transition); position:relative;
}
nav a::after {
  content:''; position:absolute; bottom:4px; left:50%;
  width:0; height:2px; background:var(--accent);
  transition:var(--transition); transform:translateX(-50%);
}
nav a:hover::after { width:60%; }
.header-actions { display:flex; align-items:center; gap:16px; }
.icon-btn {
  background:none; border:none; font-size:18px; color:var(--dark);
  padding:8px; border-radius:50%; transition:var(--transition); position:relative;
}
.icon-btn:hover { background:var(--light); transform:scale(1.1); }
.cart-badge {
  position:absolute; top:2px; right:2px;
  background:var(--accent); color:var(--black);
  font-size:9px; font-weight:800; width:16px; height:16px;
  border-radius:50%; display:flex; align-items:center; justify-content:center;
}
.hamburger { display:none; background:none; border:none; font-size:22px; color:var(--dark); padding:8px; }

/* HERO */
.hero { height:100vh; min-height:650px; position:relative; display:flex; align-items:center; overflow:hidden; }
.hero-bg {
  position:absolute; inset:0;
  background:url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=80') center/cover no-repeat;
  transform:scale(1.05); transition:transform 8s ease; filter:brightness(0.40);
}
.hero:hover .hero-bg { transform:scale(1.0); }
.hero-content { position:relative; z-index:2; padding:0 8%; max-width:680px; }
.hero-badge {
  display:inline-block; background:var(--accent); color:var(--black);
  font-size:10px; font-weight:800; letter-spacing:3px; text-transform:uppercase;
  padding:6px 16px; margin-bottom:24px;
}
.hero h1 {
  font-size:clamp(48px,7vw,96px); font-weight:900; color:var(--white);
  line-height:0.95; letter-spacing:-2px; text-transform:uppercase;
}
.hero h1 span { color:var(--accent); display:block; }
.hero p {
  font-size:clamp(14px,1.5vw,18px); color:rgba(255,255,255,0.75);
  margin:24px 0 36px; font-weight:400; line-height:1.6; max-width:440px;
}
.hero-buttons { display:flex; gap:16px; flex-wrap:wrap; }
.btn-primary {
  background:var(--white); color:var(--black); font-weight:800;
  font-size:12px; letter-spacing:2px; text-transform:uppercase;
  padding:16px 36px; border:2px solid var(--white); transition:var(--transition);
}
.btn-primary:hover { background:var(--accent); border-color:var(--accent); color:var(--black); transform:translateY(-2px); }
.btn-secondary {
  background:transparent; color:var(--white); font-weight:700;
  font-size:12px; letter-spacing:2px; text-transform:uppercase;
  padding:16px 36px; border:2px solid rgba(255,255,255,0.4); transition:var(--transition);
}
.btn-secondary:hover { border-color:var(--white); background:rgba(255,255,255,0.08); transform:translateY(-2px); }
.hero-scroll {
  position:absolute; bottom:32px; left:50%; transform:translateX(-50%);
  z-index:2; display:flex; flex-direction:column; align-items:center; gap:8px;
  color:rgba(255,255,255,0.5); font-size:10px; letter-spacing:2px; text-transform:uppercase;
  animation:bounce 2s infinite;
}
@keyframes bounce {
  0%,100%{ transform:translateX(-50%) translateY(0); }
  50%{ transform:translateX(-50%) translateY(8px); }
}

/* STATS */
.stats-band {
  background:var(--black); color:var(--white);
  display:grid; grid-template-columns:repeat(4,1fr); text-align:center;
}
.stat-item { padding:32px 20px; border-right:1px solid rgba(255,255,255,0.06); }
.stat-item:last-child { border-right:none; }
.stat-num { font-size:36px; font-weight:900; color:var(--accent); line-height:1; }
.stat-label { font-size:10px; font-weight:600; letter-spacing:2px; text-transform:uppercase; color:var(--gray); margin-top:6px; }

/* CREDITO BAND */
.credito-band {
  background:var(--accent);
  display:flex; align-items:center; justify-content:center;
  gap:40px; padding:22px 8%; flex-wrap:wrap;
}
.cred-item { display:flex; align-items:center; gap:10px; }
.cred-item i { font-size:20px; color:var(--black); }
.cred-text { font-size:13px; font-weight:700; color:var(--black); }
.cred-text span { display:block; font-size:10px; font-weight:600; letter-spacing:1px; text-transform:uppercase; opacity:0.65; }

/* SECTIONS */
.section { padding:80px 8%; }
.section-header {
  display:flex; align-items:flex-end; justify-content:space-between;
  margin-bottom:48px; gap:20px; flex-wrap:wrap;
}
.section-label { font-size:10px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--accent); margin-bottom:8px; }
.section-title { font-size:clamp(28px,4vw,42px); font-weight:900; color:var(--dark); letter-spacing:-1px; line-height:1.1; }
.section-link {
  font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase;
  color:var(--dark); display:flex; align-items:center; gap:8px;
  border-bottom:2px solid var(--dark); padding-bottom:2px; white-space:nowrap; transition:var(--transition);
}
.section-link:hover { color:var(--accent); border-color:var(--accent); }

/* FILTER TABS */
.filter-tabs { display:flex; gap:8px; flex-wrap:wrap; margin-bottom:40px; }
.filter-tab {
  background:none; border:2px solid rgba(0,0,0,0.12);
  color:var(--gray); font-size:11px; font-weight:700;
  letter-spacing:1.5px; text-transform:uppercase;
  padding:10px 22px; border-radius:2px; transition:var(--transition);
}
.filter-tab:hover, .filter-tab.active { background:var(--dark); border-color:var(--dark); color:var(--white); }

/* PRODUCTS */
.products { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:24px; }
.product-card { background:#fff; position:relative; overflow:hidden; transition:var(--transition); cursor:pointer; }
.product-card:hover { transform:translateY(-6px); box-shadow:0 20px 48px rgba(0,0,0,0.14); }
.product-image-wrap { position:relative; overflow:hidden; height:280px; background:#f0f0f0; }
.product-image-wrap img { height:100%; object-fit:cover; transition:transform 0.6s ease; }
.product-card:hover .product-image-wrap img { transform:scale(1.08); }
.product-tag { position:absolute; top:14px; left:14px; font-size:9px; font-weight:800; letter-spacing:2px; text-transform:uppercase; padding:5px 12px; z-index:1; }
.tag-new { background:var(--dark); color:var(--white); }
.tag-sale { background:var(--accent2); color:var(--white); }
.tag-hot { background:var(--accent); color:var(--black); }
.product-actions {
  position:absolute; top:14px; right:14px; display:flex; flex-direction:column; gap:8px;
  opacity:0; transform:translateX(12px); transition:var(--transition); z-index:1;
}
.product-card:hover .product-actions { opacity:1; transform:translateX(0); }
.action-btn {
  width:38px; height:38px; background:var(--white); border:none; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  font-size:14px; color:var(--dark); transition:var(--transition);
  box-shadow:0 2px 12px rgba(0,0,0,0.12);
}
.action-btn:hover { background:var(--dark); color:var(--white); }
.quick-add {
  position:absolute; bottom:0; left:0; right:0;
  background:var(--dark); color:var(--white); border:none;
  padding:14px; font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase;
  transform:translateY(100%); transition:var(--transition);
}
.product-card:hover .quick-add { transform:translateY(0); }
.quick-add:hover { background:var(--accent); color:var(--black); }
.product-info { padding:18px 16px 20px; }
.product-brand { font-size:9px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--gray); margin-bottom:6px; }
.product-name { font-size:15px; font-weight:700; color:var(--dark); margin-bottom:10px; }
.product-price-row { display:flex; align-items:center; gap:10px; }
.price-current { font-size:18px; font-weight:800; color:var(--dark); }
.price-original { font-size:13px; font-weight:500; color:var(--gray); text-decoration:line-through; }
.price-badge { font-size:9px; font-weight:800; background:var(--accent2); color:var(--white); padding:3px 8px; letter-spacing:1px; }
.product-sizes { display:flex; gap:6px; margin-top:12px; flex-wrap:wrap; }
.size-pill { font-size:10px; font-weight:600; padding:4px 10px; border:1px solid rgba(0,0,0,0.15); color:var(--gray); transition:var(--transition); cursor:pointer; }
.size-pill:hover { border-color:var(--dark); color:var(--dark); }

/* PROMO */
.promo-banner {
  margin:0 8%; background:var(--black);
  display:grid; grid-template-columns:1fr 1fr; overflow:hidden; min-height:320px;
}
.promo-text { padding:60px 48px; display:flex; flex-direction:column; justify-content:center; }
.promo-label { font-size:10px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--accent); margin-bottom:16px; }
.promo-title { font-size:clamp(28px,3.5vw,44px); font-weight:900; color:var(--white); line-height:1.05; letter-spacing:-1px; }
.promo-subtitle { color:rgba(255,255,255,0.5); margin:14px 0 28px; font-size:14px; }
.btn-accent {
  display:inline-flex; align-items:center; gap:10px;
  background:var(--accent); color:var(--black); font-weight:800; font-size:12px;
  letter-spacing:2px; text-transform:uppercase; padding:16px 32px;
  border:none; align-self:flex-start; transition:var(--transition);
}
.btn-accent:hover { background:var(--white); transform:translateY(-2px); }
.promo-image { position:relative; overflow:hidden; }
.promo-image img { height:100%; object-fit:cover; filter:brightness(0.7) saturate(0.8); transition:transform 0.6s ease; }
.promo-banner:hover .promo-image img { transform:scale(1.05); }

/* CATEGORIES */
.categories { display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
.cat-card { position:relative; height:360px; overflow:hidden; cursor:pointer; }
.cat-card:first-child { grid-row:span 2; height:100%; }
.cat-card img { height:100%; object-fit:cover; transition:transform 0.6s ease; filter:brightness(0.6); }
.cat-card:hover img { transform:scale(1.07); filter:brightness(0.5); }
.cat-overlay {
  position:absolute; inset:0; display:flex; flex-direction:column; justify-content:flex-end;
  padding:28px; background:linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%);
}
.cat-name { font-size:22px; font-weight:800; color:var(--white); letter-spacing:1px; text-transform:uppercase; }
.cat-count { font-size:11px; font-weight:600; color:rgba(255,255,255,0.6); letter-spacing:2px; margin-top:4px; }
.cat-link {
  display:inline-flex; align-items:center; gap:8px;
  font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase;
  color:var(--accent); margin-top:12px; opacity:0; transition:var(--transition);
}
.cat-card:hover .cat-link { opacity:1; }

/* ========== TIENDA FISICA ========== */
.store-section {
  background:var(--dark); color:var(--white);
  padding:100px 8%;
}
.store-inner {
  display:grid;
  grid-template-columns:1fr 1.1fr 1fr;
  gap:32px;
  align-items:start;
}
.store-col { display:flex; flex-direction:column; gap:24px; }
.store-info-card {
  background:rgba(255,255,255,0.05);
  border:1px solid rgba(255,255,255,0.08);
  padding:28px;
  transition:var(--transition);
}
.store-info-card:hover { background:rgba(232,197,71,0.06); border-color:rgba(232,197,71,0.2); }
.sic-icon { font-size:22px; color:var(--accent); margin-bottom:12px; }
.sic-title { font-size:12px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--accent); margin-bottom:10px; }
.sic-line { font-size:13px; color:rgba(255,255,255,0.7); line-height:1.7; display:flex; align-items:flex-start; gap:8px; margin-bottom:6px; }
.sic-line i { color:var(--accent); font-size:11px; margin-top:3px; flex-shrink:0; }
.sic-line a { color:rgba(255,255,255,0.7); transition:var(--transition); }
.sic-line a:hover { color:var(--accent); }

/* TIENDA IMAGEN CENTRAL */
.store-center { display:flex; flex-direction:column; gap:20px; align-items:center; }
.store-img-wrap {
  width:100%; position:relative; overflow:hidden;
  border:3px solid var(--accent);
}
.store-img-wrap img {
  width:100%; height:380px; object-fit:cover;
  filter:brightness(0.85) saturate(0.8);
  transition:transform 0.6s ease, filter 0.4s ease;
}
.store-img-wrap:hover img { transform:scale(1.04); filter:brightness(0.95) saturate(1); }
.store-img-badge {
  position:absolute; top:0; left:0;
  background:var(--accent); color:var(--black);
  padding:10px 16px; font-size:11px; font-weight:800; letter-spacing:2px; text-transform:uppercase;
}
.store-name-tag {
  text-align:center;
  background:rgba(255,255,255,0.04);
  border:1px solid rgba(255,255,255,0.08);
  padding:20px 24px;
  width:100%;
}
.store-name-tag .logo-main { font-size:28px; margin-bottom:4px; color:var(--white); }
.store-name-tag .logo-sub { color:var(--accent); letter-spacing:6px; margin-bottom:10px; }
.store-name-tag p { font-size:12px; color:rgba(255,255,255,0.5); letter-spacing:1px; }

.store-pay-card {
  background:rgba(232,197,71,0.08);
  border:1px solid rgba(232,197,71,0.25);
  padding:24px 28px;
}
.spc-title { font-size:12px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--accent); margin-bottom:16px; }
.spc-methods { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px; }
.spc-tag {
  background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.12);
  padding:6px 14px; font-size:11px; font-weight:700; color:rgba(255,255,255,0.7);
  border-radius:2px;
}
.spc-highlight {
  background:var(--accent); color:var(--black);
  padding:14px 18px; font-size:12px; font-weight:800;
  text-align:center; letter-spacing:1px; line-height:1.5;
}
.spc-highlight i { margin-right:6px; }

.store-hours-card { background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); padding:24px 28px; }
.hour-row { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.05); font-size:13px; }
.hour-row:last-child { border-bottom:none; }
.hour-day { color:rgba(255,255,255,0.6); }
.hour-time { color:var(--white); font-weight:700; }

.store-social-card { background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); padding:24px 28px; }
.social-row {
  display:flex; align-items:center; gap:12px;
  padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.05);
  color:rgba(255,255,255,0.7); font-size:13px; transition:var(--transition);
  cursor:pointer;
}
.social-row:last-child { border-bottom:none; }
.social-row:hover { color:var(--accent); padding-left:4px; }
.social-row i { font-size:16px; color:var(--accent); width:20px; }
.social-handle { font-weight:700; }

/* ABOUT */
.about-section {
  background:var(--dark); color:var(--white);
  padding:100px 8%; display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center;
}
.about-label { font-size:10px; font-weight:700; letter-spacing:3px; text-transform:uppercase; color:var(--accent); margin-bottom:16px; }
.about-title { font-size:clamp(32px,4vw,52px); font-weight:900; line-height:1.05; letter-spacing:-1px; margin-bottom:24px; }
.about-text { color:rgba(255,255,255,0.6); font-size:15px; line-height:1.8; margin-bottom:32px; }
.about-features { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:36px; }
.feature-item { display:flex; align-items:flex-start; gap:12px; }
.feature-icon {
  width:36px; height:36px; background:rgba(232,197,71,0.12);
  border:1px solid rgba(232,197,71,0.2); border-radius:2px;
  display:flex; align-items:center; justify-content:center;
  color:var(--accent); font-size:15px; flex-shrink:0;
}
.feature-text { font-size:12px; color:rgba(255,255,255,0.65); line-height:1.5; }
.feature-text strong { color:var(--white); display:block; margin-bottom:2px; font-size:13px; }
.about-image { position:relative; height:500px; overflow:hidden; }
.about-image img { height:100%; object-fit:cover; filter:brightness(0.8) saturate(0.7); }
.about-image-badge {
  position:absolute; bottom:24px; left:24px;
  background:var(--accent); color:var(--black); padding:16px 20px;
}
.badge-num { font-size:36px; font-weight:900; line-height:1; }
.badge-txt { font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; }

/* REVIEWS */
.testimonials { background:var(--light); padding:80px 8%; }
.reviews-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(280px,1fr)); gap:20px; margin-top:48px; }
.review-card { background:var(--white); padding:28px; border-left:3px solid var(--accent); transition:var(--transition); }
.review-card:hover { box-shadow:var(--shadow); transform:translateY(-4px); }
.review-stars { color:var(--accent); font-size:12px; margin-bottom:14px; }
.review-text { font-size:14px; line-height:1.7; color:#444; margin-bottom:20px; font-style:italic; }
.reviewer { display:flex; align-items:center; gap:12px; }
.reviewer-avatar {
  width:40px; height:40px; border-radius:50%; background:var(--dark);
  display:flex; align-items:center; justify-content:center;
  font-size:16px; font-weight:800; color:var(--accent); flex-shrink:0;
}
.reviewer-name { font-size:13px; font-weight:700; }
.reviewer-loc { font-size:11px; color:var(--gray); margin-top:2px; }

/* NEWSLETTER */
.newsletter { background:var(--accent); padding:64px 8%; text-align:center; }
.newsletter h2 { font-size:clamp(24px,3vw,40px); font-weight:900; color:var(--black); letter-spacing:-1px; margin-bottom:12px; }
.newsletter p { font-size:14px; color:rgba(0,0,0,0.6); margin-bottom:32px; }
.newsletter-form { display:flex; max-width:480px; margin:0 auto; }
.newsletter-form input { flex:1; padding:16px 22px; border:2px solid var(--black); font-size:13px; font-family:inherit; outline:none; background:var(--white); }
.newsletter-form button { padding:16px 28px; background:var(--black); color:var(--white); border:2px solid var(--black); font-size:11px; font-weight:800; letter-spacing:2px; text-transform:uppercase; transition:var(--transition); white-space:nowrap; }
.newsletter-form button:hover { background:var(--dark); }

/* FOOTER */
footer { background:var(--black); color:var(--white); padding:64px 8% 24px; }
.footer-grid { display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:48px; padding-bottom:48px; border-bottom:1px solid rgba(255,255,255,0.06); }
.footer-brand p { font-size:13px; color:rgba(255,255,255,0.45); line-height:1.7; max-width:280px; margin-top:16px; }
.footer-socials { display:flex; gap:10px; margin-top:20px; }
.social-btn { width:36px; height:36px; border:1px solid rgba(255,255,255,0.15); background:none; color:rgba(255,255,255,0.5); display:flex; align-items:center; justify-content:center; font-size:14px; transition:var(--transition); border-radius:2px; }
.social-btn:hover { background:var(--accent); border-color:var(--accent); color:var(--black); }
.footer-col h4 { font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--white); margin-bottom:20px; }
.footer-col ul { list-style:none; display:flex; flex-direction:column; gap:10px; }
.footer-col ul a { font-size:13px; color:rgba(255,255,255,0.45); transition:var(--transition); }
.footer-col ul a:hover { color:var(--accent); padding-left:4px; }
.footer-bottom { padding-top:24px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; }
.footer-copy { font-size:12px; color:rgba(255,255,255,0.3); }
.footer-methods { display:flex; gap:8px; }
.pay-method { background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.1); padding:6px 12px; font-size:11px; font-weight:700; color:rgba(255,255,255,0.5); border-radius:3px; }

/* CART */
.cart-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.5); z-index:2000; opacity:0; pointer-events:none; transition:var(--transition); }
.cart-overlay.open { opacity:1; pointer-events:all; }
.cart-drawer { position:fixed; top:0; right:0; bottom:0; width:min(420px,100vw); background:var(--white); z-index:2001; transform:translateX(100%); transition:var(--transition); display:flex; flex-direction:column; box-shadow:-8px 0 40px rgba(0,0,0,0.15); }
.cart-drawer.open { transform:translateX(0); }
.cart-header { display:flex; align-items:center; justify-content:space-between; padding:24px 24px 20px; border-bottom:1px solid var(--light); }
.cart-header h3 { font-size:16px; font-weight:800; letter-spacing:1px; }
.cart-close { background:none; border:none; font-size:22px; color:var(--gray); padding:4px; line-height:1; transition:var(--transition); }
.cart-close:hover { color:var(--dark); transform:rotate(90deg); }
.cart-items { flex:1; overflow-y:auto; padding:16px 24px; }
.cart-empty { text-align:center; padding:60px 24px; color:var(--gray); }
.cart-empty i { font-size:48px; margin-bottom:16px; color:rgba(0,0,0,0.1); }
.cart-empty p { font-size:14px; }
.cart-item { display:grid; grid-template-columns:80px 1fr auto; gap:14px; padding:16px 0; border-bottom:1px solid var(--light); align-items:start; }
.cart-item-img { width:80px; height:80px; object-fit:cover; background:var(--light); }
.cart-item-name { font-size:13px; font-weight:700; margin-bottom:4px; }
.cart-item-detail { font-size:11px; color:var(--gray); margin-bottom:10px; }
.cart-item-qty { display:flex; align-items:center; border:1px solid rgba(0,0,0,0.12); width:fit-content; }
.qty-btn { width:28px; height:28px; background:none; border:none; font-size:16px; color:var(--dark); display:flex; align-items:center; justify-content:center; transition:var(--transition); }
.qty-btn:hover { background:var(--light); }
.qty-val { font-size:13px; font-weight:700; padding:0 10px; min-width:28px; text-align:center; }
.cart-item-price { font-size:15px; font-weight:800; }
.cart-footer { padding:20px 24px; border-top:1px solid var(--light); background:var(--white); }
.cart-subtotal { display:flex; justify-content:space-between; margin-bottom:6px; }
.cart-subtotal span { font-size:13px; color:var(--gray); }
.cart-total { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-top:12px; border-top:2px solid var(--dark); }
.cart-total span:first-child { font-size:13px; font-weight:700; }
.cart-total span:last-child { font-size:22px; font-weight:900; }
.btn-checkout { display:block; width:100%; background:var(--dark); color:var(--white); padding:16px; font-size:12px; font-weight:800; letter-spacing:2px; text-transform:uppercase; border:none; transition:var(--transition); margin-bottom:10px; }
.btn-checkout:hover { background:var(--accent); color:var(--black); }
.btn-continue { display:block; width:100%; background:none; border:2px solid rgba(0,0,0,0.12); color:var(--dark); padding:13px; font-size:11px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; transition:var(--transition); }
.btn-continue:hover { border-color:var(--dark); }

/* TOAST */
.toast { position:fixed; bottom:32px; left:50%; transform:translateX(-50%) translateY(100px); background:var(--dark); color:var(--white); padding:14px 24px; font-size:13px; font-weight:600; border-left:4px solid var(--accent); z-index:3000; transition:transform 0.4s cubic-bezier(.4,0,.2,1); white-space:nowrap; box-shadow:0 8px 32px rgba(0,0,0,0.2); }
.toast.show { transform:translateX(-50%) translateY(0); }

/* MOBILE MENU */
.mobile-menu { display:none; position:fixed; inset:0; background:var(--white); z-index:1500; flex-direction:column; padding:80px 8% 40px; }
.mobile-menu.open { display:flex; }
.mobile-menu a { font-size:28px; font-weight:800; letter-spacing:-1px; text-transform:uppercase; padding:14px 0; border-bottom:1px solid var(--light); transition:var(--transition); }
.mobile-menu a:hover { color:var(--accent); padding-left:8px; }
.mobile-menu-close { position:absolute; top:24px; right:8%; background:none; border:none; font-size:26px; color:var(--dark); padding:8px; }

/* WHATSAPP FLOAT */
.wa-float {
  position:fixed; bottom:28px; right:28px; z-index:900;
  width:56px; height:56px; border-radius:50%;
  background:#25d366; display:flex; align-items:center; justify-content:center;
  font-size:26px; color:var(--white); box-shadow:0 4px 20px rgba(37,211,102,0.4);
  transition:var(--transition); cursor:pointer;
  text-decoration:none;
}
.wa-float:hover { transform:scale(1.1) rotate(-8deg); box-shadow:0 8px 32px rgba(37,211,102,0.5); }

/* MAPAS */
.maps-section { background:#0d0d0d; padding:80px 8%; }
.maps-grid { display:grid; grid-template-columns:1fr 1fr; gap:28px; margin-top:48px; }
.map-card { background:#1a1a1a; border:1px solid rgba(255,255,255,0.07); overflow:hidden; transition:var(--transition); }
.map-card:hover { border-color:rgba(232,197,71,0.3); box-shadow:0 12px 40px rgba(0,0,0,0.4); }
.map-card iframe { width:100%; height:280px; border:none; display:block; filter:grayscale(20%); }
.map-card-info { padding:20px 24px; }
.map-card-title { font-size:14px; font-weight:800; color:var(--white); margin-bottom:6px; letter-spacing:0.5px; }
.map-card-addr { font-size:12px; color:rgba(255,255,255,0.5); margin-bottom:14px; line-height:1.5; }
.map-card-actions { display:flex; gap:10px; flex-wrap:wrap; }
.map-btn {
  display:inline-flex; align-items:center; gap:7px;
  padding:9px 16px; font-size:11px; font-weight:700;
  letter-spacing:1px; text-transform:uppercase;
  border:none; cursor:pointer; transition:var(--transition);
  text-decoration:none;
}
.map-btn-primary { background:var(--accent); color:var(--black); }
.map-btn-primary:hover { background:var(--white); }
.map-btn-wa { background:#25d366; color:var(--white); }
.map-btn-wa:hover { background:#1da851; }
@media(max-width:768px){ .maps-grid { grid-template-columns:1fr; } }

/* RESPONSIVE */
@media(max-width:1100px){
  .store-inner { grid-template-columns:1fr 1fr; }
  .store-col:last-child { grid-column:span 2; display:grid; grid-template-columns:1fr 1fr; gap:24px; }
}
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
  .newsletter-form input, .newsletter-form button { width:100%; }
  .footer-grid { grid-template-columns:1fr; gap:32px; }
  .footer-bottom { flex-direction:column; text-align:center; }
  .categories { grid-template-columns:1fr; }
  .cat-card:first-child { grid-column:auto; height:300px; }
  .stats-band { grid-template-columns:1fr 1fr; }
  .about-section { padding:60px 5%; }
  .store-section { padding:60px 5%; }
  .store-inner { grid-template-columns:1fr; }
  .store-col:last-child { grid-column:auto; grid-template-columns:1fr; }
  .credito-band { gap:20px; }
}
@media(max-width:480px){
  .products { grid-template-columns:1fr 1fr; gap:12px; }
  .product-image-wrap { height:200px; }
  .hero-buttons { flex-direction:column; }
  .reviews-grid { grid-template-columns:1fr; }
  .section-header { flex-direction:column; align-items:flex-start; }
}
</style>
</head>
<body>

<!-- ANNOUNCEMENT -->
<div class="announcement">
  <i class="fas fa-star"></i>&nbsp; CRÉDITO SOLO CON DNI &nbsp;·&nbsp; <i class="fas fa-truck"></i>&nbsp; ENVÍOS A TODO MISIONES &nbsp;·&nbsp; <i class="fas fa-tag"></i>&nbsp; AHORA MISIONES – CUOTAS SIN INTERÉS
</div>

<!-- HEADER -->
<header id="header">
  <div class="logo">
    <span class="logo-main">ROCA</span>
    <span class="logo-sub">Calzados · Posadas</span>
  </div>
  <nav>
    <a href="#inicio">Inicio</a>
    <a href="#tienda">Tienda</a>
    <a href="#categorias">Categorías</a>
    <a href="#local">Nuestro Local</a>
    <a href="#mapa">Ubicación</a>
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

<!-- MOBILE MENU -->
<div class="mobile-menu" id="mobileMenu">
  <button class="mobile-menu-close" id="mobileClose"><i class="fas fa-times"></i></button>
  <a href="#inicio" onclick="closeMobileMenu()">Inicio</a>
  <a href="#tienda" onclick="closeMobileMenu()">Tienda</a>
  <a href="#categorias" onclick="closeMobileMenu()">Categorías</a>
  <a href="#local" onclick="closeMobileMenu()">Nuestro Local</a>
  <a href="#mapa" onclick="closeMobileMenu()">Ubicación</a>
  <a href="#nosotros" onclick="closeMobileMenu()">Nosotros</a>
  <a href="#contacto" onclick="closeMobileMenu()">Contacto</a>
</div>

<!-- HERO -->
<section class="hero" id="inicio">
  <div class="hero-bg"></div>
  <div class="hero-content">
    <span class="hero-badge">Zapatería Tradicional · Posadas, Misiones</span>
    <h1>Pisá<span>Diferente.</span></h1>
    <p>Calzado para toda la familia en el corazón del microcentro de Posadas. Hombre, mujer y niños — comodidad, moda y calidad desde siempre.</p>
    <div class="hero-buttons">
      <button class="btn-primary" onclick="scrollToSection('tienda')">Ver Colección</button>
      <button class="btn-secondary" onclick="scrollToSection('local')">Encontranos</button>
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
    <div class="stat-label">Familias Posadeñas</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">200+</div>
    <div class="stat-label">Modelos en Stock</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">2</div>
    <div class="stat-label">Sucursales Centro</div>
  </div>
  <div class="stat-item">
    <div class="stat-num">100%</div>
    <div class="stat-label">Crédito con DNI</div>
  </div>
</div>

<!-- CREDITO BAND -->
<div class="credito-band">
  <div class="cred-item">
    <i class="fas fa-id-card"></i>
    <div class="cred-text">Crédito Solo con DNI<span>Sin tarjeta ni requisitos</span></div>
  </div>
  <div class="cred-item">
    <i class="fas fa-calendar-alt"></i>
    <div class="cred-text">Cuotas Sin Interés<span>Programa Ahora Misiones</span></div>
  </div>
  <div class="cred-item">
    <i class="fas fa-money-bill-wave"></i>
    <div class="cred-text">Todas las Tarjetas<span>Débito y crédito</span></div>
  </div>
  <div class="cred-item">
    <i class="fas fa-box"></i>
    <div class="cred-text">Envíos a Domicilio<span>A todo Misiones</span></div>
  </div>
</div>

<!-- TIENDA -->
<section class="section" id="tienda">
  <div class="section-header">
    <div>
      <p class="section-label">Nuevos Ingresos · Temporada 2026</p>
      <h2 class="section-title">Nuestra Colección</h2>
    </div>
    <a href="https://www.instagram.com/calzados.roca" target="_blank" rel="noopener noreferrer" class="section-link">Ver más en Instagram <i class="fas fa-arrow-right"></i></a>
  </div>
  <div class="filter-tabs" id="filterTabs">
    <button class="filter-tab active" data-filter="todos">Todos</button>
    <button class="filter-tab" data-filter="mujer">Mujer</button>
    <button class="filter-tab" data-filter="hombre">Hombre</button>
    <button class="filter-tab" data-filter="ninos">Niños</button>
    <button class="filter-tab" data-filter="unisex">Unisex</button>
    <button class="filter-tab" data-filter="oferta">Ofertas</button>
  </div>
  <div class="products" id="productGrid"></div>
</section>

<!-- PROMO -->
<div class="promo-banner">
  <div class="promo-text">
    <p class="promo-label">Crédito Exclusivo ROCA</p>
    <h2 class="promo-title">Llevate hoy,<br>pagá después.</h2>
    <p class="promo-subtitle">Crédito personal solo con DNI. Primera cuota diferida. Sin muchos requisitos.</p>
    <button class="btn-accent" onclick="scrollToSection('local')">
      Consultanos <i class="fas fa-arrow-right"></i>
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
      <p class="section-label">Calzado para Toda la Familia</p>
      <h2 class="section-title">Categorías</h2>
    </div>
  </div>
  <div class="categories">
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&q=80" alt="Mujer">
      <div class="cat-overlay">
        <span class="cat-name">Mujer</span>
        <span class="cat-count">Sandalias · Botas · Formales · Casuales</span>
        <a href="#tienda" class="cat-link" onclick="filterProducts('mujer')">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80" alt="Hombre">
      <div class="cat-overlay">
        <span class="cat-name">Hombre</span>
        <span class="cat-count">Texanas · Formales · Zapatillas · Botas</span>
        <a href="#tienda" class="cat-link" onclick="filterProducts('hombre')">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80" alt="Zapatillas">
      <div class="cat-overlay">
        <span class="cat-name">Zapatillas</span>
        <span class="cat-count">Deportivas · Urbanas · Runner</span>
        <a href="#tienda" class="cat-link" onclick="filterProducts('unisex')">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
    <div class="cat-card">
      <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80" alt="Escolares">
      <div class="cat-overlay">
        <span class="cat-name">Escolares</span>
        <span class="cat-count">Giller Minas 100% Cuero · Niños</span>
        <a href="#tienda" class="cat-link" onclick="filterProducts('ninos')">Ver colección <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
  </div>
</section>

<!-- TIENDA FISICA -->
<section class="store-section" id="local">
  <div class="section-header" style="margin-bottom:48px">
    <div>
      <p class="section-label" style="color:var(--accent)">Visitanos en el Centro</p>
      <h2 class="section-title" style="color:var(--white)">Nuestros Locales</h2>
    </div>
  </div>

  <div class="store-inner">

    <!-- COLUMNA IZQUIERDA: SUCURSALES -->
    <div class="store-col">
      <div class="store-info-card">
        <div class="sic-icon"><i class="fas fa-map-marker-alt"></i></div>
        <div class="sic-title">Sucursal Bolívar</div>
        <div class="sic-line"><i class="fas fa-location-arrow"></i> Bolívar 1931, Posadas</div>
        <div class="sic-line"><i class="fas fa-map"></i> Misiones, CP 3300</div>
        <div class="sic-line"><i class="fas fa-store"></i> Local principal — Microcentro</div>
        <div class="sic-line">
          <i class="fab fa-whatsapp"></i>
          <a href="https://wa.me/543765110013?text=Hola!+Consulta+desde+el+sitio+web" target="_blank" rel="noopener noreferrer">+54 376 511-0013</a>
        </div>
      </div>

      <div class="store-info-card">
        <div class="sic-icon"><i class="fas fa-map-marker-alt"></i></div>
        <div class="sic-title">Sucursal Córdoba</div>
        <div class="sic-line"><i class="fas fa-location-arrow"></i> Córdoba 2032 (casi San Lorenzo)</div>
        <div class="sic-line"><i class="fas fa-map"></i> Posadas, Misiones</div>
        <div class="sic-line"><i class="fas fa-store"></i> Esquina emblemática del centro</div>
        <div class="sic-line">
          <i class="fab fa-whatsapp"></i>
          <a href="https://wa.me/543765110013?text=Hola!+Consulta+desde+el+sitio+web" target="_blank" rel="noopener noreferrer">+54 376 511-0013</a>
        </div>
      </div>

      <div class="store-info-card">
        <div class="sic-icon"><i class="fas fa-truck"></i></div>
        <div class="sic-title">Envíos y Retiros</div>
        <div class="sic-line"><i class="fas fa-check"></i> Envío a domicilio (con cargo)</div>
        <div class="sic-line"><i class="fas fa-check"></i> Retiro en cualquier sucursal</div>
        <div class="sic-line"><i class="fas fa-check"></i> Consultar disponibilidad por WhatsApp</div>
        <div class="sic-line"><i class="fas fa-check"></i> Envíos a todo Misiones y Argentina</div>
      </div>
    </div>

    <!-- COLUMNA CENTRAL: IMAGEN TIENDA -->
    <div class="store-center">
      <div class="store-img-wrap">
        <span class="store-img-badge"><i class="fas fa-store" style="margin-right:6px"></i>Tienda Física</span>
        <img
          src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80"
          alt="ROCA Calzados – Posadas, Misiones"
        >
      </div>
      <div class="store-name-tag">
        <div class="logo-main">ROCA</div>
        <div class="logo-sub">Calzados</div>
        <p>Zapatería Tradicional · Posadas, Misiones<br>Microcentro — Desde hace años pisando fuerte</p>
      </div>
    </div>

    <!-- COLUMNA DERECHA: INFO EXTRA -->
    <div class="store-col">
      <div class="store-pay-card">
        <div class="spc-title"><i class="fas fa-credit-card" style="margin-right:8px"></i>Formas de Pago</div>
        <div class="spc-methods">
          <span class="spc-tag">Efectivo</span>
          <span class="spc-tag">VISA</span>
          <span class="spc-tag">Mastercard</span>
          <span class="spc-tag">AMEX</span>
          <span class="spc-tag">Débito</span>
          <span class="spc-tag">Mercado Pago</span>
          <span class="spc-tag">Ahora Misiones</span>
        </div>
        <div class="spc-highlight">
          <i class="fas fa-id-card"></i> CRÉDITO PERSONAL SOLO CON DNI<br>
          <span style="font-size:11px;font-weight:600">Sin tarjeta · En cuotas · Primera cuota diferida</span>
        </div>
      </div>

      <div class="store-hours-card">
        <div class="sic-title"><i class="fas fa-clock" style="margin-right:8px"></i>Horario de Atención</div>
        <div class="hour-row"><span class="hour-day">Lunes a Viernes</span><span class="hour-time">8:30 – 12:30 / 16:00 – 20:00</span></div>
        <div class="hour-row"><span class="hour-day">Sábados</span><span class="hour-time">8:30 – 13:00</span></div>
        <div class="hour-row"><span class="hour-day">Domingos</span><span class="hour-time">Cerrado</span></div>
        <div class="hour-row" style="margin-top:8px">
          <span class="hour-day" style="color:var(--accent)">WhatsApp</span>
          <span class="hour-time" style="color:var(--accent)">Siempre activo</span>
        </div>
      </div>

      <div class="store-social-card">
        <div class="sic-title"><i class="fas fa-share-alt" style="margin-right:8px"></i>Redes Sociales</div>
        <a href="https://www.instagram.com/calzados.roca" target="_blank" rel="noopener noreferrer" class="social-row">
          <i class="fab fa-instagram"></i>
          <div><div class="social-handle">@calzados.roca</div><div style="font-size:11px;opacity:0.5">Instagram Principal</div></div>
        </a>
        <a href="https://www.instagram.com/rocacalzadosposadas" target="_blank" rel="noopener noreferrer" class="social-row">
          <i class="fab fa-instagram"></i>
          <div><div class="social-handle">@rocacalzadosposadas</div><div style="font-size:11px;opacity:0.5">Instagram Alternativo</div></div>
        </a>
        <a href="https://www.facebook.com/calzados.roca.posadas" target="_blank" rel="noopener noreferrer" class="social-row">
          <i class="fab fa-facebook-f"></i>
          <div><div class="social-handle">calzados.roca.posadas</div><div style="font-size:11px;opacity:0.5">Facebook · +2200 likes</div></div>
        </a>
        <a href="https://wa.me/543765110013?text=Hola+ROCA+Calzados!+Los+contacto+desde+el+sitio+web" target="_blank" rel="noopener noreferrer" class="social-row">
          <i class="fab fa-whatsapp"></i>
          <div><div class="social-handle">+54 376 511-0013</div><div style="font-size:11px;opacity:0.5">WhatsApp Directo</div></div>
        </a>
      </div>
    </div>

  </div>
</section>

<!-- ABOUT -->
<section class="about-section" id="nosotros">
  <div>
    <p class="about-label">Nuestra Historia</p>
    <h2 class="about-title">Zapatería emblemática<br>de Posadas</h2>
    <p class="about-text">ROCA Calzados es una zapatería tradicional ubicada en el microcentro de Posadas, Misiones. Especializados en calzado para toda la familia: zapatos formales, deportivos, casuales, botas texanas, sandalias, zapatillas y escolares como los Giller Minas 100% cuero. Nos mantenemos firmes con descuentos, créditos accesibles y programas provinciales como Ahora Misiones.</p>
    <div class="about-features">
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-users"></i></div>
        <div class="feature-text"><strong>Toda la Familia</strong>Hombre, mujer, niños y bebés. Un solo lugar para todos.</div>
      </div>
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-id-card"></i></div>
        <div class="feature-text"><strong>Crédito con DNI</strong>Sin tarjeta. En cuotas. Accesible para todos.</div>
      </div>
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-map-marker-alt"></i></div>
        <div class="feature-text"><strong>Centro de Posadas</strong>Bolívar 1931 y Córdoba 2032. Fácil de encontrar.</div>
      </div>
      <div class="feature-item">
        <div class="feature-icon"><i class="fas fa-tags"></i></div>
        <div class="feature-text"><strong>Ofertas Temporada</strong>Verano, invierno, escolares, Día de la Madre y más.</div>
      </div>
    </div>
    <a href="https://wa.me/543765110013?text=Hola+ROCA+Calzados!+Quiero+más+información" target="_blank" rel="noopener noreferrer">
      <button class="btn-primary" style="background:var(--accent);border-color:var(--accent);color:var(--black)">
        <i class="fab fa-whatsapp" style="margin-right:8px"></i>Escribinos por WhatsApp
      </button>
    </a>
  </div>
  <div class="about-image">
    <img src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80" alt="ROCA Calzados Posadas">
    <div class="about-image-badge">
      <div class="badge-num">POS</div>
      <div class="badge-txt">Misiones<br>Argentina</div>
    </div>
  </div>
</section>

<!-- REVIEWS -->
<section class="testimonials">
  <div class="section-header">
    <div>
      <p class="section-label">Lo que dicen en Posadas</p>
      <h2 class="section-title">Reseñas Reales</h2>
    </div>
  </div>
  <div class="reviews-grid">
    <div class="review-card">
      <div class="review-stars">★★★★★</div>
      <p class="review-text">"Compré los escolares Giller Minas para mis hijos y son increíbles. 100% cuero real, duraron todo el año sin problema. Vuelvo siempre a ROCA."</p>
      <div class="reviewer">
        <div class="reviewer-avatar">M</div>
        <div><div class="reviewer-name">María G.</div><div class="reviewer-loc">Posadas, Misiones</div></div>
      </div>
    </div>
    <div class="review-card">
      <div class="review-stars">★★★★★</div>
      <p class="review-text">"El crédito solo con DNI es un golazo total. Me llevé unas texanas y las cuotas son re accesibles. Gracias ROCA por siempre bancarnos."</p>
      <div class="reviewer">
        <div class="reviewer-avatar">R</div>
        <div><div class="reviewer-name">Ricardo M.</div><div class="reviewer-loc">Posadas, Misiones</div></div>
      </div>
    </div>
    <div class="review-card">
      <div class="review-stars">★★★★★</div>
      <p class="review-text">"Fui a la sucursal de Córdoba casi San Lorenzo y me atendieron re bien. Encontré sandalias de verano hermosas con Ahora Misiones. 10 puntos."</p>
      <div class="reviewer">
        <div class="reviewer-avatar">L</div>
        <div><div class="reviewer-name">Laura P.</div><div class="reviewer-loc">Posadas, Misiones</div></div>
      </div>
    </div>
  </div>
</section>

<!-- NEWSLETTER -->
<div class="newsletter" id="contacto">
  <h2>Suscribite y enterate primero</h2>
  <p>Nuevos ingresos, ofertas de temporada, escolares, Día de la Madre y más — todo antes que nadie.</p>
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
        <span class="logo-sub">Calzados · Posadas</span>
      </div>
      <p>Zapatería tradicional en el microcentro de Posadas, Misiones. Calzado para toda la familia con crédito accesible y calidad garantizada.</p>
      <div class="footer-socials">
        <a href="https://www.instagram.com/calzados.roca" target="_blank" rel="noopener noreferrer" class="social-btn" title="Instagram"><i class="fab fa-instagram"></i></a>
        <a href="https://www.facebook.com/calzados.roca.posadas" target="_blank" rel="noopener noreferrer" class="social-btn" title="Facebook"><i class="fab fa-facebook-f"></i></a>
        <a href="https://wa.me/543765110013?text=Hola+ROCA+Calzados!" target="_blank" rel="noopener noreferrer" class="social-btn" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
        <a href="https://www.instagram.com/rocacalzadosposadas" target="_blank" rel="noopener noreferrer" class="social-btn" title="Instagram Alt"><i class="fab fa-instagram"></i></a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Tienda</h4>
      <ul>
        <li><a href="#">Novedades</a></li>
        <li><a href="#">Zapatillas</a></li>
        <li><a href="#">Sandalias</a></li>
        <li><a href="#">Botas & Texanas</a></li>
        <li><a href="#">Escolares Giller</a></li>
        <li><a href="#">Ofertas</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Ayuda</h4>
      <ul>
        <li><a href="#">Crédito con DNI</a></li>
        <li><a href="#">Ahora Misiones</a></li>
        <li><a href="#">Envíos</a></li>
        <li><a href="#">Cambios y Devoluciones</a></li>
        <li><a href="#">Guía de Talles</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contacto</h4>
      <ul>
        <li><a href="https://wa.me/543765110013?text=Hola+ROCA+Calzados!" target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp" style="margin-right:8px;color:var(--accent)"></i>376 511-0013</a></li>
        <li><a href="https://maps.google.com/?q=Bolívar+1931+Posadas" target="_blank"><i class="fas fa-map-marker-alt" style="margin-right:8px;color:var(--accent)"></i>Bolívar 1931, Posadas</a></li>
        <li><a href="https://maps.google.com/?q=Córdoba+2032+Posadas" target="_blank"><i class="fas fa-map-marker-alt" style="margin-right:8px;color:var(--accent)"></i>Córdoba 2032, Posadas</a></li>
        <li><a href="#"><i class="fas fa-clock" style="margin-right:8px;color:var(--accent)"></i>Lun–Vie 8:30–20:00</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p class="footer-copy">© 2026 ROCA Calzados – Posadas, Misiones, Argentina. Todos los derechos reservados.</p>
    <div class="footer-methods">
      <span class="pay-method">VISA</span>
      <span class="pay-method">MC</span>
      <span class="pay-method">AMEX</span>
      <span class="pay-method">MP</span>
      <span class="pay-method">DNI</span>
    </div>
  </div>
</footer>

<!-- CART -->
<div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>
<div class="cart-drawer" id="cartDrawer">
  <div class="cart-header">
    <h3>Mi Carrito (<span id="cartItemCount">0</span>)</h3>
    <button class="cart-close" onclick="closeCart()">×</button>
  </div>
  <div class="cart-items" id="cartItems"></div>
  <div class="cart-footer" id="cartFooter" style="display:none">
    <div class="cart-subtotal"><span>Subtotal</span><span id="cartSubtotal">$0</span></div>
    <div class="cart-subtotal"><span>Envío</span><span style="color:#27ae60;font-weight:700">Consultar</span></div>
    <div class="cart-total">
      <span>TOTAL</span><span id="cartTotalAmount">$0</span>
    </div>
    <button class="btn-checkout" onclick="checkoutWA()">
      <i class="fab fa-whatsapp" style="margin-right:8px"></i>Consultar por WhatsApp
    </button>
    <button class="btn-continue" onclick="closeCart()">Seguir Comprando</button>
  </div>
</div>

<!-- TOAST -->
<div class="toast" id="toast"></div>

<!-- MAPAS -->
<section class="maps-section" id="mapa">
  <div class="section-header" style="margin-bottom:0">
    <div>
      <p class="section-label" style="color:var(--accent)">Dónde Encontrarnos</p>
      <h2 class="section-title" style="color:var(--white)">Nuestras Sucursales</h2>
    </div>
  </div>
  <div class="maps-grid">

    <!-- BOLIVAR 1931 -->
    <div class="map-card">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.4!2d-55.8966!3d-27.3669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9457bd8e9c9a9a9b%3A0x0!2sBolivar%201931%2C%20Posadas%2C%20Misiones!5e0!3m2!1ses!2sar!4v1700000000000"
        allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        title="ROCA Calzados – Bolívar 1931, Posadas">
      </iframe>
      <div class="map-card-info">
        <div class="map-card-title"><i class="fas fa-map-marker-alt" style="color:var(--accent);margin-right:8px"></i>Sucursal Bolívar</div>
        <div class="map-card-addr">Bolívar 1931 · Posadas, Misiones CP 3300<br>Microcentro — Local Principal</div>
        <div class="map-card-actions">
          <a href="https://maps.google.com/?q=Bolivar+1931+Posadas+Misiones+Argentina" target="_blank" class="map-btn map-btn-primary">
            <i class="fas fa-directions"></i> Cómo llegar
          </a>
          <a href="https://wa.me/543765110013?text=Hola!+Quiero+información+del+local+de+Bolívar+1931" target="_blank" class="map-btn map-btn-wa">
            <i class="fab fa-whatsapp"></i> Escribinos
          </a>
        </div>
      </div>
    </div>

    <!-- CORDOBA 2032 -->
    <div class="map-card">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.3!2d-55.8941!3d-27.3671!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9457bd8e9c9a9a9c%3A0x0!2sCórdoba+2032%2C+Posadas%2C+Misiones!5e0!3m2!1ses!2sar!4v1700000000001"
        allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        title="ROCA Calzados – Córdoba 2032, Posadas">
      </iframe>
      <div class="map-card-info">
        <div class="map-card-title"><i class="fas fa-map-marker-alt" style="color:var(--accent);margin-right:8px"></i>Sucursal Córdoba</div>
        <div class="map-card-addr">Córdoba 2032 (casi San Lorenzo) · Posadas, Misiones<br>Esquina emblemática del microcentro</div>
        <div class="map-card-actions">
          <a href="https://maps.google.com/?q=Cordoba+2032+San+Lorenzo+Posadas+Misiones+Argentina" target="_blank" class="map-btn map-btn-primary">
            <i class="fas fa-directions"></i> Cómo llegar
          </a>
          <a href="https://wa.me/543765110013?text=Hola!+Quiero+información+del+local+de+Córdoba+2032" target="_blank" class="map-btn map-btn-wa">
            <i class="fab fa-whatsapp"></i> Escribinos
          </a>
        </div>
      </div>
    </div>

  </div>
</section>

<!-- WHATSAPP FLOAT -->
<a href="https://wa.me/543765110013?text=Hola+ROCA+Calzados!+Quiero+consultar+sobre+sus+productos" target="_blank" class="wa-float" title="Consultanos por WhatsApp">
  <i class="fab fa-whatsapp"></i>
</a>

<script>
const PRODUCTS = [
  { id:1, name:'Sandalia Plataforma Verano', brand:'ROCA', price:39990, originalPrice:null, tag:'new', category:'mujer',
    img:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80', sizes:['36','37','38','39','40'] },
  { id:2, name:'Zapatilla Urbana Pro', brand:'ROCA', price:54990, originalPrice:74990, tag:'sale', category:'unisex',
    img:'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80', sizes:['38','39','40','41','42','43'] },
  { id:3, name:'Sandalia Casual Mujer', brand:'ROCA', price:32990, originalPrice:null, tag:'hot', category:'mujer',
    img:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80', sizes:['35','36','37','38','39'] },
  { id:4, name:'Bota Texana Cuero', brand:'ROCA', price:89990, originalPrice:119990, tag:'sale', category:'hombre',
    img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', sizes:['39','40','41','42','43','44'] },
  { id:5, name:'Zapato Formal Hombre', brand:'ROCA', price:67990, originalPrice:null, tag:'new', category:'hombre',
    img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80', sizes:['39','40','41','42','43'] },
  { id:6, name:'Escolar Giller Minas Cuero', brand:'Giller', price:44990, originalPrice:54990, tag:'hot', category:'ninos',
    img:'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=80', sizes:['28','30','32','34','36','38'] },
  { id:7, name:'Runner Sport X1', brand:'ROCA', price:69990, originalPrice:null, tag:'hot', category:'unisex',
    img:'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80', sizes:['38','39','40','41','42'] },
  { id:8, name:'Mocasín Premium Cuero', brand:'ROCA', price:59990, originalPrice:74990, tag:'sale', category:'hombre',
    img:'https://images.unsplash.com/photo-1600267165805-7b84a60c4f45?w=600&q=80', sizes:['39','40','41','42','43'] }
];

let cart = [];

function fmt(n){ return '$' + n.toLocaleString('es-AR'); }

function renderProducts(filter){
  const grid = document.getElementById('productGrid');
  const filtered = filter==='todos' ? PRODUCTS :
    filter==='oferta' ? PRODUCTS.filter(p=>p.tag==='sale') :
    PRODUCTS.filter(p=>p.category===filter);
  if(!filtered.length){
    grid.innerHTML='<p style="color:var(--gray);grid-column:1/-1;text-align:center;padding:40px 0">No hay productos en esta categoría.</p>';
    return;
  }
  grid.innerHTML = filtered.map(p => {
    const tagClass = p.tag==='new'?'tag-new':p.tag==='sale'?'tag-sale':'tag-hot';
    const tagText = p.tag==='new'?'Nuevo':p.tag==='sale'?'Oferta':'Hot';
    const discount = p.originalPrice ? Math.round((1-p.price/p.originalPrice)*100) : null;
    return \`<div class="product-card" data-id="\${p.id}">
      <div class="product-image-wrap">
        <img src="\${p.img}" alt="\${p.name}" loading="lazy">
        <span class="product-tag \${tagClass}">\${tagText}</span>
        <div class="product-actions">
          <button class="action-btn" title="Me gusta" onclick="event.stopPropagation();likeProduct(\${p.id})"><i class="far fa-heart"></i></button>
          <button class="action-btn" title="WhatsApp" onclick="event.stopPropagation();consultaWA('\${p.name}')"><i class="fab fa-whatsapp"></i></button>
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
          \${p.originalPrice?\`<span class="price-original">\${fmt(p.originalPrice)}</span><span class="price-badge">-\${discount}%</span>\`:''}
        </div>
        <div class="product-sizes">
          \${p.sizes.slice(0,4).map(s=>\`<span class="size-pill">\${s}</span>\`).join('')}
          \${p.sizes.length>4?'<span class="size-pill">+'+( p.sizes.length-4)+'</span>':''}
        </div>
      </div>
    </div>\`;
  }).join('');
}

function filterProducts(filter){
  document.querySelectorAll('.filter-tab').forEach(t=>t.classList.toggle('active',t.dataset.filter===filter));
  renderProducts(filter);
  document.getElementById('tienda').scrollIntoView({behavior:'smooth'});
}
document.getElementById('filterTabs').addEventListener('click', e=>{
  const tab = e.target.closest('.filter-tab');
  if(tab) filterProducts(tab.dataset.filter);
});

function addToCart(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const ex = cart.find(i=>i.id===id);
  if(ex) ex.qty++; else cart.push({...p,qty:1});
  updateCart();
  showToast(\`\${p.name} agregado al carrito 🛒\`);
}
function removeFromCart(id){ cart=cart.filter(i=>i.id!==id); updateCart(); renderCartItems(); }
function changeQty(id,delta){
  const item=cart.find(i=>i.id===id);
  if(!item) return;
  item.qty+=delta;
  if(item.qty<=0) removeFromCart(id); else { updateCart(); renderCartItems(); }
}
function updateCart(){
  const total=cart.reduce((a,b)=>a+b.qty,0);
  document.getElementById('cartCount').textContent=total;
  document.getElementById('cartItemCount').textContent=total;
}
function renderCartItems(){
  const c=document.getElementById('cartItems');
  const f=document.getElementById('cartFooter');
  if(!cart.length){
    c.innerHTML='<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Tu carrito está vacío.</p></div>';
    f.style.display='none'; return;
  }
  f.style.display='block';
  c.innerHTML=cart.map(item=>\`<div class="cart-item">
    <img class="cart-item-img" src="\${item.img}" alt="\${item.name}">
    <div>
      <div class="cart-item-name">\${item.name}</div>
      <div class="cart-item-detail">Talle: — · Consultá disponibilidad</div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="changeQty(\${item.id},-1)">−</button>
        <span class="qty-val">\${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(\${item.id},1)">+</button>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
      <button class="icon-btn" onclick="removeFromCart(\${item.id})" style="font-size:14px;padding:4px;color:var(--gray)"><i class="fas fa-times"></i></button>
      <span class="cart-item-price">\${fmt(item.price*item.qty)}</span>
    </div>
  </div>\`).join('');
  const sub=cart.reduce((a,b)=>a+b.price*b.qty,0);
  document.getElementById('cartSubtotal').textContent=fmt(sub);
  document.getElementById('cartTotalAmount').textContent=fmt(sub);
}
function openCart(){ renderCartItems(); document.getElementById('cartOverlay').classList.add('open'); document.getElementById('cartDrawer').classList.add('open'); document.body.style.overflow='hidden'; }
function closeCart(){ document.getElementById('cartOverlay').classList.remove('open'); document.getElementById('cartDrawer').classList.remove('open'); document.body.style.overflow=''; }
document.getElementById('cartBtn').addEventListener('click',openCart);

function checkoutWA(){
  if(!cart.length) return;
  const items = cart.map(i=>\`• \${i.name} x\${i.qty} = \${fmt(i.price*i.qty)}\`).join('%0A');
  const total = cart.reduce((a,b)=>a+b.price*b.qty,0);
  const msgText = 'Hola ROCA Calzados! Quiero consultar por estos productos:\n' + cart.map(i => '• ' + i.name + ' x' + i.qty + ' = ' + fmt(i.price*i.qty)).join('\n') + '\n\nTotal estimado: ' + fmt(cart.reduce((a,b)=>a+b.price*b.qty,0)) + '\n\nConsulto por disponibilidad de talles y formas de pago. ¡Gracias!';
  window.open('https://wa.me/543765110013?text=' + encodeURIComponent(msgText), '_blank');
}
function consultaWA(nombre){
  const msg = encodeURIComponent('Hola ROCA Calzados! Me interesa el producto: ' + nombre + '. ¿Tienen disponibilidad y precio actualizado?');
  window.open('https://wa.me/543765110013?text=' + msg, '_blank');
}
function likeProduct(){ showToast('¡Agregado a favoritos ❤️'); }

let toastTimer;
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),3000);
}
function handleNewsletter(e){
  e.preventDefault(); showToast('¡Suscripción exitosa! Vas a recibir nuestras ofertas 🎉'); e.target.reset();
}
window.addEventListener('scroll',()=>{ document.getElementById('header').classList.toggle('scrolled',window.scrollY>40); });
document.getElementById('hamburgerBtn').addEventListener('click',()=>{ document.getElementById('mobileMenu').classList.add('open'); document.body.style.overflow='hidden'; });
document.getElementById('mobileClose').addEventListener('click',closeMobileMenu);
function closeMobileMenu(){ document.getElementById('mobileMenu').classList.remove('open'); document.body.style.overflow=''; }
function scrollToSection(id){ document.getElementById(id).scrollIntoView({behavior:'smooth'}); }
renderProducts('todos');
</script>
</body>
</html>`)
})

app.get('/api/products', (c) => {
  return c.json({
    store: 'ROCA Calzados',
    location: 'Posadas, Misiones, Argentina',
    branches: ['Bolívar 1931', 'Córdoba 2032 (casi San Lorenzo)'],
    whatsapp: '+54 376 511-0013',
    instagram: '@calzados.roca',
    products: [
      { id:1, name:'Sandalia Plataforma Verano', price:39990, category:'mujer' },
      { id:2, name:'Zapatilla Urbana Pro', price:54990, category:'unisex' },
      { id:3, name:'Bota Texana Cuero', price:89990, category:'hombre' },
      { id:4, name:'Escolar Giller Minas Cuero', price:44990, category:'ninos' },
    ]
  })
})

export default app
