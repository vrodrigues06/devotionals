import type { DevotionalStatus } from "@devotional/core";
import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

const labelByStatus: Record<DevotionalStatus, string> = {
  completed: "Concluido",
  in_progress: "Em andamento",
  not_started: "Nao iniciado"
};

export const StatusPill = ({ status }: { status: DevotionalStatus }) => (
  <View style={[styles.root, stylesByStatus[status]]}>
    <Text style={[styles.label, textStylesByStatus[status]]}>{labelByStatus[status]}</Text>
  </View>
);

const styles = StyleSheet.create({
  label: {
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "800",
    letterSpacing: 1.1,
    textTransform: "uppercase"
  },
  root: {
    alignSelf: "flex-start",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 10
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
