REVOKE ALL ON TABLE public.portfolio_presence FROM anon, authenticated;
REVOKE ALL ON TABLE public.portfolio_stats FROM anon, authenticated;
GRANT ALL ON TABLE public.portfolio_presence TO service_role;
GRANT ALL ON TABLE public.portfolio_stats TO service_role;