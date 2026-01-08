-- Add explicit UPDATE and DELETE policies for contact_messages
-- Only the admin email can update messages (e.g., mark as read)
CREATE POLICY "Only admins can update messages"
ON public.contact_messages
FOR UPDATE
USING (
  auth.jwt() ->> 'email' = 'contactmarkmaged@gmail.com'
)
WITH CHECK (
  auth.jwt() ->> 'email' = 'contactmarkmaged@gmail.com'
);

-- Only the admin email can delete messages
CREATE POLICY "Only admins can delete messages"
ON public.contact_messages
FOR DELETE
USING (
  auth.jwt() ->> 'email' = 'contactmarkmaged@gmail.com'
);