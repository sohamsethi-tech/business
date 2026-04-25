import { useState, useEffect, useRef, useCallback } from "react";

// ── 5 COLOUR THEMES ─────────────────────────────────────────────
const THEMES = [
  {
    id: "steel-blue", name: "Steel Blue", label: "Combo 01", desc: "Clean & trustworthy",
    bg: "#F8FAFC", bg2: "#FFFFFF", bg3: "#EFF6FF", accent: "#2563EB", accentHover: "#1D4ED8",
    accentGlow: "rgba(37,99,235,0.18)", text: "#1E293B", textSub: "#475569", textMuted: "#94A3B8",
    border: "#E2E8F0", borderAccent: "#BFDBFE", navBg: "rgba(248,250,252,0.92)",
    cardBg: "#FFFFFF", cardBorder: "#E2E8F0", badgeBg: "rgba(37,99,235,0.08)",
    badgeBorder: "rgba(37,99,235,0.2)", inputBg: "#F8FAFC",
    swatchPrev: ["#F8FAFC","#2563EB","#64748B","#FFFFFF"],
  },
  {
    id: "teal", name: "Mint & Teal", label: "Combo 02", desc: "Fresh & growth-oriented",
    bg: "#F0FDF4", bg2: "#FFFFFF", bg3: "#ECFDF5", accent: "#0D9488", accentHover: "#0F766E",
    accentGlow: "rgba(13,148,136,0.18)", text: "#1F2937", textSub: "#4B5563", textMuted: "#9CA3AF",
    border: "#D1FAE5", borderAccent: "#6EE7B7", navBg: "rgba(240,253,244,0.92)",
    cardBg: "#FFFFFF", cardBorder: "#D1FAE5", badgeBg: "rgba(13,148,136,0.08)",
    badgeBorder: "rgba(13,148,136,0.22)", inputBg: "#F0FDF4",
    swatchPrev: ["#F0FDF4","#0D9488","#1F2937","#FFFFFF"],
  },
  {
    id: "purple", name: "Lavender & Purple", label: "Combo 03", desc: "Elegant & creative",
    bg: "#F5F3FF", bg2: "#FFFFFF", bg3: "#EDE9FE", accent: "#7C3AED", accentHover: "#6D28D9",
    accentGlow: "rgba(124,58,237,0.18)", text: "#1F1F2E", textSub: "#4B5563", textMuted: "#9CA3AF",
    border: "#E9D5FF", borderAccent: "#C4B5FD", navBg: "rgba(245,243,255,0.92)",
    cardBg: "#FFFFFF", cardBorder: "#E9D5FF", badgeBg: "rgba(124,58,237,0.07)",
    badgeBorder: "rgba(124,58,237,0.22)", inputBg: "#F5F3FF",
    swatchPrev: ["#F5F3FF","#7C3AED","#374151","#FFFFFF"],
  },
  {
    id: "orange", name: "Ivory & Orange", label: "Combo 04", desc: "Warm & inviting",
    bg: "#FFFBF5", bg2: "#FFF7ED", bg3: "#FEF3C7", accent: "#EA580C", accentHover: "#C2410C",
    accentGlow: "rgba(234,88,12,0.18)", text: "#292524", textSub: "#57534E", textMuted: "#A8A29E",
    border: "#FED7AA", borderAccent: "#FDBA74", navBg: "rgba(255,251,245,0.92)",
    cardBg: "#FFFFFF", cardBorder: "#FED7AA", badgeBg: "rgba(234,88,12,0.07)",
    badgeBorder: "rgba(234,88,12,0.2)", inputBg: "#FFFBF5",
    swatchPrev: ["#FFFBF5","#EA580C","#292524","#FFF7ED"],
  },
  {
    id: "navy", name: "Ice Blue & Navy", label: "Combo 05 ⭐", desc: "Ultra professional",
    bg: "#EFF6FF", bg2: "#FFFFFF", bg3: "#DBEAFE", accent: "#1E40AF", accentHover: "#1E3A8A",
    accentGlow: "rgba(30,64,175,0.18)", text: "#0F172A", textSub: "#374151", textMuted: "#6B7280",
    border: "#BFDBFE", borderAccent: "#93C5FD", navBg: "rgba(239,246,255,0.92)",
    cardBg: "#FFFFFF", cardBorder: "#BFDBFE", badgeBg: "rgba(30,64,175,0.07)",
    badgeBorder: "rgba(30,64,175,0.2)", inputBg: "#EFF6FF",
    swatchPrev: ["#EFF6FF","#1E40AF","#6B7280","#FFFFFF"],
  },
];

// Fallback shops (used while backend loads)
const FALLBACK_SHOPS = [
  { id:"sharma-sweets", name:"Sharma Sweets", type:"Sweet Shop", emoji:"🍬", tagline:"Mithaas Jo Dil Ko Chhue", accentColor:"#FF6B35", secondColor:"#FFB347", bgDark:"#0f0400", textColor:"#FFF8F0", established:"1987", location:"Model Town, Panipat", phone:"+91 98968 17490", whatsapp:"919896817490", rating:"4.9", reviews:"1,240", specialties:["Kaju Katli","Gulab Jamun","Motichoor Ladoo","Barfi","Rasgulla","Peda"], about:"For over 35 years, Sharma Sweets has been crafting the finest traditional Indian sweets using pure desi ghee and time-honored recipes passed down through generations.", gallery:["🎂","🍮","🍡","🧁","🍰","🍛"], hours:"7 AM – 10 PM (Daily)", offer:"20% off on wedding & bulk orders", heroLine:"Pure Desi Ghee. Traditional Recipes.", font:"Playfair Display", bodyFont:"Lato" },
  { id:"city-medicals", name:"City Medicals", type:"Medical Store", emoji:"💊", tagline:"Your Health, Our Priority", accentColor:"#00C4E8", secondColor:"#00E8C4", bgDark:"#000d12", textColor:"#E8F8FF", established:"2005", location:"Sector 7, Panipat", phone:"+91 98968 17490", whatsapp:"919896817490", rating:"4.8", reviews:"890", specialties:["Prescription Medicines","OTC Drugs","Surgical Items","Baby Care","Vitamins","Homeopathy"], about:"City Medicals is your trusted neighborhood pharmacy offering genuine medicines, expert pharmacist advice, and 24-hour emergency services. Licensed, certified, and dedicated.", gallery:["💉","🩺","🩹","🧴","💊","🏥"], hours:"8 AM – 11 PM · 24hr Emergency", offer:"Free home delivery on orders above ₹500", heroLine:"Licensed Pharmacists. Genuine Medicines.", font:"DM Sans", bodyFont:"DM Sans" },
  { id:"raj-tailors", name:"Raj Tailors", type:"Clothing & Tailoring", emoji:"👔", tagline:"Crafted to Perfection", accentColor:"#B07FFF", secondColor:"#FF7FD4", bgDark:"#070010", textColor:"#F5EEFF", established:"1998", location:"GT Road, Panipat", phone:"+91 98968 17490", whatsapp:"919896817490", rating:"4.9", reviews:"672", specialties:["Sherwani","Suits & Blazers","Salwar Kameez","Wedding Wear","Alterations","Indo-Western"], about:"Raj Tailors blends traditional craftsmanship with modern fashion sensibility. Every stitch tells a story of precision, passion, and pride. Trusted by Panipat's finest for 25+ years.", gallery:["👗","🥻","🎩","👒","🧣","🪡"], hours:"9 AM – 8 PM (Mon–Sat)", offer:"Complimentary fitting for bridal wear", heroLine:"Every Stitch. A Statement of Elegance.", font:"Cormorant Garamond", bodyFont:"Raleway" },
  { id:"fresh-bakes", name:"Fresh Bakes", type:"Bakery & Café", emoji:"🥐", tagline:"Baked with Love, Every Morning", accentColor:"#F4A261", secondColor:"#E63946", bgDark:"#0d0800", textColor:"#FFF5E8", established:"2018", location:"Civil Lines, Panipat", phone:"+91 98968 17490", whatsapp:"919896817490", rating:"4.7", reviews:"1,580", specialties:["Sourdough Bread","Croissants","Custom Cakes","Pastries","Espresso","Sandwiches"], about:"Fresh Bakes brings European-style artisan baking to the heart of Panipat. Using locally sourced ingredients and 72-hour fermented dough for breads that are nourishing and delicious.", gallery:["🍞","🥖","🎂","🧇","☕","🥗"], hours:"6 AM – 9 PM (Daily)", offer:"Early bird — free coffee with any pastry before 9 AM", heroLine:"Artisan. Honest. Freshly Baked Daily.", font:"Abril Fatface", bodyFont:"Nunito" },
  { id:"tech-repair", name:"Tech Repair Hub", type:"Electronics & Repairs", emoji:"🔧", tagline:"Fix It Fast. Fix It Right.", accentColor:"#00FF88", secondColor:"#00CFFF", bgDark:"#000805", textColor:"#E8FFF4", established:"2012", location:"Sector 12, Panipat", phone:"+91 98968 17490", whatsapp:"919896817490", rating:"4.8", reviews:"2,100", specialties:["Phone Repair","Laptop Service","TV Repair","AC Servicing","Data Recovery","CCTV Install"], about:"Tech Repair Hub is Panipat's most trusted electronics service center. Our certified technicians have resolved over 50,000 devices. Same-day service. No fix, no charge guarantee.", gallery:["📱","💻","🖨️","📡","🎮","🔌"], hours:"9 AM – 9 PM (Mon–Sat) · 10 AM – 6 PM (Sun)", offer:"Free diagnostics — no fix, no charge!", heroLine:"50,000+ Devices Fixed. Counting.", font:"Share Tech Mono", bodyFont:"Exo 2" },
  { id:"green-grocers", name:"Green Grocers", type:"Organic Grocery", emoji:"🥦", tagline:"Farm Fresh. Every Single Day.", accentColor:"#4ADE80", secondColor:"#A3E635", bgDark:"#010a04", textColor:"#EAFFF2", established:"2015", location:"New Colony, Panipat", phone:"+91 98968 17490", whatsapp:"919896817490", rating:"4.6", reviews:"945", specialties:["Organic Vegetables","Fresh Fruits","Dairy Products","Dals & Grains","Herbs","Cold Press Juice"], about:"Green Grocers partners directly with 50+ local farms to bring you the freshest, chemical-free produce every morning. No middlemen. No preservatives. No compromise.", gallery:["🥬","🍅","🥕","🫑","🌽","🫚"], hours:"6 AM – 10 PM (Daily)", offer:"Free home delivery within 5km radius", heroLine:"50+ Local Farms. Zero Middlemen.", font:"Josefin Sans", bodyFont:"Mulish" },
];

