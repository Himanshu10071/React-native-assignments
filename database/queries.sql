select id, name, image, created_at from public.category order by name;
select id, category_id, name, quantity, price, image from public.products order by name;

select p.name, p.price
from public.products as p
join public.category as c on c.id = p.category_id
where c.name = 'Stationery'
order by p.name;

select name from public.products where name ilike '%bottle%' order by name;
select name, price from public.products where price < 100 order by price, name;
select name, price from public.products order by price, name;

select p.name as product, c.name as category
from public.products as p
join public.category as c on c.id = p.category_id
order by category, product;

select c.name, count(p.id) as product_count
from public.category as c
left join public.products as p on p.category_id = c.id
group by c.id, c.name
order by c.name;

update public.products
set image = 'https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/categories/stationery.jpg'
where name = 'Pocket Revision Pad'
  and category_id = (select id from public.category where name = 'Stationery')
returning id, name, image;

select p.id, p.name, p.image
from public.products as p
join public.category as c on c.id = p.category_id
where p.name = 'Pocket Revision Pad' and c.name = 'Stationery';
