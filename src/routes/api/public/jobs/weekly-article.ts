import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

export const Route = createFileRoute("/api/public/jobs/weekly-article")({
  server: { handlers: { POST: async ({ request }) => {
    const authFailure = await authenticateCronRequest(request);
    if (authFailure) return authFailure;
    const parsed = z.object({ kind: z.literal("weekly") }).strict().safeParse(await request.json().catch(() => null));
    if (!parsed.success) return Response.json({ error: "Invalid job request" }, { status: 400 });
    const { draftWeeklyArticle } = await import("@/lib/article-drafting.server");
    const result = await draftWeeklyArticle();
    return Response.json(result, { status: "httpStatus" in result ? result.httpStatus : 200 });
  } } },
});