const testimonials = [
  { name:"Ravi Kumar", shop:"Kumar Electronics, Panipat", text:"My website brought 3x more customers in just 2 months. The design was stunning and clients kept complimenting it every single day.", rating:5, avatar:"RK" },
  { name:"Sunita Devi", shop:"Sunita Boutique, Panipat", text:"Orders from WhatsApp doubled after the website launched. Sethi understood exactly what my boutique needed and delivered perfectly.", rating:5, avatar:"SD" },
  { name:"Manoj Sharma", shop:"Sharma Sweets, Panipat", text:"Professional, polished, delivered on time. My sweet shop finally looks as premium as our sweets taste. Best investment I ever made.", rating:5, avatar:"MS" },
  { name:"Priya Agarwal", shop:"Agarwal Jewellers, Panipat", text:"The AI chat handles queries 24/7. I wake up to confirmed appointments every morning — it's like having a full-time employee!", rating:5, avatar:"PA" },
];

// ── Helper: normalise a backend row → shape frontend expects ────
function normaliseShop(r) {
  return {
    id:          r.id,
    name:        r.name,
    type:        r.type,
    emoji:       r.emoji,
    tagline:     r.tagline,
    accentColor: r.accent_color  || r.accentColor,
    secondColor: r.second_color  || r.secondColor,
    bgDark:      r.bg_dark       || r.bgDark,
    textColor:   r.text_color    || r.textColor,
    established: r.established,
    location:    r.location,
    phone:       r.phone,
    whatsapp:    r.whatsapp,
    rating:      r.rating,
    reviews:     r.reviews,
    specialties: Array.isArray(r.specialties) ? r.specialties : JSON.parse(r.specialties || "[]"),
    about:       r.about,
    gallery:     Array.isArray(r.gallery)     ? r.gallery     : JSON.parse(r.gallery     || "[]"),
    hours:       r.hours,
    offer:       r.offer,
    heroLine:    r.hero_line     || r.heroLine,
    font:        r.font,
    bodyFont:    r.body_font     || r.bodyFont,
  };
}

