-- Run after setup.sql and daily_streak.sql.
CREATE TABLE IF NOT EXISTS public.toonloop_reminders (
  id text PRIMARY KEY CHECK(id ~ '^[0-9a-f]{64}$'),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subscription jsonb NOT NULL,
  sent_day date,
  lease_until timestamptz
);
ALTER TABLE public.toonloop_reminders ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.toonloop_reminders FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.toonloop_reminders TO service_role;
CREATE INDEX IF NOT EXISTS toonloop_reminders_due ON public.toonloop_reminders (sent_day,lease_until);
CREATE INDEX IF NOT EXISTS toonloop_reminders_owner ON public.toonloop_reminders (user_id);

CREATE OR REPLACE FUNCTION public.toonloop_set_reminder(p_user uuid,p_id text,p_subscription jsonb)
RETURNS void LANGUAGE sql SET search_path='' AS $$
 INSERT INTO public.toonloop_reminders(id,user_id,subscription) VALUES (p_id,p_user,p_subscription)
 ON CONFLICT(id) DO UPDATE SET
  sent_day=CASE WHEN toonloop_reminders.user_id=p_user THEN toonloop_reminders.sent_day END,
  lease_until=NULL,user_id=p_user,subscription=p_subscription;
$$;
REVOKE ALL ON FUNCTION public.toonloop_set_reminder(uuid,text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.toonloop_set_reminder(uuid,text,jsonb) TO service_role;

CREATE OR REPLACE FUNCTION public.toonloop_claim_reminders(p_day date)
RETURNS SETOF public.toonloop_reminders LANGUAGE sql SET search_path='' AS $$
 WITH due AS (
  SELECT id FROM public.toonloop_reminders
  WHERE (sent_day IS NULL OR sent_day<p_day) AND (lease_until IS NULL OR lease_until<now())
  ORDER BY sent_day NULLS FIRST,id LIMIT 50 FOR UPDATE SKIP LOCKED
 )
 UPDATE public.toonloop_reminders r SET lease_until=now()+interval '30 minutes'
 FROM due WHERE r.id=due.id RETURNING r.*;
$$;
REVOKE ALL ON FUNCTION public.toonloop_claim_reminders(date) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.toonloop_claim_reminders(date) TO service_role;
