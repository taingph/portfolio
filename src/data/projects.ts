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
    displayName: "PDFCraft",
    period: "Sep 2026 - Dec 2026",
    htmlUrl: "https://github.com/taingph2502/PDFCraft",
    description:
      "A toolkit that lets AI agents translate English PDFs, including scans, into Vietnamese while preserving layout, equations, tables, and images.",
    techStack: ["Python", "PyMuPDF", "RapidOCR", "ONNX Runtime", "NumPy"],
    highlights: [
      "Split the work between AI agents that translate and review and a deterministic program that checks every draft, rejecting any that drop an equation, lose a citation, or change a table's shape.",
      "Translated a complete 408-page World Bank report (about 149,600 words) in 1 hour 32 minutes for $10.64 in translation, review, and repair costs at API prices, excluding the orchestrating session.",
      "Grouped 95.9% of paragraphs correctly on 10 unseen test pages, compared with 76.7% for raw PyMuPDF text blocks, and exported to HTML, PDF, and Markdown without retranslating.",
    ],
    categories: ["Agentic AI", "LLM", "NLP", "Computer Vision"],
  },
  {
    repoName: "Vietnam-GeoEstate-RAG",
    displayName: "Vietnam GeoEstate RAG",
    period: "Nov 2026 - Dec 2026",
    htmlUrl: "https://github.com/taingph2502/Vietnam-GeoEstate-RAG",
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
      "Combined full-text, vector, and graph retrieval, raising nDCG@10 on 200 new relational questions from 0.380 with hybrid search to 0.923 with the graph branch added.",
      "Parsed Vietnamese queries with deterministic rules instead of an LLM, so the same question always gives the same editable conditions, each backed by evidence from the data.",
      "Evaluated on question sets with rules fixed before measurement and bootstrap confidence intervals, and kept search available when Neo4j or Ollama is offline.",
    ],
    categories: ["RAG", "LLM", "Agentic AI", "NLP"],
  },
  {
    repoName: "Lightweight-Voice-Agent",
    displayName: "Lightweight Voice Agent",
    period: "Nov 2026 - Dec 2026",
    htmlUrl: "https://github.com/taingph2502/Lightweight-Voice-Agent",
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
      "Reached a median of 1.11 seconds from the end of speech to the first spoken reply on an RTX 3050 Ti by drafting answers during short pauses and speaking sentence by sentence.",
      "Compared Vietnamese speech recognition models and chose a quantized one that runs on the CPU, with a 12.5% word error rate on ViMedCSS and 71.1% accuracy on English terms, compared with 25.3% for Zipformer-vi.",
      "Answered 80.6% of labor-law questions correctly in fast mode and 92.4% in slow mode, citing sources and refusing 80% to 94% of out-of-scope questions.",
    ],
    categories: ["Speech", "RAG", "LLM", "Agentic AI"],
  },
  {
    repoName: "Manga-Scanlation-Workspace",
    displayName: "Manga Scanlation Workspace",
    period: "May 2026 - Jul 2026",
    htmlUrl: "https://github.com/taingph2502/Manga-Scanlation-Workspace",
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
    htmlUrl: "https://github.com/taingph2502/Meta-Agentic-RAG",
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
    htmlUrl: "https://github.com/taingph2502/carotid-artery-atherosclerosis-detection",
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
    htmlUrl: "https://github.com/taingph2502/Vietnamese-Legal-RAG-System",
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
    htmlUrl: "https://github.com/taingph2502/Novel-Verse-AI",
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
    htmlUrl: "https://github.com/taingph2502/TutorDesk",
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
