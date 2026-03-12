import { formatDevotionalTitle } from "@devotional/core";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { DailyDevotionalState } from "../hooks/useDailyDevotional";
import { getSessionPresentation } from "../state/devotional-session";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type ReadingScreenProps = {
  devotionalState: DailyDevotionalState;
  onBack: () => void;
};

export const ReadingScreen = ({
  devotionalState,
  onBack,
}: ReadingScreenProps) => {
  const { complete, devotional, errorMessage, isLoading, start, status } =
    devotionalState;
  const session = getSessionPresentation(status);

  if (!devotional) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>Leitura indisponivel</Text>
        <Text style={styles.emptyBody}>
          Nenhum devocional foi encontrado para abrir nesta data.
        </Text>
      </View>
    );
  }

  const title = devotional.title ?? formatDevotionalTitle(devotional.id);
  const actionLabel = session.actionLabel;

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>Voltar para biblioteca</Text>
        </Pressable>
        <View style={styles.headerRow}>
          <View style={styles.levelBadge}>
            <Text style={styles.levelEyebrow}>Nivel</Text>
            <Text style={styles.levelValue}>1</Text>
          </View>
          <View style={styles.headerCopy}>
            <Text style={styles.headerTitle}>{title}</Text>
            <Text style={styles.headerMeta}>{devotional.reference}</Text>
          </View>
        </View>
      </View>

      <View style={styles.page}>
        <Text style={styles.readingLead}>{devotional.verse}</Text>
        <Text style={styles.readingBody}>{devotional.reflection}</Text>
        <Text style={styles.progressLabel}>
          {status === "completed"
            ? "100%"
            : status === "in_progress"
              ? "65%"
              : "0%"}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.footerCopy}>
          <Text style={styles.footerEyebrow}>{session.eyebrow}</Text>
          <Text style={styles.footerTitle}>{session.title}</Text>
          <Text style={styles.footerBody}>{session.body}</Text>
        </View>
        {actionLabel ? (
          <Pressable
            disabled={isLoading}
            onPress={() => void (status === "not_started" ? start() : complete())}
            style={({ pressed }) => [
              styles.actionButton,
              pressed && !isLoading ? styles.actionButtonPressed : undefined,
              isLoading ? styles.actionButtonDisabled : undefined,
            ]}
          >
            <Text style={styles.actionLabel}>{actionLabel}</Text>
          </Pressable>
        ) : (
          <Text style={styles.completedText}>Devocional concluido neste dia.</Text>
        )}
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  actionButton: {
    alignItems: "center",
    backgroundColor: colors.accent,
    borderColor: colors.accentStrong,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 56,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  actionButtonDisabled: {
    opacity: 0.5,
  },
  actionButtonPressed: {
    opacity: 0.9,
  },
  actionLabel: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  backButton: {
    alignSelf: "flex-start",
    borderBottomColor: colors.borderStrong,
    borderBottomWidth: 1,
    paddingBottom: 4,
  },
  backLabel: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  completedText: {
    color: colors.textStrong,
    fontFamily: typography.bodyStrongFont,
    fontSize: typography.body,
    lineHeight: 26,
  },
  content: {
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  emptyBody: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 30,
    textAlign: "center",
  },
  emptyState: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
  },
  emptyTitle: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: typography.display,
    lineHeight: 42,
    marginBottom: spacing.sm,
  },
  errorText: {
    color: colors.danger,
    fontFamily: typography.bodyStrongFont,
    fontSize: 14,
    lineHeight: 22,
  },
  footer: {
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 26,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
  },
  footerBody: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 28,
  },
  footerCopy: {
    gap: spacing.xs,
  },
  footerEyebrow: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  footerTitle: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: 24,
    lineHeight: 30,
  },
  header: {
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  headerCopy: {
    flex: 1,
    justifyContent: "center",
  },
  headerMeta: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    letterSpacing: 1.2,
    marginTop: spacing.xs,
    textTransform: "uppercase",
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md,
  },
  headerTitle: {
    color: colors.accentStrong,
    fontFamily: typography.displayFont,
    fontSize: 48,
    lineHeight: 54,
  },
  levelBadge: {
    alignItems: "center",
    backgroundColor: colors.accent,
    borderRadius: 2,
    justifyContent: "center",
    minHeight: 148,
    paddingHorizontal: spacing.sm,
    width: 74,
  },
  levelEyebrow: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  levelValue: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.title,
    lineHeight: 34,
    marginTop: spacing.xs,
  },
  page: {
    backgroundColor: colors.veil,
    borderRadius: 2,
    minHeight: 540,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingTop: 72,
  },
  progressLabel: {
    color: colors.textMuted,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 24,
    marginTop: "auto",
    paddingTop: spacing.xl,
    textAlign: "center",
  },
  readingBody: {
    color: colors.textStrong,
    fontFamily: typography.bodyFont,
    fontSize: 22,
    lineHeight: 48,
    textAlign: "left",
  },
  readingLead: {
    color: colors.textStrong,
    fontFamily: typography.bodyFont,
    fontSize: 24,
    lineHeight: 52,
    marginBottom: spacing.lg,
    textAlign: "left",
  },
});
