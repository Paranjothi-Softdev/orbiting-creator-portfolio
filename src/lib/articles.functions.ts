import { createServerFn } from "@tanstack/react-start";

export const readArticleDrafts = createServerFn({ method: "GET" }).handler(async () => {
  const { articleReadClient } = await import("./articles-public.server");
  const client = articleReadClient();
  const [drafts, job] = await Promise.all([
    client.from("article_drafts").select("id,title,intro,category,body,project_title,created_at,week_key").order("created_at", { ascending: false }).limit(52),
    client.from("article_draft_jobs").select("status,pause_reason,last_completed_at").eq("id", "weekly").single(),
  ]);
  if (drafts.error || job.error) throw new Error("Unable to load article drafts. Please try again.");
  return { drafts: drafts.data, job: job.data };
});