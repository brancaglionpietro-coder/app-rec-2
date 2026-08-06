import { Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import GlassCard from "@/components/GlassCard";
import { colors } from "@/constants/theme";

const floatingSymbols = [
  { symbol: "÷", top: "10%", left: "8%", size: 42, opacity: 0.18 },
  { symbol: "×", top: "18%", left: "78%", size: 58, opacity: 0.14 },
  { symbol: "π", top: "68%", left: "10%", size: 50, opacity: 0.16 },
  { symbol: "∑", top: "76%", left: "72%", size: 46, opacity: 0.15 },
  { symbol: "+", top: "40%", left: "85%", size: 34, opacity: 0.2 },
  { symbol: "−", top: "55%", left: "4%", size: 34, opacity: 0.2 },
];

export default function Cover() {
  return (
    <LinearGradient colors={colors.background} style={styles.container}>
      {floatingSymbols.map((item, index) => (
        <Text
          key={index}
          style={[
            styles.floating,
            {
              top: item.top as any,
              left: item.left as any,
              fontSize: item.size,
              opacity: item.opacity,
            },
          ]}
        >
          {item.symbol}
        </Text>
      ))}

      <View style={styles.content}>
        <GlassCard style={styles.hero}>
          <Text style={styles.appName}>MathGlass</Text>
          <Text style={styles.tagline}>Calculadora com toque de vidro</Text>
        </GlassCard>

        <Pressable
          onPress={() => router.replace("/(tabs)/soma")}
          style={({ pressed }) => [styles.cta, { opacity: pressed ? 0.85 : 1 }]}
        >
          <Text style={styles.ctaText}>Começar</Text>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  floating: {
    position: "absolute",
    color: colors.textPrimary,
    fontWeight: "300",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
    gap: 28,
  },
  hero: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 36,
  },
  appName: {
    fontSize: 34,
    fontWeight: "700",
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },
  cta: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: 20,
    paddingHorizontal: 42,
    paddingVertical: 16,
  },
  ctaText: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: "600",
  },
});
