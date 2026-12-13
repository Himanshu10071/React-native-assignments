# CampusStore

CampusStore is a mobile browsing app for a fictional North Campus shop, built in five React Native milestones from [the assignment brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md). The catalog has four categories and eight sample products.

## Run locally

Use Node.js 20.19 or later and install an Expo Go version that supports SDK 55.

```sh
npm ci
npm start
```

Scan Expo's QR code on a phone or press `a` for a configured Android emulator. Run `npm run web` for the browser and `npm run typecheck` to check TypeScript.

## Week 3 database setup

Use your own Supabase development project. Check that the Data API is enabled and the `public` schema is exposed. In SQL Editor, run [schema.sql](database/schema.sql) once. Then run [check-schema.sql](database/check-schema.sql) to verify RLS and the constraints with a transaction that rolls back its test rows.

Each category can have many products. Every product has one required `category_id` pointing to a generated category ID. PostgreSQL prevents negative prices and protects a category from deletion while a product references it. RLS starts enabled on both tables. The public client receives read access in Assignment 8.

### Seed and query the catalog

1. In Supabase Table Editor, manually add a row to `category`. Use `Study Gear` for `name` and the [Study Gear sample image](https://raw.githubusercontent.com/Himanshu10071/React-native-assignments/assignment-5/assets/categories/dorm.jpg) URL for `image`. Leave `id` and `created_at` to the database defaults.
2. Run [seed.sql](database/seed.sql) in SQL Editor. Its conflict handling skips existing rows, including the manually inserted category. Products find their category IDs by name, so seed order and gaps in IDs are safe.
3. Run [queries.sql](database/queries.sql). It includes filtering, sorting, a join, a count that includes empty categories, and one targeted image update.

The seed yields five categories and 15 products, three in every category. The partial-name example finds two bottles and eight products cost less than ₹100. The targeted update returns only Pocket Revision Pad. The original eight products keep their sample art and the expanded catalog reuses existing raster illustrations as temporary placeholders. All image URLs point to the immutable `assignment-5` tag.

### Verify read-only access

Run [permissions.sql](database/permissions.sql) after seeding. The Data API makes an exposed schema reachable, table grants define which operations a role may perform, and RLS policies define which rows an allowed operation can see. Both client roles get `SELECT` on the catalog tables and the two read policies allow public catalog rows. They have no write grants.

Import the [CampusStore Postman collection](docs/postman/CampusStore.postman_collection.json). Set the local values of `supabase_url` and `supabase_publishable_key` in Postman and run the requests in order. The list requests save the generated IDs and original product price. The guest PATCH sends that same price and should return PostgreSQL error `42501`. The final read should match the original price.

Local PostgreSQL checks passed for both roles. Each role could read the tables, while insert, update and delete returned `42501`, and the selected price remained unchanged. Use the collection to verify the hosted Data API and capture redacted submission evidence.

## App navigation

Home and Explore fetch their categories from Supabase. Home keeps the search preview and category cards, and Explore presents a compact directory. Choosing a category on either tab pushes its generated ID to `/category/[id]` on the root Stack. Back returns to the originating tab.

At Assignment 9, the detail route reads the category by its actual database ID, then uses the seeded category name to match the original local product group. New or renamed categories can open and show their current names. Their products become live in Assignment 10. ADD opens a placeholder alert naming the selected product.

To run the live app, copy `.env.example` to `.env` and fill in `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` from the Supabase Connect panel. Use the publishable key and restart Expo after changing the file.

Assignment 9 evidence includes the [hosted Home screen](docs/week3/a9-home.png), [controlled empty response](docs/week3/a9-empty.png), and [hosted browser demo](docs/week3/a9-demo.webm). Browser checks covered the hosted category read and navigation, plus a controlled rename, failed read, retry and empty response.

## Milestones

| Tag | Behavior |
| --- | --- |
| `assignment-1` | Static Home with a text field and category introduction |
| `assignment-2` | Controlled search, category cards, and category-selection alerts |
| `assignment-3` | Home and Explore tabs, category navigation, and an invalid-ID view |
| `assignment-4` | Filtered product cards using `ScrollView` and `map`, with ADD alerts |
| `assignment-5` | Two-column `FlatList` with a count and a separate empty catalog view |

## Project layout

```text
assets/
  categories/                 Bundled category art
  products/                   Bundled product art
docs/
  screenshots/                Expo web captures
src/
  app/
    _layout.tsx               Root Stack
    (tabs)/
      _layout.tsx             Home and Explore tabs
      _layout.web.tsx         Browser tab bar
      index.tsx               Home
      explore.tsx             Category directory
    category/
      [id].tsx                Dynamic category catalog
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
  showAlert.ts                Native Alert
  showAlert.web.ts            Browser alert
  theme.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };
type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

The image strings are filenames mapped to bundled assets. Product prices are stored as numbers. The cards add the ₹ symbol when rendering.

## Test scenarios

| Action | Expected result |
| --- | --- |
| Open Home on a narrow screen and scroll | The campus header, search field, category cards, and tab controls remain usable. |
| Enter `  notebooks  `, then enter only spaces | The preview says “Searching for: notebooks” for the first entry. Spaces keep Clear available and hide the preview. The category grid stays visible. |
| Tap Clear | The field resets and both Clear and the preview disappear. |
| Open all four categories from Home | Each route shows its own two products side by side and displays “2 products”. Back restores Home. |
| Open a category from Explore | The detail screen opens on the root Stack. Back restores Explore. |
| Tap ADD on each product | The alert names the selected product and says the cart is coming soon. |
| Open `/category/999` | The detail screen displays “Category not found”. |
| Temporarily set `categoryProducts` to an empty array in `[id].tsx` and open Stationery | The valid category still displays its title, “0 products”, and “No products yet”. Restore the original filter after checking. |

## Screenshots

Expo web at a phone-sized viewport.

| Home | Stationery |
| --- | --- |
| ![Home with search and campus categories](docs/screenshots/home.png) | ![Stationery with two products and ADD buttons](docs/screenshots/catalog.png) |

[Empty catalog with the temporary fixture](docs/screenshots/empty-catalog.png) · [Invalid category](docs/screenshots/invalid-category.png)

The bundled category and product images are original AI-generated sample artwork. They use one studio contact sheet with sage, apricot, blue, and lilac backgrounds and unlabeled campus essentials.
