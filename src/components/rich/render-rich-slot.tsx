import { PromoBanner } from "@/components/rich/promo-banner";
import type { RichSlot } from "@/components/rich/types";

/**
 * Maps a configured slot type to its component.
 * A new type is a new union member, a component, and one case here.
 * `composeProductGrid` stays unchanged.
 */
export function renderRichSlot(slot: RichSlot) {
  switch (slot.type) {
    case "promo-banner":
      return <PromoBanner {...slot.props} afterRow={slot.afterRow} />;
    default: {
      const unknownType: never = slot.type;
      throw new Error(`Unknown rich content type: ${String(unknownType)}`);
    }
  }
}
