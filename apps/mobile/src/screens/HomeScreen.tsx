import { ScrollView, StyleSheet, Text, View } from "react-native";

import { DevotionalCard } from "../components/DevotionalCard";
import { FeedbackBanner } from "../components/FeedbackBanner";
import { SessionPanel } from "../components/SessionPanel";
import { StatusBadge } from "../components/StatusBadge";
import type { DailyDevotionalState } from "../hooks/useDailyDevotional";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";
import { formatLongDate } from "../utils/date";

type HomeScreenProps = {
  devotionalState: DailyDevotionalState;
  onOpenReading: () => void;
};

export const HomeScreen = ({
  devotionalState,
  onOpenReading,
}: HomeScreenProps) => {
  const { devotional, emptyMessage, errorMessage, isLoading, status, today } =
    devotionalState;
  const dateLabel = formatLongDate(today);

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.shell}>
        <View style={styles.hero}>
          <View style={styles.heroTop}>
            <View style={styles.brandBlock}>
              <Text style={styles.brand}>Breviario</Text>
              <Text style={styles.brandAccent}>Readers</Text>
            </View>
            <View style={styles.profileBlock}>
              <Text style={styles.profileName}>Ola, leitor</Text>
              <Text style={styles.profileMeta}>Progresso nivel 1</Text>
              <Text style={styles.profileProgress}>
                {status === "completed"
                  ? "30/30"
                  : status === "in_progress"
                    ? "18/30"
                    : "0/30"}
              </Text>
            </View>
          </View>

          <View style={styles.libraryTabs}>
            <Text style={styles.activeTab}>Biblioteca</Text>
            <Text style={styles.inactiveTab}>Audio</Text>
          </View>

          <View style={styles.libraryBar}>
            <View style={styles.libraryCopy}>
              <Text style={styles.libraryTitle}>Biblioteca</Text>
              <Text style={styles.date}>{dateLabel}</Text>
            </View>
            <View style={styles.levelRow}>
              <Text style={styles.levelActive}>Nivel 1</Text>
              <Text style={styles.levelLabel}>Nivel 2</Text>
              <Text style={styles.levelLabel}>Nivel 3</Text>
            </View>
            <View style={styles.filterRow}>
              <Text style={styles.filterActive}>Todos</Text>
              <Text style={styles.filter}>Lidos</Text>
              <Text style={styles.filter}>Nao lidos</Text>
            </View>
          </View>

          <View style={styles.heroMain}>
            <View style={styles.seal}>
              <Text style={styles.sealLabel}>Hoje</Text>
              <Text style={styles.sealValue}>01</Text>
            </View>

            <View style={styles.heroCopy}>
              <Text style={styles.kicker}>Leitura cotidiana</Text>
              <Text style={styles.title}>Seu encontro diario com a Palavra</Text>
              <Text style={styles.subtitle}>
                Uma biblioteca silenciosa para abrir o texto do dia, acompanhar
                o proprio ritmo e voltar para a leitura com continuidade local.
              </Text>
              <StatusBadge status={status} />
            </View>
          </View>
        </View>

        <SessionPanel dateLabel={dateLabel} status={status} />

        {isLoading ? (
          <FeedbackBanner message="Restaurando seu progresso salvo..." />
        ) : null}

        {devotional ? (
          <DevotionalCard devotional={devotional} onPress={onOpenReading} />
        ) : (
          <FeedbackBanner
            message={emptyMessage ?? "Nenhum devocional disponivel."}
            tone="error"
          />
        )}

        <View style={styles.footerPanel}>
          <View style={styles.footerCopy}>
            <Text style={styles.footerEyebrow}>Sala de leitura</Text>
            <Text style={styles.footerTitle}>Abra a pagina do devocional</Text>
            <Text style={styles.footerBody}>
              A leitura abre em uma pagina dedicada, com foco no texto, progresso
              local e continuidade entre iniciar e concluir.
            </Text>
          </View>

          {devotional ? (
            <Text onPress={onOpenReading} style={styles.footerLink}>
              Abrir leitura completa
            </Text>
          ) : null}

          {status === "completed" ? (
            <Text style={styles.completedText}>Seu progresso esta salvo.</Text>
          ) : null}
        </View>

        {errorMessage ? (
          <FeedbackBanner message={errorMessage} tone="error" />
        ) : null}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  activeTab: {
    color: colors.accentStrong,
    fontFamily: typography.uiFont,
    fontSize: typography.bodyLarge,
    textTransform: "uppercase",
  },
  brand: {
    color: "#B64034",
    fontFamily: typography.uiFont,
    fontSize: 34,
    lineHeight: 38,
    textTransform: "uppercase",
  },
  brandAccent: {
    color: colors.accent,
    fontFamily: typography.uiFont,
    fontSize: 34,
    lineHeight: 38,
    textTransform: "uppercase",
  },
  brandBlock: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  completedText: {
    color: colors.textStrong,
    fontFamily: typography.bodyStrongFont,
    fontSize: typography.bodyLarge,
    lineHeight: 28,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  date: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  filter: {
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    textTransform: "uppercase",
  },
  filterActive: {
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    color: colors.accentStrong,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    textTransform: "uppercase",
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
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
  footerLink: {
    color: colors.accentStrong,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  footerPanel: {
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg,
  },
  footerTitle: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: 22,
    lineHeight: 28,
  },
  hero: {
    backgroundColor: colors.page,
    borderColor: colors.border,
    borderRadius: 36,
    borderWidth: 1,
    gap: spacing.lg,
    padding: spacing.lg,
  },
  heroCopy: {
    flex: 1,
    gap: spacing.sm,
  },
  heroMain: {
    flexDirection: "row",
    gap: spacing.md,
  },
  heroTop: {
    alignItems: "center",
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: spacing.md,
  },
  inactiveTab: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.bodyLarge,
    textTransform: "uppercase",
  },
  kicker: {
    color: colors.accent,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    letterSpacing: 1.6,
    textTransform: "uppercase",
  },
  libraryBar: {
    backgroundColor: colors.veil,
    borderRadius: 30,
    gap: spacing.md,
    padding: spacing.lg,
  },
  libraryCopy: {
    gap: spacing.xs,
  },
  libraryTabs: {
    alignSelf: "flex-start",
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  libraryTitle: {
    color: colors.accentStrong,
    fontFamily: typography.displayFont,
    fontSize: 42,
    lineHeight: 48,
  },
  levelActive: {
    color: "#B64034",
    fontFamily: typography.uiFont,
    fontSize: typography.body,
    textTransform: "uppercase",
  },
  levelLabel: {
    color: colors.accentStrong,
    fontFamily: typography.uiFont,
    fontSize: typography.body,
    textTransform: "uppercase",
  },
  levelRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md,
  },
  profileBlock: {
    alignItems: "flex-end",
    gap: 2,
  },
  profileMeta: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  profileName: {
    color: colors.textStrong,
    fontFamily: typography.bodyStrongFont,
    fontSize: typography.bodyLarge,
    lineHeight: 22,
  },
  profileProgress: {
    color: colors.accent,
    fontFamily: typography.uiFont,
    fontSize: typography.body,
    lineHeight: 20,
  },
  seal: {
    alignItems: "center",
    backgroundColor: colors.accent,
    borderRadius: 26,
    justifyContent: "center",
    minHeight: 138,
    minWidth: 90,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.md,
  },
  sealLabel: {
    color: colors.badgeText,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  sealValue: {
    color: colors.badgeText,
    fontFamily: typography.displayFont,
    fontSize: typography.display,
    lineHeight: 40,
  },
  shell: {
    gap: spacing.lg,
  },
  subtitle: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 30,
  },
  title: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: typography.display,
    lineHeight: 44,
  },
});
