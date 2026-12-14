import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button";
import "./Card.css";

/* ── Icon helpers (inline SVGs) ── */

function HeartIcon({ filled }: { filled?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

/* ── Carousel dots (visual only) ── */

function CarouselDots({ count, active = 0 }: { count: number; active?: number }) {
  if (!count || count <= 1) return null;
  return (
    <div className="ds-card__dots" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`ds-card__dot${i === active ? " ds-card__dot--active" : ""}`}
        />
      ))}
    </div>
  );
}

/* ── Superhost badge ── */

function SuperhostBadge() {
  return (
    <span className="ds-card__superhost">Superhost</span>
  );
}

/* ── Price display helper ── */

function PriceDisplay({
  originalPrice,
  pricePerNight,
}: {
  originalPrice?: number;
  pricePerNight: number;
}) {
  return (
    <span className="ds-card__price">
      {originalPrice != null && (
        <span className="ds-card__price-original">${originalPrice}</span>
      )}
      <span className="ds-card__price-current">${pricePerNight} night</span>
    </span>
  );
}

/* ── Rating display helper ── */

function RatingDisplay({
  rating,
  reviewCount,
}: {
  rating: number;
  reviewCount?: number;
}) {
  return (
    <span className="ds-card__rating">
      <StarIcon />
      <span>{rating.toFixed(2)}</span>
      {reviewCount != null && <span> ({reviewCount})</span>}
    </span>
  );
}

/* ── Itemized row helper (reserve / summary) ── */

function ItemRow({
  label,
  value,
  discount,
}: {
  label: string;
  value: number | string;
  discount?: boolean;
}) {
  const displayValue =
    typeof value === "number"
      ? `$${value.toLocaleString()}`
      : value;
  return (
    <div className="ds-card__item-row">
      <span className={discount ? "ds-card__item-label ds-card__item-label--discount" : "ds-card__item-label"}>
        {label}
      </span>
      <span className={discount ? "ds-card__item-value ds-card__item-value--discount" : "ds-card__item-value"}>
        {displayValue}
      </span>
    </div>
  );
}

/* ── Props ── */

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  variant?: "listing" | "compact" | "room" | "reserve" | "summary";
  location?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  dates?: string;
  pricePerNight?: number;
  originalPrice?: number;
  total?: number;
  rating?: number;
  reviewCount?: number;
  isSuperhost?: boolean;
  imageCount?: number;
  onWishlistClick?: () => void;
  isWishlisted?: boolean;
  onClose?: () => void;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  nightlyTotal?: number;
  nights?: number;
  longStayDiscount?: number;
  cleaningFee?: number;
  serviceFee?: number;
  totalBeforeTaxes?: number;
  onReserve?: () => void;
  category?: string;
}

/* ── Render helpers per variant ── */

