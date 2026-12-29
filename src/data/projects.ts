export const CATEGORIES = [
  "All",
  "RAG",
  "Agentic AI",
  "LLM",
  "Speech",
  "Computer Vision",
  "NLP",
  "Generative AI",
] as const;

export type CategoryName = (typeof CATEGORIES)[number];

export interface ProjectDefinition {
  repoName: string;
  displayName: string;
  period: string;
  htmlUrl: string;
  demoUrl?: string;
  description: string;
  techStack: string[];
  highlights: string[];
  categories: Exclude<CategoryName, "All">[];
}

export const PROJECT_DEFINITIONS: ProjectDefinition[] = [
  {
    repoName: "PDFCraft",
    displayName: "PDFCraft – Multi-Agent PDF Translation System",
    period: "Sep 2026 - Dec 2026",
    htmlUrl: "https://github.com/taingph/PDFCraft",
    description:
      "A toolkit that lets AI agents translate English PDFs, including scans, into Vietnamese while preserving layout, equations, tables, and images.",
    techStack: ["Python", "PyMuPDF", "RapidOCR", "ONNX Runtime", "NumPy"],
    highlights: [
      "Built a multi-agent LLM system that translates English PDFs into Vietnamese while preserving formulas, tables, and layout, using specialized subagents and skills.",
      "Designed guardrails catching all 1,376 injected structural errors, plus an LLM-as-a-judge loop cutting the flagged rate of reviewed segments from 11.3% to 1.2%.",
      "Developed a PDF parsing pipeline using RapidOCR and Docling layout detection (PyTorch-to-ONNX), achieving 95.9% segmentation accuracy versus PyMuPDF’s 76.7% on held-out pages.",
    ],
    categories: ["Agentic AI", "LLM", "NLP", "Computer Vision"],
  },
  {
    repoName: "Vietnam-GeoEstate-RAG",
    displayName: "Vietnam GeoEstate RAG",
    period: "Nov 2026 - Dec 2026",
    htmlUrl: "https://github.com/taingph/Vietnam-GeoEstate-RAG",
    description:
      "A natural-language search engine and assistant for homes on sale in Ho Chi Minh City that explains why each listing matched.",
    techStack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Neo4j",
      "Ollama",
      "Docker",
    ],
    highlights: [
      "Built a graph-enhanced RAG assistant over 3,700+ real-estate listings with an idempotent data and embedding pipeline.",
      "Developed a multi-turn tool-calling agent with SSE streaming, read-only guardrails, and citation ID validation.",
      "Improved nDCG@10 from 0.38 to 0.92 on 200 relational queries by adding Neo4j graph retrieval to hybrid search.",
    ],
    categories: ["RAG", "LLM", "Agentic AI", "NLP"],
  },
  {
    repoName: "Lightweight-Voice-Agent",
    displayName: "Lightweight Voice Agent",
    period: "Nov 2026 - Dec 2026",
    htmlUrl: "https://github.com/taingph/Lightweight-Voice-Agent",
    description:
      "A Vietnamese voice assistant that answers from your documents, with speech recognition, retrieval, LLM, and speech synthesis all running locally on a machine with a 4 GB GPU.",
    techStack: [
      "Qwen3",
      "Ollama",
      "BGE-M3",
      "VietNote ASR",
      "NghiTTS",
      "Silero VAD",
      "ONNX Runtime",
      "FastAPI",
      "Docker",
    ],
    highlights: [
      "Built a local Vietnamese voice agent on a 4GB GPU (VAD, ASR, RAG, LLM, TTS) using FastAPI, WebSocket, and asyncio.",
      "Engineered a Vietnamese labor-law RAG pipeline with structure-aware chunking and two-stage refusal, fine-tuned Qwen3-1.7B with LoRA, and built a reproducible evaluation suite.",
      "Achieved 1.1s median latency from end of speech to first audio via speculative drafting and sentence-level TTS streaming.",
    ],
    categories: ["Speech", "RAG", "LLM", "Agentic AI"],
  },
  {
    repoName: "Manga-Scanlation-Workspace",
    displayName: "Manga Scanlation Workspace",
    period: "May 2026 - Jul 2026",
    htmlUrl: "https://github.com/taingph/Manga-Scanlation-Workspace",
    description:
      "A local-first production workspace for translating Japanese manga into Vietnamese or English while keeping every AI-generated artifact editable, reviewable, and traceable.",
    techStack: [
      "FastAPI",
      "PyTorch",
      "Transformers",
      "PaddleOCR-VL",
      "SFT",
      "ONNX Runtime",
      "Ollama",
      "SQLite",
    ],
    highlights: [
      "Architected a local-first, human-in-the-loop AI platform that unifies region detection, OCR, contextual LLM translation, inpainting, typesetting, review, and export in one revisioned workflow.",
      "Fine-tuned PaddleOCR-VL on 21,000 Manga109 images via SFT, raising Japanese Exact Match from 9.2% to 65.9% and lowering Character Error Rate from 55.4% to 9.1%.",
      "Built context-aware LLM translation with speaker relationships, glossaries, and translation memory, preserving cross-panel narrative consistency.",
    ],
    categories: ["Computer Vision", "LLM", "Generative AI"],
  },
  {
    repoName: "Meta-Agentic-RAG",
    displayName: "Meta-Agentic RAG | Adaptive Multi-Hop QA Research System",
    period: "Mar 2026 - Jul 2026",
    htmlUrl: "https://github.com/taingph/Meta-Agentic-RAG",
    description:
      "A research-oriented multi-hop QA system that lets a RAG agent diagnose weak answers and selectively retrieve or rewrite before returning a final response.",
    techStack: [
      "LangGraph",
      "Qdrant",
      "Elasticsearch",
      "PostgreSQL",
      "DeepSeek",
      "Docker",
      "FastAPI",
    ],
    highlights: [
      "Built a self-correcting agentic RAG pipeline in LangGraph, improving multi-hop QA F1 on 2WikiMultiHopQA from 25.2% to 70.3% via automated failure diagnosis and re-retrieval.",
      "Designed a hybrid sparse-dense retrieval pipeline (Qdrant + Elasticsearch) with cross-encoder reranking and citation grounding to reduce unsupported answers.",
      "Implemented cost-aware LLM routing to flag low-quality generations and trigger targeted remediation, balancing accuracy against latency and API cost.",
    ],
    categories: ["RAG", "LLM", "Agentic AI"],
  },
  {
    repoName: "carotid-artery-atherosclerosis-detection",
    displayName: "Carotid Artery Atherosclerosis Detection",
    period: "May 2026 - Jul 2026",
    htmlUrl:
      "https://github.com/taingph/carotid-artery-atherosclerosis-detection",
    description:
      "An explainable multimodal deep learning system that combines carotid ultrasound images and clinical biomarkers for patient-level plaque detection, auxiliary risk modeling, and visual interpretation.",
    techStack: [
      "PyTorch",
      "Torchvision",
      "EfficientNet",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Pillow",
      "Matplotlib",
      "Grad-CAM",
    ],
    highlights: [
      "Architected a PyTorch multimodal pipeline that fused EfficientNet-B0 ultrasound embeddings with an MLP over 8–9 clinical variables using gated fusion across 300 patients and 680 images.",
      "Engineered patient-level mean pooling, focal/masked multi-task losses, and patient-disjoint stratified 5-fold cross-validation, reporting 0.8881 ± 0.1236 mean AUC-ROC for plaque detection.",
      "Built patient-level Grad-CAM explanations that generated per-image heatmap overlays while preserving multi-image context, enabling visual inspection of evidence behind individual predictions.",
    ],
    categories: ["Computer Vision"],
  },
  {
    repoName: "Vietnamese-Legal-RAG-System",
    displayName: "Vietnamese Legal RAG System",
    period: "Apr 2025 - Apr 2025",
    htmlUrl: "https://github.com/taingph/Vietnamese-Legal-RAG-System",
    description:
      "An end-to-end experimental RAG system for answering Vietnamese legal questions with domain-adapted retrieval, evidence reranking, grounded generation, and citation-focused evaluation.",
    techStack: [
      "PyTorch",
      "Transformers",
      "Sentence Transformers",
      "FAISS",
      "BM25",
      "RRF",
      "Unsloth",
      "TRL",
    ],
    highlights: [
      "Built a domain-specific RAG experimentation pipeline over 230,000 cleaned Vietnamese legal passages, spanning preprocessing, retrieval, generator fine-tuning, and multi-layer evaluation.",
      "Fine-tuned a Vietnamese bi-encoder and BGE cross-encoder reranker, combining dense retrieval with BM25 through RRF to raise recall@10 from 61.5% to 87.5%.",
      "Designed a citation-oriented Gemma 4 LoRA pipeline and evaluation suite covering BERTScore, citation precision and recall, and RAGAS faithfulness and relevance metrics.",
    ],
    categories: ["RAG", "NLP", "LLM"],
  },
  {
    repoName: "Novel-Verse-AI",
    displayName: "NovelVerse AI",
    period: "Feb 2026 - Mar 2026",
    htmlUrl: "https://github.com/taingph/Novel-Verse-AI",
    demoUrl: "https://novel-verse-ai.vercel.app",
    description:
      "A self-hosted reading companion that turns Chinese web novels into a searchable Vietnamese library enriched with structured story knowledge and character-aware AI experiences.",
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "PostgreSQL",
      "pgvector",
      "DeepSeek",
      "Gemini",
    ],
    highlights: [
      "Built a self-hosted Chinese-to-Vietnamese novel reading platform that crawls source sites, translates chapters, manages a personal library, synthesizes audio, and exports EPUB3.",
      "Engineered resumable crawl and translation jobs with layered anti-bot fallbacks, SSE progress streaming, pause, resume, cancel, and retry controls, and pre-run cost estimation.",
      "Extracted timelines, characters, and terminology into structured knowledge, then used pgvector-backed retrieval for semantic lore search, adaptive story Q&A, and grounded character chat.",
    ],
    categories: ["LLM", "RAG", "NLP", "Generative AI"],
  },
  {
    repoName: "TutorDesk",
    displayName: "TutorDesk",
    period: "Sep 2026 - Sep 2026",
    htmlUrl: "https://github.com/taingph/TutorDesk",
    description:
      "A local-first learning workspace, in early development, that turns sources the learner approves into study material with citations and a learner model they can inspect.",
    techStack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Pydantic",
      "Docker",
    ],
    highlights: [
      "Defined a domain model in which citations stay pinned to immutable source versions, so later edits to a source never change earlier claims.",
      "Set up a modular Next.js and Python monorepo with a versioned, generated API client and one command for linting, type checks, tests, and evaluations.",
    ],
    categories: ["LLM", "Agentic AI"],
  },
];
