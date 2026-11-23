ALTER TABLE public.portfolio_presence ADD COLUMN last_page_id UUID;
CREATE FUNCTION public.track_portfolio_page(_visitor_id UUID, _page_id UUID, _count_view BOOLEAN)
RETURNS TABLE(viewing_now INTEGER, total_views BIGINT)
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF _visitor_id IS NULL OR _page_id IS NULL THEN RAISE EXCEPTION 'Visitor and page codes are required'; END IF;
  INSERT INTO public.portfolio_presence (visitor_id, last_seen)
  VALUES (_visitor_id, now())
  ON CONFLICT (visitor_id) DO UPDATE SET last_seen = excluded.last_seen;
  DELETE FROM public.portfolio_presence WHERE last_seen < now() - interval '10 minutes';
  IF _count_view THEN
    UPDATE public.portfolio_presence SET last_page_id = _page_id, counted = true
    WHERE visitor_id = _visitor_id AND last_page_id IS DISTINCT FROM _page_id;
    IF FOUND THEN
      UPDATE public.portfolio_stats SET total_views = portfolio_stats.total_views + 1 WHERE id = 'home';
    END IF;
  END IF;
  RETURN QUERY SELECT
    (SELECT count(*)::INTEGER FROM public.portfolio_presence WHERE last_seen >= now() - interval '75 seconds'),
    (SELECT s.total_views FROM public.portfolio_stats s WHERE s.id = 'home');
END;
$$;
REVOKE ALL ON FUNCTION public.track_portfolio_page(UUID, UUID, BOOLEAN) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.track_portfolio_page(UUID, UUID, BOOLEAN) TO anon, authenticated, service_role;
REVOKE EXECUTE ON FUNCTION public.record_portfolio_visit(UUID, BOOLEAN) FROM anon, authenticated;
COMMENT ON FUNCTION public.record_portfolio_visit(UUID, BOOLEAN) IS 'DEPRECATED: replaced by track_portfolio_page to deduplicate live viewers across page reloads';