// ds-page-plan: docs/plans/pages/AirbnbStayBooking.md 3765cb990ac21b42562656dad2353107deab0db2d22d637a8cb7d46b0e3b4093
import { useState, useEffect, useCallback, useMemo } from "react";
import { Card } from "@/components/Card";
import { Navigation } from "@/components/Navigation";
import { Callout } from "@/components/Callout";

import { Reviews } from "@/components/Reviews";
import { Tag } from "@/components/Tag";
import { Button } from "@/components/Button";
import "./ListingDetailPage.css";

export default function ListingDetailPage() {
  type CurrencyCode = "USD" | "HKD" | "EUR" | "JPY" | "GBP";
  type LangKey = "en-US" | "en-UK" | "zh-HK" | "ja-JP" | "fr-FR";

  const LANG_LABELS: Record<LangKey, string> = { "en-US": "English (US)", "en-UK": "English (UK)", "zh-HK": "\u7E41\u9AD4\u4E2D\u6587 (Hong Kong)", "ja-JP": "\u65E5\u672C\u8A9E (Japan)", "fr-FR": "Fran\u00E7ais (France)" };
  const CURRENCY_LABELS: Record<CurrencyCode, string> = { USD: "$", HKD: "HK$", EUR: "\u20AC", JPY: "\u00A5", GBP: "\u00A3" };
  const RATES: Record<CurrencyCode, number> = { USD: 1, HKD: 7.8, EUR: 0.92, JPY: 150, GBP: 0.79 };
  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const params = new URLSearchParams(window.location.search);
  const NIGHTLY_RATE = parseInt(params.get("price") || "280", 10); const CLEANING_FEE = 75; const SERVICE_FEE = 150;
  const PHOTOS = [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
  ];
  const REVIEWS = [
    { id: "r1", name: "Alex", date: "March 2026", text: "The cliffside views are absolutely breathtaking! Waking up to the sound of waves and the Dragon\u2019s Back trail right at your doorstep \u2014 pure magic." },
    { id: "r2", name: "Maria", date: "February 2026", text: "Mei-Ling is an incredible host. The villa is even more beautiful in person, and Shek O Beach is just stunning." },
    { id: "r3", name: "James", date: "January 2026", text: "Perfect peaceful getaway from the city. The village has amazing seafood and the hiking trail is world-class." },
    { id: "r4", name: "Yuki", date: "December 2025", text: "We had a wonderful stay. The location feels worlds away from central HK yet it\u2019s so accessible." },
  ];

  function convertPrice(usd: number, c: CurrencyCode): number { return Math.round(usd * RATES[c]); }
  function fmtPriceAttr(usd: number, c: CurrencyCode): string {
    const v = convertPrice(usd, c); const s = CURRENCY_LABELS[c];
    return (c === "HKD" || c === "EUR" || c === "JPY" || c === "GBP") ? `${s}${v.toLocaleString()}` : `${s}${v}`;
  }
  function buildCalendar(year: number, month: number): (number | null)[][] {
    const first = new Date(year, month, 1).getDay(); const days = new Date(year, month + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < first; i++) cells.push(null);
    for (let d = 1; d <= days; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    const weeks: (number | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
    return weeks;
  }
  function fmtShort(month: number, day: number): string { return `${MONTH_NAMES[month]} ${day}`; }
  function parseDate(s: string): { month: number; day: number } | null {
    const p = s.split(" "); if (p.length < 2) return null;
    const mi = MONTH_NAMES.indexOf(p[0] ?? ""); if (mi < 0) return null;
    return { month: mi, day: parseInt(p[1] ?? "1", 10) };
  }
  function calcNights(a: string, b: string): number {
    const d1 = parseDate(a); const d2 = parseDate(b); if (!d1 || !d2) return 5;
    return Math.max(1, Math.round((new Date(2026, d2.month, d2.day).getTime() - new Date(2026, d1.month, d1.day).getTime()) / 86400000));
  }

  const [feedback, setFeedback] = useState<string | null>(null);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [language, setLanguage] = useState<LangKey>("en-US");
  const [showGlobe, setShowGlobe] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [calMonth, setCalMonth] = useState(2);
  const [openCal, setOpenCal] = useState<"in" | "out" | null>(null);
  const [checkInMon, setCheckInMon] = useState("Mar");
  const [checkInDay, setCheckInDay] = useState("15");
  const [checkOutMon, setCheckOutMon] = useState("Mar");
  const [checkOutDay, setCheckOutDay] = useState("20");
  const [guests, setGuests] = useState(4);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const initialCheckIn = params.get("checkIn") || "Mar 15";
  const initialCheckOut = params.get("checkOut") || "Mar 20";
  const initialGuests = parseInt(params.get("guests") || "4", 10);
  const listingParams = { title: params.get("title") || "Shek O Cliffside Villa", location: params.get("location") || "Shek O, Hong Kong", rating: parseFloat(params.get("rating") || "4.96"), reviewCount: parseInt(params.get("reviews") || "142", 10) };
  const listingTitle = listingParams.location ? `${listingParams.title} \u00B7 ${listingParams.location}` : listingParams.title;

  useEffect(() => {
    const ci = parseDate(initialCheckIn); if (ci) { setCheckInMon(MONTH_NAMES[ci.month] ?? "Mar"); setCheckInDay(String(ci.day)); }
    const co = parseDate(initialCheckOut); if (co) { setCheckOutMon(MONTH_NAMES[co.month] ?? "Mar"); setCheckOutDay(String(co.day)); }
    if (initialGuests) setGuests(initialGuests);
  }, [initialCheckIn, initialCheckOut, initialGuests]);

  const checkIn = `${checkInMon} ${parseInt(checkInDay, 10)}`;
  const checkOut = `${checkOutMon} ${parseInt(checkOutDay, 10)}`;
  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);
  const nightlyTotal = NIGHTLY_RATE * nights;
  const totalBeforeTaxes = nightlyTotal + CLEANING_FEE + SERVICE_FEE;
  const showFeedback = (msg: string) => { setFeedback(msg); setTimeout(() => setFeedback(null), 3000); };
  const handleLogoClick = useCallback(() => { window.location.href = "/"; }, []);
  const handleHostClick = useCallback(() => { showFeedback("Hosting mode preview"); }, []);
  const handleGlobeClick = useCallback(() => { setShowGlobe((v) => !v); setShowProfile(false); }, []);
  const handleProfileClick = useCallback(() => { setShowProfile((v) => !v); setShowGlobe(false); }, []);
  const navigateToBooking = () => { window.location.href = `/booking?checkIn=${encodeURIComponent(checkIn)}&checkOut=${encodeURIComponent(checkOut)}&guests=${guests}&title=${encodeURIComponent(listingParams.title)}&location=${encodeURIComponent(listingParams.location)}&price=${NIGHTLY_RATE}&rating=${listingParams.rating}&reviews=${listingParams.reviewCount}`; };
  const prevMonth = () => setCalMonth((m) => (m <= 0 ? 11 : m - 1));
  const nextMonth = () => setCalMonth((m) => (m >= 11 ? 0 : m + 1));
  const pickCalDate = (day: number) => {
    const mon = MONTH_NAMES[calMonth] ?? "Mar"; const d = fmtShort(calMonth, day);
    if (openCal === "in") { setCheckInMon(mon); setCheckInDay(String(day)); if (calcNights(d, checkOut) < 1) { setCheckOutMon(mon); setCheckOutDay(String(Math.min(day + 5, 28))); } }
    else if (openCal === "out") { if (calcNights(checkIn, d) >= 1) { setCheckOutMon(mon); setCheckOutDay(String(day)); } }
    setOpenCal(null);
  };
  const calWeeks = buildCalendar(2026, calMonth);
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => { (e.target as HTMLImageElement).style.display = "none"; };
  const langKeys = Object.keys(LANG_LABELS) as LangKey[];
  const currKeys = Object.keys(CURRENCY_LABELS) as CurrencyCode[];

  return (
    <main className="page-LD" data-currency={currency}>
      {feedback && <div className="page-LD_feedback">{feedback}</div>}

      <section className="page-LD_header" data-section="nav">
        <button className="page-LD_logo" type="button" onClick={handleLogoClick} aria-label="Go to homepage">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#FF385C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M16 3c-2.5 0-4.7 2.1-7.4 7.7C5.8 16.5 4 20.8 4 23.8 4 27.3 6.8 30 10.2 30c2.2 0 4.1-1.2 5.8-3.3 1.7 2.1 3.6 3.3 5.8 3.3 3.4 0 6.2-2.7 6.2-6.2 0-3-1.8-7.3-4.6-13.1C20.7 5.1 18.5 3 16 3zm0 19.6c-1.8-2.2-3-4.3-3-6.1 0-1.7 1.3-3 3-3s3 1.3 3 3c0 1.8-1.2 3.9-3 6.1z" /></svg>
          <span className="page-LD_wordmark">airbnb</span>
        </button>
        <div className="page-LD_header-spacer" />
        <div className="page-LD_actions">
          <button className="page-LD_host-btn" type="button" onClick={handleHostClick}>Become a Host</button>
          <button className="page-LD_globe-btn" type="button" aria-label="Choose language" onClick={handleGlobeClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9z" /></svg>
          </button>
          <button className="page-LD_profile-pill" type="button" onClick={handleProfileClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>
            <span className="page-LD_avatar"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg></span>
          </button>
        </div>
        {showGlobe && (
          <div className="page-LD_popover page-LD_popover--globe">
            <h4>Language &amp; region</h4>
            <div className="page-LD_lang-list">{langKeys.map((k) => (<button key={k} type="button" className={`page-LD_lang-opt${language === k ? " page-LD_lang-opt--active" : ""}`} onClick={() => { setLanguage(k); setShowGlobe(false); }}>{LANG_LABELS[k]}</button>))}</div>
            <h4>Currency</h4>
            <div className="page-LD_curr-list">{currKeys.map((k) => (<button key={k} type="button" className={`page-LD_curr-opt${currency === k ? " page-LD_curr-opt--active" : ""}`} onClick={() => { setCurrency(k); setShowGlobe(false); }}>{k} {CURRENCY_LABELS[k]}</button>))}</div>
          </div>
        )}
        {showProfile && (
          <div className="page-LD_popover page-LD_popover--profile">
            <button type="button" className="page-LD_btn page-LD_btn--primary page-LD_btn--full" onClick={() => { setShowLogin(true); setShowProfile(false); }}>Log in</button>
            <button type="button" className="page-LD_btn page-LD_btn--secondary page-LD_btn--full" onClick={() => { setShowSignup(true); setShowProfile(false); }}>Sign up</button>
            <div className="page-LD_popover-divider" />
            <button type="button" className="page-LD_menu-link" onClick={() => { showFeedback("Airbnb your home"); setShowProfile(false); }}>Airbnb your home</button>
            <button type="button" className="page-LD_menu-link" onClick={() => { showFeedback("Help Centre"); setShowProfile(false); }}>Help Centre</button>
          </div>
        )}
      </section>

      <section className="page-LD_title-section" data-section="title">
        <h1 className="page-LD_title">{listingTitle}</h1>
        <p className="page-LD_subtitle">Entire coastal villa · 6 guests · 3 bedrooms · 4 beds · 3 baths</p>
      </section>

      <section className="page-LD_gallery" data-section="gallery">
        {PHOTOS.map((src, i) => (<div key={i} className={`page-LD_gallery-img page-LD_gallery-img--${i + 1}`}><img src={src} alt={`Villa photo ${i + 1}`} onError={handleImgError} /></div>))}
        <button type="button" className={`page-LD_gallery-heart${wishlisted ? " page-LD_gallery-heart--active" : ""}`} onClick={() => setWishlisted((v) => !v)} aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? "#FF385C" : "none"} stroke={wishlisted ? "#FF385C" : "currentColor"} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6C10 3 7 3 5 5s-2 5 0 7l7 7 7-7c2-2 2-5 0-7s-5-2-7 0z" /></svg>
        </button>
      </section>

      <div className="page-LD_content">
        <div className="page-LD_left">
          <section className="page-LD_section" data-section="about"><h2>About this stay</h2><p>Perched on the lush cliffs of Shek O, this stunning coastal villa offers panoramic views of the South China Sea and the iconic Dragon\u2019s Back headland. Beautifully designed with natural timber finishes, floor-to-ceiling windows, a tropical garden, and an outdoor soaking tub, it\u2019s the perfect escape from the buzz of central Hong Kong \u2014 yet only 20 minutes from the city by MTR.</p></section>
          <section className="page-LD_section page-LD_host-card" data-section="host">
            <div className="page-LD_host-avatar"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg></div>
            <div className="page-LD_host-info"><h3>Hosted by Mei-Ling · Superhost · 8 years hosting</h3><p className="page-LD_host-stats">{"\u2605 4.96 · 142 reviews"}</p><p className="page-LD_host-bio">Welcome to my cliffside home! I grew up in Shek O and love sharing this hidden gem with travellers. Whether you want to hike Dragon\u2019s Back at sunrise or enjoy fresh seafood at the village, I\u2019ll make sure your stay is unforgettable.</p><p className="page-LD_host-details">Languages: English, Cantonese, Mandarin</p><p className="page-LD_host-details">Response time: within 30 mins</p></div>
          </section>
          <section className="page-LD_section" data-section="reviews">
            <h2>{"\u2605 " + listingParams.rating.toFixed(2) + " \u00B7 " + listingParams.reviewCount + " reviews"}</h2>
            <Reviews variant="summary" overallRating={listingParams.rating} totalReviews={listingParams.reviewCount} />
            <div className="page-LD_reviews-grid">
              <Reviews variant="card" reviewerName="Alex" reviewDate="March 2026" comment="Absolutely stunning property! The ocean views are breathtaking and the villa is even better than the photos." />
              <Reviews variant="card" reviewerName="Maria" reviewDate="February 2026" comment="Perfect getaway. The pool area is incredible and the beach access is unbeatable." />
              <Reviews variant="card" reviewerName="James" reviewDate="January 2026" comment="Beautiful villa with everything you need. The kitchen is well-equipped and the bedrooms are very comfortable." />
            </div>
          </section>
          <section className="page-LD_section" data-section="amenities-facilities"><h3>Facilities &amp; Amenities</h3><div className="page-LD_amenity-grid">
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12a10 10 0 0 1 14 0" /><path d="M7 15a7 7 0 0 1 10 0" /><path d="M9.5 18a4 4 0 0 1 5 0" /><circle cx="12" cy="21" r="1" fill="currentColor" /></svg><span>Wifi</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h16" /><path d="M5 10v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /><path d="M3 10h1" /><path d="M20 10h1" /></svg><span>Kitchen</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="2" /><path d="M14 10c2-1 4 0 5 2" /><path d="M2 16q3-2 6 0t6 0 6 0" /><path d="M2 20q3-2 6 0t6 0 6 0" /></svg><span>Pool</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M10 17V7h3a3 3 0 0 1 0 6h-3" /></svg><span>Parking</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M12 5l-2.5 1.5" /><path d="M12 5l2.5 1.5" /><path d="M12 19l-2.5-1.5" /><path d="M12 19l2.5-1.5" /><path d="M4.2 7l15.6 9" /><path d="M4.2 7l1-2.8" /><path d="M4.2 7l2.8 1" /><path d="M19.8 17l-1 2.8" /><path d="M19.8 17l-2.8-1" /><path d="M19.8 7l-15.6 9" /><path d="M19.8 7l-1-2.8" /><path d="M19.8 7l-2.8 1" /><path d="M4.2 17l1 2.8" /><path d="M4.2 17l2.8-1" /></svg><span>Air conditioning</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a4 4 0 0 0-8 0v2" /></svg><span>Washer</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M12 7v4" /></svg><span>Dryer</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg><span>TV</span></div>
          </div></section>
          <section className="page-LD_section" data-section="amenities-transit"><h3>Nearby &amp; Transit</h3><div className="page-LD_amenity-grid">
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><path d="M17.5 19H9a7 7 0 1 1 0-14h8.5" /><path d="M21 12l-4-4m4 4l-4 4" /></svg><span>Beach  · 2 min walk</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /><path d="M2 12h19.6" /></svg><span>Bus stop  · 5 min walk</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M4 11h16M12 3v18" /></svg><span>Metro  · 10 min drive</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><path d="M3 6h18" /></svg><span>Grocery  · 3 min walk</span></div>
          </div></section>
          <section className="page-LD_section" data-section="amenities-dining"><h3>Local Venues &amp; Dining</h3><div className="page-LD_amenity-grid">
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /></svg><span>Nobu Malibu  · 5 min drive</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" /><path d="M12 6v6l4 2" /></svg><span>Malibu Farm  · 3 min walk</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg><span>The Surf Lodge  · 7 min drive</span></div>
            <div className="page-LD_amenity-row"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /></svg><span>Duke&apos;s Malibu  · 4 min drive</span></div>
          </div></section>
        </div>

        <div className="page-LD_right">
          <div className="page-LD_callout-wrap">
            <Callout variant="highlight" title="Rare find!" description="This place is usually booked." />
          </div>
          <section className="page-LD_reserve-card" data-section="reserve">
            <div className="page-LD_reserve-price-row">
              <span data-currency-price={fmtPriceAttr(NIGHTLY_RATE, currency)}><strong className="page-LD_reserve-price-val">${convertPrice(NIGHTLY_RATE, currency)}</strong><span> night</span></span>
              <span className="page-LD_reserve-rating">{"\u2605 " + listingParams.rating.toFixed(2) + " \u00B7 " + listingParams.reviewCount + " reviews"}</span>
            </div>
            <div className="page-LD_reserve-dates">
              <div className="page-LD_reserve-date-field" onClick={() => setOpenCal(openCal === "in" ? null : "in")}><span className="page-LD_reserve-field-label">CHECK-IN</span><span className="page-LD_reserve-field-val">{checkIn}</span></div>
              <div className="page-LD_reserve-date-field" onClick={() => setOpenCal(openCal === "out" ? null : "out")}><span className="page-LD_reserve-field-label">CHECKOUT</span><span className="page-LD_reserve-field-val">{checkOut}</span></div>
            </div>
            {openCal && (<div className="page-LD_cal-popover">
              <div className="page-LD_cal-nav"><button type="button" className="page-LD_btn page-LD_btn--tertiary" onClick={(e) => { e.stopPropagation(); prevMonth(); }}>{"\u2039"}</button><span>{MONTH_NAMES[calMonth]} 2026</span><button type="button" className="page-LD_btn page-LD_btn--tertiary" onClick={(e) => { e.stopPropagation(); nextMonth(); }}>{"\u203A"}</button></div>
              <div className="page-LD_cal-grid">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (<span key={`h-${i}`} className="page-LD_cal-dow">{d}</span>))}
                {calWeeks.flat().map((day, i) => day === null ? <span key={`e-${i}`} /> : (<button key={`d-${i}`} type="button" className={`page-LD_btn ${fmtShort(calMonth, day) === checkIn || fmtShort(calMonth, day) === checkOut ? "page-LD_btn--primary" : "page-LD_btn--secondary"} page-LD_cal-day`} onClick={(e) => { e.stopPropagation(); pickCalDate(day); }}>{String(day)}</button>))}
              </div>
            </div>)}
            <div className="page-LD_reserve-guests"><span className="page-LD_reserve-field-label">GUESTS</span><div className="page-LD_guest-stepper"><button type="button" className="page-LD_btn page-LD_btn--secondary" onClick={() => setGuests((g) => Math.max(1, g - 1))}>{"\u2212"}</button><span>{guests} guest{guests !== 1 ? "s" : ""}</span><button type="button" className="page-LD_btn page-LD_btn--secondary" onClick={() => setGuests((g) => Math.min(16, g + 1))}>+</button></div></div>
            <Button variant="primary" fullWidth onClick={navigateToBooking}>Reserve</Button>
            <p className="page-LD_reserve-caption">You won&apos;t be charged yet</p>
            <div className="page-LD_reserve-items">
              <div className="page-LD_reserve-item-row"><span>{fmtPriceAttr(NIGHTLY_RATE, currency)} × {nights} nights</span><span>{fmtPriceAttr(nightlyTotal, currency)}</span></div>
              <div className="page-LD_reserve-item-row"><span>Cleaning fee</span><span>{fmtPriceAttr(CLEANING_FEE, currency)}</span></div>
              <div className="page-LD_reserve-item-row"><span>Service fee</span><span>{fmtPriceAttr(SERVICE_FEE, currency)}</span></div>
            </div>
            <hr className="page-LD_reserve-divider" />
            <div className="page-LD_reserve-total-row"><span>Total before taxes</span><strong>{fmtPriceAttr(totalBeforeTaxes, currency)}</strong></div>
          </section>
        </div>
      </div>

      <footer className="page-LD_footer">
        <div className="page-LD_footer-cols">
          <div className="page-LD_footer-col"><h4>Support</h4><ul><li>Help Centre</li><li>AirCover</li><li>Anti-discrimination</li><li>Disability support</li><li>Cancellation options</li><li>Report neighbourhood concern</li></ul></div>
          <div className="page-LD_footer-col"><h4>Hosting</h4><ul><li>Airbnb your home</li><li>AirCover for Hosts</li><li>Hosting resources</li></ul></div>
          <div className="page-LD_footer-col"><h4>Airbnb</h4><ul><li>Newsroom</li><li>New features</li><li>Careers</li><li>Investors</li></ul></div>
        </div>
        <div className="page-LD_footer-bottom"><span>{"\u00A9 2026 Airbnb, Inc. \u00B7 Privacy \u00B7 Terms \u00B7 Sitemap"}</span>
          <div className="page-LD_footer-social"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg></div>
        </div>
      </footer>

      {showLogin && (<div className="page-LD_modal-backdrop" onClick={() => setShowLogin(false)}><div className="page-LD_modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="page-LD_modal-head"><h2>Log in</h2><button type="button" className="page-LD_btn page-LD_btn--tertiary" onClick={() => setShowLogin(false)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button></div>
        <div className="page-LD_field"><label className="page-LD_field-label">Email</label><input className="page-LD_input" placeholder="you@example.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} /></div>
        <div className="page-LD_field"><label className="page-LD_field-label">Password</label><input className="page-LD_input" placeholder="Enter your password" /></div>
        <button type="button" className="page-LD_btn page-LD_btn--primary page-LD_btn--full" onClick={() => { setShowLogin(false); showFeedback("Logged in as Guest"); }}>Log in</button>
        <p className="page-LD_modal-foot">{"Don\u2019t have an account? "}<button type="button" className="page-LD_link-btn" onClick={() => { setShowLogin(false); setShowSignup(true); }}>Sign up</button></p>
      </div></div>)}
      {showSignup && (<div className="page-LD_modal-backdrop" onClick={() => setShowSignup(false)}><div className="page-LD_modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="page-LD_modal-head"><h2>Sign up</h2><button type="button" className="page-LD_btn page-LD_btn--tertiary" onClick={() => setShowSignup(false)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button></div>
        <div className="page-LD_field"><label className="page-LD_field-label">Email</label><input className="page-LD_input" placeholder="you@example.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} /></div>
        <div className="page-LD_field"><label className="page-LD_field-label">Password</label><input className="page-LD_input" placeholder="Create a password" /></div>
        <button type="button" className="page-LD_btn page-LD_btn--primary page-LD_btn--full" onClick={() => { setShowSignup(false); showFeedback("Account created as Guest"); }}>Create account</button>
        <p className="page-LD_modal-foot">Already have an account? <button type="button" className="page-LD_link-btn" onClick={() => { setShowSignup(false); setShowLogin(true); }}>Log in</button></p>
      </div></div>)}
    </main>
  );
}
