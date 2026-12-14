export type PromoBannerProps = {
  title: string;
  subtitle?: string;
};

/**
 * One variant per rich component. Extend this union to introduce a type.
 * `id` and `afterRow` are the only fields the grid composer reads.
 */
export type RichSlot = {
  id: string;
  type: "promo-banner";
  afterRow: number;
  props: PromoBannerProps;
};
