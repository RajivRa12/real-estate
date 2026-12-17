CREATE TABLE public.seller_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL DEFAULT '',
  property_type text NOT NULL,
  location text NOT NULL,
  area text NOT NULL,
  expected_price text NOT NULL,
  message text NOT NULL DEFAULT '',
  source_page text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.seller_requests TO service_role;
ALTER TABLE public.seller_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX seller_requests_created_at_idx ON public.seller_requests (created_at DESC);