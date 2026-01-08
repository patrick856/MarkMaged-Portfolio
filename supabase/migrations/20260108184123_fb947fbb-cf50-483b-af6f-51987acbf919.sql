-- Add explicit SELECT policy for contact_messages
-- Only the admin email can read messages
CREATE POLICY "Only admins can read messages"
ON public.contact_messages
FOR SELECT
USING (
  auth.jwt() ->> 'email' = 'contactmarkmaged@gmail.com'
);