// ds-page-plan: docs/plans/pages/AirbnbStayBooking.md 3765cb990ac21b42562656dad2353107deab0db2d22d637a8cb7d46b0e3b4093
import { useState, useCallback } from "react";
import { Card } from "@/components/Card";
import { Navigation } from "@/components/Navigation";
import { Chips } from "@/components/Chips";
import { Tabs } from "@/components/Tabs";
import "./HomePage.css";

export default function HomePage() {
  type CurrencyCode = "USD" | "HKD" | "EUR" | "JPY" | "GBP";
  type LangKey = "en-US" | "en-UK" | "zh-HK" | "ja-JP" | "fr-FR";

  const LANG_LABELS: Record<LangKey, string> = {
    "en-US": "English (US)", "en-UK": "English (UK)",
    "zh-HK": "\u7E41\u9AD4\u4E2D\u6587 (Hong Kong)", "ja-JP": "\u65E5\u672C\u8A9E (Japan)", "fr-FR": "Fran\u00E7ais (France)",
  };
  const CURRENCY_LABELS: Record<CurrencyCode, string> = { USD: "$", HKD: "HK$", EUR: "\u20AC", JPY: "\u00A5", GBP: "\u00A3" };
  const RATES: Record<CurrencyCode, number> = { USD: 1, HKD: 7.8, EUR: 0.92, JPY: 150, GBP: 0.79 };
  const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const LISTINGS = [
    { id: "listing-1", title: "Shek O Cliffside Villa", location: "Shek O, Hong Kong", pricePerNight: 280, rating: 4.96, reviewCount: 142, isSuperhost: true, category: "beach" },
    { id: "listing-2", title: "Sai Kung Waterfront Glasshouse", location: "Sai Kung, Hong Kong", pricePerNight: 240, rating: 4.91, reviewCount: 98, category: "beach" },
    { id: "listing-3", title: "Niseko Powder Timber Chalet", location: "Niseko, Hokkaido", pricePerNight: 360, rating: 4.98, reviewCount: 174, isSuperhost: true, category: "mountain" },
    { id: "listing-4", title: "Jiufen Misty Mountain Loft", location: "New Taipei, Taiwan", pricePerNight: 165, rating: 4.88, reviewCount: 119, category: "mountain" },
    { id: "listing-5", title: "Central Heritage Loft", location: "Central, Hong Kong", pricePerNight: 195, rating: 4.85, reviewCount: 210, category: "city" },
    { id: "listing-6", title: "Shibuya Skyline Penthouse", location: "Tokyo, Japan", pricePerNight: 230, rating: 4.92, reviewCount: 163, isSuperhost: true, category: "city" },
    { id: "listing-7", title: "Arashiyama Cedar Machiya", location: "Kyoto, Japan", pricePerNight: 275, rating: 4.97, reviewCount: 151, isSuperhost: true, category: "cabin" },
    { id: "listing-8", title: "Alishan Cypress Forest Cabin", location: "Chiayi, Taiwan", pricePerNight: 185, rating: 4.89, reviewCount: 87, category: "cabin" },
  ];

  function convertPrice(usd: number, c: CurrencyCode): number { return Math.round(usd * RATES[c]); }
  function fmtPriceAttr(usd: number, c: CurrencyCode): string {
    const v = convertPrice(usd, c); const s = CURRENCY_LABELS[c];
    if (c === "HKD" || c === "EUR" || c === "JPY" || c === "GBP") return `${s}${v.toLocaleString()}`;
    return `${s}${v}`;
  }
  function buildCalendar(year: number, month: number): (number | null)[][] {
    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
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
    const diff = Math.round((new Date(2026, d2.month, d2.day).getTime() - new Date(2026, d1.month, d1.day).getTime()) / 86400000);
    return diff > 0 ? diff : 1;
  }

  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [language, setLanguage] = useState<LangKey>("en-US");
  const [showGlobe, setShowGlobe] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchTab, setSearchTab] = useState<null | "where" | "dates" | "guests" | "bar">(null);
  const [pickingCheckout, setPickingCheckout] = useState(false);
  const toDayVal = (s: string) => {
    const parts = s.split(" ");
    const m = MONTH_NAMES.indexOf(parts[0] || "");
    const d = parseInt(parts[1] || "0", 10);
    return (m >= 0 ? m : 0) * 100 + d;
  };
  const CONTINENTS: Record<string, string[]> = {
    Asia: ["Hong Kong", "Japan", "Taiwan", "South Korea"],
    Europe: ["France", "Italy", "United Kingdom", "Switzerland"],
    "North America": ["United States", "Canada"],
    Oceania: ["Australia", "New Zealand"]
  };
  const [searchDest, setSearchDest] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [wishlisted, setWishlisted] = useState<Set<string>>(new Set());
  const [feedback, setFeedback] = useState<string | null>(null);
  const [calMonth, setCalMonth] = useState(2);
  const [checkIn, setCheckIn] = useState("Mar 15");
  const [checkOut, setCheckOut] = useState("Mar 20");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [activeChips, setActiveChips] = useState<Set<string>>(new Set());

  const CHIP_OPTIONS = [
    { id: "free-cancellation", label: "Free cancellation" },
    { id: "superhost", label: "Superhost" },
    { id: "beachfront", label: "Beachfront" },
    { id: "pool", label: "Pool" },
    { id: "instant-book", label: "Instant Book" },
  ];

  const toggleChip = useCallback((id: string) => {
    setActiveChips((prev) => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }, []);

  const filtered = LISTINGS.filter((l) => {
    if (selectedCategory !== "all" && l.category !== selectedCategory) return false;
    if (appliedSearch && !l.location.toLowerCase().includes(appliedSearch.toLowerCase()) && !l.title.toLowerCase().includes(appliedSearch.toLowerCase())) return false;
    if (activeChips.has("superhost") && !l.isSuperhost) return false;
    if (activeChips.has("beachfront") && l.category !== "beach") return false;
    return true;
  });

  const stopWishlistBubble = useCallback((e: React.SyntheticEvent) => {
    const t = e.nativeEvent.target;
    if (t instanceof Element && (t.closest("button") || t.closest("[aria-label*='wishlist' i]") || t.closest("[class*='wishlist']") || t.closest("[class*='heart']"))) {
      e.stopPropagation();
    }
  }, []);
  const toggleWishlist = useCallback((id: string) => {
    setWishlisted((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  }, []);
  const navigateToListing = (listing: typeof LISTINGS[number]) => { window.location.href = `/listing?id=${encodeURIComponent(listing.id)}&title=${encodeURIComponent(listing.title)}&location=${encodeURIComponent(listing.location)}&price=${listing.pricePerNight}&rating=${listing.rating}&reviews=${listing.reviewCount}`; };
  const showFeedback = (msg: string) => { setFeedback(msg); setTimeout(() => setFeedback(null), 3000); };
  const handleLogoClick = useCallback(() => { window.location.href = "/"; }, []);
  const handleHostClick = useCallback(() => { showFeedback("Hosting mode preview"); }, []);
  const handleGlobeClick = useCallback(() => { setShowGlobe((v) => !v); setShowProfile(false); }, []);
  const handleProfileClick = useCallback(() => { setShowProfile((v) => !v); setShowGlobe(false); }, []);
  const handleSegmentClick = useCallback((e: React.MouseEvent) => {
    const el = e.target as HTMLElement;
    const btn = el.closest("button") || el;
    const txt = ((btn.textContent || "") + " " + (btn.getAttribute("aria-label") || "")).toLowerCase();
    if (btn.closest("button")?.querySelector("svg") || (btn.className && String(btn.className).includes("search-btn"))) {
      setSearchTab("bar");
    } else if (txt.includes("check") || txt.includes("week") || txt.includes("date")) {
      setPickingCheckout(false);
      setSearchTab("dates");
    } else if (txt.includes("who") || txt.includes("guest")) {
      setSearchTab("guests");
    } else if (txt.includes("where") || txt.includes("anywhere")) {
      setSearchTab("where");
    } else {
      setSearchTab("bar");
    }
  }, []);
  const pickDest = (d: string) => { setSearchDest(d); setAppliedSearch(d); setSearchTab(null); };
  const prevMonth = () => setCalMonth((m) => (m <= 0 ? 11 : m - 1));
  const nextMonth = () => setCalMonth((m) => (m >= 11 ? 0 : m + 1));
  const pickCheckIn = (day: number) => {
    const d = fmtShort(calMonth, day); setCheckIn(d);
    if (calcNights(d, checkOut) < 1) setCheckOut(fmtShort(calMonth, Math.min(day + 5, 28)));
  };
  const pickCheckOut = (day: number) => { const d = fmtShort(calMonth, day); if (calcNights(checkIn, d) >= 1) setCheckOut(d); };
  const calWeeks = buildCalendar(2026, calMonth);

  return (
    <main className="page-Home" data-currency={currency}>
      {feedback && <div className="page-Home_feedback">{feedback}</div>}

      {searchTab && (
        <div className="page-Home_overlay-backdrop page-Home_overlay-backdrop--blur" onClick={() => setSearchTab(null)}>
          {searchTab === "bar" ? (
            <div className="page-Home_engulf-bar" onClick={(e) => e.stopPropagation()}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF385C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4.35-4.35" /></svg>
              <input
                autoFocus
                className="page-Home_engulf-input"
                placeholder="Where do you want to go? (e.g. Hong Kong, Kyoto, Niseko, Taiwan...)"
                value={searchDest}
                onChange={(e) => { setSearchDest(e.target.value); setAppliedSearch(e.target.value); }}
                onKeyDown={(e) => { if (e.key === "Enter") setSearchTab(null); }}
              />
              {searchDest && (
                <button type="button" className="page-Home_btn page-Home_btn--tertiary" onClick={() => { setSearchDest(""); setAppliedSearch(""); }}>Clear</button>
              )}
              <button type="button" className="page-Home_engulf-submit" onClick={() => setSearchTab(null)}>Search</button>
            </div>
          ) : (
          <div className={`page-Home_overlay-panel page-Home_overlay-panel--compact page-Home_overlay-panel--${searchTab}`} onClick={(e) => e.stopPropagation()}>
            <div className="page-Home_overlay-header">
              <h2>{searchTab === "where" ? "Where to?" : searchTab === "dates" ? (pickingCheckout ? "Select check-out" : "Select check-in") : searchTab === "guests" ? "Who is coming?" : "Search stays"}</h2>
              <button type="button" className="page-Home_btn page-Home_btn--tertiary" onClick={() => setSearchTab(null)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button>
            </div>
            {searchTab === "where" && (
              <div className="page-Home_overlay-section">
                <input className="page-Home_input" placeholder="Search destinations" value={searchDest} onChange={(e) => { setSearchDest(e.target.value); setAppliedSearch(e.target.value); }} />
                {Object.entries(CONTINENTS).map(([cont, countries]) => (
                  <div key={cont} className="page-Home_continent-group">
                    <div className="page-Home_continent-title">{cont}</div>
                    <div className="page-Home_country-list">
                      {countries.map((c) => (
                        <button key={c} type="button" className="page-Home_country-row" onClick={() => pickDest(c)}>
                          <span>{c}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {searchTab === "dates" && (
              <div className="page-Home_overlay-section">
                <div className="page-Home_cal-nav">
                  <button type="button" className="page-Home_btn page-Home_btn--tertiary" onClick={prevMonth}>{"\u2039"}</button>
                  <span>{MONTH_NAMES[calMonth]} 2026</span>
                  <button type="button" className="page-Home_btn page-Home_btn--tertiary" onClick={nextMonth}>{"\u203A"}</button>
                </div>
                <div className="page-Home_cal-grid">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (<span key={`h-${i}`} className="page-Home_cal-dow">{d}</span>))}
                  {calWeeks.flat().map((day, i) => {
                    if (day === null) return <span key={`e-${i}`} />;
                    const dStr = fmtShort(calMonth, day);
                    const isStart = dStr === checkIn;
                    const isEnd = dStr === checkOut;
                    const dObj = toDayVal(dStr);
                    const sObj = toDayVal(checkIn);
                    const eObj = toDayVal(checkOut);
                    const inRange = !!(dObj && sObj && eObj && dObj > sObj && dObj < eObj);
                    return (
                      <button key={`d-${i}`} type="button"
                        className={`page-Home_btn ${isStart || isEnd ? "page-Home_btn--primary" : "page-Home_btn--secondary"} page-Home_cal-day${inRange ? " page-Home_cal-day--range" : ""}`}
                        onClick={() => {
                          if (!pickingCheckout) {
                            setCheckIn(dStr);
                            setCheckOut(dStr);
                            setPickingCheckout(true);
                          } else {
                            if (dObj && sObj && dObj >= sObj) {
                              setCheckOut(dStr);
                            } else {
                              setCheckOut(checkIn);
                              setCheckIn(dStr);
                            }
                            setPickingCheckout(false);
                          }
                        }}>
                        {String(day)}
                      </button>
                    );
                  })}
                </div>
                <div className="page-Home_date-summary"><span>Check-in: {checkIn}</span><span>Check-out: {checkOut}</span></div>
                <div className="page-Home_overlay-actions"><button type="button" className="page-Home_btn page-Home_btn--primary" onClick={() => setSearchTab(null)}>Done</button></div>
              </div>
            )}
            {searchTab === "guests" && (
              <div className="page-Home_overlay-section">
                {[
                  { label: "Adults", val: adults, set: setAdults, min: 1, max: 16 },
                  { label: "Children", val: children, set: setChildren, min: 0, max: 10 },
                  { label: "Infants", val: infants, set: setInfants, min: 0, max: 5 },
                ].map((g) => (
                  <div className="page-Home_stepper-row" key={g.label}>
                    <span>{g.label}</span>
                    <div className="page-Home_stepper-btns">
                      <button type="button" className="page-Home_btn page-Home_btn--secondary" onClick={() => g.set((v: number) => Math.max(g.min, v - 1))}>{"\u2212"}</button>
                      <span className="page-Home_stepper-val">{g.val}</span>
                      <button type="button" className="page-Home_btn page-Home_btn--secondary" onClick={() => g.set((v: number) => Math.min(g.max, v + 1))}>+</button>
                    </div>
                  </div>
                ))}
                <div className="page-Home_overlay-actions"><button type="button" className="page-Home_btn page-Home_btn--primary" onClick={() => setSearchTab(null)}>Done</button></div>
              </div>
            )}
          </div>
          )}
        </div>
      )}

      <section className="page-Home_header" data-section="nav">
        <button className="page-Home_logo" type="button" onClick={handleLogoClick} aria-label="Go to homepage">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#FF385C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 3c-2.5 0-4.7 2.1-7.4 7.7C5.8 16.5 4 20.8 4 23.8 4 27.3 6.8 30 10.2 30c2.2 0 4.1-1.2 5.8-3.3 1.7 2.1 3.6 3.3 5.8 3.3 3.4 0 6.2-2.7 6.2-6.2 0-3-1.8-7.3-4.6-13.1C20.7 5.1 18.5 3 16 3zm0 19.6c-1.8-2.2-3-4.3-3-6.1 0-1.7 1.3-3 3-3s3 1.3 3 3c0 1.8-1.2 3.9-3 6.1z" />
          </svg>
          <span className="page-Home_wordmark" style={{ color: "#FF385C", fontWeight: 700, letterSpacing: "-0.03em", fontSize: "21px" }}>airbnb</span>
        </button>
        <div className={"page-Home_search-wrap" + (searchTab === "bar" ? " page-Home_search-wrap--hidden" : searchTab ? " page-Home_search-wrap--expanded" : "")} onClickCapture={handleSegmentClick}><Navigation variant="expanded" onSearchClick={() => {}} /></div>
        <div className="page-Home_actions">
          <button className="page-Home_host-btn" type="button" onClick={handleHostClick}>Become a Host</button>
          <button className="page-Home_globe-btn" type="button" aria-label="Choose language" onClick={handleGlobeClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9z" /></svg>
          </button>
          <button className="page-Home_profile-pill" type="button" onClick={handleProfileClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>
            <span className="page-Home_avatar"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg></span>
          </button>
        </div>
        {showGlobe && (
          <div className="page-Home_popover page-Home_popover--globe">
            <h4>Language &amp; region</h4>
            <div className="page-Home_lang-list">
              {Object.entries(LANG_LABELS).map(([k, label]) => (
                <button key={k} type="button" className={`page-Home_lang-opt${language === k ? " page-Home_lang-opt--active" : ""}`} onClick={() => { setLanguage(k as LangKey); setShowGlobe(false); }}>{label}</button>
              ))}
            </div>
            <h4>Currency</h4>
            <div className="page-Home_curr-list">
              {(Object.keys(CURRENCY_LABELS) as CurrencyCode[]).map((k) => (
                <button key={k} type="button" className={`page-Home_curr-opt${currency === k ? " page-Home_curr-opt--active" : ""}`} onClick={() => { setCurrency(k); setShowGlobe(false); }}>{k} {CURRENCY_LABELS[k]}</button>
              ))}
            </div>
          </div>
        )}
        {showProfile && (
          <div className="page-Home_popover page-Home_popover--profile">
            <button type="button" className="page-Home_btn page-Home_btn--primary page-Home_btn--full" onClick={() => { setShowLogin(true); setShowProfile(false); }}>Log in</button>
            <button type="button" className="page-Home_btn page-Home_btn--secondary page-Home_btn--full" onClick={() => { setShowSignup(true); setShowProfile(false); }}>Sign up</button>
            <div className="page-Home_popover-divider" />
            <button type="button" className="page-Home_menu-link" onClick={() => { showFeedback("Airbnb your home"); setShowProfile(false); }}>Airbnb your home</button>
            <button type="button" className="page-Home_menu-link" onClick={() => { showFeedback("Help Centre"); setShowProfile(false); }}>Help Centre</button>
          </div>
        )}
      </section>

      <section className="page-Home_categories" data-section="categories">
        <Tabs items={[{ id: "all", label: "All stays", content: null }, { id: "beach", label: "Beach", content: null }, { id: "mountain", label: "Mountain", content: null }, { id: "city", label: "City", content: null }, { id: "cabin", label: "Cabin", content: null }]} defaultTab="all" onTabChange={setSelectedCategory} />
        <div className="page-Home_chips-row">
          {CHIP_OPTIONS.map((chip) => (
            <Chips key={chip.id} label={chip.label} selected={activeChips.has(chip.id)} onClick={() => toggleChip(chip.id)} />
          ))}
        </div>
      </section>

      {wishlisted.size > 0 && (
        <div className="page-Home_saved-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF385C" stroke="#FF385C" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6C10 3 7 3 5 5s-2 5 0 7l7 7 7-7c2-2 2-5 0-7s-5-2-7 0z" /></svg>
          <span>Saved stays: {wishlisted.size}</span>
        </div>
      )}

      {(appliedSearch || activeChips.size > 0) && (
        <div className="page-Home_results-summary">
          <span>Showing {filtered.length} curated stay{filtered.length !== 1 ? "s" : ""}</span>
          <button type="button" className="page-Home_btn page-Home_btn--secondary" onClick={() => { setAppliedSearch(""); setSearchDest(""); setSelectedCategory("all"); setActiveChips(new Set()); }}>Reset filters</button>
        </div>
      )}

      <section className="page-Home_listings" data-section="listings">
        {filtered.length === 0 ? <p>No stays found</p> : filtered.map((listing) => (
          <div key={listing.id} onClick={stopWishlistBubble}>
            <div data-currency-price={fmtPriceAttr(listing.pricePerNight, currency)} onClick={(e) => { const t = e.target as HTMLElement; if (t && (t.closest("button") || t.closest("[aria-label*='wishlist' i]") || t.closest("[class*='wishlist']") || t.closest("[class*='heart']"))) return; navigateToListing(listing); }}>
            <Card variant="listing" title={listing.title} location={listing.location} pricePerNight={convertPrice(listing.pricePerNight, currency)} rating={listing.rating} reviewCount={listing.reviewCount} isSuperhost={listing.isSuperhost} isWishlisted={wishlisted.has(listing.id)} onWishlistClick={() => toggleWishlist(listing.id)} />
            </div>
          </div>
        ))}
      </section>

      <footer className="page-Home_footer">
        <div className="page-Home_footer-cols">
          <div className="page-Home_footer-col"><h4>Support</h4><ul><li>Help Centre</li><li>AirCover</li><li>Anti-discrimination</li><li>Disability support</li><li>Cancellation options</li><li>Report neighbourhood concern</li></ul></div>
          <div className="page-Home_footer-col"><h4>Hosting</h4><ul><li>Airbnb your home</li><li>AirCover for Hosts</li><li>Hosting resources</li></ul></div>
          <div className="page-Home_footer-col"><h4>Airbnb</h4><ul><li>Newsroom</li><li>New features</li><li>Careers</li><li>Investors</li></ul></div>
        </div>
        <div className="page-Home_footer-bottom">
          <span>{"\u00A9 2026 Airbnb, Inc. \u00B7 Privacy \u00B7 Terms \u00B7 Sitemap"}</span>
          <div className="page-Home_footer-social">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
          </div>
        </div>
      </footer>

      {showLogin && (
        <div className="page-Home_modal-backdrop" onClick={() => setShowLogin(false)}>
          <div className="page-Home_modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="page-Home_modal-head"><h2>Log in</h2><button type="button" className="page-Home_btn page-Home_btn--tertiary" onClick={() => setShowLogin(false)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button></div>
            <div className="page-Home_field"><label className="page-Home_field-label">Email</label><input className="page-Home_input" placeholder="you@example.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} /></div>
            <div className="page-Home_field"><label className="page-Home_field-label">Password</label><input className="page-Home_input" placeholder="Enter your password" /></div>
            <button type="button" className="page-Home_btn page-Home_btn--primary page-Home_btn--full" onClick={() => { setShowLogin(false); showFeedback("Logged in as Guest"); }}>Log in</button>
            <p className="page-Home_modal-foot">{"Don\u2019t have an account? "}<button type="button" className="page-Home_link-btn" onClick={() => { setShowLogin(false); setShowSignup(true); }}>Sign up</button></p>
          </div>
        </div>
      )}
      {showSignup && (
        <div className="page-Home_modal-backdrop" onClick={() => setShowSignup(false)}>
          <div className="page-Home_modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="page-Home_modal-head"><h2>Sign up</h2><button type="button" className="page-Home_btn page-Home_btn--tertiary" onClick={() => setShowSignup(false)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button></div>
            <div className="page-Home_field"><label className="page-Home_field-label">Email</label><input className="page-Home_input" placeholder="you@example.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} /></div>
            <div className="page-Home_field"><label className="page-Home_field-label">Password</label><input className="page-Home_input" placeholder="Create a password" /></div>
            <button type="button" className="page-Home_btn page-Home_btn--primary page-Home_btn--full" onClick={() => { setShowSignup(false); showFeedback("Account created as Guest"); }}>Create account</button>
            <p className="page-Home_modal-foot">Already have an account? <button type="button" className="page-Home_link-btn" onClick={() => { setShowSignup(false); setShowLogin(true); }}>Log in</button></p>
          </div>
        </div>
      )}
    </main>
  );
}
