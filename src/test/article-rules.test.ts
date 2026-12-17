import { describe, expect, it } from "vitest";
import { articleProjectIndex, articleWeek, draftingFailure, WEEKLY_ARTICLE_SCHEDULE } from "@/lib/article-rules";

describe("Weekly article rules", () => {
  it("schedules exactly once each week on Monday", () => {
    expect(WEEKLY_ARTICLE_SCHEDULE).toBe("0 4 * * 1");
  });
  it("deduplicates every day in the same UTC week", () => {
    expect(articleWeek(new Date("2026-12-14T00:00:00Z"))).toBe("2026-12-14");
    expect(articleWeek(new Date("2026-12-20T23:59:59Z"))).toBe("2026-12-14");
    expect(articleWeek(new Date("2026-12-21T00:00:00Z"))).toBe("2026-12-21");
  });
  it("rotates the source project each week", () => {
    const first = articleProjectIndex("2026-12-14", 4);
    expect(articleProjectIndex("2026-12-21", 4)).toBe((first + 1) % 4);
  });
  it("stops scheduled work after a provider denial", () => {
    expect(draftingFailure(403)).toContain("Restore access before resuming");
  });
});