/**
 * Real Google reviews, copied word for word. The section (and its menu links)
 * stays hidden until there are at least MIN_REVIEWS, and never shows samples.
 */
export interface Review {
  /** 1 to 5. */
  stars: number;
  text: string;
  author: string;
  business: string;
  /** Link to this review: on Google Maps, the ⋮ menu of the review > "Compartilhar avaliação". */
  url: string;
}

const MIN_REVIEWS = 3;

/** Overall score shown on the Google profile, e.g. { score: "5,0", count: 3 }. */
export const RATING: { score: string; count: number } | null = null;

export const REVIEWS: Review[] = [];

export const showReviews = REVIEWS.length >= MIN_REVIEWS;
