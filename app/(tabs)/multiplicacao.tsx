import OperationScreen from "@/components/OperationScreen";
import { operations } from "@/constants/theme";

export default function Multiplicacao() {
  return (
    <OperationScreen
      label={operations.multiplicacao.label}
      symbol={operations.multiplicacao.symbol}
      accent={operations.multiplicacao.accent}
      calculate={(a, b) => a * b}
    />
  );
}
