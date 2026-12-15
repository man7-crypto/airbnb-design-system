// ds-page-plan: docs/plans/pages/AirbnbStayBooking.md 3765cb990ac21b42562656dad2353107deab0db2d22d637a8cb7d46b0e3b4093
import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Navigation } from "@/components/Navigation";
import { Callout } from "@/components/Callout";
import { TextInput } from "@/components/TextInput";
import "./BookingConfirmationPage.css";

export default function BookingConfirmationPage() {
  type CurrencyCode = "USD" | "HKD" | "EUR" | "JPY" | "GBP";
  type LangKey = "en-US" | "en-UK" | "zh-HK" | "ja-JP" | "fr-FR";
  const LANG_LABELS: Record<LangKey, string> = { "en-US": "English (US)", "en-UK": "English (UK)", "zh-HK": "\u7E41\u9AD4\u4E2D\u6587 (Hong Kong)", "ja-JP": "\u65E5\u672C\u8A9E (Japan)", "fr-FR": "Fran\u00E7ais (France)" };
  const CURRENCY_LABELS: Record<CurrencyCode, string> = { USD: "$", HKD: "HK$", EUR: "\u20AC", JPY: "\u00A5", GBP: "\u00A3" };
  const RATES: Record<CurrencyCode, number> = { USD: 1, HKD: 7.8, EUR: 0.92, JPY: 150, GBP: 0.79 };
  function convertPrice(usd: number, c: CurrencyCode): number { return Math.round(usd * RATES[c]); }
  function fmtPriceAttr(usd: number, c: CurrencyCode): string {
    const v = convertPrice(usd, c); const s = CURRENCY_LABELS[c];
    return (c === "HKD" || c === "EUR" || c === "JPY" || c === "GBP") ? `${s}${v.toLocaleString()}` : `${s}${v}`;
  }
  const MONTHS: Record<string, number> = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
  function parseDateStr(s: string): Date | null {
    const parts = s.split(" "); if (parts.length < 2) return null;
    const mon = parts[0]; const day = parts[1]; if (!mon || !day) return null;
    const m = MONTHS[mon]; if (m === undefined) return null;
    return new Date(2026, m - 1, parseInt(day, 10));
  }
  function calcNights(a: string, b: string): number {
    const d1 = parseDateStr(a); const d2 = parseDateStr(b); if (!d1 || !d2) return 5;
    return Math.max(1, Math.round((d2.getTime() - d1.getTime()) / 86400000));
  }
  const NIGHTLY_RATE = parseInt(params.get("price") || "280", 10); const CLEANING_FEE = 75; const SERVICE_FEE = 150;
  const listingTitle = params.get("title") || "Shek O Cliffside Villa";
  const listingLocation = params.get("location") || "Shek O, Hong Kong";
  const listingRating = parseFloat(params.get("rating") || "4.96");
  const listingReviews = parseInt(params.get("reviews") || "142", 10);
  const LANG_OPTIONS: { key: LangKey; label: string }[] = [
    { key: "en-US", label: "English (US)" }, { key: "en-UK", label: "English (UK)" },
    { key: "zh-HK", label: "\u7E41\u9AD4\u4E2D\u6587 (Hong Kong)" }, { key: "ja-JP", label: "\u65E5\u672C\u8A9E (Japan)" }, { key: "fr-FR", label: "Fran\u00E7ais (France)" },
  ];
  const CURR_OPTIONS: { key: CurrencyCode; label: string }[] = [
    { key: "USD", label: "USD $" }, { key: "HKD", label: "HKD HK$" }, { key: "EUR", label: "EUR \u20AC" }, { key: "JPY", label: "JPY \u00A5" }, { key: "GBP", label: "GBP \u00A3" },
  ];
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [language, setLanguage] = useState<LangKey>("en-US");
  const [showGlobe, setShowGlobe] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", email: "", cardNumber: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [signupEmail, setSignupEmail] = useState("");

  const params = new URLSearchParams(window.location.search);
  const checkIn = params.get("checkIn") || "Mar 15";
  const checkOut = params.get("checkOut") || "Mar 20";
  const guests = parseInt(params.get("guests") || "4", 10);
  const nights = calcNights(checkIn, checkOut);
  const nightlyTotal = NIGHTLY_RATE * nights;
  const total = nightlyTotal + CLEANING_FEE + SERVICE_FEE;

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleLogoClick = useCallback(() => { window.location.href = "/"; }, []);
  const handleHostClick = useCallback(() => { showFeedback("Hosting mode preview"); }, []);
  const handleGlobeClick = useCallback(() => { setShowGlobe((v) => !v); setShowProfile(false); }, []);
  const handleProfileClick = useCallback(() => { setShowProfile((v) => !v); setShowGlobe(false); }, []);

  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleChange = (field: string) => (value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format";
    if (!formData.cardNumber.trim()) newErrors.cardNumber = "Card number is required";
    else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ""))) newErrors.cardNumber = "Card number must be 16 digits";
    if (!formData.expiry.trim()) newErrors.expiry = "Expiry is required";
    else if (!/^\d{2}\/\d{2}$/.test(formData.expiry)) newErrors.expiry = "Expiry must be MM/YY";
    if (!formData.cvv.trim()) newErrors.cvv = "CVV is required";
    else if (!/^\d{3}$/.test(formData.cvv)) newErrors.cvv = "CVV must be 3 digits";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setConfirmed(true);
  };

  const globePopover = showGlobe && (
    <div className="page-BC_popover page-BC_popover--globe">
      <h4>Language &amp; region</h4>
      <div className="page-BC_lang-list">
        {LANG_OPTIONS.map((o) => (
          <button key={o.key} type="button" className={`page-BC_lang-opt${language === o.key ? " page-BC_lang-opt--active" : ""}`} onClick={() => { setLanguage(o.key); setShowGlobe(false); }}>{o.label}</button>
        ))}
      </div>
      <h4>Currency</h4>
      <div className="page-BC_curr-list">
        {CURR_OPTIONS.map((o) => (
          <button key={o.key} type="button" className={`page-BC_curr-opt${currency === o.key ? " page-BC_curr-opt--active" : ""}`} onClick={() => { setCurrency(o.key); setShowGlobe(false); }}>{o.label}</button>
        ))}
      </div>
    </div>
  );

  const profilePopover = showProfile && (
    <div className="page-BC_popover page-BC_popover--profile">
      <Button variant="primary" fullWidth onClick={() => { setShowLogin(true); setShowProfile(false); }}>Log in</Button>
      <Button variant="secondary" fullWidth onClick={() => { setShowSignup(true); setShowProfile(false); }}>Sign up</Button>
      <div className="page-BC_popover-divider" />
      <button type="button" className="page-BC_menu-link" onClick={() => { showFeedback("Airbnb your home"); setShowProfile(false); }}>Airbnb your home</button>
      <button type="button" className="page-BC_menu-link" onClick={() => { showFeedback("Help Centre"); setShowProfile(false); }}>Help Centre</button>
    </div>
  );

  if (confirmed) {
    return (
      <main className="page-BC">
        <section className="page-BC_header" data-section="nav">
          <Navigation variant="compact" onLogoClick={handleLogoClick} onHostClick={handleHostClick} onGlobeClick={handleGlobeClick} onProfileClick={handleProfileClick} />
          {globePopover}
          {profilePopover}
        </section>
        <div className="page-BC_confirmed">
          <div className="page-BC_confirmed-icon">{"\u2713"}</div>
          <h2 className="page-BC_confirmed-title">Booking confirmed! (Ref: HK-2026-8492)</h2>
          <p className="page-BC_confirmed-subtitle">Your trip to {listingTitle} is booked.</p>
          <div className="page-BC_confirmed-details">
            <p><strong>Check-in:</strong> {checkIn}</p>
            <p><strong>Checkout:</strong> {checkOut}</p>
            <p><strong>Guests:</strong> {guests}</p>
            <p><strong>Total:</strong> {fmtPriceAttr(total, currency)}</p>
          </div>
          <div className="page-BC_summary-wrap">
            <Card variant="summary" category="Entire villa" title={listingTitle} rating={listingRating} reviewCount={listingReviews} isSuperhost={true} nightlyTotal={nightlyTotal} nights={nights} cleaningFee={CLEANING_FEE} serviceFee={SERVICE_FEE} total={total} />
          </div>
          <Button variant="primary" size="m" onClick={() => { window.location.href = "/"; }}>Back to Home</Button>
        </div>
        <footer className="page-BC_footer">
          <div className="page-BC_footer-cols">
            <div className="page-BC_footer-col"><h4>Support</h4><ul><li>Help Centre</li><li>AirCover</li><li>Anti-discrimination</li><li>Disability support</li><li>Cancellation options</li><li>Report neighbourhood concern</li></ul></div>
            <div className="page-BC_footer-col"><h4>Hosting</h4><ul><li>Airbnb your home</li><li>AirCover for Hosts</li><li>Hosting resources</li></ul></div>
            <div className="page-BC_footer-col"><h4>Airbnb</h4><ul><li>Newsroom</li><li>New features</li><li>Careers</li><li>Investors</li></ul></div>
          </div>
          <div className="page-BC_footer-bottom"><span>{"\u00A9 2026 Airbnb, Inc. \u00B7 Privacy \u00B7 Terms \u00B7 Sitemap"}</span>
            <div className="page-BC_footer-social"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg></div>
          </div>
        </footer>
      </main>
    );
  }

  return (
    <main className="page-BC">
      {feedback && <div className="page-BC_feedback">{feedback}</div>}

      <section className="page-BC_header" data-section="nav">
        <Navigation variant="compact" onLogoClick={handleLogoClick} onHostClick={handleHostClick} onGlobeClick={handleGlobeClick} onProfileClick={handleProfileClick} />
        {globePopover}
        {profilePopover}
      </section>

      <div className="page-BC_content">
        <div className="page-BC_left">
          <h1 className="page-BC_heading">Confirm and pay</h1>
          <div className="page-BC_callout-wrap">
            <Callout variant="info" title="Good to know" description="Free cancellation for 48 hours" />
          </div>
          <form className="page-BC_booking-form" data-section="booking-form" onSubmit={handleSubmit}>
            <TextInput label="Full name" placeholder="John Doe" value={formData.fullName} onChange={handleChange("fullName")} errorMessage={errors.fullName} />
            <TextInput label="Email" placeholder="john@example.com" value={formData.email} onChange={handleChange("email")} errorMessage={errors.email} />
            <TextInput label="Card number" placeholder="1234 5678 9012 3456" value={formData.cardNumber} onChange={handleChange("cardNumber")} errorMessage={errors.cardNumber} />
            <div className="page-BC_form-row">
              <TextInput label="Expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleChange("expiry")} errorMessage={errors.expiry} />
              <TextInput label="CVV" placeholder="123" value={formData.cvv} onChange={handleChange("cvv")} errorMessage={errors.cvv} />
            </div>
            <Button variant="primary" size="m" type="submit">Confirm &amp; Pay</Button>
          </form>
        </div>
        <div className="page-BC_right">
          <div className="page-BC_summary-wrap">
            <Card variant="summary" category="Entire villa" title={listingTitle} rating={listingRating} reviewCount={listingReviews} isSuperhost={true} nightlyTotal={nightlyTotal} nights={nights} cleaningFee={CLEANING_FEE} serviceFee={SERVICE_FEE} total={total} />
          </div>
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

      {showLogin && (
        <div className="page-BC_modal-backdrop" onClick={() => setShowLogin(false)}>
          <div className="page-BC_modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="page-BC_modal-head">
              <h2>Log in</h2>
              <Button variant="tertiary" size="s" onClick={() => setShowLogin(false)}>{"\u2715"}</Button>
            </div>
            <TextInput label="Email" placeholder="you@example.com" value={loginEmail} onChange={setLoginEmail} />
            <TextInput label="Password" placeholder="Enter your password" type="text" />
            <Button variant="primary" fullWidth onClick={() => { setShowLogin(false); showFeedback("Logged in as Guest"); }}>Log in</Button>
            <p className="page-BC_modal-foot">{"Don\u2019t have an account? "}
              <button type="button" className="page-BC_link-btn" onClick={() => { setShowLogin(false); setShowSignup(true); }}>Sign up</button>
            </p>
          </div>
        </div>
      )}

      {showSignup && (
        <div className="page-BC_modal-backdrop" onClick={() => setShowSignup(false)}>
          <div className="page-BC_modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="page-BC_modal-head">
              <h2>Sign up</h2>
              <Button variant="tertiary" size="s" onClick={() => setShowSignup(false)}>{"\u2715"}</Button>
            </div>
            <TextInput label="Email" placeholder="you@example.com" value={signupEmail} onChange={setSignupEmail} />
            <TextInput label="Password" placeholder="Create a password" type="text" />
            <Button variant="primary" fullWidth onClick={() => { setShowSignup(false); showFeedback("Account created as Guest"); }}>Create account</Button>
            <p className="page-BC_modal-foot">Already have an account?{" "}
              <button type="button" className="page-BC_link-btn" onClick={() => { setShowSignup(false); setShowLogin(true); }}>Log in</button>
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
