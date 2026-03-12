import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type FeedbackBannerProps = {
  tone?: "error" | "info";
  message: string;
};

export const FeedbackBanner = ({ message, tone = "info" }: FeedbackBannerProps) => (
  <View style={[styles.banner, tone === "error" ? styles.errorBanner : styles.infoBanner]}>
    <Text style={styles.eyebrow}>{tone === "error" ? "Atencao" : "Estado"}</Text>
    <Text style={[styles.message, tone === "error" ? styles.errorMessage : styles.infoMessage]}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  banner: {
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md
  },
  errorBanner: {
    backgroundColor: colors.dangerSurface
  },
  errorMessage: {
    color: colors.danger
  },
  eyebrow: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  infoBanner: {
    backgroundColor: colors.pageRaised
  },
  infoMessage: {
    color: colors.textMuted
  },
  message: {
    fontFamily: typography.bodyStrongFont,
    fontSize: 14,
    lineHeight: 21
  }
});
