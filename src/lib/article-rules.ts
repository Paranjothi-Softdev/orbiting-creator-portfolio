import { z } from "zod";

export const WEEKLY_ARTICLE_SCHEDULE = "0 4 * * 1";
export function articleWeek(date: Date) {
  const monday = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  return monday.toISOString().slice(0, 10);
}
export function articleProjectIndex(week: string, count: number) {
  if (count < 1) throw new Error("No portfolio projects available");
  return Math.floor(Date.parse(week) / 604800000) % count;
}
export const articleSchema = z.object({
  title: z.string().min(10).max(160),
  intro: z.string().min(30).max(400),
  category: z.enum(["Frontend", "Full Stack", "Python", "AI/ML"]),
  body: z.string().min(400).max(20000),
});
export function draftingFailure(status?: number) {
  if (status === 402) return "Weekly drafting paused: AI credits need attention.";
  if (status === 403) return "Weekly drafting paused: AI access was denied. Restore access before resuming.";
  if (status === 429) return "Weekly drafting paused after rate limits. Review before resuming.";
  return "Weekly drafting paused: the last attempt failed or has an unknown outcome. Review before resuming.";
}