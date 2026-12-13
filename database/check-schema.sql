-- Run in SQL Editor. Test data is rolled back. Identity values can skip.
select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where oid in ('public.category'::regclass, 'public.products'::regclass)
order by relname;

begin;
do $$
declare
  test_category_id integer;
  test_product_id integer;
begin
  insert into public.category (name, image)
  values ('Schema check fixture', 'https://example.com/check.jpg')
  returning id into test_category_id;

  insert into public.products (category_id, name, image, quantity, price)
  values (test_category_id, 'Schema check product', 'https://example.com/check.jpg', '1 item', 1)
  returning id into test_product_id;

  if test_category_id is null or test_product_id is null then
    raise exception 'Expected generated IDs';
  end if;

  begin
    insert into public.category (name, image)
    values (null, 'https://example.com/check.jpg');
    raise exception 'Expected a NOT NULL violation';
  exception when not_null_violation then
    null;
  end;

  begin
    update public.products set price = -1 where id = test_product_id;
    raise exception 'Expected a negative-price violation';
  exception when check_violation then
    null;
  end;

  begin
    update public.products set category_id = 0 where id = test_product_id;
    raise exception 'Expected a foreign-key violation';
  exception when foreign_key_violation then
    null;
  end;

  begin
    delete from public.category where id = test_category_id;
    raise exception 'Expected the referenced category to be protected';
  exception when foreign_key_violation or restrict_violation then
    null;
  end;
end;
$$;
rollback;

select 'Generated IDs, required fields, price and foreign-key checks passed' as result;
