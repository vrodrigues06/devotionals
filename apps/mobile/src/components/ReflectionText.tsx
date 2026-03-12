import { StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";
import { spacing } from "../theme/spacing";
import { typography } from "../theme/typography";

type ReflectionTextProps = {
  text: string;
};

export const ReflectionText = ({ text }: ReflectionTextProps) => (
  <View style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.kicker}>Margem de resposta</Text>
      <Text style={styles.title}>Reflexao</Text>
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
  container: {
    backgroundColor: colors.page,
    borderColor: colors.border,
    borderRadius: 30,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.lg
  },
  header: {
    gap: spacing.xs
  },
  kicker: {
    color: colors.textMuted,
    fontFamily: typography.uiFont,
    fontSize: typography.micro,
    letterSpacing: 1.2,
    textTransform: "uppercase"
  },
  title: {
    color: colors.textStrong,
    fontFamily: typography.displayFont,
    fontSize: 20,
    lineHeight: 24
  }
});
