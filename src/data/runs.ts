/** Hero walkthroughs. Figures come from src/data/projects.ts or the README of each repo. */
export interface Run {
  id: string;
  tab: string;
  title: string;
  summary: string;
  repoName: string;
  inputCaption: string;
  steps: { name: string; tool: string }[];
  outputs: { label: string; before?: string; value: string }[];
}

export const runs: Run[] = [
  {
    id: "pdf",
    tab: "PDF translation",
    title: "PDFCraft",
    summary: "English PDFs in, Vietnamese documents out, layout intact.",
    repoName: "PDFCraft",
    inputCaption: "Papers, reports, books, and scans",
    steps: [
      { name: "Read and segment", tool: "PyMuPDF + RapidOCR" },
      { name: "Fix structure and terms", tool: "AI agent" },
      { name: "Translate", tool: "AI agent" },
      { name: "Review the meaning", tool: "A second AI agent" },
      { name: "Check against the original", tool: "pdfcraft" },
    ],
    outputs: [
      { label: "Longest book translated", value: "408 pages in 1 h 32 min" },
      { label: "Paragraphs grouped correctly", before: "76.7%", value: "95.9%" },
      { label: "Exports", value: "HTML, PDF, Markdown" },
    ],
  },
  {
    id: "geoestate",
    tab: "Real estate search",
    title: "Vietnam GeoEstate RAG",
    summary: "Describe a home in plain language and see why each listing matched.",
    repoName: "Vietnam-GeoEstate-RAG",
    inputCaption: "Sample query, translated from Vietnamese",
    steps: [
      { name: "Understand the query", tool: "Rules, no LLM" },
      { name: "Filter listings", tool: "PostgreSQL" },
      { name: "Search three ways", tool: "Text, vector, graph" },
      { name: "Rank and relax", tool: "Exact matches first" },
      { name: "Explain each match", tool: "Evidence from the data" },
    ],
    outputs: [
      { label: "nDCG@10 with graph search", before: "0.380", value: "0.923" },
      { label: "Measured on", value: "200 new relational questions" },
      { label: "Median search time", value: "168 ms" },
    ],
  },
  {
    id: "voice",
    tab: "Voice agent",
    title: "Lightweight Voice Agent",
    summary: "Ask in Vietnamese and hear an answer with its source.",
    repoName: "Lightweight-Voice-Agent",
    inputCaption: "A spoken question",
    steps: [
      { name: "Detect speech", tool: "Silero VAD" },
      { name: "Turn speech into text", tool: "VietNote ASR" },
      { name: "Find passages", tool: "BGE-M3" },
      { name: "Write the answer", tool: "Qwen3 on Ollama" },
      { name: "Speak it", tool: "NghiTTS" },
    ],
    outputs: [
      { label: "Median time to first spoken reply", value: "1.11 s" },
      { label: "Correct answers, fast and slow mode", value: "80.6% and 92.4%" },
      { label: "Runs on", value: "A 4 GB GPU, fully local" },
    ],
  },
  {
    id: "manga",
    tab: "Manga translation",
    title: "Manga Scanlation Workspace",
    summary: "Japanese pages in, Vietnamese or English pages out.",
    repoName: "Manga-Scanlation-Workspace",
    inputCaption: "Illustration of a page with detected regions",
    steps: [
      { name: "Detect regions", tool: "ONNX Runtime" },
      { name: "Read Japanese", tool: "PaddleOCR-VL" },
      { name: "Translate in context", tool: "Ollama" },
      { name: "Inpaint and typeset", tool: "PyTorch" },
      { name: "Review and export", tool: "A person decides" },
    ],
    outputs: [
      { label: "Japanese exact match", before: "9.2%", value: "65.9%" },
      { label: "Character error rate", before: "55.4%", value: "9.1%" },
      { label: "Fine-tuning images", value: "21,000" },
    ],
  },
  {
    id: "agentic-rag",
    tab: "Agentic RAG",
    title: "Meta-Agentic RAG",
    summary: "Finds its own weak answers, then retrieves again.",
    repoName: "Meta-Agentic-RAG",
    inputCaption: "Sample question that needs two lookups",
    steps: [
      { name: "Retrieve", tool: "Qdrant + Elasticsearch" },
      { name: "Rerank", tool: "Cross-encoder" },
      { name: "Answer with citations", tool: "LLM" },
      { name: "Diagnose weak answers", tool: "LangGraph" },
      { name: "Retrieve again or rewrite", tool: "Only when needed" },
    ],
    outputs: [
      { label: "Multi-hop QA F1", before: "25.2%", value: "70.3%" },
      { label: "Benchmark", value: "2WikiMultiHopQA" },
    ],
  },
  {
    id: "carotid",
    tab: "Medical imaging",
    title: "Carotid Artery Atherosclerosis Detection",
    summary: "Ultrasound and clinical data, read together.",
    repoName: "carotid-artery-atherosclerosis-detection",
    inputCaption: "Ultrasound images and clinical variables",
    steps: [
      { name: "Embed ultrasound", tool: "EfficientNet-B0" },
      { name: "Embed clinical data", tool: "MLP" },
      { name: "Fuse both", tool: "Gated fusion" },
      { name: "Pool per patient", tool: "Mean pooling" },
      { name: "Show the evidence", tool: "Grad-CAM" },
    ],
    outputs: [
      { label: "Plaque AUC-ROC", value: "0.8881 ± 0.1236" },
      { label: "Validation", value: "5-fold, split by patient" },
      { label: "Dataset", value: "300 patients, 680 images" },
    ],
  },
];
