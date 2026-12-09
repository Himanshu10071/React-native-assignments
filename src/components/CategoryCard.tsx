import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { categoryImages, type Category } from '../data/categories';
import { colors } from '../theme';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={category.name}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={categoryImages[category.image]} style={styles.image} />
      <View style={styles.label}>
        <Text style={styles.name}>{category.name}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
  },
  pressed: {
    backgroundColor: colors.pressed,
  },
  image: {
    width: '100%',
    aspectRatio: 1.22,
    backgroundColor: colors.pressed,
  },
  label: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  name: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
});
