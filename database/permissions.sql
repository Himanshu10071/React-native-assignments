begin;

revoke all privileges on table public.category, public.products from public, anon, authenticated;
grant usage on schema public to anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

drop policy if exists campusstore_read_categories on public.category;
create policy campusstore_read_categories
  on public.category for select to anon, authenticated
  using (true);

drop policy if exists campusstore_read_products on public.products;
create policy campusstore_read_products
  on public.products for select to anon, authenticated
  using (true);

commit;

select roles.role_name, tables.table_name,
  has_table_privilege(roles.role_name, tables.table_name, 'SELECT') as can_select,
  has_table_privilege(roles.role_name, tables.table_name, 'INSERT') as can_insert,
  has_table_privilege(roles.role_name, tables.table_name, 'UPDATE') as can_update,
  has_table_privilege(roles.role_name, tables.table_name, 'DELETE') as can_delete
from (values ('anon'), ('authenticated')) as roles(role_name)
cross join (values ('public.category'), ('public.products')) as tables(table_name);

select tablename, policyname, roles, cmd
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename, policyname;
