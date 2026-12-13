import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSupabase } from '../../../utils/supabase';
import CatalogueNotice from '../../components/CatalogueNotice';
import ProductCard from '../../components/ProductCard';
import { showAlert } from '../../showAlert';
import { colors } from '../../theme';
import { normalizeCategory, parseCategoryId, type Category } from '../../types/category';
import { normalizeProduct, type Product } from '../../types/product';

type CategoryState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'not-found' }
  | { status: 'ready'; category: Category; products: Product[] };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <CategoryDetails key={id} id={id} />;
}

function CategoryDetails({ id }: { id: string | undefined }) {
  const categoryId = parseCategoryId(id);
  const [state, setState] = useState<CategoryState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (categoryId === null) return;
    let active = true;

    async function loadCategory(value: number) {
      try {
        const supabase = getSupabase();
        const [categoryResult, productsResult] = await Promise.all([
          supabase.from('category').select('id, name, image').eq('id', value).maybeSingle(),
          supabase.from('products')
            .select('id, category_id, name, image, quantity, price')
            .eq('category_id', value)
            .order('id'),
        ]);

        if (!active) return;

        if (categoryResult.error || productsResult.error) {
          setState({ status: 'error', message: 'Check your connection or the catalog’s read permissions, then try again.' });
        } else if (!categoryResult.data) {
          setState({ status: 'not-found' });
        } else {
          setState({
            status: 'ready',
            category: normalizeCategory(categoryResult.data),
            products: productsResult.data.map(normalizeProduct),
          });
        }
      } catch (error) {
        if (active) {
          setState({ status: 'error', message: error instanceof Error ? error.message : 'Try again in a moment.' });
        }
      }
    }

    void loadCategory(categoryId);
    return () => { active = false; };
  }, [categoryId, attempt]);

  const category = state.status === 'ready' ? state.category : null;
  const categoryProducts = state.status === 'ready' ? state.products : [];
  const gridItems = categoryProducts.length % 2 === 0 ? categoryProducts : [...categoryProducts, null];

  function retry() {
    setState({ status: 'loading' });
    setAttempt((previous) => previous + 1);
  }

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
        <View style={styles.content}>
          <CatalogueNotice title="Couldn’t load category" message={state.message} onRetry={retry} />
        </View>
      ) : category ? (
        <FlatList
          data={gridItems}
          keyExtractor={(item) => item?.id ?? 'layout-spacer'}
          numColumns={2}
          columnWrapperStyle={styles.row}
          style={styles.list}
          contentContainerStyle={styles.content}
          renderItem={({ item }) => (
            <View style={styles.cell}>
              {item && <ProductCard product={item} onAdd={handleAdd} />}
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
            <CatalogueNotice title="No products yet" message="This category has no items right now. Explore another category to keep browsing." />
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
  row: { columnGap: 12, marginBottom: 12 },
  cell: { flex: 1 },
});
