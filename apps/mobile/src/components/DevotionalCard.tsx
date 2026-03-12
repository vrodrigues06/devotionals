import { formatDevotionalTitle, type Devotional } from "@devotional/core";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type DevotionalCardProps = {
  devotional: Devotional;
  onPress: () => void;
};

export const DevotionalCard = ({ devotional, onPress }: DevotionalCardProps) => {
  const preview =
    devotional.reflection.length > 140
      ? `${devotional.reflection.slice(0, 137)}...`
      : devotional.reflection;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed ? styles.cardPressed : undefined]}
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
  card: {
    alignItems: "center",
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.md,
  },
  cardPressed: {
    opacity: 0.92,
  },
  copy: {
    flex: 1,
    gap: spacing.sm,
  },
  cover: {
    alignItems: "center",
    backgroundColor: colors.accent,
    borderColor: colors.borderStrong,
    borderRadius: 22,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 124,
    paddingHorizontal: spacing.sm,
    width: 88,
  },
  coverKicker: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  coverValue: {
    color: colors.badgeText,
    fontFamily: typography.displayFont,
    fontSize: typography.display,
    lineHeight: 42,
  },
  ctaButton: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    justifyContent: "center",
    minHeight: 52,
    paddingHorizontal: spacing.md,
  },
  ctaColumn: {
    minWidth: 132,
  },
  ctaLabel: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    letterSpacing: 1.2,
    textAlign: "center",
    textTransform: "uppercase",
  },
  header: {
    gap: 4,
  },
  preview: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 30,
  },
  reference: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: 26,
    lineHeight: 30,
  },
});
