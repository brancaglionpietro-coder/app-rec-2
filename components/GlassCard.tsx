import { BlurView } from "expo-blur";
import { StyleSheet, View, ViewProps } from "react-native";
import { colors } from "@/constants/theme";

export default function GlassCard({ style, children, ...rest }: ViewProps) {
  return (
    <View style={[styles.wrapper, style]} {...rest}>
      <BlurView intensity={40} tint="light" style={styles.blur}>
        <View style={styles.inner}>{children}</View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
  blur: {
    backgroundColor: colors.glassFill,
  },
  inner: {
    padding: 20,
  },
});
