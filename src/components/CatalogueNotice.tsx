import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

type CatalogueNoticeProps = {
  title: string;
  message?: string;
  loading?: boolean;
  onRetry?: () => void;
};

export default function CatalogueNotice({ title, message, loading, onRetry }: CatalogueNoticeProps) {
  return (
    <View style={styles.panel} accessibilityLiveRegion="polite">
      {loading && <ActivityIndicator color={colors.forest} />}
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {message && <Text style={styles.message}>{message}</Text>}
      {onRetry && (
        <Pressable accessibilityRole="button" onPress={onRetry} style={styles.button}>
          <Text style={styles.buttonLabel}>Try again</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    alignItems: 'flex-start',
    gap: 7,
    marginTop: 16,
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
  },
  title: { color: colors.ink, fontSize: 19, fontWeight: '800' },
  message: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  button: {
    backgroundColor: colors.forest,
    borderRadius: 10,
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: 13,
    marginTop: 5,
  },
  buttonLabel: { color: colors.surface, fontSize: 15, fontWeight: '700' },
});
