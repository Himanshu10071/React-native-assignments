export type Category = {
  id: string;
  name: string;
  image: string;
};

type CategoryRow = Omit<Category, 'id'> & { id: number };

export function normalizeCategory(row: CategoryRow): Category {
  return { ...row, id: String(row.id) };
}

export function parseCategoryId(id: string | undefined): number | null {
  if (!id || !/^\d+$/.test(id)) return null;

  const value = Number(id);
  return value > 0 && value <= 2147483647 ? value : null;
}
