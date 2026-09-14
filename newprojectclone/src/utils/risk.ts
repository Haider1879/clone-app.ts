import type { RiskInfo } from "../types/api";

export function riskLevel(prob: number | null): RiskInfo {
  if (prob === null || prob === undefined) return { label: "Unknown", color: "#888" };
  if (prob < 30) return { label: "Low Risk", color: "#2ecc71" };
  if (prob < 65) return { label: "Medium Risk", color: "#f39c12" };
  return { label: "High Risk", color: "#e74c3c" };
}
