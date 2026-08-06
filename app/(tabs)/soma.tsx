import OperationScreen from "@/components/OperationScreen";
import { operations } from "@/constants/theme";

export default function Soma() {
  return (
    <OperationScreen
      label={operations.soma.label}
      symbol={operations.soma.symbol}
      accent={operations.soma.accent}
      calculate={(a, b) => a + b}
    />
  );
}
