export type Product = {
  id: string;
  category_id: string;
  name: string;
  image: string;
  quantity: string;
  price: number;
};

type ProductRow = Omit<Product, 'id' | 'category_id' | 'price'> & {
  id: number;
  category_id: number;
  price: number | string;
};

export function normalizeProduct(row: ProductRow): Product {
  return { ...row, id: String(row.id), category_id: String(row.category_id), price: Number(row.price) };
}
