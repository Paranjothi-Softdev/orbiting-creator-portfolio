-- Run against Lovable Cloud in a privileged transaction. All fixtures roll back.
BEGIN;
INSERT INTO public.article_drafts (week_key, title, intro, category, body, project_title, is_public)
VALUES ('security-test-private', 'Private security fixture', 'Private fixture', 'Frontend', 'Private fixture', 'Security test', false),
       ('security-test-public', 'Public security fixture', 'Public fixture', 'Frontend', 'Public fixture', 'Security test', true);
INSERT INTO public.article_draft_jobs (id, status) VALUES ('security-test-internal', 'ready');

SET LOCAL ROLE anon;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.article_drafts WHERE week_key = 'security-test-private') THEN
    RAISE EXCEPTION 'Visitors can read private drafts';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.article_drafts WHERE week_key = 'security-test-public') THEN
    RAISE EXCEPTION 'Visitors cannot read shared drafts';
  END IF;
  IF EXISTS (SELECT id FROM public.article_draft_jobs WHERE id = 'security-test-internal') THEN
    RAISE EXCEPTION 'Visitors can read internal jobs';
  END IF;
  IF NOT EXISTS (SELECT id FROM public.article_draft_jobs WHERE id = 'weekly') THEN
    RAISE EXCEPTION 'Visitors cannot read weekly status';
  END IF;
  IF has_column_privilege(current_user, 'public.article_draft_jobs', 'lease_token', 'SELECT')
    OR has_column_privilege(current_user, 'public.article_draft_jobs', 'lease_expires_at', 'SELECT') THEN
    RAISE EXCEPTION 'Visitors can read private lease fields';
  END IF;
  IF has_table_privilege(current_user, 'public.article_drafts', 'INSERT')
    OR has_table_privilege(current_user, 'public.article_drafts', 'UPDATE')
    OR has_table_privilege(current_user, 'public.article_drafts', 'DELETE')
    OR has_table_privilege(current_user, 'public.article_draft_jobs', 'INSERT')
    OR has_table_privilege(current_user, 'public.article_draft_jobs', 'UPDATE')
    OR has_table_privilege(current_user, 'public.article_draft_jobs', 'DELETE') THEN
    RAISE EXCEPTION 'Visitors have write privileges';
  END IF;
END $$;
RESET ROLE;

SET LOCAL ROLE authenticated;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.article_drafts WHERE week_key = 'security-test-private') THEN
    RAISE EXCEPTION 'Signed-in readers can read private drafts';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM public.article_drafts WHERE week_key = 'security-test-public') THEN
    RAISE EXCEPTION 'Signed-in readers cannot read shared drafts';
  END IF;
  IF EXISTS (SELECT id FROM public.article_draft_jobs WHERE id = 'security-test-internal') THEN
    RAISE EXCEPTION 'Signed-in readers can read internal jobs';
  END IF;
  IF has_column_privilege(current_user, 'public.article_draft_jobs', 'lease_token', 'SELECT')
    OR has_column_privilege(current_user, 'public.article_draft_jobs', 'lease_expires_at', 'SELECT') THEN
    RAISE EXCEPTION 'Signed-in readers can read private lease fields';
  END IF;
END $$;
RESET ROLE;

SET LOCAL ROLE service_role;
DO $$
DECLARE token uuid := gen_random_uuid(); draft_id uuid;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM public.article_drafts WHERE week_key = 'security-test-private') THEN
    RAISE EXCEPTION 'Writer cannot access private drafts';
  END IF;
  UPDATE public.article_draft_jobs SET status = 'running', lease_token = token,
    week_key = 'security-test-generated' WHERE id = 'weekly';
  draft_id := public.complete_article_draft_job(token, 'Generated security fixture', 'Test intro', 'Frontend', 'Test body', 'Security test');
  IF NOT EXISTS (SELECT 1 FROM public.article_drafts WHERE id = draft_id AND is_public = true) THEN
    RAISE EXCEPTION 'Completed weekly drafts are not shared';
  END IF;
END $$;
RESET ROLE;
ROLLBACK;