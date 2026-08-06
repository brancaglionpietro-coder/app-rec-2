import { useState } from "react";
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import GlassCard from "@/components/GlassCard";
import { colors } from "@/constants/theme";

const rows = [
  ["(", ")", "⌫", "C"],
  ["7", "8", "9", "÷"],
  ["4", "5", "6", "×"],
  ["1", "2", "3", "-"],
  ["0", ",", "=", "+"],
];

function sanitize(expression: string) {
  return expression.replace(/×/g, "*").replace(/÷/g, "/").replace(/,/g, ".");
}

function evaluateExpression(expression: string): string {
  const cleaned = sanitize(expression);

  if (!/^[0-9+\-*/().\s]+$/.test(cleaned)) {
    return "Erro";
  }

  try {
    const value = Function(`"use strict"; return (${cleaned})`)();
    if (typeof value !== "number" || !isFinite(value)) return "Erro";
    const rounded = Math.round(value * 1e6) / 1e6;
    return rounded.toString();
  } catch {
    return "Erro";
  }
}

function fitFontSize(text: string, base: number, min: number) {
  const length = text.length;
  if (length <= 8) return base;
  const shrink = base - (length - 8) * 2;
  return Math.max(min, shrink);
}

export default function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const { width } = useWindowDimensions();

  const boardWidth = Math.min(width - 32, 420);
  const gap = 10;
  const buttonSize = (boardWidth - gap * 3) / 4;

  function handleKey(key: string) {
    if (key === "C") {
      setExpression("");
      setResult(null);
      return;
    }

    if (key === "⌫") {
      setExpression((prev) => prev.slice(0, -1));
      setResult(null);
      return;
    }

    if (key === "=") {
      if (expression.trim().length === 0) return;
      setResult(evaluateExpression(expression));
      return;
    }

    setResult(null);
    setExpression((prev) => prev + key);
  }

  const expressionText = expression.length > 0 ? expression : "0";
  const resultText = result !== null ? result : " ";

  return (
    <LinearGradient colors={colors.background} style={styles.container}>
      <View style={styles.centerColumn}>
        <View style={styles.header}>
          <Text style={styles.title}>Calculadora</Text>
        </View>

        <GlassCard style={[styles.display, { width: boardWidth }]}>
          <Text
            style={[styles.expressionText, { fontSize: fitFontSize(expressionText, 26, 16) }]}
            numberOfLines={2}
          >
            {expressionText}
          </Text>
          <Text
            style={[
              styles.resultText,
              { color: result === "Erro" ? "#fca5a5" : colors.accent },
              { fontSize: fitFontSize(resultText, 44, 24) },
            ]}
            numberOfLines={1}
          >
            {resultText}
          </Text>
        </GlassCard>

        <View style={[styles.board, { width: boardWidth }]}>
          {rows.map((row, rowIndex) => (
            <View key={rowIndex} style={[styles.row, { gap }]}>
              {row.map((key) => {
                const isEquals = key === "=";
                const isOperator = ["+", "-", "×", "÷"].includes(key);
                const isUtility = key === "C" || key === "⌫" || key === "(" || key === ")";
                return (
                  <Pressable
                    key={key}
                    onPress={() => handleKey(key)}
                    style={({ pressed }) => [
                      styles.key,
                      {
                        width: buttonSize,
                        height: buttonSize,
                        borderRadius: buttonSize / 2,
                        opacity: pressed ? 0.75 : 1,
                      },
                      isEquals && { backgroundColor: colors.accent, borderColor: "transparent" },
                      isOperator && !isEquals && styles.operatorKey,
                      isUtility && styles.utilityKey,
                    ]}
                  >
                    <Text
                      style={[
                        styles.keyText,
                        isEquals && { color: "#0f0c29" },
                        isUtility && { color: colors.textSecondary },
                      ]}
                    >
                      {key}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerColumn: {
    flex: 1,
    alignItems: "center",
    paddingTop: 64,
    paddingHorizontal: 16,
    paddingBottom: 24,
    justifyContent: "space-between",
  },
  header: {
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  display: {
    alignItems: "flex-end",
    paddingVertical: 22,
    paddingHorizontal: 20,
  },
  expressionText: {
    color: colors.textSecondary,
    fontWeight: "500",
    textAlign: "right",
    alignSelf: "stretch",
  },
  resultText: {
    fontWeight: "700",
    marginTop: 8,
    textAlign: "right",
    alignSelf: "stretch",
  },
  board: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
  },
  key: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  operatorKey: {
    backgroundColor: "rgba(255,255,255,0.22)",
  },
  utilityKey: {
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  keyText: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: "600",
  },
});
