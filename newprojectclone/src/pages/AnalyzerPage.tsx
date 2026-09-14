import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Dropzone from "../components/Dropzone";
import ImageViewerTabs, { type ImageTab } from "../components/ImageViewerTabs";
import ResultsPanel from "../components/ResultsPanel";
import { analyzeImage, getApiErrorMessage } from "../api/forensicApi";
import { toImgSrc } from "../utils/image";
import { riskLevel } from "../utils/risk";
import { useAuth } from "../context/useAuth";
import type { ForensicAnalysisResult } from "../types/api";

export default function AnalyzerPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ForensicAnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState("original");

  function handleFileSelected(f: File) {
    setFile(f);
    setResult(null);
    setError(null);
    setActiveTab("original");
    setPreviewUrl(URL.createObjectURL(f));
  }

  async function handleAnalyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeImage(file);
      setResult(data);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  function handleSignOut() {
    logout();
    navigate("/");
  }

  const probability = result ? result.manipulation_probability * 100 : null;
  const risk = riskLevel(probability);

  const tabs: ImageTab[] = [
    { key: "original", label: "Original", src: (result ? toImgSrc(result.original_image) : null) || previewUrl },
    { key: "ela", label: "Error Level (ELA)", src: result ? toImgSrc(result.ela_image) : null },
    { key: "noise", label: "Noise Map", src: result ? toImgSrc(result.noise_image) : null },
    { key: "clone", label: "Clone Regions", src: result ? toImgSrc(result.clone_image) : null },
    { key: "heatmap", label: "AI Heatmap", src: result ? toImgSrc(result.heatmap_image) : null },
  ];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo-dot" />
          <span>PixelProof</span>
        </div>
        <div className="nav-actions">
          {user && <span className="nav-user">{user.name}</span>}
          <button className="btn-outline" onClick={handleSignOut}>
            Sign Out
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="panel left">
          <Dropzone previewUrl={previewUrl} onFileSelected={handleFileSelected} />

          <button className="analyze-btn" onClick={handleAnalyze} disabled={!file || loading}>
            {loading ? "Analyzing…" : "Run Forensic Scan"}
          </button>

          {error && <div className="error-box">⚠ {error}</div>}

          {result && probability !== null && (
            <ResultsPanel result={result} probability={probability} risk={risk} />
          )}
        </section>

        <section className="panel right">
          <ImageViewerTabs
            tabs={tabs}
            activeKey={activeTab}
            onSelect={setActiveTab}
            hasFile={!!file}
          />
        </section>
      </main>
    </div>
  );
}
