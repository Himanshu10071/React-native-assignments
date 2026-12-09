import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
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
        <ScrollView contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={styles.heading}>{category.name}</Text>
          <View style={styles.grid}>
            {categoryProducts.map((product) => (
              <View key={product.id} style={styles.cell}>
                <ProductCard product={product} onAdd={handleAdd} />
              </View>
            ))}
          </View>
        </ScrollView>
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
  content: {
    width: '100%',
    maxWidth: 580,
    alignSelf: 'center',
    padding: 20,
    paddingTop: 26,
  },
  heading: { color: colors.ink, fontSize: 32, fontWeight: '800', letterSpacing: -0.7 },
  description: { color: colors.muted, fontSize: 16, lineHeight: 23, marginTop: 7 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12, marginTop: 16 },
  cell: { width: '48%' },
});
