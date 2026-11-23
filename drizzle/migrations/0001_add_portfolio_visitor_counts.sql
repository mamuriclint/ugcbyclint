CREATE TABLE public.portfolio_presence (
  visitor_id UUID PRIMARY KEY,
  last_seen TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT ALL ON public.portfolio_presence TO service_role;
ALTER TABLE public.portfolio_presence ENABLE ROW LEVEL SECURITY;
CREATE INDEX portfolio_presence_last_seen_idx ON public.portfolio_presence (last_seen);

CREATE TABLE public.portfolio_stats (
  id TEXT PRIMARY KEY CHECK (id = 'home'),
  total_views BIGINT NOT NULL DEFAULT 0 CHECK (total_views >= 0)
);
GRANT ALL ON public.portfolio_stats TO service_role;
ALTER TABLE public.portfolio_stats ENABLE ROW LEVEL SECURITY;
INSERT INTO public.portfolio_stats (id, total_views) VALUES ('home', 0);

CREATE OR REPLACE FUNCTION public.record_portfolio_visit(_visitor_id UUID, _count_view BOOLEAN)
RETURNS TABLE(viewing_now INTEGER, total_views BIGINT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.portfolio_presence (visitor_id, last_seen)
  VALUES (_visitor_id, now())
  ON CONFLICT (visitor_id) DO UPDATE SET last_seen = excluded.last_seen;

  DELETE FROM public.portfolio_presence WHERE last_seen < now() - interval '10 minutes';

  IF _count_view THEN
    UPDATE public.portfolio_stats SET total_views = portfolio_stats.total_views + 1 WHERE id = 'home';
  END IF;

  RETURN QUERY
  SELECT
    (SELECT count(*)::INTEGER FROM public.portfolio_presence WHERE last_seen >= now() - interval '75 seconds'),
    (SELECT s.total_views FROM public.portfolio_stats s WHERE s.id = 'home');
END;
$$;
REVOKE ALL ON FUNCTION public.record_portfolio_visit(UUID, BOOLEAN) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_portfolio_visit(UUID, BOOLEAN) TO service_role;