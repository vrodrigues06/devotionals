import type { DevotionalStatus } from "@devotional/core";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type DailyJourneyPanelProps = {
  dateLabel: string;
  status: DevotionalStatus;
};

const contentByStatus: Record<
  DevotionalStatus,
  { eyebrow: string; title: string; body: string }
> = {
  completed: {
    eyebrow: "Concluido",
    title: "Seu progresso ficou salvo",
    body: "A leitura de hoje foi registrada. Ao voltar em outro dia, um novo devocional sera exibido."
  },
  in_progress: {
    eyebrow: "Passo 2",
    title: "Conclua depois da reflexao",
    body: "Leia com atencao, pondere o texto e finalize quando quiser registrar a jornada de hoje."
  },
  not_started: {
    eyebrow: "Passo 1",
    title: "Comece sua leitura diaria",
    body: "Separe alguns minutos, respire e inicie o devocional quando estiver pronto para esse momento."
  }
};

export const DailyJourneyPanel = ({ dateLabel, status }: DailyJourneyPanelProps) => {
  const content = contentByStatus[status];

  return (
    <View style={styles.root}>
      <View style={styles.column}>
        <Text style={styles.kicker}>Jornada de hoje</Text>
        <Text style={styles.title}>{content.title}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.eyebrow}>{content.eyebrow}</Text>
        <Text style={styles.body}>{content.body}</Text>
      </View>
      <View style={styles.columnCompact}>
        <Text style={styles.date}>{dateLabel}</Text>
        <Text style={styles.progressValue}>
          {status === "completed" ? "100%" : status === "in_progress" ? "65%" : "0%"}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  body: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 28
  },
  column: {
    flex: 1,
    gap: spacing.xs
  },
  columnCompact: {
    alignItems: "flex-end",
    gap: spacing.xs,
    minWidth: 88
  },
  date: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "800",
    letterSpacing: 1.1,
    textTransform: "uppercase"
  },
  eyebrow: {
    color: colors.accent,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 0.8,
    textTransform: "uppercase"
  },
  kicker: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase"
  },
  root: {
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    minWidth: 320,
    padding: spacing.xl
  },
  progressValue: {
    color: colors.accentStrong,
    fontFamily: typography.displayFont,
    fontSize: 30,
    fontWeight: "700",
    lineHeight: 34
  },
  title: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: typography.title,
    fontWeight: "700",
    lineHeight: 30
  }
});
