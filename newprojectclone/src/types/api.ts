export interface ForensicAnalysisResult {
  manipulation_probability: number; 
  analysis_text: string; 
  clone_count: number;
  clone_image: string; 
  ela_image: string; 
  noise_image: string; 
  heatmap_image: string; 
  original_image: string; 
  exif_data: Record<string, unknown>;
}

export type RiskLabel = "Low Risk" | "Medium Risk" | "High Risk" | "Unknown";

export interface RiskInfo {
  label: RiskLabel;
  color: string;
}
