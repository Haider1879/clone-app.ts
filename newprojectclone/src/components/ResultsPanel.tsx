import { useState } from "react";
import type { ForensicAnalysisResult, RiskInfo } from "../types/api";
import RiskMeter from "./RiskMeter";

interface ResultsPanelProps {
  result: ForensicAnalysisResult;
  probability: number;
  risk: RiskInfo;
}

export default function ResultsPanel({ result, probability, risk }: ResultsPanelProps) {
  const [rawOpen, setRawOpen] = useState(false);

  const exif =
    Object.keys(result.exif_data || {}).length > 0 ? result.exif_data : "No EXIF metadata found";

  return (
    <div className="results-card">
      <h3>Scan Results</h3>

      <RiskMeter probability={probability} risk={risk} />

      <div className="field">
        <h4>Clone Detection</h4>
        <p>
          {result.clone_count != null
            ? `Found ${result.clone_count.toLocaleString()} potential cloned/copy-paste regions.`
            : "No clone data returned."}
        </p>
      </div>

      <div className="field">
        <h4>EXIF Metadata</h4>
        <p>{typeof exif === "string" ? exif : JSON.stringify(exif, null, 2)}</p>
      </div>

      <div className="field">
        <h4>Full Analysis</h4>
        <p className="analysis-text">{result.analysis_text}</p>
      </div>

      <button className="raw-toggle" onClick={() => setRawOpen((v) => !v)}>
        {rawOpen ? "Hide raw JSON" : "Show raw API response"}
      </button>
      {rawOpen && <pre className="raw-json">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
