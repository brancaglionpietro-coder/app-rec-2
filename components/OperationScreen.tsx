import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import GlassCard from "@/components/GlassCard";
import { colors } from "@/constants/theme";

type Props = {
  label: string;
  symbol: string;
  accent: string;
  calculate: (a: number, b: number) => number | null;
};

export default function OperationScreen({ label, symbol, accent, calculate }: Props) {
  const [valueA, setValueA] = useState("");
  const [valueB, setValueB] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleCalculate() {
    const a = parseFloat(valueA.replace(",", "."));
    const b = parseFloat(valueB.replace(",", "."));

    if (isNaN(a) || isNaN(b)) {
      setError("Preencha os dois campos");
      setResult(null);
      return;
    }

    const value = calculate(a, b);

    if (value === null) {
      setError("Não é possível dividir por zero");
      setResult(null);
      return;
    }

    setError(null);
    setResult(
      Number.isInteger(value) ? value.toString() : value.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")
    );
  }

  return (
    <LinearGradient colors={colors.background} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.flex}
      >
        <View style={styles.header}>
          <Text style={[styles.symbol, { color: accent }]}>{symbol}</Text>
          <Text style={styles.title}>{label}</Text>
        </View>

        <GlassCard style={styles.card}>
          <Text style={styles.fieldLabel}>Primeiro número</Text>
          <TextInput
            value={valueA}
            onChangeText={setValueA}
            placeholder="0"
            placeholderTextColor={colors.textSecondary}
            keyboardType="numeric"
            style={styles.input}
          />

          <Text style={styles.fieldLabel}>Segundo número</Text>
          <TextInput
            value={valueB}
            onChangeText={setValueB}
            placeholder="0"
            placeholderTextColor={colors.textSecondary}
            keyboardType="numeric"
            style={styles.input}
          />

          <Pressable
            onPress={handleCalculate}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: accent, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <Text style={styles.buttonText}>Calcular</Text>
          </Pressable>
        </GlassCard>

        <GlassCard style={styles.resultCard}>
          <Text style={styles.resultLabel}>Resultado</Text>
          <Text style={styles.resultValue}>
            {error ? error : result !== null ? result : "—"}
          </Text>
        </GlassCard>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    gap: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 12,
  },
  symbol: {
    fontSize: 56,
    fontWeight: "300",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.textPrimary,
    marginTop: 4,
  },
  card: {
    width: "100%",
  },
  fieldLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 18,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  button: {
    marginTop: 22,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f0c29",
  },
  resultCard: {
    width: "100%",
    alignItems: "center",
  },
  resultLabel: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  resultValue: {
    color: colors.textPrimary,
    fontSize: 34,
    fontWeight: "700",
    marginTop: 6,
  },
});
