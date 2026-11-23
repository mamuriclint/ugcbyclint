ALTER TABLE public.portfolio_presence ADD COLUMN counted BOOLEAN NOT NULL DEFAULT false;
CREATE OR REPLACE FUNCTION public.record_portfolio_visit(_visitor_id UUID, _count_view BOOLEAN)
RETURNS TABLE(viewing_now INTEGER, total_views BIGINT)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF _visitor_id IS NULL THEN RAISE EXCEPTION 'Visitor code is required'; END IF;
  INSERT INTO public.portfolio_presence (visitor_id, last_seen)
  VALUES (_visitor_id, now())
  ON CONFLICT (visitor_id) DO UPDATE SET last_seen = excluded.last_seen;
  DELETE FROM public.portfolio_presence WHERE last_seen < now() - interval '10 minutes';
  IF _count_view THEN
    UPDATE public.portfolio_presence SET counted = true WHERE visitor_id = _visitor_id AND counted = false;
    IF FOUND THEN
      UPDATE public.portfolio_stats SET total_views = portfolio_stats.total_views + 1 WHERE id = 'home';
    END IF;
  END IF;
  RETURN QUERY SELECT
    (SELECT count(*)::INTEGER FROM public.portfolio_presence WHERE last_seen >= now() - interval '75 seconds'),
    (SELECT s.total_views FROM public.portfolio_stats s WHERE s.id = 'home');
END;
$$;
REVOKE ALL ON FUNCTION public.record_portfolio_visit(UUID, BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_portfolio_visit(UUID, BOOLEAN) TO anon, authenticated, service_role;
CREATE FUNCTION public.get_portfolio_counts()
RETURNS TABLE(viewing_now INTEGER, total_views BIGINT)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
 SELECT
 (SELECT count(*)::INTEGER FROM public.portfolio_presence WHERE last_seen >= now() - interval '75 seconds'),
 (SELECT s.total_views FROM public.portfolio_stats s WHERE s.id = 'home');
$$;
REVOKE ALL ON FUNCTION public.get_portfolio_counts() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_portfolio_counts() TO anon, authenticated, service_role;