function renderListing(props: CardProps): ReactNode {
  const {
    location,
    subtitle,
    dates,
    pricePerNight,
    originalPrice,
    total,
    rating,
    reviewCount,
    isSuperhost,
    imageCount,
    onWishlistClick,
    isWishlisted,
  } = props;

  return (
    <div className="ds-card__inner ds-card__inner--listing">
      <div className="ds-card__image-wrapper">
        <div className="ds-card__image-placeholder" />
        {isSuperhost && <SuperhostBadge />}
        <button
          className="ds-card__wishlist-btn"
          type="button"
          onClick={onWishlistClick}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <HeartIcon filled={isWishlisted} />
        </button>
        <CarouselDots count={imageCount ?? 0} />
      </div>
      <div className="ds-card__content">
        <div className="ds-card__row ds-card__row--header">
          <span className="ds-card__location">{location}</span>
          <RatingDisplay rating={rating ?? 0} reviewCount={reviewCount} />
        </div>
        {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
        <p className="ds-card__dates">{dates}</p>
        <PriceDisplay originalPrice={originalPrice} pricePerNight={pricePerNight ?? 0} />
        {total != null && (
          <p className="ds-card__total">${total.toLocaleString()} total</p>
        )}
      </div>
    </div>
  );
}

function renderCompact(props: CardProps): ReactNode {
  const {
    title,
    subtitle,
    dates,
    pricePerNight,
    originalPrice,
    total,
    rating,
    reviewCount,
    imageCount,
    onWishlistClick,
    isWishlisted,
    onClose,
  } = props;

  return (
    <div className="ds-card__inner ds-card__inner--compact">
      <div className="ds-card__image-wrapper">
        <div className="ds-card__image-placeholder" />
        {onClose && (
          <button
            className="ds-card__close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        )}
        <button
          className="ds-card__wishlist-btn"
          type="button"
          onClick={onWishlistClick}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <HeartIcon filled={isWishlisted} />
        </button>
        <CarouselDots count={imageCount ?? 0} />
      </div>
      <div className="ds-card__content ds-card__content--compact">
        <div className="ds-card__row ds-card__row--header">
          <span className="ds-card__title">{title}</span>
          <RatingDisplay rating={rating ?? 0} reviewCount={reviewCount} />
        </div>
        {subtitle && <p className="ds-card__subtitle ds-card__subtitle--compact">{subtitle}</p>}
        <div className="ds-card__row">
          <PriceDisplay originalPrice={originalPrice} pricePerNight={pricePerNight ?? 0} />
          <span className="ds-card__dates">{dates}</span>
        </div>
        {total != null && (
          <p className="ds-card__total">${total.toLocaleString()} total</p>
        )}
      </div>
    </div>
  );
}

function renderRoom(props: CardProps): ReactNode {
  const { title, description, onClose } = props;

  return (
    <div className="ds-card__inner ds-card__inner--room">
      <div className="ds-card__image-wrapper ds-card__image-wrapper--room">
        <div className="ds-card__image-placeholder" />
        {onClose && (
          <button
            className="ds-card__close-btn ds-card__close-btn--room"
            type="button"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        )}
      </div>
      <div className="ds-card__content">
        <h3 className="ds-card__room-title">{title}</h3>
        <p className="ds-card__room-desc">{description}</p>
      </div>
    </div>
  );
}

function renderReserve(props: CardProps): ReactNode {
  const {
    pricePerNight,
    originalPrice,
    rating,
    reviewCount,
    checkIn,
    checkOut,
    guests,
    nightlyTotal,
    nights,
    longStayDiscount,
    cleaningFee,
    serviceFee,
    totalBeforeTaxes,
    onReserve,
  } = props;

  return (
    <div className="ds-card__inner ds-card__inner--reserve">
      {/* Header: price + rating */}
      <div className="ds-card__reserve-header">
        <div className="ds-card__reserve-price">
          {originalPrice != null && (
            <span className="ds-card__price-strikethrough">${originalPrice}</span>
          )}
          <span className="ds-card__price-bold">${pricePerNight}</span>
          <span> night</span>
        </div>
        <RatingDisplay rating={rating ?? 0} reviewCount={reviewCount} />
      </div>

      {/* Date/guest grid */}
      <div className="ds-card__reserve-grid">
        <div className="ds-card__reserve-cell">
          <span className="ds-card__reserve-label">CHECK-IN</span>
          <span className="ds-card__reserve-value">{checkIn}</span>
        </div>
        <div className="ds-card__reserve-cell">
          <span className="ds-card__reserve-label">CHECKOUT</span>
          <span className="ds-card__reserve-value">{checkOut}</span>
        </div>
        <div className="ds-card__reserve-cell ds-card__reserve-cell--full">
          <span className="ds-card__reserve-label">GUESTS</span>
          <span className="ds-card__reserve-value">{guests}</span>
        </div>
      </div>

      {/* Reserve button */}
      <Button variant="primary" fullWidth onClick={onReserve}>
        Reserve
      </Button>

      <p className="ds-card__reserve-caption">You won&apos;t be charged yet</p>

      {/* Itemized rows */}
      <div className="ds-card__reserve-items">
        <ItemRow label={`${nightlyTotal ?? 0} x ${nights ?? 0} nights`} value={nightlyTotal ?? 0} />
        {longStayDiscount != null && (
          <ItemRow label="Long stay discount" value={Math.abs(longStayDiscount)} discount />
        )}
        <ItemRow label="Cleaning fee" value={cleaningFee ?? 0} />
        <ItemRow label="Service fee" value={serviceFee ?? 0} />
      </div>

      <hr className="ds-card__divider" />

      <div className="ds-card__reserve-total">
        <span className="ds-card__reserve-total-label">Total before taxes</span>
        <span className="ds-card__reserve-total-value">${(totalBeforeTaxes ?? 0).toLocaleString()}</span>
      </div>
    </div>
  );
}

function renderSummary(props: CardProps): ReactNode {
  const {
    category,
    title,
    rating,
    reviewCount,
    isSuperhost,
    nightlyTotal,
    nights,
    longStayDiscount,
    cleaningFee,
    serviceFee,
    total,
  } = props;

  return (
    <div className="ds-card__inner ds-card__inner--summary">
      {/* Top: thumbnail + info */}
      <div className="ds-card__summary-top">
        <div className="ds-card__summary-thumb" />
        <div className="ds-card__summary-info">
          <p className="ds-card__summary-category">{category}</p>
          <h3 className="ds-card__summary-title">{title}</h3>
          <div className="ds-card__summary-meta">
            <RatingDisplay rating={rating ?? 0} reviewCount={reviewCount} />
            {isSuperhost && (
              <>
                <span className="ds-card__meta-sep">·</span>
                <SuperhostBadge />
              </>
            )}
          </div>
        </div>
      </div>

      {/* AirCover row */}
      <p className="ds-card__aircover">
        Your booking is protected by <strong>aircover</strong>
      </p>

      <hr className="ds-card__divider" />

      {/* Price details */}
      <h4 className="ds-card__price-details-title">Price details</h4>
      <div className="ds-card__reserve-items">
        <ItemRow label={`${nightlyTotal ?? 0} x ${nights ?? 0} nights`} value={nightlyTotal ?? 0} />
        {longStayDiscount != null && (
          <ItemRow label="Long stay discount" value={Math.abs(longStayDiscount)} discount />
        )}
        <ItemRow label="Cleaning fee" value={cleaningFee ?? 0} />
        <ItemRow label="Service fee" value={serviceFee ?? 0} />
      </div>

      <hr className="ds-card__divider" />

      <div className="ds-card__reserve-total">
        <span className="ds-card__reserve-total-label">Total (USD)</span>
        <span className="ds-card__reserve-total-value">${(total ?? 0).toLocaleString()}</span>
      </div>
    </div>
  );
}

/* ── Main Card component ── */

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(props, ref) {
  const { variant, className, ...rest } = props;

  const classes = [
    "ds-card",
    `ds-card--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  let inner: ReactNode;
  switch (variant) {
    case "listing":
      inner = renderListing(props);
      break;
    case "compact":
      inner = renderCompact(props);
      break;
    case "room":
      inner = renderRoom(props);
      break;
    case "reserve":
      inner = renderReserve(props);
      break;
    case "summary":
      inner = renderSummary(props);
      break;
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {inner}
    </div>
  );
});
