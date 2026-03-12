import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type PrimaryActionButtonProps = {
  disabled?: boolean;
  onPress: () => void;
  title: string;
};

export const PrimaryActionButton = ({
  disabled = false,
  onPress,
  title
}: PrimaryActionButtonProps) => (
  <Pressable
    accessibilityRole="button"
    disabled={disabled}
    onPress={onPress}
    style={({ pressed }) => [
      styles.root,
      disabled ? styles.disabled : null,
      pressed && !disabled ? styles.pressed : null
    ]}
  >
    <View style={styles.inner}>
      <Text style={styles.kicker}>Prosseguir</Text>
      <Text style={styles.label}>{title}</Text>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.55
  },
  inner: {
    gap: 2
  },
  kicker: {
    color: "rgba(255, 253, 248, 0.76)",
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase"
  },
  label: {
    color: colors.badgeText,
    fontFamily: typography.displayFont,
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: 0.3
  },
  pressed: {
    opacity: 0.92
  },
  root: {
    backgroundColor: colors.accent,
    borderColor: colors.accentStrong,
    borderRadius: 24,
    borderWidth: 1,
    minHeight: 80,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md
  }
});
