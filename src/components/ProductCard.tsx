import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { productImages, type Product } from '../data/products';
import { colors } from '../theme';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}>
        <Image source={productImages[product.image]} style={styles.image} />
      </View>
      <View style={styles.body}>
        <Text accessibilityRole="header" numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.actions}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.add, pressed && styles.pressed]}
          >
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.pressed,
  },
  image: { width: '100%', height: '100%' },
  body: { flex: 1, paddingHorizontal: 10, paddingTop: 10, paddingBottom: 8 },
  name: { color: colors.ink, fontSize: 16, fontWeight: '800', lineHeight: 21 },
  quantity: { flexGrow: 1, color: colors.muted, fontSize: 13, marginTop: 4 },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    marginTop: 10,
  },
  price: { color: colors.ink, fontSize: 17, fontWeight: '800' },
  add: {
    minWidth: 48,
    minHeight: 48,
    paddingHorizontal: 9,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.forest,
  },
  addText: { color: colors.surface, fontSize: 13, fontWeight: '800' },
  pressed: { backgroundColor: colors.ink },
});
