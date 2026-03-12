import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type FeedbackCalloutProps = {
  message: string;
  tone?: "default" | "error";
};

export const FeedbackCallout = ({ message, tone = "default" }: FeedbackCalloutProps) => (
  <View style={[styles.root, tone === "error" ? styles.error : styles.default]}>
    <Text style={styles.eyebrow}>{tone === "error" ? "Atencao" : "Estado"}</Text>
    <Text style={[styles.text, tone === "error" ? styles.errorText : null]}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  default: {
    backgroundColor: colors.pageRaised
  },
  error: {
    backgroundColor: colors.dangerSurface
  },
  errorText: {
    color: colors.danger
  },
  eyebrow: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.caption,
    fontWeight: "700",
    letterSpacing: 1.4,
    marginBottom: spacing.xs,
    textTransform: "uppercase"
  },
  root: {
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    padding: spacing.md
  },
  text: {
    color: colors.textMuted,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 24
  }
});
