CREATE TABLE public.review_status (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  kind TEXT NOT NULL,
  item_key TEXT NOT NULL,
  review TEXT,
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE (kind, item_key)
);

GRANT SELECT, INSERT, UPDATE ON public.review_status TO anon;
GRANT SELECT, INSERT, UPDATE ON public.review_status TO authenticated;
GRANT ALL ON public.review_status TO service_role;

ALTER TABLE public.review_status ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view review status"
  ON public.review_status FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can add review status"
  ON public.review_status FOR INSERT
  TO anon, authenticated
  WITH CHECK (kind IN ('marker','model'));

CREATE POLICY "Anyone can update review status"
  ON public.review_status FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (kind IN ('marker','model'));

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_review_status_updated_at
BEFORE UPDATE ON public.review_status
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();