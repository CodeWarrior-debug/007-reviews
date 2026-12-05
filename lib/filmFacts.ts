import numeral from "numeral";

/**
 * TMDB reports a figure it does not know yet as 0, not as missing: an
 * unreleased film has no runtime, revenue or budget, and some older films have
 * no budget on record. Showing those zeros as real values ("0.0 HR", "$0")
 * misleads, so every such figure goes through here and shows this mark instead.
 */
export const UNKNOWN = "—";

/**
 * Whether anyone can see the film yet. TMDB's own status is the source of
 * truth: every status except "Released" (Rumored, Planned, In Production, Post
 * Production, Canceled) means not yet, even when a release date has been
 * announced. The collection list carries no status, so without one a release
 * date is the best signal there is.
 */
export function isReleased(film: {
  status?: string;
  release_date?: string;
}): boolean {
  if (film.status) return film.status === "Released";
  return Boolean(film.release_date);
}

/** TMDB reports an average of 0, not a missing one, when nobody has voted yet. */
export function hasAudienceScore(voteAverage: number): boolean {
  return voteAverage > 0;
}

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
