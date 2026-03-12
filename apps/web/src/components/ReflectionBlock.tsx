import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

export const ReflectionBlock = ({ text }: { text: string }) => (
  <View style={styles.root}>
    <View style={styles.header}>
      <Text style={styles.kicker}>Margem de resposta</Text>
      <Text style={styles.heading}>Reflexao</Text>
    </View>
    <Text style={styles.body}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  body: {
    color: colors.text,
    fontFamily: typography.bodyFont,
    fontSize: typography.body,
    lineHeight: 31
  },
  header: {
    gap: spacing.xs
  },
  heading: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: typography.title,
    fontWeight: "700",
    letterSpacing: 0.3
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
    backgroundColor: colors.page,
    borderColor: colors.border,
    borderRadius: 30,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.xl
  }
});