function generateShopHTML(shop) {
  const age = new Date().getFullYear() - parseInt(shop.established);
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${shop.name} — ${shop.type} | Panipat</title><link rel="preconnect" href="https://fonts.googleapis.com"/><link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(shop.font)}:wght@400;700;900&family=${encodeURIComponent(shop.bodyFont)}:wght@300;400;500;600&display=swap" rel="stylesheet"/><style>:root{--a:${shop.accentColor};--a2:${shop.secondColor};--bg:${shop.bgDark};--t:${shop.textColor}}*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}body{background:var(--bg);color:var(--t);font-family:'${shop.bodyFont}',sans-serif;overflow-x:hidden}.orb{position:fixed;border-radius:50%;filter:blur(90px);pointer-events:none;z-index:0}.o1{width:700px;height:700px;background:radial-gradient(circle,${shop.accentColor}14 0%,transparent 70%);top:-150px;right:-150px;animation:d1 9s ease-in-out infinite}.o2{width:500px;height:500px;background:radial-gradient(circle,${shop.secondColor}0e 0%,transparent 70%);bottom:-100px;left:-100px;animation:d2 11s ease-in-out infinite}@keyframes d1{0%,100%{transform:translate(0,0)}50%{transform:translate(-50px,50px)}}@keyframes d2{0%,100%{transform:translate(0,0)}50%{transform:translate(50px,-40px)}}@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}@keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}nav{position:fixed;top:0;left:0;right:0;z-index:1000;padding:.9rem 2.5rem;display:flex;align-items:center;justify-content:space-between;transition:all .4s}nav.s{background:rgba(0,0,0,.78);backdrop-filter:blur(24px);border-bottom:1px solid rgba(255,255,255,.04)}.nb{display:flex;align-items:center;gap:.7rem}.nl{width:44px;height:44px;border-radius:13px;background:linear-gradient(135deg,var(--a),var(--a2));display:flex;align-items:center;justify-content:center;font-size:24px}.nt{font-family:'${shop.font}',serif;font-size:20px;font-weight:700}.ns{font-size:10px;color:color-mix(in srgb,var(--a) 65%,transparent);letter-spacing:.1em;text-transform:uppercase}.nl2{display:flex;gap:1.8rem;align-items:center}.nl2 a{color:rgba(255,255,255,.45);text-decoration:none;font-size:13px;font-weight:500;transition:color .3s}.nl2 a:hover{color:var(--a)}.nc{background:linear-gradient(135deg,var(--a),var(--a2));color:#000;padding:.5rem 1.4rem;border-radius:50px;text-decoration:none;font-size:13px;font-weight:700;transition:all .3s}.hero{min-height:100vh;display:flex;align-items:center;padding:8rem 2.5rem 5rem;max-width:1200px;margin:0 auto;gap:4rem;flex-wrap:wrap;position:relative;z-index:1}.ht{flex:1 1 360px}.badge{display:inline-flex;align-items:center;gap:.5rem;background:color-mix(in srgb,var(--a) 12%,transparent);border:1px solid color-mix(in srgb,var(--a) 30%,transparent);padding:5px 14px;border-radius:50px;font-size:11px;color:var(--a);font-weight:700;letter-spacing:.1em;margin-bottom:1.5rem;text-transform:uppercase;animation:fadeUp .6s ease both}h1{font-family:'${shop.font}',serif;font-size:clamp(2.8rem,5.5vw,5rem);font-weight:900;line-height:1.05;margin-bottom:.7rem;animation:fadeUp .6s ease .1s both}.tl{font-size:clamp(1rem,2vw,1.3rem);color:var(--a);font-style:italic;font-weight:600;margin-bottom:1rem;animation:fadeUp .6s ease .2s both}.desc{color:rgba(255,255,255,.5);font-size:14.5px;line-height:1.8;margin-bottom:2rem;max-width:480px;animation:fadeUp .6s ease .3s both}.acts{display:flex;gap:.75rem;flex-wrap:wrap;animation:fadeUp .6s ease .4s both}.bp{background:linear-gradient(135deg,var(--a),var(--a2));color:#000;padding:.85rem 1.8rem;border-radius:50px;font-weight:700;font-size:14px;text-decoration:none;transition:all .3s}.bg{background:transparent;color:rgba(255,255,255,.65);padding:.85rem 1.8rem;border-radius:50px;font-weight:600;font-size:14px;text-decoration:none;border:1px solid rgba(255,255,255,.15);transition:all .3s}.stats{display:flex;gap:2.5rem;margin-top:2.5rem;padding-top:2rem;border-top:1px solid rgba(255,255,255,.06);animation:fadeUp .6s ease .5s both}.sn{font-family:'${shop.font}',serif;font-size:1.8rem;font-weight:700;color:var(--a)}.sl{font-size:11px;color:rgba(255,255,255,.3);letter-spacing:.08em;text-transform:uppercase;margin-top:3px}.hv{flex:0 0 320px;display:flex;flex-direction:column;gap:1rem;animation:fadeUp .6s ease .35s both}.mc{background:linear-gradient(135deg,color-mix(in srgb,var(--a) 14%,transparent),color-mix(in srgb,var(--a) 4%,transparent));border:1px solid color-mix(in srgb,var(--a) 22%,transparent);border-radius:24px;padding:2.5rem;text-align:center;position:relative;overflow:hidden}.me{font-size:80px;display:block;margin-bottom:1rem;animation:float 3.5s ease-in-out infinite}.mn{font-family:'${shop.font}',serif;font-size:22px;font-weight:700}.mt{font-size:11px;color:var(--a);font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin-top:.4rem}.rp{display:inline-flex;align-items:center;gap:.4rem;background:color-mix(in srgb,var(--a) 12%,transparent);border:1px solid color-mix(in srgb,var(--a) 28%,transparent);border-radius:50px;padding:4px 12px;font-size:12px;color:var(--a);font-weight:700;margin-top:1rem}.ics{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}.ic{background:color-mix(in srgb,var(--a) 6%,transparent);border:1px solid color-mix(in srgb,var(--a) 15%,transparent);border-radius:16px;padding:1rem}.ii{font-size:18px;margin-bottom:.4rem}.il{font-size:10px;color:rgba(255,255,255,.3);text-transform:uppercase;letter-spacing:.08em;margin-bottom:.25rem}.iv{font-size:12px;font-weight:600;line-height:1.4}.ob{background:color-mix(in srgb,var(--a) 14%,transparent);border:1px solid color-mix(in srgb,var(--a) 30%,transparent);border-radius:16px;padding:1rem 1.25rem;display:flex;align-items:center;gap:.9rem}.oi{font-size:26px}.ol{font-size:10px;font-weight:700;color:var(--a);letter-spacing:.1em;text-transform:uppercase;margin-bottom:.2rem}.ot{font-size:13px;font-weight:600}.divider{height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);margin:0 2.5rem}section{padding:6rem 2.5rem;max-width:1200px;margin:0 auto;position:relative;z-index:1}.ey{font-size:11px;font-weight:700;color:var(--a);letter-spacing:.16em;text-transform:uppercase;margin-bottom:1rem}.st{font-family:'${shop.font}',serif;font-size:clamp(2rem,3.5vw,3rem);font-weight:700;margin-bottom:1rem}.sd{color:rgba(255,255,255,.4);font-size:15px;line-height:1.75;max-width:540px}.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:1rem;margin-top:2.5rem}.sc{background:color-mix(in srgb,var(--a) 5%,rgba(255,255,255,.015));border:1px solid color-mix(in srgb,var(--a) 14%,transparent);border-radius:20px;padding:1.5rem 1.2rem;text-align:center;transition:all .35s cubic-bezier(.34,1.56,.64,1)}.sc:hover{transform:translateY(-8px);border-color:color-mix(in srgb,var(--a) 50%,transparent)}.se{font-size:32px;margin-bottom:.7rem}.sn2{font-size:13px;font-weight:600}.ag{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}.af{display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem}.aff{display:flex;align-items:flex-start;gap:1rem;background:color-mix(in srgb,var(--a) 5%,transparent);border:1px solid color-mix(in srgb,var(--a) 12%,transparent);border-radius:14px;padding:1rem 1.2rem}.afi{font-size:20px;flex-shrink:0}.aft{font-size:13px;font-weight:700;margin-bottom:.2rem}.afd{font-size:12px;color:rgba(255,255,255,.4);line-height:1.5}.av{background:color-mix(in srgb,var(--a) 10%,transparent);border:1px solid color-mix(in srgb,var(--a) 18%,transparent);border-radius:28px;padding:3.5rem;text-align:center}.avv{font-size:100px;display:block;animation:float 4s ease-in-out infinite}.ave{margin-top:1.5rem;font-family:'${shop.font}',serif;font-size:14px;color:var(--a);font-weight:700;letter-spacing:.1em;text-transform:uppercase}.cg{display:grid;grid-template-columns:1fr 1fr;gap:3rem;margin-top:2rem}.ci{display:flex;flex-direction:column;gap:1rem}.cit{display:flex;align-items:center;gap:1rem;background:color-mix(in srgb,var(--a) 5%,transparent);border:1px solid color-mix(in srgb,var(--a) 12%,transparent);border-radius:14px;padding:1rem 1.2rem}.ci2{font-size:24px;flex-shrink:0}.cil{font-size:11px;font-weight:700;color:var(--a);text-transform:uppercase;letter-spacing:.08em;margin-bottom:.2rem}.civ{font-size:14px;font-weight:600}.cf{background:color-mix(in srgb,var(--a) 5%,rgba(255,255,255,.015));border:1px solid color-mix(in srgb,var(--a) 14%,transparent);border-radius:24px;padding:2rem}.ft{font-family:'${shop.font}',serif;font-size:20px;font-weight:700;margin-bottom:1.5rem}.fg{margin-bottom:1.2rem}.fl{font-size:12px;font-weight:700;color:rgba(255,255,255,.45);letter-spacing:.07em;text-transform:uppercase;display:block;margin-bottom:.5rem}.fi{width:100%;padding:.8rem 1rem;border-radius:10px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.04);color:var(--t);font-size:14px;outline:none;transition:border .3s}.fi:focus{border-color:var(--a)}.fs{width:100%;padding:.9rem;border-radius:50px;border:none;background:linear-gradient(135deg,var(--a),var(--a2));color:#000;font-size:14px;font-weight:700;cursor:pointer;transition:all .3s}footer{border-top:1px solid rgba(255,255,255,.04);padding:2.5rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;position:relative;z-index:1}.fb{font-family:'${shop.font}',serif;font-size:18px;font-weight:700;color:var(--a)}.fc{font-size:12px;color:rgba(255,255,255,.18)}.fcr{font-size:12px;color:rgba(255,255,255,.25)}.fcr a{color:var(--a);text-decoration:none;font-weight:700}.wa{position:fixed;bottom:1.5rem;right:1.5rem;z-index:500;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#25D366,#128C7E);display:flex;align-items:center;justify-content:center;font-size:27px;text-decoration:none}@media(max-width:768px){.ag,.cg,.hv{grid-template-columns:1fr!important}.hv{display:none!important}.nl2{display:none}nav{padding:1rem 1.5rem}section{padding:4rem 1.5rem}.hero{padding:7rem 1.5rem 4rem}}</style></head><body><div class="orb o1"></div><div class="orb o2"></div><nav id="nav"><div class="nb"><div class="nl">${shop.emoji}</div><div><div class="nt">${shop.name}</div><div class="ns">${shop.type} · Panipat</div></div></div><div class="nl2"><a href="#home">Home</a><a href="#specialties">Specialties</a><a href="#about">About</a><a href="#contact">Contact</a><a href="https://wa.me/${shop.whatsapp}" class="nc" target="_blank">WhatsApp Us</a></div></nav><div id="home" style="position:relative;z-index:1"><div class="hero"><div class="ht"><div class="badge">Est. ${shop.established} · Panipat's Finest</div><h1>${shop.name}</h1><p class="tl">"${shop.tagline}"</p><p class="desc">${shop.about}</p><div class="acts"><a href="tel:${shop.phone}" class="bp">📞 Call Now</a><a href="https://wa.me/${shop.whatsapp}" class="bg" target="_blank">💬 WhatsApp</a></div><div class="stats"><div><div class="sn">${shop.rating}⭐</div><div class="sl">${shop.reviews} Reviews</div></div><div><div class="sn">${shop.specialties.length}+</div><div class="sl">Specialties</div></div><div><div class="sn">${age}yrs</div><div class="sl">Of Excellence</div></div></div></div><div class="hv"><div class="mc"><span class="me">${shop.emoji}</span><div class="mn">${shop.name}</div><div class="mt">${shop.type}</div><div class="rp">⭐ ${shop.rating} · ${shop.reviews} Reviews</div></div><div class="ob"><div class="oi">🎁</div><div><div class="ol">Special Offer</div><div class="ot">${shop.offer}</div></div></div><div class="ics"><div class="ic"><div class="ii">🕐</div><div class="il">Hours</div><div class="iv">${shop.hours}</div></div><div class="ic"><div class="ii">📍</div><div class="il">Location</div><div class="iv">${shop.location}</div></div></div></div></div></div><div class="divider"></div><section id="specialties"><div class="ey">What We Offer</div><h2 class="st">Our Specialties</h2><p class="sd">Handpicked offerings customers love and return for.</p><div class="sg">${shop.specialties.map((s,i)=>`<div class="sc"><div class="se">${shop.gallery[i]||"✨"}</div><div class="sn2">${s}</div></div>`).join("")}</div></section><div class="divider"></div><section id="about"><div class="ag"><div><div class="ey">Our Story</div><h2 class="st">Why Choose ${shop.name}?</h2><p class="sd">${shop.about}</p><div class="af"><div class="aff"><div class="afi">🏆</div><div><div class="aft">Trusted Since ${shop.established}</div><div class="afd">Over ${age} years of serving Panipat.</div></div></div><div class="aff"><div class="afi">⭐</div><div><div class="aft">${shop.rating} Star Rated</div><div class="afd">${shop.reviews} verified reviews from loyal customers.</div></div></div><div class="aff"><div class="afi">📍</div><div><div class="aft">Proudly Local</div><div class="afd">Based in ${shop.location}, serving Panipat.</div></div></div></div></div><div class="av"><span class="avv">${shop.emoji}</span><div class="ave">Est. ${shop.established} · Panipat, Haryana</div></div></div></section><div class="divider"></div><section id="contact"><div class="ey">Get In Touch</div><h2 class="st">Visit or Call Us</h2><div class="cg"><div class="ci"><div class="cit"><div class="ci2">📍</div><div><div class="cil">Location</div><div class="civ">${shop.location}</div></div></div><div class="cit"><div class="ci2">📞</div><div><div class="cil">Phone</div><div class="civ">${shop.phone}</div></div></div><div class="cit"><div class="ci2">🕐</div><div><div class="cil">Open Hours</div><div class="civ">${shop.hours}</div></div></div><div class="cit"><div class="ci2">🎁</div><div><div class="cil">Current Offer</div><div class="civ">${shop.offer}</div></div></div><a href="https://wa.me/${shop.whatsapp}" target="_blank" class="bp" style="text-align:center;margin-top:.5rem">💬 Chat on WhatsApp</a></div><div class="cf"><div class="ft">Send a Message</div><div class="fg"><label class="fl">Your Name</label><input class="fi" placeholder="e.g. Rahul Sharma" type="text"/></div><div class="fg"><label class="fl">Phone Number</label><input class="fi" placeholder="e.g. 98765 43210" type="tel"/></div><div class="fg"><label class="fl">Message</label><input class="fi" placeholder="How can we help you?" type="text"/></div><button class="fs" onclick="alert('Thank you! We will call you back shortly. 🙏')">Send Message 🚀</button></div></div></section><footer><div class="fb">${shop.emoji} ${shop.name}</div><div class="fc">© ${new Date().getFullYear()} ${shop.name} · All rights reserved</div><div class="fcr">Website by <a href="#">Sethi's Freelance</a></div></footer><a href="https://wa.me/${shop.whatsapp}" class="wa" target="_blank">💬</a><script>const n=document.getElementById('nav');window.addEventListener('scroll',()=>n.classList.toggle('s',window.scrollY>60));</script></body></html>`;
}

// ── SYSTEM PROMPT ────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are a warm, expert web design consultant for Sethi's Freelance — a boutique web studio in Panipat, Haryana, India. Help local business owners understand the value of a professional website and guide them toward booking a free consultation.

About Sethi's Freelance:
- Based in Panipat, Haryana — local expert
- Builds websites for: sweet shops, medical stores, tailors, bakeries, electronics, grocery, restaurants, boutiques, jewellers, gyms, CA offices
- Services: e-commerce shops, restaurant sites, business portfolios, mobile-first design, AI chat agents
- Delivery: 48–72 hours. Lifetime support. Affordable Panipat pricing.
- Contact: +91 98968 17490

