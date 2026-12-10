-- Make an ToonLoop account an administrator (run once in the Supabase SQL Editor).
-- Admin rights are stored by account id, so they survive every website or function update.
-- Replace Insider with your exact ToonLoop username if it is different.
INSERT INTO public.toonloop_admins(user_id)
SELECT id FROM public.toonloop_profiles WHERE lower(username)=lower('Insider')
ON CONFLICT (user_id) DO NOTHING;

-- Check: should list your username.
SELECT p.username FROM public.toonloop_admins a JOIN public.toonloop_profiles p ON p.id=a.user_id;
