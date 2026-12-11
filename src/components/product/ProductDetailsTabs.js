"use client";

import { useEffect, useMemo, useState } from "react";
import { getCurrentSession } from "../auth/authStorage";
import { reviewSchema } from "./reviewSchema";
import {
  getProductReviewSummary,
  isSavedReview,
  readSavedProductReviews,
  readSavedReviewStore,
} from "./reviewStorage";

const initialForm = {
  rating: 5,
  name: "",
  comment: "",
};

const TABS = [
  { id: "craft", label: "Description & Craftsmanship" },
  { id: "care", label: "Fabric & Care" },
  { id: "shipping", label: "Shipping & Returns" },
  { id: "reviews", label: "Customer Reviews" },
];

function ReviewStars({ rating, onSelect, interactive = false }) {
  return (
    <div
      aria-label={
        interactive
          ? `Selected rating: ${rating} out of 5`
          : `${rating} out of 5 stars`
      }
      className="flex items-center gap-1"
      role={interactive ? "radiogroup" : undefined}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const value = index + 1;
        const star = (
          <span
            aria-hidden="true"
            className={value <= rating ? "text-[#d39b35]" : "text-[#cbd5e1]"}
          >
            ★
          </span>
        );

        if (!interactive) {
          return <span key={value}>{star}</span>;
        }

        return (
          <button
            aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
            aria-checked={rating === value}
            className="rounded-sm text-xl leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4]"
            key={value}
            onClick={() => onSelect(value)}
            role="radio"
            type="button"
          >
            {star}
          </button>
        );
      })}
    </div>
  );
}

