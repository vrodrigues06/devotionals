import { formatDevotionalTitle, type Devotional } from "@devotional/core";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

export const DevotionalCard = ({
  devotional,
  onPress
}: {
  devotional: Devotional;
  onPress: () => void;
}) => {
  const preview =
    devotional.reflection.length > 150
      ? `${devotional.reflection.slice(0, 147)}...`
      : devotional.reflection;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.root, pressed ? styles.rootPressed : undefined]}
    >
      <View style={styles.cover}>
        <Text style={styles.coverKicker}>Leitura</Text>
        <Text style={styles.coverValue}>1</Text>
      </View>

      <View style={styles.copy}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {devotional.title ?? formatDevotionalTitle(devotional.id)}
          </Text>
          <Text style={styles.reference}>{devotional.reference}</Text>
        </View>
        <Text style={styles.preview}>{preview}</Text>
      </View>

      <View style={styles.ctaColumn}>
        <View style={styles.ctaButton}>
          <Text style={styles.ctaLabel}>Abrir leitura</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.lg
  },
  rootPressed: {
    opacity: 0.92
  },
  copy: {
    flex: 1,
    gap: spacing.sm
  },
  cover: {
    alignItems: "center",
    backgroundColor: colors.accent,
    borderColor: colors.borderStrong,
    borderRadius: 24,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 146,
    width: 112
  },
  coverKicker: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  coverValue: {
    color: colors.badgeText,
    fontFamily: typography.displayFont,
    fontSize: 52,
    fontWeight: "700",
    lineHeight: 56
  },
  ctaButton: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    justifyContent: "center",
    minHeight: 58,
    paddingHorizontal: spacing.lg
  },
  ctaColumn: {
    minWidth: 176
  },
  ctaLabel: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    fontWeight: "700",
    letterSpacing: 1.2,
    textAlign: "center",
    textTransform: "uppercase"
  },
  header: {
    gap: spacing.xs
  },
  preview: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 32
  },
  reference: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  title: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: 48,
    fontWeight: "700",
    lineHeight: 54
  }
});
