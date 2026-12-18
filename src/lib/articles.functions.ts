import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const readArticleDrafts = createServerFn({ method: "GET" }).handler(async () => {
  const { articleReadClient } = await import("./articles-public.server");
  const client = articleReadClient();
  const [drafts, job] = await Promise.all([
    client.from("article_drafts").select("id,title,intro,category,project_title,created_at,week_key").order("created_at", { ascending: false }).order("id").limit(52),
    client.from("article_draft_jobs").select("status,pause_reason,last_completed_at").eq("id", "weekly").single(),
  ]);
  if (drafts.error || job.error) throw new Error("Unable to load article drafts. Please try again.");
  return { drafts: drafts.data, job: job.data };
});

export const readArticleDraft = createServerFn({ method: "GET" })
  .inputValidator(z.object({ id: z.uuid() }))
  .handler(async ({ data }) => {
    const { articleReadClient } = await import("./articles-public.server");
    const { data: draft, error } = await articleReadClient().from("article_drafts").select("id,title,body,project_title").eq("id", data.id).single();
    if (error) throw new Error("Unable to load this draft. Please try again.");
    return draft;
  });