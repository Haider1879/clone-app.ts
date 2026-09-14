import type { RiskInfo } from "../types/api";

interface RiskMeterProps {
  probability: number; // 0-100
  risk: RiskInfo;
}

export default function RiskMeter({ probability, risk }: RiskMeterProps) {
  return (
    <>
      <div className="risk-row">
        <span className="risk-pill" style={{ background: risk.color }}>
          {risk.label}
        </span>
        <span className="risk-pct">{probability.toFixed(1)}%</span>
      </div>
      <div className="meter">
        <div
          className="meter-fill"
          style={{ width: `${Math.min(probability, 100)}%`, background: risk.color }}
        />
      </div>
    </>
  );
}
