import axios from "axios";
import type { ForensicAnalysisResult } from "../types/api";

const API_URL = "https://hunzalarasheed1-forensic.hf.space/api/analyze_image";


export async function analyzeImage(file: File): Promise<ForensicAnalysisResult> {
  const formData = new FormData();

    formData.append("file", file);

  const response = await axios.post<ForensicAnalysisResult>(API_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
}

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.message || error.message;
  }
  return error instanceof Error ? error.message : "Analysis failed.";
}
