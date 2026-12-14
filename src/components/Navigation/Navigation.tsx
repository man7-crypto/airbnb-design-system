import { forwardRef } from "react";
import "./Navigation.css";

export interface NavigationProps {
  variant?: "header" | "compact" | "expanded";
  locationText?: string;
  dateText?: string;
  guestText?: string;
  showNotificationDot?: boolean;
  onLogoClick?: () => void;
  onSearchClick?: () => void;
  onHostClick?: () => void;
  onGlobeClick?: () => void;
  onProfileClick?: () => void;
}

function AirbnbLogo() {
  return (
    <svg className="ds-navigation__logo-icon" width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16 2C15.2 2 14.5 2.5 14 3.2L5 18.6c-1.7 2.9-2 5.2-1 7.2 1 1.8 3 2.8 5.4 2.8 2.2 0 4.2-1.2 6.6-3.6 2.4 2.4 4.4 3.6 6.6 3.6 2.4 0 4.4-1 5.4-2.8 1-2 .7-4.3-1-7.2L18 3.2C17.5 2.5 16.8 2 16 2zm0 5.4L21.8 18c1 1.7 1.2 3 .8 4-.4.8-1.4 1.2-2.8 1.2-1.8 0-3.4-1.2-5-3.4l-.8-1.2-.8 1.2c-1.6 2.2-3.2 3.4-5 3.4-1.4 0-2.4-.4-2.8-1.2-.4-1-.2-2.3.8-4L16 7.4z" />
    </svg>
  );
}

function SearchIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="7" cy="7" r="5" />
      <path d="M11 11l3.5 3.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 6h18" />
      <path d="M3 12h18" />
      <path d="M3 18h18" />
    </svg>
  );
}

function AvatarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
    </svg>
  );
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  {
    variant = "header",
    locationText = "Anywhere",
    dateText = "Any week",
    guestText = "Add guests",
    showNotificationDot = false,
    onLogoClick,
    onSearchClick,
    onHostClick,
    onGlobeClick,
    onProfileClick,
  },
  ref,
) {
  const navClass = `ds-navigation ds-navigation--${variant}`;

  const logoButton = (
    <button className="ds-navigation__logo-btn" data-testid="ds-navigation-logo" type="button" onClick={onLogoClick}>
      <AirbnbLogo />
      <span className="ds-navigation__wordmark">airbnb</span>
    </button>
  );

  const actionsGroup = (
    <div className="ds-navigation__actions">
      <button className="ds-navigation__host-btn" data-testid="ds-navigation-host" type="button" onClick={onHostClick}>Become a Host</button>
      <button className="ds-navigation__globe-btn" data-testid="ds-navigation-globe" type="button" aria-label="Choose language" onClick={onGlobeClick}>
        <GlobeIcon />
      </button>
      <button className="ds-navigation__profile-pill" data-testid="ds-navigation-profile" type="button" onClick={onProfileClick}>
        <HamburgerIcon />
        <span className="ds-navigation__avatar">
          <AvatarIcon />
        </span>
        {showNotificationDot && <span className="ds-navigation__notif-dot" data-testid="ds-navigation-notif" />}
      </button>
    </div>
  );

  if (variant === "expanded") {
    return (
      <nav ref={ref} className={navClass} data-testid="ds-navigation">
        <div className="ds-navigation__expanded-search" data-testid="ds-navigation-search">
          <button className="ds-navigation__segment" type="button" onClick={onSearchClick}>
            <span className="ds-navigation__segment-label">Where</span>
            <span className="ds-navigation__segment-value">{locationText}</span>
          </button>
          <span className="ds-navigation__segment-divider" aria-hidden="true" />
          <button className="ds-navigation__segment" type="button" onClick={onSearchClick}>
            <span className="ds-navigation__segment-label">Check in</span>
            <span className="ds-navigation__segment-value">{dateText}</span>
          </button>
          <span className="ds-navigation__segment-divider" aria-hidden="true" />
          <button className="ds-navigation__segment" type="button" onClick={onSearchClick}>
            <span className="ds-navigation__segment-label">Check out</span>
            <span className="ds-navigation__segment-value">{dateText}</span>
          </button>
          <span className="ds-navigation__segment-divider" aria-hidden="true" />
          <button className="ds-navigation__segment" type="button" onClick={onSearchClick}>
            <span className="ds-navigation__segment-label">Who</span>
            <span className="ds-navigation__segment-value">{guestText}</span>
          </button>
          <button className="ds-navigation__search-btn" data-testid="ds-navigation-search-btn" type="button" onClick={onSearchClick} aria-label="Search">
            <SearchIcon size={16} />
          </button>
        </div>
      </nav>
    );
  }

  return (
    <nav ref={ref} className={navClass} data-testid="ds-navigation">
      {logoButton}
      {variant === "header" && (
        <button className="ds-navigation__search-pill" data-testid="ds-navigation-search" type="button" onClick={onSearchClick}>
          <span className="ds-navigation__search-text">
            <span>{locationText}</span>
            <span className="ds-navigation__search-divider" aria-hidden="true">|</span>
            <span>{dateText}</span>
            <span className="ds-navigation__search-divider" aria-hidden="true">|</span>
            <span>{guestText}</span>
          </span>
          <span className="ds-navigation__search-icon-btn" aria-hidden="true">
            <SearchIcon />
          </span>
        </button>
      )}
      {actionsGroup}
    </nav>
  );
});
