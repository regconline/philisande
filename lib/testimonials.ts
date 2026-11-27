/**
 * VERIFIED patient reviews only.
 * Add a review here only when it is publicly verifiable (e.g. a Google review)
 * and the patient has consented to it being shown. Include the source link.
 * Check current HPCSA advertising guidance before publishing any testimonial.
 * While this list is empty the website shows a neutral placeholder instead.
 */
export type Testimonial = { quote: string; name: string; source: "Google" | "Facebook"; sourceUrl: string; rating?: number };

export const testimonials: Testimonial[] = [];
