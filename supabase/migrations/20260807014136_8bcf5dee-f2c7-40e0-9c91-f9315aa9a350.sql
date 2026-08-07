CREATE POLICY "catering_owner_update_open"
ON public.catering_requests
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id AND status IN ('requested','quoted'))
WITH CHECK (auth.uid() = user_id AND status IN ('requested','quoted'));