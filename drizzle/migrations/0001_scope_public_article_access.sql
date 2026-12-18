ALTER TABLE public.article_drafts ADD COLUMN is_public boolean NOT NULL DEFAULT false;
UPDATE public.article_drafts SET is_public = true;
CREATE INDEX article_drafts_public_created_at_idx ON public.article_drafts (created_at DESC, id) WHERE is_public = true;
ALTER POLICY "Visitors read article drafts" ON public.article_drafts USING (is_public = true);
ALTER POLICY "Visitors read drafting status" ON public.article_draft_jobs USING (id = 'weekly' AND status IN ('ready', 'running', 'paused'));
REVOKE ALL PRIVILEGES ON public.article_drafts, public.article_draft_jobs FROM PUBLIC, anon, authenticated;
REVOKE SELECT (id, status, pause_reason, last_completed_at) ON public.article_draft_jobs FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.article_drafts TO anon, authenticated;
GRANT SELECT (id, status, pause_reason, last_completed_at) ON public.article_draft_jobs TO anon, authenticated;
CREATE OR REPLACE FUNCTION public.complete_article_draft_job(p_token uuid, p_title text, p_intro text, p_category text, p_body text, p_project text) RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE j public.article_draft_jobs; draft_id uuid;
BEGIN
SELECT * INTO j FROM public.article_draft_jobs WHERE id='weekly' FOR UPDATE;
IF j.lease_token IS DISTINCT FROM p_token OR j.status <> 'running' THEN RAISE EXCEPTION 'Invalid drafting lease'; END IF;
INSERT INTO public.article_drafts(week_key,title,intro,category,body,project_title,is_public) VALUES(j.week_key,p_title,p_intro,p_category,p_body,p_project,true) RETURNING id INTO draft_id;
UPDATE public.article_draft_jobs SET status='ready', pause_reason=NULL, lease_token=NULL, lease_expires_at=NULL, last_completed_at=now() WHERE id='weekly';
RETURN draft_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.complete_article_draft_job(uuid,text,text,text,text,text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_article_draft_job(uuid,text,text,text,text,text) TO service_role;