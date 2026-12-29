import { ExperienceEntry } from "@/types";

export const experienceEntries: ExperienceEntry[] = [
  {
    role: "Junior AI Engineer",
    company: "724SOFTWARE · Contract · Remote",
    logo: "/images/724-mark.png",
    period: "Mar 2026 — Jun 2026",
    bullets: [
      "Engineered LangGraph routing for an education agentic RAG system; traced retrieval, latency, and failures in Langfuse.",
      "Built OCR and layout-understanding pipelines for 70,000+ documents, from preprocessing, VLM fine-tuning to vLLM serving.",
      "Designed a polygon-aware fusion algorithm for multi-model text detection, improving F1 by 5–10% on complex layouts.",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "CoverGo · Internship · On-site",
    logo: "/images/CoverGo.jpeg",
    period: "Sep 2025 — Feb 2026",
    bullets: [
      "Reduced RAG hallucinations by redesigning structured prompts and integrating citation-grounded Gemini workflows.",
      "Built a DSPy prompt-optimization pipeline evaluated on 1,000 product cases, cutting manual prompt tuning by 20%.",
    ],
  },
];