export default function ProductDetailsTabs({ product, details }) {
  const [activeTab, setActiveTab] = useState("craft");
  const [savedReviews, setSavedReviews] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const loadReviews = () => {
      setSavedReviews(readSavedProductReviews(product.slug));
    };

    const session = getCurrentSession();
    if (session?.fullName) {
      // Account details are only available after the browser mounts.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm((current) => ({ ...current, name: session.fullName }));
    }

    loadReviews();
    window.addEventListener("storage", loadReviews);
    window.addEventListener("shonkhonil-reviews-change", loadReviews);

    return () => {
      window.removeEventListener("storage", loadReviews);
      window.removeEventListener("shonkhonil-reviews-change", loadReviews);
    };
  }, [product.slug]);

  const reviews = useMemo(
    () => [...savedReviews, ...details.reviews],
    [details.reviews, savedReviews],
  );
  const reviewSummary = getProductReviewSummary(product, savedReviews);
  const averageRating = reviewSummary.rating.toFixed(1);
  const displayedReviewCount = reviewSummary.count;

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setNotice("");
  }

  function handleReviewSubmit(event) {
    event.preventDefault();
    setNotice("");

    const result = reviewSchema.safeParse(form);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    const review = {
      id: globalThis.crypto?.randomUUID?.() || `review-${Date.now()}`,
      author: result.data.name,
      location: "",
      rating: result.data.rating,
      date: new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
      }).format(new Date()),
      verified: false,
      comment: result.data.comment,
    };

    const allReviews = readSavedReviewStore();
    const existingReviews = Array.isArray(allReviews[product.slug])
      ? allReviews[product.slug].filter(isSavedReview)
      : [];
    const nextProductReviews = [review, ...existingReviews];
    const nextReviews = {
      ...allReviews,
      [product.slug]: nextProductReviews,
    };

    try {
      window.localStorage.setItem("shonkhonil-reviews", JSON.stringify(nextReviews));
      setSavedReviews(nextProductReviews);
      setForm({ ...initialForm, name: result.data.name });
      setErrors({});
      setNotice("Thank you. Your review has been added.");
      window.dispatchEvent(new Event("shonkhonil-reviews-change"));
    } catch {
      setNotice("Your review could not be saved. Please try again.");
    }
  }

  return (
    <section
      aria-labelledby="product-details-heading"
      className="rounded-2xl border border-[#e2e8f0] bg-white p-4 shadow-[0_12px_32px_-16px_rgba(9,27,54,0.1)] sm:p-6 lg:p-8"
    >
      <h2 className="sr-only" id="product-details-heading">
        Product Details and Specifications
      </h2>

      <div
        aria-label="Product information tabs"
        className="flex gap-2 overflow-x-auto border-b border-[#e2e8f0] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              aria-selected={isActive}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[12px] font-semibold transition-colors sm:text-[13px] ${
                isActive
                  ? "bg-[#091b36] text-white shadow-sm"
                  : "bg-[#f8fafc] text-[#404752] hover:bg-[#f0f3ff] hover:text-[#091b36]"
              }`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              type="button"
            >
              {tab.label}
              {tab.id === "reviews" && (
                <span className="ml-1.5 opacity-80">({displayedReviewCount})</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="pt-5" role="tabpanel">
        {activeTab === "craft" && (
          <div className="flex flex-col gap-3">
            <p className="text-[14px] leading-6 text-[#091b36] sm:text-[15px]">
              {product.description}
            </p>
            <ul className="grid grid-cols-1 gap-2.5 pt-1 md:grid-cols-3 md:gap-4">
              {details.craftsmanship.map((point, index) => (
                <li
                  className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5 text-[14px] leading-6 text-[#05080f] md:text-[13px] md:leading-5 md:text-[#404752]"
                  key={index}
                >
                  <span className="mb-1 block text-[12px] font-bold tracking-[0.6px] text-[#2796b4] uppercase md:text-[11px]">
                    Atelier Note 0{index + 1}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "care" && (
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {details.fabricCare.map((item) => (
              <div
                className="flex flex-col gap-1 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5"
                key={item.label}
              >
                <dt className="text-[12px] font-bold tracking-[0.5px] text-[#2796b4] uppercase md:text-[11px]">
                  {item.label}
                </dt>
                <dd className="text-[14px] font-medium leading-6 text-[#05080f] md:text-[13px] md:leading-5 md:text-[#091b36]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {activeTab === "shipping" && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {details.shippingReturns.map((item) => (
              <div
                className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4"
                key={item.title}
              >
                <h3 className="text-[15px] font-bold text-[#05080f] md:text-[14px] md:text-[#091b36]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-6 text-[#05080f] md:text-[13px] md:leading-5 md:text-[#404752]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#f8fafc] p-4">
              <div className="flex items-center gap-2.5">
                <span className="text-[28px] font-bold leading-none text-[#091b36]">
                  {averageRating}
                </span>
                <div>
                  <ReviewStars rating={Math.round(Number(averageRating))} />
                  <p className="mt-0.5 text-[13px] text-[#05080f] md:text-[12px] md:text-[#64748b]">
                    Based on {displayedReviewCount} customer reviews
                  </p>
                </div>
              </div>
            </div>

            <form
              className="grid grid-cols-1 gap-3 rounded-xl border border-[#e2e8f0] bg-[#fbfcfe] p-4 sm:p-5"
              onSubmit={handleReviewSubmit}
            >
              <div>
                <h3 className="text-[16px] font-semibold text-[#091b36]">
                  Write a Review
                </h3>
                <p className="mt-1 text-[13px] leading-5 text-[#05080f] md:text-[12px] md:text-[#64748b]">
                  Share your thoughts about this piece with our atelier community.
                </p>
              </div>

              <div>
                <span className="mb-1.5 block text-[12px] font-semibold text-[#26364a]">
                  Your rating
                </span>
                <ReviewStars
                  interactive
                  onSelect={(rating) => updateField("rating", rating)}
                  rating={form.rating}
                />
                {errors.rating?.[0] && (
                  <p className="mt-1 text-[11px] text-[#b42318]">{errors.rating[0]}</p>
                )}
              </div>

              <div>
                <label
                  className="mb-1.5 block text-[12px] font-semibold text-[#26364a]"
                  htmlFor={`review-name-${product.slug}`}
                >
                  Name
                </label>
                <input
                  autoComplete="name"
                  className="h-11 w-full rounded-lg border border-[#d9e1ea] bg-white px-3 text-[13px] text-[#091b36] outline-none transition focus:border-[#2796b4] focus:ring-2 focus:ring-[#2796b4]/15"
                  id={`review-name-${product.slug}`}
                  onChange={(event) => updateField("name", event.target.value)}
                  value={form.name}
                />
                {errors.name?.[0] && (
                  <p className="mt-1 text-[11px] text-[#b42318]">{errors.name[0]}</p>
                )}
              </div>

              <div>
                <label
                  className="mb-1.5 block text-[12px] font-semibold text-[#26364a]"
                  htmlFor={`review-comment-${product.slug}`}
                >
                  Your review
                </label>
                <textarea
                  className="min-h-24 w-full resize-y rounded-lg border border-[#d9e1ea] bg-white px-3 py-2.5 text-[13px] leading-5 text-[#091b36] outline-none transition focus:border-[#2796b4] focus:ring-2 focus:ring-[#2796b4]/15"
                  id={`review-comment-${product.slug}`}
                  onChange={(event) => updateField("comment", event.target.value)}
                  rows={4}
                  value={form.comment}
                />
                {errors.comment?.[0] && (
                  <p className="mt-1 text-[11px] text-[#b42318]">
                    {errors.comment[0]}
                  </p>
                )}
              </div>

              {notice && (
                <p aria-live="polite" className="text-[12px] text-[#14556a]">
                  {notice}
                </p>
              )}

              <button
                className="min-h-11 w-full rounded-full bg-[#091b36] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#2796b4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2796b4] sm:w-fit"
                type="submit"
              >
                Submit Review
              </button>
            </form>

            {reviews.length > 0 ? (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {reviews.map((review) => (
                  <article
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-white p-4"
                    key={review.id}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14px] font-bold text-[#05080f] md:text-[13px] md:text-[#091b36]">
                          {review.author}
                        </span>
                        <span className="text-[12px] text-[#05080f] md:text-[11px] md:text-[#64748b]">
                          {review.date}
                        </span>
                      </div>
                      <ReviewStars rating={review.rating || 5} />
                      <p className="text-[14px] leading-6 text-[#05080f] md:text-[12px] md:leading-5 md:text-[#404752]">
                        &ldquo;{review.comment}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#f1f5f9] pt-2 text-[12px] md:text-[11px]">
                      <span className="text-[#05080f] md:text-[#64748b]">{review.location}</span>
                      {review.verified && (
                        <span className="font-semibold text-[#0d6970]">
                          ✓ Verified Buyer
                        </span>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="rounded-xl bg-[#f8fafc] p-4 text-[13px] text-[#64748b]">
                No written reviews yet. You can be the first to share your experience.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
