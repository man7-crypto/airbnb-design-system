import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Reviews.css";

export interface ReviewsProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "summary" | "card";
  overallRating?: number;
  totalReviews?: number;
  reviewerName?: string;
  reviewDate?: string;
  comment?: string;
}

const CATEGORIES = [
  { label: "Cleanliness", score: 4.8 },
  { label: "Accuracy", score: 4.9 },
  { label: "Check-in", score: 4.7 },
  { label: "Communication", score: 5.0 },
  { label: "Location", score: 4.9 },
  { label: "Value", score: 4.6 },
];

function getInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase() || "?";
}

function StarRow({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="ds-reviews__stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < full ? "ds-reviews__star ds-reviews__star--filled" : "ds-reviews__star"} aria-hidden="true">★</span>
      ))}
    </span>
  );
}

export const Reviews = forwardRef<HTMLDivElement, ReviewsProps>(function Reviews(
  {
    variant = "card",
    overallRating = 0,
    totalReviews = 0,
    reviewerName = "",
    reviewDate = "",
    comment = "",
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-reviews", `ds-reviews--${variant}`, className].filter(Boolean).join(" ");

  if (variant === "summary") {
    return (
      <div ref={ref} className={classes} data-testid="ds-reviews" {...rest}>
        <div className="ds-reviews__header">
          <span className="ds-reviews__rating">★ {overallRating.toFixed(2)}</span>
          <span className="ds-reviews__count">· {totalReviews} reviews</span>
        </div>
        <div className="ds-reviews__categories">
          {CATEGORIES.map((cat) => (
            <div key={cat.label} className="ds-reviews__category-row">
              <span className="ds-reviews__category-label">{cat.label}</span>
              <div className="ds-reviews__category-bar">
                <div className="ds-reviews__category-bar-fill" style={{ width: `${(cat.score / 5) * 100}%` }} />
              </div>
              <span className="ds-reviews__category-score">{cat.score.toFixed(1)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={ref} className={classes} data-testid="ds-reviews" {...rest}>
      <div className="ds-reviews__avatar" aria-hidden="true">
        <span className="ds-reviews__avatar-initial">{getInitial(reviewerName)}</span>
      </div>
      <div className="ds-reviews__body">
        <div className="ds-reviews__meta">
          <span className="ds-reviews__name">{reviewerName}</span>
          <span className="ds-reviews__date">{reviewDate}</span>
        </div>
        <StarRow rating={5} />
        <p className="ds-reviews__comment">{comment}</p>
      </div>
    </div>
  );
});
