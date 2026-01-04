import { StyleSheet } from "react-native";
import Typography from "@src/theme/typography";
import Sizes from "@src/theme/sizes";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Sizes.spacing.xxl,
    paddingVertical: Sizes.spacing.xxxl,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Sizes.spacing.lg,
  },
  title: {
    ...Typography.headline.sm,
    textAlign: "center",
    marginBottom: Sizes.spacing.sm,
  },
  description: {
    ...Typography.body.md,
    textAlign: "center",
    marginBottom: Sizes.spacing.xl,
  },
  button: {
    minWidth: 160,
  },
});

export default styles;
