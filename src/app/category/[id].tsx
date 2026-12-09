import { Stack, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '../../data/categories';
import { colors } from '../../theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <StatusBar style="light" />
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <View style={styles.content}>
        {category ? (
          <>
            <Text accessibilityRole="header" style={styles.heading}>{category.name}</Text>
            <Text style={styles.description}>Products are coming in the next assignment.</Text>
          </>
        ) : (
          <>
            <Text accessibilityRole="header" style={styles.heading}>Category not found</Text>
            <Text style={styles.description}>Go back and choose a category from the catalog.</Text>
          </>
        )}
      </View>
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
});
