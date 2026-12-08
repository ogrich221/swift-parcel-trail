CREATE OR REPLACE FUNCTION public.get_customer_access_status()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT jsonb_build_object(
    'account_status', p.account_status,
    'suspension_reason', p.suspension_reason
  )
  FROM public.profiles p
  WHERE p.id = auth.uid();
$$;

REVOKE ALL ON FUNCTION public.get_customer_access_status() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_customer_access_status() TO authenticated, service_role;

DROP POLICY "Own profile or master administrator" ON public.profiles;
CREATE POLICY "Active own profile or master administrator"
ON public.profiles FOR SELECT TO authenticated
USING (
  public.is_master_admin()
  OR (id = auth.uid() AND public.is_active_customer())
);