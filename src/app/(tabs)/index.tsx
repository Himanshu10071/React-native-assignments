import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryCard from '../../components/CategoryCard';
import CatalogueNotice from '../../components/CatalogueNotice';
import { useCategories } from '../../hooks/useCategories';
import { colors } from '../../theme';
import type { Category } from '../../types/category';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { state, retry } = useCategories();
  const previewQuery = searchQuery.trim();

  function handleCategoryPress(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />
      <ScrollView keyboardShouldPersistTaps="handled" style={styles.scroll}>
        <View style={styles.hero}>
          <View style={styles.content}>
            <View style={styles.headerRow}>
              <Text accessibilityRole="header" style={styles.brand}>CampusStore</Text>
              <Text style={styles.location}>North Campus</Text>
            </View>
            <Text style={styles.tagline}>Ready for your next class.</Text>
            <View style={styles.searchRow}>
              <TextInput
                accessibilityLabel="Search campus essentials"
                placeholder="Try notebooks or snacks"
                placeholderTextColor={colors.muted}
                value={searchQuery}
                onChangeText={setSearchQuery}
                style={styles.search}
              />
              {searchQuery.length > 0 && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  onPress={() => setSearchQuery('')}
                  style={({ pressed }) => [styles.clear, pressed && styles.clearPressed]}
                >
                  <Text style={styles.clearLabel}>Clear</Text>
                </Pressable>
              )}
            </View>
            {previewQuery.length > 0 && (
              <Text accessibilityLiveRegion="polite" style={styles.preview}>
                Searching for: {previewQuery}
              </Text>
            )}
          </View>
        </View>
        <View style={[styles.content, styles.categories]}>
          <Text accessibilityRole="header" style={styles.heading}>Shop by Category</Text>
          <Text style={styles.intro}>Find the essentials for class, study breaks, and life in the halls.</Text>
          {state.status === 'loading' && <CatalogueNotice title="Loading categories" loading />}
          {state.status === 'error' && (
            <CatalogueNotice title="Couldn’t load categories" message={state.message} onRetry={retry} />
          )}
          {state.status === 'ready' && (state.categories.length === 0 ? (
            <CatalogueNotice title="No categories yet" message="Check back when the campus catalog is updated." />
          ) : (
            <View style={styles.grid}>
              {state.categories.map((category) => (
                <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.forest,
  },
  scroll: {
    backgroundColor: colors.background,
  },
  hero: {
    backgroundColor: colors.forest,
    paddingBottom: 27,
    paddingTop: 24,
  },
  content: {
    width: '100%',
    maxWidth: 580,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brand: {
    color: colors.surface,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  location: {
    color: colors.softGreen,
    fontSize: 13,
    fontWeight: '600',
  },
  tagline: {
    maxWidth: 350,
    color: colors.surface,
    fontSize: 43,
    fontWeight: '800',
    letterSpacing: -1.4,
    lineHeight: 46,
    marginTop: 24,
    marginBottom: 22,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
  },
  search: {
    flex: 1,
    color: colors.ink,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  clear: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderRadius: 10,
    marginRight: 2,
  },
  clearPressed: {
    backgroundColor: colors.pressed,
  },
  clearLabel: {
    color: colors.forest,
    fontSize: 14,
    fontWeight: '700',
  },
  preview: {
    color: colors.softGreen,
    fontSize: 14,
    marginTop: 10,
  },
  categories: {
    paddingTop: 26,
    paddingBottom: 28,
  },
  heading: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  intro: {
    marginTop: 6,
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginTop: 18,
  },
});