Style: Warm, helpful, never pushy. Mix natural Hindi/Hinglish ("bilkul", "zaroor", "acha", "bahut badhiya"). Keep replies short — 2–4 sentences max. Use 1–2 emojis. If asked pricing: say "bahut affordable hai" and suggest a free call. Always end by nudging toward a call or WhatsApp.`;

// ── AI AGENT COMPONENT ────────────────────────────────────────────
function AIAgent({ onClose, theme: T }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Namaste! 🙏 Main hoon Sethi's AI Assistant. Aapke business ke liye perfect website banana mera kaam hai. Aap kaunsa business chalate hain Panipat mein?" }
  ]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [minimized, setMinimized] = useState(false);
  const endRef   = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!minimized) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, minimized]);

  useEffect(() => {
    if (!minimized) setTimeout(() => inputRef.current?.focus(), 120);
  }, [minimized]);

  const send = useCallback(async () => {
    if (!input.trim() || loading) return;
    const msg  = input.trim();
    setInput("");
    const next = [...messages, { role: "user", content: msg }];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          system: SYSTEM_PROMPT,
          messages: next.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data  = await res.json();
      const reply = data.content?.find(b => b.type === "text")?.text
        || "Please call us: +91 98968 17490 📞";
      setMessages(p => [...p, { role: "assistant", content: reply }]);

      // Log to backend (fire and forget)
      fetch("http://localhost:3001/chat-logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: "session-" + Date.now(), role: "user", content: msg }),
      }).catch(() => {});

    } catch (e) {
      const isAuth = e.message?.includes("401");
      setMessages(p => [...p, {
        role: "assistant",
        content: isAuth
          ? "Demo ke liye Claude.ai pe open karein! Direct call karein: +91 98968 17490 📞"
          : "Connection mein thodi problem hai! WhatsApp ya call karein: +91 98968 17490 📞",
      }]);
    }
    setLoading(false);
  }, [input, loading, messages]);

  const quickReplies = [
    "Website ki cost kya hai?",
    "48 ghante mein ready hoga?",
    "Mera restaurant hai",
    "AI agent kya hota hai?",
  ];

  return (
    <div style={{ position:"fixed", inset:0, zIndex:9999, pointerEvents:"none", display:"flex", alignItems:"flex-end", justifyContent:"flex-end", padding:"1.5rem" }}>
      <style>{`
        @keyframes agentIn { from{opacity:0;transform:translateY(40px) scale(0.92)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes msgIn   { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes dotB    { 0%,80%,100%{transform:translateY(0)} 40%{transform:translateY(-5px)} }
        .ai-msg  { animation: msgIn 0.25s ease both }
        .ai-scroll::-webkit-scrollbar { width:3px }
        .ai-scroll::-webkit-scrollbar-thumb { background:${T.borderAccent}; border-radius:3px }
      `}</style>

      <div style={{
        width: "min(400px, calc(100vw - 2rem))",
        height: minimized ? "auto" : "min(580px, 80vh)",
        background: T.bg2,
        border: `1.5px solid ${T.borderAccent}`,
        borderRadius: minimized ? 18 : 24,
        display: "flex",
        flexDirection: "column",
        boxShadow: `0 24px 80px ${T.accentGlow}, 0 2px 0 ${T.borderAccent}`,
        pointerEvents: "all",
        animation: "agentIn 0.42s cubic-bezier(0.34,1.56,0.64,1)",
        overflow: "hidden",
        // Use transition only for height collapse, NOT for color changes
        transition: "height 0.3s ease, border-radius 0.28s ease",
      }}>

        {/* Header */}
        <div
          onClick={() => minimized && setMinimized(false)}
          style={{
            padding: "0.85rem 1rem",
            borderBottom: minimized ? "none" : `1px solid ${T.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: T.bg3,
            flexShrink: 0,
            cursor: minimized ? "pointer" : "default",
          }}
        >
          <div style={{ display:"flex", alignItems:"center", gap:"0.65rem" }}>
            <div style={{ width:38, height:38, borderRadius:11, flexShrink:0, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, boxShadow:`0 3px 12px ${T.accentGlow}` }}>🤖</div>
            <div>
              <div style={{ fontWeight:700, fontSize:13.5, color:T.text, letterSpacing:"-0.01em" }}>Sethi's AI Assistant</div>
              <div style={{ display:"flex", alignItems:"center", gap:"0.3rem", marginTop:2 }}>
                <span style={{ width:6, height:6, borderRadius:"50%", background: loading ? "#F59E0B" : "#10B981", display:"inline-block" }} />
                <span style={{ fontSize:11, color:T.textMuted }}>{loading ? "Typing..." : "Online · Claude AI"}</span>
              </div>
            </div>
          </div>
          <div style={{ display:"flex", gap:"0.35rem" }}>
            <button
              onClick={e => { e.stopPropagation(); setMinimized(v => !v); }}
              style={{ width:28, height:28, borderRadius:"50%", background:T.bg, border:`1px solid ${T.border}`, color:T.textMuted, fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}
            >{minimized ? "▲" : "▼"}</button>
            <button
              onClick={onClose}
              style={{ width:28, height:28, borderRadius:"50%", background:T.bg, border:`1px solid ${T.border}`, color:T.textMuted, fontSize:17, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}
            >×</button>
          </div>
        </div>

        {!minimized && (
          <>
            {/* Messages */}
            <div className="ai-scroll" style={{ flex:1, overflowY:"auto", padding:"1rem", display:"flex", flexDirection:"column", gap:"0.75rem", background:T.bg2 }}>
              {messages.map((m, i) => (
                <div key={i} className="ai-msg" style={{ display:"flex", justifyContent: m.role==="user" ? "flex-end" : "flex-start", gap:"0.45rem", alignItems:"flex-end" }}>
                  {m.role === "assistant" && (
                    <div style={{ width:26, height:26, borderRadius:8, flexShrink:0, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>🤖</div>
                  )}
                  <div style={{
                    maxWidth: "80%",
                    background: m.role==="user" ? `linear-gradient(135deg,${T.accent},${T.accentHover})` : T.bg3,
                    border: m.role==="user" ? "none" : `1px solid ${T.border}`,
                    borderRadius: m.role==="user" ? "15px 15px 3px 15px" : "15px 15px 15px 3px",
                    padding: "0.6rem 0.9rem",
                    fontSize: 13.5,
                    lineHeight: 1.65,
                    color: m.role==="user" ? "#fff" : T.text,
                    fontWeight: m.role==="user" ? 500 : 400,
                    wordBreak: "break-word",
                  }}>{m.content}</div>
                  {m.role === "user" && (
                    <div style={{ width:26, height:26, borderRadius:8, flexShrink:0, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#fff" }}>U</div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {loading && (
                <div className="ai-msg" style={{ display:"flex", alignItems:"flex-end", gap:"0.45rem" }}>
                  <div style={{ width:26, height:26, borderRadius:8, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>🤖</div>
                  <div style={{ background:T.bg3, border:`1px solid ${T.border}`, borderRadius:"15px 15px 15px 3px", padding:"0.85rem 1rem", display:"flex", gap:"5px", alignItems:"center" }}>
                    {[0,1,2].map(d => (
                      <span key={d} style={{ width:6, height:6, borderRadius:"50%", background:T.accent, display:"inline-block", animation:`dotB 1.2s ease ${d*0.2}s infinite` }}/>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick replies — show only on first message */}
              {messages.length === 1 && !loading && (
                <div style={{ display:"flex", flexWrap:"wrap", gap:"0.4rem", marginTop:"0.2rem" }}>
                  {quickReplies.map(q => (
                    <button
                      key={q}
                      onClick={() => { setInput(q); setTimeout(() => inputRef.current?.focus(), 50); }}
                      style={{ background:T.bg3, border:`1px solid ${T.border}`, borderRadius:50, padding:"5px 12px", fontSize:11.5, color:T.textSub, fontWeight:600, cursor:"pointer", fontFamily:"inherit",
                        transition:"border-color 0.2s, color 0.2s" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = T.border;  e.currentTarget.style.color = T.textSub;  }}
                    >{q}</button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div style={{ padding:"0.75rem 0.9rem", borderTop:`1px solid ${T.border}`, background:T.bg, flexShrink:0 }}>
              <div style={{ display:"flex", gap:"0.45rem", alignItems:"center" }}>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
                  placeholder="Apna sawaal poochein..."
                  style={{ flex:1, padding:"0.65rem 1rem", borderRadius:50, border:`1.5px solid ${T.border}`, background:T.bg2, color:T.text, fontSize:13.5, outline:"none", fontFamily:"inherit" }}
                  onFocus={e  => { e.target.style.borderColor = T.accent; }}
                  onBlur={e   => { e.target.style.borderColor = T.border; }}
                />
                <button
                  onClick={send}
                  disabled={loading || !input.trim()}
                  style={{
                    width:40, height:40, borderRadius:"50%", border:"none", flexShrink:0,
                    background: input.trim() && !loading ? `linear-gradient(135deg,${T.accent},${T.accentHover})` : T.border,
                    color: input.trim() && !loading ? "#fff" : T.textMuted,
                    fontSize:16, cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    boxShadow: input.trim() && !loading ? `0 4px 14px ${T.accentGlow}` : "none",
                    opacity: loading ? 0.5 : 1,
                    transition:"background 0.25s, box-shadow 0.25s",
                  }}
                >{loading ? "⏳" : "↑"}</button>
              </div>
              <div style={{ textAlign:"center", marginTop:"0.5rem", fontSize:10, color:T.textMuted }}>
                Powered by Claude AI · Sethi's Freelance, Panipat
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────
export default function App() {
  const [shops, setShops]           = useState(FALLBACK_SHOPS);
  const [shopsLoaded, setShopsLoaded] = useState(false);
  const [themeIdx, setThemeIdx]     = useState(4);
  const T = THEMES[themeIdx];

  const [scrollY, setScrollY]       = useState(0);
  const [activeTesti, setActiveTesti] = useState(0);
  const [form, setForm]             = useState({ name:"", shop:"", phone:"", service:"" });
  const [submitted, setSubmitted]   = useState(false);
  const [hovCard, setHovCard]       = useState(null);
  const [showAgent, setShowAgent]   = useState(false);
  const [agentPulse, setAgentPulse] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [showThemePicker, setShowThemePicker] = useState(false);

  // ── Fetch products from backend ──────────────────────────────
  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then(res => { if (!res.ok) throw new Error("Backend offline"); return res.json(); })
      .then(data => {
        const normalised = data.map(normaliseShop);
        if (normalised.length > 0) {
          setShops(normalised);
          setShopsLoaded(true);
        }
      })
      .catch(() => {
        // Backend not running — silently use fallback data
        setShopsLoaded(false);
      });
  }, []);

  // ── Scroll listener ──────────────────────────────────────────
  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    const t = setTimeout(() => setAgentPulse(true), 4000);
    return () => { window.removeEventListener("scroll", fn); clearTimeout(t); };
  }, []);

  // ── Testimonials auto-rotate ─────────────────────────────────
  useEffect(() => {
    const t = setInterval(() => setActiveTesti(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  // ── Submit lead to backend ───────────────────────────────────
  const handleSubmit = useCallback(async () => {
    if (!form.name || !form.phone) return;
    try {
      await fetch("http://localhost:3001/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:    form.name,
          shop:    form.shop,
          phone:   form.phone,
          service: form.service,
          source:  "website",
        }),
      });
    } catch {
      // Backend offline — still show success to user
    }
    setSubmitted(true);
  }, [form]);

  const openShop = useCallback(shop => {
    const blob = new Blob([generateShopHTML(shop)], { type: "text/html" });
    const url  = URL.createObjectURL(blob);
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }, []);

  const filters  = ["All","Sweet Shop","Medical","Bakery","Electronics","Grocery","Tailoring"];
  const filtered = activeFilter === "All"
    ? shops
    : shops.filter(s => s.type.toLowerCase().includes(activeFilter.toLowerCase()));

  const accentAlpha = a => `${T.accent}${Math.round(a * 255).toString(16).padStart(2, "0")}`;

  // ── Global CSS — NO transition on color/background ───────────
  // Theme changes are instant; only layout animations use transition
  return (
    <div style={{ fontFamily:"'Playfair Display','DM Sans',Georgia,serif", background:T.bg, color:T.text, minHeight:"100vh", overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,600;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=Syne:wght@600;700;800&display=swap');

        /* Keyframes */
        @keyframes fadeUp    { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeDown  { from{opacity:0;transform:translateY(-16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse     { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes shimmerTxt{ 0%{background-position:0% center} 100%{background-position:300% center} }
        @keyframes marquee   { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        @keyframes bounce    { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(9px)} }
        @keyframes scrollDot { 0%{opacity:1;transform:translateY(0)} 100%{opacity:0;transform:translateY(12px)} }
        @keyframes agentPop  { 0%,100%{transform:scale(1)} 50%{transform:scale(1.14)} }
        @keyframes cardIn    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }

        html { scroll-behavior: smooth }
        * { box-sizing: border-box; margin: 0; padding: 0 }
        ::-webkit-scrollbar { width: 4px }
        ::-webkit-scrollbar-thumb { background: ${T.borderAccent}; border-radius: 4px }
        input, select, button { font-family: inherit }
        input::placeholder { color: ${T.textMuted} }
        select option { background: ${T.bg2}; color: ${T.text} }

        /* Nav link — NO color transition (avoids flash on theme change) */
        .nav-lnk {
          color: ${T.textMuted};
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.02em;
          padding: 0.35rem 0;
          border-bottom: 2px solid transparent;
        }
        .nav-lnk:hover { color: ${T.accent}; border-bottom-color: ${T.accent}; }

        .svc-card { transition: transform 0.35s ease, box-shadow 0.35s ease; cursor: default }
        .svc-card:hover { transform: translateY(-7px); box-shadow: 0 20px 55px ${T.accentGlow} !important }

        .port-card { transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease; cursor: pointer }
        .port-card:hover { transform: translateY(-12px) scale(1.012) }

        .process-card { transition: transform 0.3s ease, box-shadow 0.3s ease }
        .process-card:hover { transform: translateY(-5px); box-shadow: 0 18px 50px ${T.accentGlow} !important }

        @media(max-width:860px) { .nav-lnks { display:none !important } .nav-cta-group { display:none !important } }
        @media(max-width:640px) { .hero-stats { flex-wrap:wrap !important } .port-grid { grid-template-columns:1fr !important } .proc-grid { grid-template-columns:1fr 1fr !important } }
      `}</style>

      {/* Background texture — no transition */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0 }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(${T.border} 1px,transparent 1px),linear-gradient(90deg,${T.border} 1px,transparent 1px)`, backgroundSize:"52px 52px", opacity:0.5 }}/>
        <div style={{ position:"absolute", top:"-10%", right:"-5%", width:700, height:700, borderRadius:"50%", background:`radial-gradient(circle, ${accentAlpha(0.06)} 0%, transparent 65%)` }}/>
        <div style={{ position:"absolute", bottom:"-5%", left:"-5%", width:600, height:600, borderRadius:"50%", background:`radial-gradient(circle, ${accentAlpha(0.05)} 0%, transparent 65%)` }}/>
      </div>

      {/* ── NAV ─────────────────────────────────────────────────── */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:1000,
        padding:"0.7rem 2.5rem",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        background: scrollY > 50 ? T.navBg : "transparent",
        backdropFilter: scrollY > 50 ? "blur(24px) saturate(160%)" : "none",
        borderBottom: scrollY > 50 ? `1px solid ${T.border}` : "none",
        // Only transition backdrop/shadow — NOT background color (avoids theme-change line)
        transition: "backdrop-filter 0.4s ease, border-bottom 0.4s ease",
      }}>
        <a href="#home" style={{ display:"flex", alignItems:"center", gap:"0.7rem", textDecoration:"none" }}>
          <div style={{ width:36, height:36, borderRadius:9, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:17, color:"#fff", boxShadow:`0 4px 14px ${T.accentGlow}` }}>S</div>
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:15, color:T.accent }}>Sethi's Freelance</div>
            <div style={{ fontSize:9, color:T.textMuted, letterSpacing:"0.16em", textTransform:"uppercase", fontWeight:600 }}>PANIPAT · WEB DESIGN · AI</div>
          </div>
        </a>

        <div className="nav-lnks" style={{ display:"flex", gap:"1.6rem", alignItems:"center" }}>
          {["Services","Portfolio","Process","Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-lnk">{l}</a>
          ))}
        </div>

        <div className="nav-cta-group" style={{ display:"flex", gap:"0.65rem", alignItems:"center" }}>
          {/* Theme picker */}
          <div style={{ position:"relative" }}>
            <button
              onClick={() => setShowThemePicker(v => !v)}
              style={{ display:"flex", alignItems:"center", gap:"0.4rem", padding:"0.45rem 0.9rem", borderRadius:50, border:`1.5px solid ${T.border}`, background:T.bg2, cursor:"pointer", fontSize:12, fontWeight:600, color:T.textSub }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border;  e.currentTarget.style.color = T.textSub;  }}
            >
              <div style={{ display:"flex", gap:3 }}>
                {T.swatchPrev.map((c, i) => (
                  <div key={i} style={{ width:10, height:10, borderRadius:"50%", background:c, border:`1px solid ${T.border}` }}/>
                ))}
              </div>
              Theme ▾
            </button>

            {showThemePicker && (
              <div style={{ position:"absolute", top:"calc(100% + 8px)", right:0, background:T.bg2, border:`1.5px solid ${T.border}`, borderRadius:16, padding:"0.6rem", display:"flex", flexDirection:"column", gap:"0.4rem", width:220, boxShadow:"0 16px 50px rgba(0,0,0,0.12)", zIndex:200 }}>
                {THEMES.map((th, i) => (
                  <button
                    key={th.id}
                    onClick={() => { setThemeIdx(i); setShowThemePicker(false); }}
                    style={{ display:"flex", alignItems:"center", gap:"0.6rem", padding:"0.55rem 0.8rem", borderRadius:10, border:`1.5px solid ${i === themeIdx ? th.accent : th.border}`, background: i === themeIdx ? th.badgeBg : th.bg, cursor:"pointer", textAlign:"left", boxShadow: i === themeIdx ? `0 4px 14px ${th.accentGlow}` : "none" }}
                  >
                    <div style={{ display:"flex", gap:3 }}>
                      {th.swatchPrev.map((c, j) => (
                        <div key={j} style={{ width:11, height:11, borderRadius:"50%", background:c, border:`1px solid ${th.border}` }}/>
                      ))}
                    </div>
                    <div>
                      <div style={{ fontSize:12, fontWeight:700, color:th.accent, fontFamily:"'DM Sans',sans-serif" }}>{th.label}</div>
                      <div style={{ fontSize:11, color:th.textMuted, fontFamily:"'DM Sans',sans-serif" }}>{th.desc}</div>
                    </div>
                    {i === themeIdx && <span style={{ marginLeft:"auto", fontSize:14 }}>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="https://wa.me/919896817490" target="_blank" rel="noopener noreferrer"
            style={{ color:T.textMuted, fontSize:13, fontWeight:600, textDecoration:"none", fontFamily:"'DM Sans',sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.color = "#10B981"}
            onMouseLeave={e => e.currentTarget.style.color = T.textMuted}
          >💬 WhatsApp</a>

          <a href="tel:+919896817490"
            style={{ background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, color:"#fff", padding:"0.5rem 1.3rem", borderRadius:50, textDecoration:"none", fontSize:13, fontWeight:700, letterSpacing:"0.02em", boxShadow:`0 4px 16px ${T.accentGlow}`, fontFamily:"'DM Sans',sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >📞 Free Call</a>
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section id="home" style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"9rem 2rem 6rem", position:"relative", zIndex:1, textAlign:"center" }}>
        <div style={{ maxWidth:840 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:"0.5rem", background:T.badgeBg, border:`1px solid ${T.badgeBorder}`, padding:"5px 16px 5px 12px", borderRadius:50, fontSize:11, color:T.accent, fontWeight:700, marginBottom:"2rem", letterSpacing:"0.12em", animation:"fadeDown 0.7s ease", textTransform:"uppercase", fontFamily:"'DM Sans',sans-serif" }}>
            <span style={{ display:"flex", alignItems:"center", gap:"0.3rem", background:T.badgeBg, borderRadius:50, padding:"2px 8px" }}>
              <span style={{ width:5, height:5, borderRadius:"50%", background:T.accent, animation:"pulse 2s infinite", display:"inline-block" }}/>
              #1 in Panipat
            </span>
            Local Web Studio · Est. 2018
          </div>

          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(3rem,8vw,6.5rem)", fontWeight:700, lineHeight:0.96, marginBottom:"1.2rem", animation:"fadeUp 0.8s ease 0.1s both", letterSpacing:"-0.03em", color:T.text }}>
            Your Business<br />
            <span style={{ background:`linear-gradient(135deg,${T.accent} 0%,${T.accentHover} 50%,${T.accent} 100%)`, backgroundSize:"200% auto", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation:"shimmerTxt 4s linear infinite", fontStyle:"italic" }}>
              Deserves to Shine
            </span>
          </h1>

          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"1.05rem", color:T.textSub, maxWidth:520, margin:"0 auto 1rem", lineHeight:1.9, animation:"fadeUp 0.8s ease 0.25s both" }}>
            Beautiful, fast websites for local businesses in Panipat — delivered in 48 hours. No tech knowledge needed. Lifetime support included.
          </p>

          <div style={{ display:"inline-flex", alignItems:"center", gap:"0.5rem", background:T.badgeBg, border:`1px solid ${T.badgeBorder}`, padding:"5px 14px", borderRadius:50, fontSize:12, color:T.accent, fontWeight:600, marginBottom:"2.8rem", animation:"fadeUp 0.8s ease 0.38s both", fontFamily:"'DM Sans',sans-serif" }}>
            🤖 Now with AI Chat Agents — smart, 24/7, automatic
          </div>

          <div style={{ display:"flex", gap:"0.85rem", justifyContent:"center", flexWrap:"wrap", animation:"fadeUp 0.8s ease 0.5s both" }}>
            <a href="#contact"
              style={{ background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, color:"#fff", padding:"1rem 2.2rem", borderRadius:50, textDecoration:"none", fontWeight:700, fontSize:14.5, boxShadow:`0 8px 28px ${T.accentGlow}`, fontFamily:"'DM Sans',sans-serif" }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 18px 50px ${T.accentGlow}`; }}
              onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow=`0 8px 28px ${T.accentGlow}`; }}
            >📞 Free Consultation</a>
            <a href="#portfolio"
              style={{ background:"transparent", color:T.textSub, padding:"1rem 2.2rem", borderRadius:50, textDecoration:"none", fontWeight:600, fontSize:14.5, border:`1.5px solid ${T.border}`, fontFamily:"'DM Sans',sans-serif" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor=T.accent; e.currentTarget.style.color=T.accent; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor=T.border;  e.currentTarget.style.color=T.textSub; }}
            >View Live Demos ↓</a>
          </div>

          {/* Stats */}
          <div className="hero-stats" style={{ display:"flex", gap:0, justifyContent:"center", marginTop:"5rem", animation:"fadeUp 0.8s ease 0.65s both", borderTop:`1px solid ${T.border}`, paddingTop:"3.5rem" }}>
            {[["50+","Websites Built"],["100%","Satisfaction"],["48hr","Avg. Delivery"],["24/7","AI Support"]].map(([n, l], i, arr) => (
              <div key={l} style={{ flex:1, textAlign:"center", padding:"0 1.8rem", borderRight: i < arr.length - 1 ? `1px solid ${T.border}` : "none" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2.1rem", fontWeight:800, color:T.accent }}>{n}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:11, color:T.textMuted, marginTop:4, letterSpacing:"0.09em", textTransform:"uppercase", fontWeight:600 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position:"absolute", bottom:"2.5rem", left:"50%", animation:"bounce 2.8s infinite" }}>
          <div style={{ width:20, height:32, border:`2px solid ${T.border}`, borderRadius:10, display:"flex", alignItems:"flex-start", justifyContent:"center", padding:"5px 0" }}>
            <div style={{ width:3, height:6, background:T.accent, borderRadius:2, animation:"scrollDot 2s infinite" }}/>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ overflow:"hidden", padding:"0.8rem 0", borderTop:`1px solid ${T.border}`, borderBottom:`1px solid ${T.border}`, position:"relative", zIndex:1, background:T.bg3 }}>
        <div style={{ display:"flex", animation:"marquee 28s linear infinite", whiteSpace:"nowrap" }}>
          {[...Array(2)].map((_, ri) => (
            <div key={ri} style={{ display:"flex", gap:"3rem", paddingRight:"3rem" }}>
              {["Sweet Shops","Restaurants","Medical Stores","Tailors","Bakeries","Electronics","Grocery Stores","Jewellers","Boutiques","Hotels","CA Offices","Gyms"].map(t => (
                <span key={t} style={{ fontSize:10.5, color:T.textMuted, fontFamily:"'DM Sans',sans-serif", fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase" }}>
                  <span style={{ color:T.accent, marginRight:"0.6rem" }}>◆</span>{t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <section id="services" style={{ padding:"8rem 2rem", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1160, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"5rem" }}>
            <div style={{ color:T.accent, fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:10.5, letterSpacing:"0.22em", textTransform:"uppercase", marginBottom:"1rem" }}>What I Offer</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,4.5vw,3.5rem)", fontWeight:700, marginBottom:"1rem", color:T.text }}>Services for Every Business</h2>
            <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, maxWidth:460, margin:"0 auto", fontSize:15, lineHeight:1.85 }}>From a simple portfolio to a full AI-powered shop — at prices that make sense for Panipat.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"1.25rem" }}>
            {[
              { icon:"🛍️", title:"Shop & E-Commerce",    desc:"Sell online 24/7. Beautiful product pages, cart & payment integration.",       tag:"Most Popular" },
              { icon:"🍽️", title:"Restaurant & Food",    desc:"Digital menu, table booking, online ordering & location maps.",                 tag:null },
              { icon:"💼", title:"Business Portfolio",    desc:"Make your business look world-class. Attract premium clients daily.",            tag:null },
              { icon:"🤖", title:"AI Chat Agent",         desc:"24/7 assistant that books appointments, answers queries & captures leads.",      tag:"New!" },
            ].map((s, i) => (
              <div key={s.title} className="svc-card" style={{ background:T.cardBg, border:`1.5px solid ${T.cardBorder}`, borderRadius:22, padding:"2.2rem 2rem", position:"relative", animation:`fadeUp 0.6s ease ${i*0.1}s both`, boxShadow:"0 2px 12px rgba(0,0,0,0.04)" }}>
                {s.tag && <div style={{ position:"absolute", top:"1.2rem", right:"1.2rem", background:T.badgeBg, border:`1px solid ${T.badgeBorder}`, borderRadius:50, padding:"2px 10px", fontSize:10.5, color:T.accent, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>{s.tag}</div>}
                <div style={{ fontSize:38, marginBottom:"1.3rem" }}>{s.icon}</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:19, fontWeight:700, marginBottom:"0.75rem", color:T.text }}>{s.title}</h3>
                <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, lineHeight:1.8, fontSize:14 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO ─────────────────────────────────────────────── */}
      <section id="portfolio" style={{ padding:"4rem 2rem 8rem", position:"relative", zIndex:1, background:T.bg3 }}>
        <div style={{ maxWidth:1220, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"2rem" }}>
            <div style={{ color:T.accent, fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:10.5, letterSpacing:"0.22em", textTransform:"uppercase", marginBottom:"1rem" }}>Live Demos</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,4.5vw,3.5rem)", fontWeight:700, marginBottom:"0.8rem", color:T.text }}>Real Websites I Built</h2>
            <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, fontSize:14.5 }}>
              Click any card to open the full working website 🔗
              {!shopsLoaded && <span style={{ display:"block", fontSize:12, color:T.textMuted, marginTop:4 }}>💡 Backend offline — showing demo data</span>}
            </p>
          </div>

          {/* Filters */}
          <div style={{ display:"flex", gap:"0.5rem", justifyContent:"center", flexWrap:"wrap", marginBottom:"3rem" }}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  padding:"6px 16px", borderRadius:50, fontSize:12, fontWeight:600, cursor:"pointer",
                  background: activeFilter === f ? `linear-gradient(135deg,${T.accent},${T.accentHover})` : T.bg2,
                  border: activeFilter === f ? "none" : `1.5px solid ${T.border}`,
                  color: activeFilter === f ? "#fff" : T.textSub,
                  boxShadow: activeFilter === f ? `0 4px 16px ${T.accentGlow}` : "none",
                  fontFamily:"'DM Sans',sans-serif",
                }}
                onMouseEnter={e => { if (activeFilter !== f) { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}}
                onMouseLeave={e => { if (activeFilter !== f) { e.currentTarget.style.borderColor = T.border;  e.currentTarget.style.color = T.textSub; }}}
              >{f}</button>
            ))}
          </div>

          <div className="port-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:"1.5rem" }}>
            {filtered.map((shop, i) => (
              <div
                key={shop.id}
                className="port-card"
                onClick={() => openShop(shop)}
                onMouseEnter={() => setHovCard(shop.id)}
                onMouseLeave={() => setHovCard(null)}
                style={{ borderRadius:24, boxShadow: hovCard===shop.id ? "0 28px 70px rgba(0,0,0,0.1)" : "0 2px 12px rgba(0,0,0,0.04)", animation:`cardIn 0.5s ease ${i*0.07}s both` }}
              >
                <div style={{ background:T.cardBg, border:`1.5px solid ${hovCard===shop.id ? T.borderAccent : T.cardBorder}`, borderRadius:24, padding:"2rem", position:"relative", overflow:"hidden", minHeight:300, transition:"border-color 0.3s" }}>
                  <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,${shop.accentColor},transparent)`, opacity: hovCard===shop.id ? 0.6 : 0.2, transition:"opacity 0.3s" }}/>

                  <div style={{ position:"absolute", top:"1rem", right:"1rem", background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.25)", borderRadius:50, padding:"3px 9px", fontSize:10, color:"#059669", fontWeight:700, display:"flex", alignItems:"center", gap:"0.3rem", fontFamily:"'DM Sans',sans-serif" }}>
                    <span style={{ width:5, height:5, borderRadius:"50%", background:"#10B981", animation:"pulse 2s infinite", display:"inline-block" }}/>LIVE
                  </div>

                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:"1.4rem" }}>
                    <div style={{ width:52, height:52, borderRadius:14, background:`linear-gradient(135deg,${shop.accentColor},${shop.secondColor}bb)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, boxShadow:`0 6px 20px ${shop.accentColor}38`, transform: hovCard===shop.id ? "scale(1.12) rotate(6deg)" : "scale(1) rotate(0deg)", transition:"transform 0.4s cubic-bezier(0.34,1.56,0.64,1)", flexShrink:0 }}>{shop.emoji}</div>
                    <div style={{ display:"flex", gap:"0.35rem" }}>
                      <span style={{ background:`${shop.accentColor}15`, border:`1px solid ${shop.accentColor}28`, borderRadius:50, padding:"3px 9px", fontSize:11, color:shop.accentColor, fontWeight:700, fontFamily:"'DM Sans',sans-serif" }}>⭐ {shop.rating}</span>
                      <span style={{ background:T.bg3, borderRadius:50, padding:"3px 9px", fontSize:11, color:T.textMuted, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>{shop.established}</span>
                    </div>
                  </div>

                  <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:T.text, marginBottom:"0.3rem" }}>{shop.name}</h3>
                  <div style={{ display:"inline-block", background:`${shop.accentColor}12`, border:`1px solid ${shop.accentColor}22`, borderRadius:50, padding:"3px 11px", fontSize:10, color:shop.accentColor, fontWeight:700, marginBottom:"1rem", letterSpacing:"0.07em", fontFamily:"'DM Sans',sans-serif" }}>{shop.type.toUpperCase()}</div>
                  <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, fontSize:13.5, lineHeight:1.7, marginBottom:"1.4rem" }}>{shop.about.slice(0,90)}...</p>

                  <div style={{ display:"flex", gap:"0.4rem", flexWrap:"wrap", marginBottom:"1.4rem" }}>
                    {shop.specialties.slice(0,3).map((s, si) => (
                      <span key={s} style={{ fontSize:11.5, padding:"3px 10px", borderRadius:50, background:T.bg3, color:T.textSub, border:`1px solid ${T.border}`, fontWeight:600, fontFamily:"'DM Sans',sans-serif" }}>{shop.gallery[si]} {s}</span>
                    ))}
                    {shop.specialties.length > 3 && <span style={{ fontSize:11, color:T.textMuted, padding:"3px 8px", fontFamily:"'DM Sans',sans-serif" }}>+{shop.specialties.length - 3} more</span>}
                  </div>

                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", borderTop:`1px solid ${T.border}`, paddingTop:"1.1rem" }}>
                    <span style={{ fontSize:12, color:T.textMuted, fontFamily:"'DM Sans',sans-serif" }}>📍 {shop.location}</span>
                    <div style={{ display:"flex", alignItems:"center", gap:"0.45rem", background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, padding:"0.55rem 1.2rem", borderRadius:50, fontSize:12.5, fontWeight:700, color:"#fff", boxShadow:`0 4px 16px ${T.accentGlow}`, transform: hovCard===shop.id ? "scale(1.05)" : "scale(1)", transition:"transform 0.3s", fontFamily:"'DM Sans',sans-serif" }}>
                      Open Website <span style={{ transform: hovCard===shop.id ? "translateX(3px)" : "translateX(0)", transition:"transform 0.3s", display:"inline-block" }}>↗</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI FEATURE ────────────────────────────────────────────── */}
      <section style={{ padding:"8rem 2rem", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1160, margin:"0 auto" }}>
          <div style={{ background:T.cardBg, border:`1.5px solid ${T.borderAccent}`, borderRadius:32, padding:"4rem 3.5rem", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4rem", alignItems:"center", boxShadow:`0 8px 40px ${T.accentGlow}` }}>
            <div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:"0.5rem", background:T.badgeBg, border:`1px solid ${T.badgeBorder}`, borderRadius:50, padding:"4px 14px", fontSize:10.5, color:T.accent, fontWeight:700, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"1.5rem", fontFamily:"'DM Sans',sans-serif" }}>✨ AI-Powered Feature</div>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,3vw,2.8rem)", fontWeight:700, marginBottom:"1.2rem", lineHeight:1.15, color:T.text }}>Add a Smart AI Agent<br />to Your Website</h2>
              <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, fontSize:15, lineHeight:1.85, marginBottom:"2rem" }}>Your AI employee — never sleeps, never takes leave. Answers questions, takes bookings, and handles enquiries in Hindi & English, 24/7.</p>
              <div style={{ display:"flex", flexDirection:"column", gap:"0.8rem", marginBottom:"2.5rem" }}>
                {[["💬","Answers FAQs instantly in Hindi & English"],["📅","Books appointments while you sleep"],["🛒","Guides customers to the right product"],["📊","Captures leads & contact info automatically"]].map(([icon, text]) => (
                  <div key={text} style={{ display:"flex", alignItems:"center", gap:"0.85rem", padding:"0.7rem 1rem", background:T.bg3, border:`1px solid ${T.border}`, borderRadius:12 }}>
                    <span style={{ fontSize:18 }}>{icon}</span>
                    <span style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, fontSize:14 }}>{text}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowAgent(true)}
                style={{ background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, color:"#fff", padding:"0.9rem 2rem", borderRadius:50, border:"none", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:`0 8px 28px ${T.accentGlow}`, fontFamily:"'DM Sans',sans-serif" }}
                onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow=`0 18px 50px ${T.accentGlow}`; }}
                onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)";   e.currentTarget.style.boxShadow=`0 8px 28px ${T.accentGlow}`; }}
              >🤖 Try Live AI Demo</button>
            </div>

            {/* Chat preview */}
            <div style={{ background:T.bg3, border:`1.5px solid ${T.border}`, borderRadius:22, overflow:"hidden", boxShadow:"0 12px 40px rgba(0,0,0,0.06)" }}>
              <div style={{ background:T.bg2, padding:"1rem 1.25rem", borderBottom:`1px solid ${T.border}`, display:"flex", alignItems:"center", gap:"0.6rem" }}>
                <div style={{ width:32, height:32, borderRadius:9, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🤖</div>
                <div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:13, color:T.text }}>AI Assistant</div>
                  <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, color:"#10B981", display:"flex", alignItems:"center", gap:"0.3rem" }}><span style={{ width:5, height:5, borderRadius:"50%", background:"#10B981", display:"inline-block" }}/>Online 24/7</div>
                </div>
                <div style={{ marginLeft:"auto", display:"flex", gap:"0.35rem" }}>
                  {["#FF5F57","#FEBC2E","#28C840"].map(c => <div key={c} style={{ width:10, height:10, borderRadius:"50%", background:c }}/>)}
                </div>
              </div>
              <div style={{ padding:"1.2rem", display:"flex", flexDirection:"column", gap:"0.75rem", background:T.bg3 }}>
                {[
                  { r:"user", t:"Timings kya hain aapke?" },
                  { r:"bot",  t:"Namaste! 🙏 9 AM–9 PM Mon–Sat, Sunday 10–6 PM. Appointment chahiye?" },
                  { r:"user", t:"Kal 11 baje chahiye" },
                  { r:"bot",  t:"Bilkul! Kal 11 AM note kar liya. Phone number bata dein? 😊" },
                  { r:"user", t:"98765 43210" },
                  { r:"bot",  t:"Perfect! ✅ Appointment confirm. Kal 11 AM pe milte hain!" },
                ].map((m, i) => (
                  <div key={i} style={{ display:"flex", justifyContent: m.r==="user" ? "flex-end" : "flex-start" }}>
                    <div style={{ maxWidth:"80%", background: m.r==="user" ? `linear-gradient(135deg,${T.accent},${T.accentHover})` : T.bg2, border: m.r==="user" ? "none" : `1px solid ${T.border}`, borderRadius: m.r==="user" ? "13px 13px 3px 13px" : "13px 13px 13px 3px", padding:"0.55rem 0.9rem", fontSize:12.5, lineHeight:1.55, color: m.r==="user" ? "#fff" : T.text, fontFamily:"'DM Sans',sans-serif" }}>{m.t}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────────────── */}
      <section id="process" style={{ padding:"4rem 2rem 8rem", position:"relative", zIndex:1, background:T.bg3 }}>
        <div style={{ maxWidth:1050, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"5rem" }}>
            <div style={{ color:T.accent, fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:10.5, letterSpacing:"0.22em", textTransform:"uppercase", marginBottom:"1rem" }}>How It Works</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,4.5vw,3.5rem)", fontWeight:700, color:T.text }}>From Idea to Live<br />in Days, Not Weeks</h2>
          </div>
          <div className="proc-grid" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"1.25rem" }}>
            {[
              { num:"01", title:"Free Consult", desc:"We discuss your business, goals, and vision. No commitment required.", icon:"📞" },
              { num:"02", title:"Design",       desc:"A stunning, custom design tailored perfectly to your brand.",          icon:"🎨" },
              { num:"03", title:"Review",       desc:"You see the site, share feedback, and we perfect it together.",        icon:"✅" },
              { num:"04", title:"Go Live!",     desc:"Your website is live and customers start finding you online.",         icon:"🚀" },
            ].map((s, i) => (
              <div key={s.num} className="process-card" style={{ textAlign:"center", padding:"2.2rem 1.4rem", background:T.cardBg, border:`1.5px solid ${T.cardBorder}`, borderRadius:22, position:"relative", boxShadow:"0 2px 12px rgba(0,0,0,0.04)", animation:`fadeUp 0.6s ease ${i*0.1}s both` }}>
                <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:9.5, color:T.accent, fontWeight:800, letterSpacing:"0.18em", textTransform:"uppercase", position:"absolute", top:"1rem", right:"1.2rem", opacity:0.7 }}>STEP {s.num}</div>
                <div style={{ width:62, height:62, borderRadius:"50%", background:T.badgeBg, border:`1.5px solid ${T.badgeBorder}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 1.4rem", fontSize:26 }}>{s.icon}</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:700, marginBottom:"0.65rem", color:T.accent }}>{s.title}</h3>
                <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, fontSize:13.5, lineHeight:1.8 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────── */}
      <section style={{ padding:"8rem 2rem", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:800, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"4rem" }}>
            <div style={{ color:T.accent, fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:10.5, letterSpacing:"0.22em", textTransform:"uppercase", marginBottom:"1rem" }}>Happy Clients</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,4.5vw,3.5rem)", fontWeight:700, color:T.text }}>What They Say</h2>
          </div>
          <div style={{ background:T.cardBg, border:`1.5px solid ${T.borderAccent}`, borderRadius:28, padding:"3.5rem", boxShadow:`0 8px 40px ${T.accentGlow}`, position:"relative", minHeight:230, overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,${T.accent},transparent)` }}/>
            <div style={{ position:"absolute", top:"1rem", left:"2rem", fontFamily:"Georgia,serif", fontSize:80, color:T.accent, opacity:0.08, lineHeight:1 }}>"</div>
            <p style={{ fontFamily:"'Playfair Display',serif", fontSize:18, lineHeight:1.9, color:T.textSub, marginBottom:"2.5rem", fontStyle:"italic", position:"relative" }}>{testimonials[activeTesti].text}</p>
            <div style={{ display:"flex", alignItems:"center", gap:"1rem" }}>
              <div style={{ width:44, height:44, borderRadius:"50%", flexShrink:0, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:13, color:"#fff" }}>{testimonials[activeTesti].avatar}</div>
              <div>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, color:T.text }}>{testimonials[activeTesti].name}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", color:T.textMuted, fontSize:12.5, marginTop:2 }}>{testimonials[activeTesti].shop}</div>
              </div>
              <div style={{ marginLeft:"auto", fontSize:14 }}>{"⭐".repeat(testimonials[activeTesti].rating)}</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:"0.5rem", justifyContent:"center", marginTop:"1.5rem" }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTesti(i)} style={{ width: i===activeTesti ? 26 : 7, height:7, borderRadius:4, background: i===activeTesti ? T.accent : T.border, border:"none", cursor:"pointer", transition:"width 0.32s ease, background 0.32s ease" }}/>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ME ────────────────────────────────────────────────── */}
      <div style={{ padding:"0 2rem 8rem", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1160, margin:"0 auto", background:T.cardBg, border:`1.5px solid ${T.cardBorder}`, borderRadius:30, padding:"3.5rem 2.5rem", boxShadow:"0 4px 24px rgba(0,0,0,0.05)" }}>
          <div style={{ textAlign:"center", marginBottom:"3rem" }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(1.8rem,3vw,2.6rem)", fontWeight:700, color:T.text }}>Why Choose Sethi's?</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"2.5rem", textAlign:"center" }}>
            {[
              ["🏠","Local Expert",     "I live in Panipat. I know your market, your customers, and your competition."],
              ["⚡","48hr Delivery",    "Most websites are live within 48–72 hours of design approval."],
              ["🤖","AI-Enhanced",      "Add a smart AI agent for 24/7 customer support and lead capture."],
              ["🤝","Lifetime Support", "Always just a WhatsApp away for updates, edits, or anything you need."],
            ].map(([icon, title, desc]) => (
              <div key={title}>
                <div style={{ fontSize:34, marginBottom:"1rem" }}>{icon}</div>
                <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:17, marginBottom:"0.55rem", color:T.accent }}>{title}</div>
                <div style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, fontSize:13.5, lineHeight:1.8 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTACT ───────────────────────────────────────────────── */}
      <section id="contact" style={{ padding:"4rem 2rem 9rem", position:"relative", zIndex:1, background:T.bg3 }}>
        <div style={{ maxWidth:560, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"3.5rem" }}>
            <div style={{ color:T.accent, fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:10.5, letterSpacing:"0.22em", textTransform:"uppercase", marginBottom:"1rem" }}>Let's Work Together</div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(2rem,4.5vw,3.5rem)", fontWeight:700, marginBottom:"0.8rem", color:T.text }}>Get a Free Consultation</h2>
            <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, fontSize:15 }}>Fill the form — I'll call you within 2 hours.</p>
          </div>

          {submitted ? (
            <div style={{ background:T.cardBg, border:`1.5px solid ${T.borderAccent}`, borderRadius:26, padding:"4rem 3rem", textAlign:"center", animation:"fadeUp 0.6s ease", boxShadow:`0 8px 40px ${T.accentGlow}` }}>
              <div style={{ fontSize:60, marginBottom:"1.5rem" }}>🎉</div>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:700, color:T.accent, marginBottom:"1rem" }}>Thank You, {form.name}!</h3>
              <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textSub, lineHeight:1.85, fontSize:16 }}>I'll call <strong style={{ color:T.text }}>{form.phone}</strong> within 2 hours to discuss your website. 🙏</p>
              <a href="https://wa.me/919896817490" target="_blank" rel="noopener noreferrer" style={{ display:"inline-block", marginTop:"2rem", background:"linear-gradient(135deg,#25D366,#128C7E)", color:"#fff", padding:"0.8rem 1.8rem", borderRadius:50, textDecoration:"none", fontWeight:700, fontSize:14, boxShadow:"0 6px 20px rgba(37,211,102,0.3)", fontFamily:"'DM Sans',sans-serif" }}>💬 WhatsApp Instead</a>
            </div>
          ) : (
            <div style={{ background:T.cardBg, border:`1.5px solid ${T.cardBorder}`, borderRadius:26, padding:"2.8rem", boxShadow:"0 4px 24px rgba(0,0,0,0.06)" }}>
              {[
                { key:"name",  label:"Your Name *",    placeholder:"e.g. Rajesh Kumar",    type:"text" },
                { key:"shop",  label:"Business Name",  placeholder:"e.g. Kumar Electronics", type:"text" },
                { key:"phone", label:"Phone Number *", placeholder:"e.g. 98765 43210",     type:"tel"  },
              ].map(field => (
                <div key={field.key} style={{ marginBottom:"1.5rem" }}>
                  <label style={{ display:"block", fontSize:10.5, fontFamily:"'DM Sans',sans-serif", fontWeight:700, marginBottom:"0.6rem", color:T.textMuted, letterSpacing:"0.12em", textTransform:"uppercase" }}>{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key]}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    style={{ width:"100%", padding:"0.9rem 1.2rem", borderRadius:12, border:`1.5px solid ${T.border}`, background:T.inputBg, color:T.text, fontSize:14.5, outline:"none", fontFamily:"'DM Sans',sans-serif" }}
                    onFocus={e  => { e.target.style.borderColor = T.accent;  e.target.style.background = T.bg2; }}
                    onBlur={e   => { e.target.style.borderColor = T.border;  e.target.style.background = T.inputBg; }}
                  />
                </div>
              ))}

              <div style={{ marginBottom:"2rem" }}>
                <label style={{ display:"block", fontSize:10.5, fontFamily:"'DM Sans',sans-serif", fontWeight:700, marginBottom:"0.6rem", color:T.textMuted, letterSpacing:"0.12em", textTransform:"uppercase" }}>What do you need?</label>
                <select
                  value={form.service}
                  onChange={e => setForm({ ...form, service: e.target.value })}
                  style={{ width:"100%", padding:"0.9rem 1.2rem", borderRadius:12, border:`1.5px solid ${T.border}`, background:T.inputBg, color: form.service ? T.text : T.textMuted, fontSize:14.5, outline:"none", cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}
                >
                  <option value="">Select a service...</option>
                  <option value="shop">Shop / E-commerce Website</option>
                  <option value="restaurant">Restaurant / Food Website</option>
                  <option value="portfolio">Business Portfolio</option>
                  <option value="ai">AI Chat Agent Add-on</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <button
                onClick={handleSubmit}
                style={{ width:"100%", padding:"1.1rem", borderRadius:50, border:"none", background: form.name && form.phone ? `linear-gradient(135deg,${T.accent},${T.accentHover})` : T.border, color: form.name && form.phone ? "#fff" : T.textMuted, fontSize:15, fontWeight:700, cursor: form.name && form.phone ? "pointer" : "not-allowed", boxShadow: form.name && form.phone ? `0 8px 28px ${T.accentGlow}` : "none", fontFamily:"'DM Sans',sans-serif" }}
                onMouseEnter={e => { if (form.name && form.phone) e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
              >🚀 Request Free Consultation</button>
              <p style={{ textAlign:"center", fontFamily:"'DM Sans',sans-serif", color:T.textMuted, fontSize:13, marginTop:"1.2rem" }}>
                Or call directly: <a href="tel:+919896817490" style={{ color:T.accent, textDecoration:"none", fontWeight:700 }}>+91 98968 17490</a>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding:"2.5rem 2rem", borderTop:`1px solid ${T.border}`, position:"relative", zIndex:1, background:T.bg2 }}>
        <div style={{ maxWidth:1160, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"1rem" }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:"0.6rem", marginBottom:"0.4rem" }}>
              <div style={{ width:28, height:28, borderRadius:7, background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:14, color:"#fff" }}>S</div>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16, color:T.accent }}>Sethi's Freelance</span>
            </div>
            <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textMuted, fontSize:12 }}>Building digital futures for local businesses. 🚀</p>
          </div>
          <div style={{ display:"flex", gap:"1.5rem" }}>
            {["WhatsApp","Instagram","Facebook"].map(s => (
              <a key={s} href="#" style={{ fontFamily:"'DM Sans',sans-serif", color:T.textMuted, textDecoration:"none", fontSize:13 }}
                onMouseEnter={e => e.target.style.color = T.accent}
                onMouseLeave={e => e.target.style.color = T.textMuted}
              >{s}</a>
            ))}
          </div>
          <p style={{ fontFamily:"'DM Sans',sans-serif", color:T.textMuted, fontSize:12 }}>© {new Date().getFullYear()} Sethi's Freelance · Panipat, Haryana</p>
        </div>
      </footer>

      {/* WA Float */}
      <a href="https://wa.me/919896817490" target="_blank" rel="noopener noreferrer"
        style={{ position:"fixed", bottom:"5.5rem", right:"1.5rem", zIndex:7999, width:48, height:48, borderRadius:"50%", background:"linear-gradient(135deg,#25D366,#128C7E)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:21, textDecoration:"none", boxShadow:"0 5px 20px rgba(37,211,102,0.38)" }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.12)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        title="WhatsApp"
      >💬</a>

      {/* AI Float Button */}
      {!showAgent && (
        <button
          onClick={() => { setShowAgent(true); setAgentPulse(false); }}
          title="AI Assistant"
          style={{ position:"fixed", bottom:"1.5rem", right:"1.5rem", zIndex:8000, width:56, height:56, borderRadius:"50%", border:"none", background:`linear-gradient(135deg,${T.accent},${T.accentHover})`, color:"#fff", fontSize:23, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 6px 24px ${T.accentGlow}`, animation: agentPulse ? "agentPop 2.2s ease-in-out infinite" : "none", fontFamily:"inherit" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.12)"; e.currentTarget.style.animation = "none"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; if (agentPulse) e.currentTarget.style.animation = "agentPop 2.2s ease-in-out infinite"; }}
        >
          🤖
          {agentPulse && <span style={{ position:"absolute", top:-2, right:-2, width:14, height:14, borderRadius:"50%", background:"#10B981", border:`2px solid ${T.bg}`, animation:"pulse 2s infinite" }}/>}
        </button>
      )}

      {showAgent && <AIAgent onClose={() => setShowAgent(false)} theme={T} />}

      {/* Close theme picker on outside click */}
      {showThemePicker && <div style={{ position:"fixed", inset:0, zIndex:150 }} onClick={() => setShowThemePicker(false)}/>}
    </div>
  );
}
