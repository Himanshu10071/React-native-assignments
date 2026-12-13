import { useEffect, useState } from 'react';
import { getSupabase } from '../../utils/supabase';
import { normalizeCategory, type Category } from '../types/category';

type CategoriesState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; categories: Category[] };

export function useCategories() {
  const [state, setState] = useState<CategoriesState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      try {
        const { data, error } = await getSupabase()
          .from('category')
          .select('id, name, image')
          .order('name')
          .order('id');

        if (active) {
          setState(error
            ? { status: 'error', message: 'Check your connection or the catalog’s read permissions, then try again.' }
            : { status: 'ready', categories: data.map(normalizeCategory) });
        }
      } catch (error) {
        if (active) {
          setState({
            status: 'error',
            message: error instanceof Error ? error.message : 'Try again in a moment.',
          });
        }
      }
    }

    void loadCategories();
    return () => { active = false; };
  }, [attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt((previous) => previous + 1);
  }

  return { state, retry };
}
