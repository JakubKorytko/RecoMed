import { StyleSheet } from "react-native";
import Typography from "@src/theme/typography";
import Sizes from "@src/theme/sizes";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Sizes.spacing.sm,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: Sizes.spacing.xs,
    paddingHorizontal: Sizes.spacing.md,
    paddingVertical: Sizes.spacing.sm,
    borderRadius: Sizes.borderRadius.full,
    borderWidth: 1,
  },
  chipText: {
    ...Typography.label.md,
  },
});

export default styles;
