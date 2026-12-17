CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  interest text NOT NULL,
  property_type text NOT NULL,
  preferred_location text NOT NULL,
  budget_range text NOT NULL,
  message text NOT NULL DEFAULT '',
  source_page text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX enquiries_created_at_idx ON public.enquiries (created_at DESC);
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;