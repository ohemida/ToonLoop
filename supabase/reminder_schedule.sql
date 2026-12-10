-- Run after reminders.sql and creating toonloop_edge_url and toonloop_reminder_job_key in Vault.
-- The Edge Function must use the same job key in TOONLOOP_REMINDER_JOB_KEY.
CREATE EXTENSION IF NOT EXISTS pg_cron;
CREATE EXTENSION IF NOT EXISTS pg_net;

SELECT cron.schedule('toonloop-daily-reminders', '*/15 * * * *', $schedule$
 SELECT net.http_post(
  url := endpoint.decrypted_secret,
  headers := jsonb_build_object('Content-Type','application/json','X-ToonLoop-Reminder-Key', job_key.decrypted_secret),
  body := '{"path":"/api/reminders/deliver","method":"POST"}'::jsonb,
  timeout_milliseconds := 55000
 )
 FROM vault.decrypted_secrets endpoint CROSS JOIN vault.decrypted_secrets job_key
 WHERE endpoint.name='toonloop_edge_url' AND job_key.name='toonloop_reminder_job_key';
$schedule$);
