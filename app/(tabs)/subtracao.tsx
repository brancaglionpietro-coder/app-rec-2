import OperationScreen from "@/components/OperationScreen";
import { operations } from "@/constants/theme";

export default function Subtracao() {
  return (
    <OperationScreen
      label={operations.subtracao.label}
      symbol={operations.subtracao.symbol}
      accent={operations.subtracao.accent}
      calculate={(a, b) => a - b}
    />
  );
}
