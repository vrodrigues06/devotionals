import { formatDevotionalTitle } from "@devotional/core";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { DailyDevotionalWebState } from "../hooks/useDailyDevotionalWeb";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type ReadingScreenProps = {
  devotionalState: DailyDevotionalWebState;
  onBack: () => void;
};

const sessionContentByStatus = {
  completed: {
    eyebrow: "Concluido",
    title: "Seu progresso ficou salvo",
    body: "A leitura de hoje foi registrada. Ao voltar em outro dia, um novo devocional sera exibido.",
    actionLabel: null
  },
  in_progress: {
    eyebrow: "Passo 2",
    title: "Conclua depois da reflexao",
    body: "Leia com atencao, pondere o texto e finalize quando quiser registrar a jornada de hoje.",
    actionLabel: "Concluir devocional"
  },
  not_started: {
    eyebrow: "Passo 1",
    title: "Comece sua leitura diaria",
    body: "Separe alguns minutos, respire e inicie o devocional quando estiver pronto para esse momento.",
    actionLabel: "Iniciar devocional"
  }
} as const;

export const ReadingScreen = ({
  devotionalState,
  onBack
}: ReadingScreenProps) => {
  const { complete, devotional, errorMessage, isLoading, start, status } =
    devotionalState;
  const session = sessionContentByStatus[status];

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

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.shell}>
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
              <Text style={styles.headerTitle}>
                {devotional.title ?? formatDevotionalTitle(devotional.id)}
              </Text>
              <Text style={styles.headerMeta}>{devotional.reference}</Text>
            </View>
          </View>
        </View>

        <View style={styles.page}>
          <Text style={styles.readingLead}>{devotional.verse}</Text>
          <Text style={styles.readingBody}>{devotional.reflection}</Text>
          <Text style={styles.progressLabel}>
            {status === "completed" ? "100%" : status === "in_progress" ? "65%" : "0%"}
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerCopy}>
            <Text style={styles.footerEyebrow}>{session.eyebrow}</Text>
            <Text style={styles.footerTitle}>{session.title}</Text>
            <Text style={styles.footerBody}>{session.body}</Text>
          </View>

          {session.actionLabel ? (
            <Pressable
              disabled={isLoading}
              onPress={() => void (status === "not_started" ? start() : complete())}
              style={({ pressed }) => [
                styles.actionButton,
                pressed && !isLoading ? styles.actionButtonPressed : undefined,
                isLoading ? styles.actionButtonDisabled : undefined
              ]}
            >
              <Text style={styles.actionLabel}>{session.actionLabel}</Text>
            </Pressable>
          ) : (
            <Text style={styles.completedText}>Devocional concluido neste navegador.</Text>
          )}

          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
        </View>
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
    paddingVertical: spacing.sm
  },
  actionButtonDisabled: {
    opacity: 0.5
  },
  actionButtonPressed: {
    opacity: 0.9
  },
  actionLabel: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  backButton: {
    alignSelf: "flex-start",
    borderBottomColor: colors.borderStrong,
    borderBottomWidth: 1,
    paddingBottom: 4
  },
  backLabel: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  completedText: {
    color: colors.textStrong,
    fontFamily: typography.bodyStrongFont,
    fontSize: typography.body,
    fontWeight: "700",
    lineHeight: 26
  },
  content: {
    padding: spacing.lg
  },
  emptyBody: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 30,
    textAlign: "center"
  },
  emptyState: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl
  },
  emptyTitle: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: typography.display,
    fontWeight: "700",
    lineHeight: 72,
    marginBottom: spacing.sm
  },
  errorText: {
    color: colors.danger,
    fontFamily: typography.bodyStrongFont,
    fontSize: typography.body,
    fontWeight: "700",
    lineHeight: 24
  },
  footer: {
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 26,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.xl
  },
  footerBody: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 28
  },
  footerCopy: {
    gap: spacing.xs
  },
  footerEyebrow: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  footerTitle: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: typography.title,
    fontWeight: "700",
    lineHeight: 34
  },
  header: {
    gap: spacing.md
  },
  headerCopy: {
    flex: 1,
    justifyContent: "center"
  },
  headerMeta: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginTop: spacing.xs,
    textTransform: "uppercase"
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md
  },
  headerTitle: {
    color: colors.accentStrong,
    fontFamily: typography.displayFont,
    fontSize: 72,
    fontWeight: "700",
    lineHeight: 78
  },
  levelBadge: {
    alignItems: "center",
    backgroundColor: colors.accent,
    justifyContent: "center",
    minHeight: 176,
    paddingHorizontal: spacing.sm,
    width: 78
  },
  levelEyebrow: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  levelValue: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.title,
    fontWeight: "700",
    lineHeight: 34,
    marginTop: spacing.xs
  },
  page: {
    backgroundColor: colors.veil,
    minHeight: 640,
    paddingBottom: spacing.lg,
    paddingHorizontal: 88,
    paddingTop: 80
  },
  progressLabel: {
    color: colors.textMuted,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 24,
    marginTop: "auto",
    paddingTop: spacing.xl,
    textAlign: "center"
  },
  readingBody: {
    color: colors.textStrong,
    fontFamily: typography.bodyFont,
    fontSize: 24,
    lineHeight: 52
  },
  readingLead: {
    color: colors.textStrong,
    fontFamily: typography.bodyFont,
    fontSize: 26,
    lineHeight: 56,
    marginBottom: spacing.lg
  },
  shell: {
    alignSelf: "center",
    gap: spacing.lg,
    maxWidth: 1280,
    width: "100%"
  }
});
