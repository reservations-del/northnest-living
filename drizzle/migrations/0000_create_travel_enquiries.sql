CREATE TABLE public.travel_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_type text NOT NULL,
  name text,
  email text NOT NULL,
  phone text,
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  selected_journeys text[] NOT NULL DEFAULT '{}'::text[],
  is_spam boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.travel_enquiries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.travel_enquiries FROM PUBLIC, anon, authenticated;
GRANT ALL ON TABLE public.travel_enquiries TO service_role;

CREATE INDEX travel_enquiries_created_at_idx ON public.travel_enquiries (created_at DESC);
CREATE INDEX travel_enquiries_type_created_at_idx ON public.travel_enquiries (request_type, created_at DESC);