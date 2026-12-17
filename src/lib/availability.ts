import type { Availability } from "@/lib/types";

/** Available work carries no public label. Any other state reads as Sold. */
export function availabilityLabel(availability: Availability): "Sold" | null {
  return availability === "available" ? null : "Sold";
}
