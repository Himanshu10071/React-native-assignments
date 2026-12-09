import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView keyboardShouldPersistTaps="handled" style={styles.scroll}>
        <View style={styles.hero}>
          <View style={styles.content}>
            <View style={styles.headerRow}>
              <Text accessibilityRole="header" style={styles.brand}>CampusStore</Text>
              <Text style={styles.location}>North Campus</Text>
            </View>
            <Text style={styles.tagline}>Ready for your next class.</Text>
            <TextInput
              accessibilityLabel="Search campus essentials"
              placeholder="Try notebooks or snacks"
              placeholderTextColor={colors.muted}
              style={styles.search}
            />
          </View>
        </View>
        <View style={[styles.content, styles.categories]}>
          <Text accessibilityRole="header" style={styles.heading}>Shop by Category</Text>
          <Text style={styles.intro}>Find the essentials for class, study breaks, and life in the halls.</Text>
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
  search: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    color: colors.ink,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 15,
    paddingVertical: 12,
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
});
