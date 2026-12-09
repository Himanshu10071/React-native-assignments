import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';
import { showAlert } from '../../showAlert';
import { colors } from '../../theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    showAlert(product.name, 'Cart is coming soon.');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <StatusBar style="light" />
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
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
