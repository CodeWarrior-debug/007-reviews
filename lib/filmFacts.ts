import numeral from "numeral";

/**
 * TMDB reports a figure it does not know yet as 0, not as missing: an
 * unreleased film has no runtime, revenue or budget, and some older films have
 * no budget on record. Showing those zeros as real values ("0.0 HR", "$0")
 * misleads, so every such figure goes through here and shows this mark instead.
 */
export const UNKNOWN = "—";

export function formatRunTime(minutes: number): string {
  return minutes > 0 ? `${(minutes / 60).toFixed(1)} HR` : UNKNOWN;
}

export function formatMoney(dollars: number): string {
  return dollars > 0 ? numeral(dollars).format("$0,0") : UNKNOWN;
}

/** Revenue minus budget, which only means something when TMDB knows both. */
export function formatProfit(revenue: number, budget: number): string {
  return revenue > 0 && budget > 0
    ? numeral(revenue - budget).format("$0,0")
    : UNKNOWN;
}
