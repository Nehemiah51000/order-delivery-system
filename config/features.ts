/**
 * Feature switches. A feature stays off until it is finished and tested.
 * Turning a feature on is a config change, not a code change.
 *
 * Each switch can be set per business later, through the tenant configuration.
 * The defaults below apply to every business that does not override them.
 */
export const features = {
  /** Groups products under categories. One category per product for now. */
  categories: false,
  /** Search bar. Appears automatically above 20 products when enabled. */
  search: false,
  /** Products shown in a "Featured" strip at the top of the catalogue. */
  featuredProducts: false,
  /** Rotating offer banners. Pauses on touch and respects reduced motion. */
  bannerRotation: false,
  /** Rider flow: assigning orders and delivery status for riders. */
  riders: false,
  /** Cash on delivery, alongside Paystack payments. */
  cashOnDelivery: false,
} as const;

export type FeatureName = keyof typeof features;

/** Products above this count show the search bar automatically. */
export const SEARCH_AUTO_THRESHOLD = 20;
