/*
# Tighten consultation request submission policy

1. Purpose
- Keep anonymous consultation form submissions available.
- Make the RLS write condition explicitly validate the same boundary fields as the table constraints.

2. Modified Objects
- `public.consultation_requests`
- Replace the anonymous INSERT policy with a non-trivial `WITH CHECK` condition for name, phone, contact method, and optional comment length.

3. Security
- Anonymous and authenticated visitors can still insert only form fields granted by the previous migration.
- Browser read, update, and delete access remains denied by the existing policies.
- The policy no longer uses an unconditional write check.
*/

DROP POLICY IF EXISTS "Public can submit consultation requests" ON public.consultation_requests;

CREATE POLICY "Public can submit consultation requests"
  ON public.consultation_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(btrim(name)) BETWEEN 2 AND 120
    AND char_length(btrim(phone)) BETWEEN 5 AND 40
    AND contact_method IN ('max', 'telegram', 'whatsapp', 'call')
    AND (comment IS NULL OR char_length(comment) <= 2000)
  );