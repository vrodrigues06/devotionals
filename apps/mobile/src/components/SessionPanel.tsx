import type { DevotionalStatus } from "@devotional/core";
import { StyleSheet, Text, View } from "react-native";

import { getSessionPresentation } from "../state/devotional-session";
import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type SessionPanelProps = {
  dateLabel: string;
  status: DevotionalStatus;
};

export const SessionPanel = ({ dateLabel, status }: SessionPanelProps) => {
  const presentation = getSessionPresentation(status);

  return (
    <View style={styles.panel}>
      <View style={styles.column}>
        <Text style={styles.eyebrow}>Jornada de hoje</Text>
        <Text style={styles.title}>{presentation.title}</Text>
      </View>
      <View style={styles.column}>
        <Text style={styles.statusLabel}>{presentation.eyebrow}</Text>
        <Text style={styles.body}>{presentation.body}</Text>
      </View>
      <View style={styles.columnCompact}>
        <Text style={styles.dateLabel}>{dateLabel}</Text>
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
    lineHeight: 28,
  },
  column: {
    flex: 1,
    gap: spacing.xs,
  },
  columnCompact: {
    alignItems: "flex-end",
    gap: spacing.xs,
    minWidth: 80,
  },
  dateLabel: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  eyebrow: {
    color: colors.accent,
    fontFamily: typography.uiFont,
    fontSize: typography.eyebrow,
    letterSpacing: 1.6,
    textTransform: "uppercase",
  },
  panel: {
    backgroundColor: colors.pageRaised,
    borderColor: colors.border,
    borderRadius: 28,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.lg,
  },
  progressValue: {
    color: colors.accentStrong,
    fontFamily: typography.displayFont,
    fontSize: 28,
    lineHeight: 32,
  },
  statusLabel: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  title: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: 24,
    lineHeight: 30,
  },
});
