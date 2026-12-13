begin;

-- For the Table Editor exercise, manually add Study Gear before running this script.
-- The same row is included so automated setup also works on an empty database.
insert into public.category (name, image)
values
  ('Stationery', 'https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/categories/stationery.jpg'),
  ('Study Snacks', 'https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/categories/snacks.jpg'),
  ('Bottles & Mugs', 'https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/categories/drinkware.jpg'),
  ('Dorm Essentials', 'https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/categories/dorm.jpg'),
  ('Study Gear', 'https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/categories/dorm.jpg')
on conflict (name) do nothing;

with seed (category_name, name, quantity, price, filename) as (
  values
    ('Stationery', 'Lecture Notebook', '1 book · 120 pages', 89, 'notebook.jpg'),
    ('Stationery', 'Blue Gel Pens', 'Pack of 2', 45, 'pens.jpg'),
    ('Stationery', 'Pocket Revision Pad', '1 pad · 60 sheets', 55, 'notebook.jpg'),
    ('Study Snacks', 'Library Trail Mix', '80 g', 65, 'trail-mix.jpg'),
    ('Study Snacks', 'Baked Crackers', '60 g', 40, 'crackers.jpg'),
    ('Study Snacks', 'After-Class Nut Mix', '120 g', 95, 'trail-mix.jpg'),
    ('Bottles & Mugs', 'Steel Water Bottle', '750 mL', 349, 'bottle.jpg'),
    ('Bottles & Mugs', 'Campus Travel Mug', '350 mL', 279, 'mug.jpg'),
    ('Bottles & Mugs', 'Practice Bottle', '1 L', 399, 'bottle.jpg'),
    ('Dorm Essentials', 'Clamp Desk Lamp', '1 lamp', 599, 'lamp.jpg'),
    ('Dorm Essentials', 'Striped Laundry Bag', '1 bag · 35 L', 199, 'laundry-bag.jpg'),
    ('Dorm Essentials', 'Compact Laundry Pouch', '1 pouch · 12 L', 129, 'laundry-bag.jpg'),
    ('Study Gear', 'Reading Lamp', '1 lamp', 459, 'lamp.jpg'),
    ('Study Gear', 'Seminar Notes Book', '1 book · 96 pages', 79, 'notebook.jpg'),
    ('Study Gear', 'Exam Pen Kit', 'Pack of 4', 85, 'pens.jpg')
)
insert into public.products (category_id, name, quantity, price, image)
select category.id, seed.name, seed.quantity, seed.price,
  'https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/products/' || seed.filename
from seed
join public.category on category.name = seed.category_name
on conflict (category_id, name) do nothing;

commit;
