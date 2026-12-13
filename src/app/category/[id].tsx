import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSupabase } from '../../../utils/supabase';
import CatalogueNotice from '../../components/CatalogueNotice';
import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';
import { showAlert } from '../../showAlert';
import { colors } from '../../theme';
import { normalizeCategory, parseCategoryId, type Category } from '../../types/category';

type CategoryState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; category: Category | null };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <CategoryDetails key={id} id={id} />;
}

function CategoryDetails({ id }: { id: string | undefined }) {
  const categoryId = parseCategoryId(id);
  const [state, setState] = useState<CategoryState>({ status: 'loading' });

  useEffect(() => {
    if (categoryId === null) return;
    let active = true;

    async function loadCategory(value: number) {
      try {
        const { data, error } = await getSupabase()
          .from('category').select('id, name, image').eq('id', value).maybeSingle();

        if (active) {
          setState(error
            ? { status: 'error', message: 'Check your connection, then reopen the category.' }
            : { status: 'ready', category: data ? normalizeCategory(data) : null });
        }
      } catch (error) {
        if (active) {
          setState({ status: 'error', message: error instanceof Error ? error.message : 'Reopen the category to try again.' });
        }
      }
    }

    void loadCategory(categoryId);
    return () => { active = false; };
  }, [categoryId]);

  const category = state.status === 'ready' ? state.category : null;
  // Assignment 9 pairs the seeded names with the original local product groups.
  const localCategory = categories.find((item) => item.name === category?.name);
  const categoryProducts = products.filter((product) => product.categoryId === localCategory?.id);

  function handleAdd(product: Product) {
    showAlert(product.name, 'Cart is coming soon.');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <StatusBar style="light" />
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {categoryId !== null && state.status === 'loading' ? (
        <View style={styles.content}><CatalogueNotice title="Loading category" loading /></View>
      ) : state.status === 'error' ? (
        <View style={styles.content}><CatalogueNotice title="Couldn’t load category" message={state.message} /></View>
      ) : category ? (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          style={styles.list}
          contentContainerStyle={styles.content}
          renderItem={({ item }) => (
            <View style={styles.cell}>
              <ProductCard product={item} onAdd={handleAdd} />
          </View>
          )}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text accessibilityRole="header" style={styles.heading}>{category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text accessibilityRole="header" style={styles.emptyHeading}>No products yet</Text>
              <Text style={styles.description}>
                This category has no items right now. Explore another category to keep browsing.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.heading}>Category not found</Text>
          <Text style={styles.description}>Go back and choose a category from the catalog.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { flex: 1 },
  content: {
    width: '100%',
    maxWidth: 580,
    alignSelf: 'center',
    padding: 20,
    paddingTop: 26,
  },
  heading: { color: colors.ink, fontSize: 32, fontWeight: '800', letterSpacing: -0.7 },
  description: { color: colors.muted, fontSize: 16, lineHeight: 23, marginTop: 7 },
  listHeader: { marginBottom: 18 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  cell: { width: '48%' },
  empty: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  emptyHeading: { color: colors.ink, fontSize: 19, fontWeight: '800' },
});
