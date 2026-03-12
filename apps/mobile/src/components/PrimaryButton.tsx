import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type PrimaryButtonProps = {
  disabled?: boolean;
  loading?: boolean;
  onPress: () => void;
  title: string;
};

export const PrimaryButton = ({
  disabled = false,
  loading = false,
  onPress,
  title
}: PrimaryButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && !isDisabled ? styles.buttonPressed : undefined,
        isDisabled ? styles.buttonDisabled : undefined
      ]}
    >
      <View style={styles.inner}>
        <Text style={styles.kicker}>Prosseguir</Text>
        {loading ? (
          <ActivityIndicator color={colors.badgeText} />
        ) : (
          <Text style={styles.label}>{title}</Text>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.accent,
    borderColor: colors.accentStrong,
    borderRadius: 24,
    borderWidth: 1,
    minHeight: 72,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md
  },
  buttonDisabled: {
    opacity: 0.5
  },
  buttonPressed: {
    opacity: 0.92
  },
  inner: {
    gap: 2
  },
  kicker: {
    color: "rgba(255, 253, 248, 0.78)",
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  label: {
    color: colors.badgeText,
    fontFamily: typography.displayFont,
    fontSize: typography.bodyLarge,
    lineHeight: 24
  }
});
