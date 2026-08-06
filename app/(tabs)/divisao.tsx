import OperationScreen from "@/components/OperationScreen";
import { operations } from "@/constants/theme";

export default function Divisao() {
  return (
    <OperationScreen
      label={operations.divisao.label}
      symbol={operations.divisao.symbol}
      accent={operations.divisao.accent}
      calculate={(a, b) => (b === 0 ? null : a / b)}
    />
  );
}
