# CampusStore

CampusStore is a mobile browsing app for a fictional North Campus shop. It progresses from a local catalog in [Assignments 1–5](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md) to a live, read-only Supabase catalog in [Assignments 6–10](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md). The seed supplies five categories and 15 sample products.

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

Local PostgreSQL checks passed for both roles. Each role could read the tables, while insert, update and delete returned `42501`, and the selected price remained unchanged. The hosted Postman collection also passed. See the [redacted results](docs/postman/hosted-verification.md).

## App navigation

Home and Explore fetch their categories from Supabase. Home keeps the search preview and category cards, and Explore presents a compact directory. Choosing a category on either tab pushes its generated ID to `/category/[id]` on the root Stack. Back returns to the originating tab.

The detail route requests the category and its matching products in parallel. It normalizes database IDs to strings, renders a two-column list, and reserves the last empty column when the count is odd. The header counts actual products. ADD opens a placeholder alert naming the selected product.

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
| `assignment-6` | PostgreSQL schema, generated IDs, constraints, and RLS |
| `assignment-7` | Five categories, 15 products, and SQL exercises |
| `assignment-8` | Read-only client grants, RLS read policies, and hosted API checks |
| `assignment-9` | Live categories on Home and Explore, with intermediate local product groups |
| `assignment-10` | Live product routes, complete state handling, and equal-width cards for odd counts |

## Project layout

```text
assets/
  categories/                 Source category art for the hosted image URLs
  products/                   Source product art for the hosted image URLs
database/                     Schema, checks, seeds, queries and permissions
docs/
  screenshots/                Assignments 1–5 captures
  postman/                    Collection and redacted hosted results
  week3/                      Assignments 6–10 evidence and demos
utils/
  supabase.ts                 Read-only app client configuration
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
    CatalogueNotice.tsx
    CategoryCard.tsx
    ProductCard.tsx
  hooks/
    useCategories.ts
  types/
    category.ts
    product.ts
  showAlert.ts                Native Alert
  showAlert.web.ts            Browser alert
  theme.ts
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };
type Product = {
  id: string;
  category_id: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

Image strings are public HTTPS URLs. Image loading depends on the external host and network. The card still shows its label, quantity, price and ADD button if an image fails. Product prices are normalized to numbers and the cards add the ₹ symbol.

## Test scenarios

| Action | Expected result |
| --- | --- |
| Open Home on a narrow screen and scroll | The campus header, search field, category cards, and tab controls remain usable. |
| Enter `  notebooks  `, then enter only spaces | The preview says “Searching for: notebooks” for the first entry. Spaces keep Clear available and hide the preview. The category grid stays visible. |
| Tap Clear | The field resets and both Clear and the preview disappear. |
| Open the seeded categories from Home | Each route shows three products from its own category. The third card stays the same width as the first two, and Back restores Home. |
| Open a category from Explore | The detail screen opens on the root Stack. Back restores Explore. |
| Tap ADD on each product | The alert names the selected product and says the cart is coming soon. |
| Open `/category/2147483647` or a nonnumeric ID | The detail screen displays “Category not found”. |
| Simulate a delayed or failed category request | Loading or a retryable error appears. It is separate from the product list and the empty view. |
| Open a temporary category with no matching products, or simulate an empty product response | The valid category still displays its title, “0 products”, and “No products yet”. |
| Edit a public category or insert a product from the dashboard, then remount the relevant screen | The change appears without modifying the app source. |

## Week 3 submission evidence

| Assignment | Two captures | Demo |
| --- | --- | --- |
| 6 | [Local PostgreSQL fields](docs/week3/a6-evidence-1.png) · [Constraints and RLS](docs/week3/a6-evidence-2.png) | [Schema and checks](docs/week3/a6-demo.webm) |
| 7 | [Local SQL catalog counts](docs/week3/a7-evidence-1.png) · [Queries and targeted update](docs/week3/a7-evidence-2.png) | [Seed and SQL exercises](docs/week3/a7-demo.webm) |
| 8 | [Hosted Newman results](docs/week3/a8-evidence-1.png) · [Local grants and policies](docs/week3/a8-evidence-2.png) | [Read-only API](docs/week3/a8-demo.webm) |
| 9 | [Hosted Home](docs/week3/a9-home.png) · [Controlled empty directory response](docs/week3/a9-empty.png) | [Live categories](docs/week3/a9-demo.webm) |
| 10 | [Hosted odd-count grid](docs/week3/a10-odd-grid.png) · [Controlled empty product response](docs/week3/a10-empty.png) | [Live products](docs/week3/a10-demo.webm) |

For the hosted refresh test, the project owner temporarily renamed Study Gear to Study Gear (demo) and inserted CampusStore Demo Pencil. Reopening the app showed the renamed category and reopening its product list showed the pencil at ₹25 with a total of four products. The clean seed catalog contains three Study Gear products.

## Assignments 1–5 screenshots

Expo web at a phone-sized viewport.

| Home | Stationery |
| --- | --- |
| ![Home with search and campus categories](docs/screenshots/home.png) | ![Stationery with two products and ADD buttons](docs/screenshots/catalog.png) |

[Empty catalog with the temporary fixture](docs/screenshots/empty-catalog.png) · [Invalid category](docs/screenshots/invalid-category.png)

The bundled category and product images are original AI-generated sample artwork. They use one studio contact sheet with sage, apricot, blue, and lilac backgrounds and unlabeled campus essentials.
