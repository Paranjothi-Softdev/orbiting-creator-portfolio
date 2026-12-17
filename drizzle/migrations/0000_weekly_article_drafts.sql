CREATE TABLE public.article_drafts (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), week_key text NOT NULL UNIQUE, title text NOT NULL, intro text NOT NULL, category text NOT NULL, body text NOT NULL, project_title text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.article_drafts TO anon, authenticated;
GRANT ALL ON public.article_drafts TO service_role;
ALTER TABLE public.article_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors read article drafts" ON public.article_drafts FOR SELECT TO anon, authenticated USING (true);
CREATE INDEX article_drafts_created_at_idx ON public.article_drafts(created_at DESC);
CREATE TABLE public.article_draft_jobs (id text PRIMARY KEY, status text NOT NULL DEFAULT 'ready', pause_reason text, lease_token uuid, lease_expires_at timestamptz, week_key text, last_completed_at timestamptz);
GRANT SELECT (id, status, pause_reason, last_completed_at) ON public.article_draft_jobs TO anon, authenticated;
GRANT ALL ON public.article_draft_jobs TO service_role;
ALTER TABLE public.article_draft_jobs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors read drafting status" ON public.article_draft_jobs FOR SELECT TO anon, authenticated USING (true);
INSERT INTO public.article_draft_jobs(id) VALUES ('weekly');
CREATE FUNCTION public.acquire_article_draft_job(p_week text, p_token uuid) RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE j public.article_draft_jobs;
BEGIN
SELECT * INTO j FROM public.article_draft_jobs WHERE id='weekly' FOR UPDATE;
IF j.status='paused' THEN RETURN false; END IF;
IF j.status='running' THEN
 IF j.lease_expires_at < now() THEN UPDATE public.article_draft_jobs SET status='paused', pause_reason='A previous draft attempt has an unknown outcome. Review before resuming.' WHERE id='weekly'; END IF;
 RETURN false;
END IF;
IF EXISTS(SELECT 1 FROM public.article_drafts WHERE week_key=p_week) THEN RETURN false; END IF;
UPDATE public.article_draft_jobs SET status='running', lease_token=p_token, lease_expires_at=now()+interval '30 minutes', week_key=p_week WHERE id='weekly';
RETURN true;
END $$;
REVOKE EXECUTE ON FUNCTION public.acquire_article_draft_job(text, uuid) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.acquire_article_draft_job(text, uuid) TO service_role;
CREATE FUNCTION public.complete_article_draft_job(p_token uuid, p_title text, p_intro text, p_category text, p_body text, p_project text) RETURNS uuid LANGUAGE plpgsql SECURITY INVOKER SET search_path=public AS $$
DECLARE j public.article_draft_jobs; draft_id uuid;
BEGIN
SELECT * INTO j FROM public.article_draft_jobs WHERE id='weekly' FOR UPDATE;
IF j.lease_token IS DISTINCT FROM p_token OR j.status <> 'running' THEN RAISE EXCEPTION 'Invalid drafting lease'; END IF;
INSERT INTO public.article_drafts(week_key,title,intro,category,body,project_title) VALUES(j.week_key,p_title,p_intro,p_category,p_body,p_project) RETURNING id INTO draft_id;
UPDATE public.article_draft_jobs SET status='ready', pause_reason=NULL, lease_token=NULL, lease_expires_at=NULL, last_completed_at=now() WHERE id='weekly';
RETURN draft_id;
END $$;
REVOKE EXECUTE ON FUNCTION public.complete_article_draft_job(uuid,text,text,text,text,text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_article_draft_job(uuid,text,text,text,text,text) TO service_role;