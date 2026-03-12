import type { DevotionalStatus } from "@devotional/core";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type StatusBadgeProps = {
  status: DevotionalStatus;
};

const labelByStatus: Record<DevotionalStatus, string> = {
  not_started: "Pronto para iniciar",
  in_progress: "Em andamento",
  completed: "Concluido"
};

export const StatusBadge = ({ status }: StatusBadgeProps) => (
  <View style={[styles.badge, stylesByStatus[status]]}>
    <Text style={[styles.label, textStylesByStatus[status]]}>{labelByStatus[status]}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 10
  },
  label: {
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase"
  }
});

const stylesByStatus = StyleSheet.create({
  completed: {
    backgroundColor: colors.accent,
    borderColor: colors.accentStrong
  },
  in_progress: {
    backgroundColor: colors.inset,
    borderColor: colors.border
  },
  not_started: {
    backgroundColor: colors.controlInactive,
    borderColor: colors.border
  }
});

const textStylesByStatus = StyleSheet.create({
  completed: {
    color: colors.badgeText
  },
  in_progress: {
    color: colors.textStrong
  },
  not_started: {
    color: colors.text
  }
});
