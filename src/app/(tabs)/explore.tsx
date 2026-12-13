import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CatalogueNotice from '../../components/CatalogueNotice';
import { useCategories } from '../../hooks/useCategories';
import { colors } from '../../theme';

export default function ExploreScreen() {
  const router = useRouter();
  const { state, retry } = useCategories();

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.heading}>Explore</Text>
        <Text style={styles.intro}>Browse the North Campus category directory.</Text>
        {state.status === 'loading' && <CatalogueNotice title="Loading categories" loading />}
        {state.status === 'error' && (
          <CatalogueNotice title="Couldn’t load categories" message={state.message} onRetry={retry} />
        )}
        {state.status === 'ready' && (state.categories.length === 0 ? (
          <CatalogueNotice title="No categories yet" message="Check back when the campus catalog is updated." />
        ) : (
          <View style={styles.directory}>
            {state.categories.map((category) => (
              <Pressable
                key={category.id}
                accessibilityRole="button"
                onPress={() => router.push({ pathname: '/category/[id]', params: { id: category.id } })}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}
              >
                <Text style={styles.name}>{category.name}</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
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
    paddingTop: 28,
  },
  heading: { color: colors.ink, fontSize: 34, fontWeight: '800', letterSpacing: -0.8 },
  intro: { color: colors.muted, fontSize: 16, lineHeight: 23, marginTop: 6 },
  directory: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 22,
  },
  row: {
    minHeight: 54,
    justifyContent: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  pressed: { backgroundColor: colors.pressed },
  name: { color: colors.forest, fontSize: 16, fontWeight: '700' },
});
