const REVIEWS_STORAGE_KEY = "shonkhonil-reviews";

export function readSavedReviewStore() {
  try {
    const value = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    const parsed = value ? JSON.parse(value) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

export function isSavedReview(review) {
  return Boolean(
    review &&
      typeof review.id === "string" &&
      typeof review.author === "string" &&
      typeof review.comment === "string" &&
      Number.isInteger(Number(review.rating)) &&
      Number(review.rating) >= 1 &&
      Number(review.rating) <= 5,
  );
}

export function readSavedProductReviews(slug) {
  const store = readSavedReviewStore();
  const reviews = store[slug];
  return Array.isArray(reviews) ? reviews.filter(isSavedReview) : [];
}

export function getProductReviewSummary(product, savedReviews = []) {
  const baseCount =
    Number.parseInt(String(product.reviews).replace(/[^\d]/g, ""), 10) || 0;
  const baseRating = Number(product.rating) || 0;
  const newRatingTotal = savedReviews.reduce(
    (total, review) => total + Number(review.rating || 0),
    0,
  );
  const totalCount = baseCount + savedReviews.length;

  return {
    rating:
      totalCount > 0
        ? (baseRating * baseCount + newRatingTotal) / totalCount
        : baseRating,
    count: totalCount,
  };
}
