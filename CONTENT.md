# I - Identity

## Personal Information

- Name: Tai Nguyen Phu
- Role: LLM & AI Agent Engineer
- Tagline: Building reliable, context-aware AI systems—from grounded retrieval and agents to document intelligence and voice.
- Avatar: https://drive.google.com/file/d/1JQaXpcqruW_UrJuMT4kIkg2Qpb5qfh6D/view?usp=drive_link
- Birthday: February 25, 2004
- Location: Ho Chi Minh, Vietnam

## Contact Information

- Phone: +84 945 409 269
- Email: tainguyenphu2502@gmail.com
- GitHub: https://github.com/taingph
- LinkedIn: https://www.linkedin.com/in/taingph/
- Facebook: https://www.facebook.com/taingph2502/

### Resume

- Drive: https://drive.google.com/file/d/1Mf9-_xvJGzq5KPb2b7MDxd4hQ7PYTZ4j/view?usp=drive_link

# II - About

## About Me

I'm an AI engineer based in Ho Chi Minh City, specializing in LLM applications, agentic RAG, multimodal document intelligence, and speech. I work across the full lifecycle—from data preparation and model adaptation to retrieval, evaluation, observability, and deployment—to turn research ideas into usable systems.

Audio is part of that work too. I build voice agents that listen, look up the answer, and speak it back, running speech recognition, retrieval, and speech synthesis locally on a machine with a 4 GB GPU.

I value measurable improvements, reproducible experiments, and explicit control over data, model behavior, and cost. Alongside my engineering work, I'm pursuing a Master of Computer Science at the University of Information Technology, VNU-HCM.

## What I'm Doing

### LLM & Agentic Systems

I design stateful LLM workflows with routing, tool use, structured outputs, observability, and recovery paths so agent behavior can be inspected and improved.

### Retrieval & Grounding

I build hybrid sparse-dense retrieval, reranking, citation grounding, and evaluation pipelines for domain-specific RAG systems.

### Multimodal Document AI

I train and integrate OCR, vision-language models, layout analysis, and computer vision pipelines that turn complex documents and images into reliable structured data.

### Speech & Voice AI

I build local voice agents that combine voice activity detection, speech recognition, retrieval, and speech synthesis, and I measure their word error rate and response time.

### Applied AI Engineering

I take models from experiment to product through reproducible training, FastAPI services, local or GPU inference, and human-in-the-loop review workflows.

# III - Education

### **Master of Computer Science**

_University of Information Technology — VNUHCM | Dec 2025 — Present_

- GPA: 3.5/4.0

### **Bachelor of Computer Science**

_University of Information Technology — VNUHCM | Sep 2022 — Jun 2025_

- GPA: 3.5/4.0
- Graduated with honors (very good)
- Kaggle Competition: "Home Credit — Credit Risk Model Stability"
- UIT Global Scholarship

### **High School Diploma**

_Le Khiet High School for the Gifted | Sep 2019 — Jun 2022_

- GPA: 3.5/4.0
- Graduated with honors (very good)
- Second Prize — Provincial Informatics Competition for Excellent Students
- Second Prize — Provincial Youth Informatics Competition
- First Prize — City-level Informatics Competition for Excellent Students
- First Prize — School-level Informatics Competition for Excellent Students
- Student in the Specialized Computer Science Class

# IV - Experience

### **Junior AI Engineer**

_724SOFTWARE | Mar 2026 — Jun 2026 | Contract | Remote_

- Engineered LangGraph routing for an education agentic RAG system; traced retrieval, latency, and failures in Langfuse.
- Built OCR and layout-understanding pipelines for 70,000+ documents, from preprocessing, VLM fine-tuning to vLLM serving.
- Designed a polygon-aware fusion algorithm for multi-model text detection, improving F1 by 5–10% on complex layouts.

### **AI Engineer Intern**

_CoverGo | Sep 2025 — Feb 2026 | Internship | On-site_

- Reduced RAG hallucinations by redesigning structured prompts and integrating citation-grounded Gemini workflows.
- Built a DSPy prompt-optimization pipeline evaluated on 1,000 product cases, cutting manual prompt tuning by 20%.

# V - Skills

- **AI:** PyTorch, Scikit-learn, XGBoost, Transformers, LoRA, Unsloth, LangGraph, LangChain, RAG, YOLO, SAM, ONNX
- **Programming:** Python, SQL, C/C++, JavaScript/TypeScript, Pandas, NumPy, PostgreSQL, Qdrant, FastAPI
- **MLOps & Serving:** Docker, vLLM, GCP, GitHub Actions, Langfuse, MLflow, Weights & Biases

# VI - Projects

### PDFCraft – Multi-Agent PDF Translation System

https://github.com/taingph/PDFCraft

Sep 2026 - Dec 2026

A toolkit that lets AI agents translate English PDFs, including scans, into Vietnamese while preserving layout, equations, tables, and images.

_Python, PyMuPDF, RapidOCR, ONNX Runtime, NumPy_

- Built a multi-agent LLM system that translates English PDFs into Vietnamese while preserving formulas, tables, and layout, using specialized subagents and skills.
- Designed guardrails catching all 1,376 injected structural errors, plus an LLM-as-a-judge loop cutting the flagged rate of reviewed segments from 11.3% to 1.2%.
- Developed a PDF parsing pipeline using RapidOCR and Docling layout detection (PyTorch-to-ONNX), achieving 95.9% segmentation accuracy versus PyMuPDF’s 76.7% on held-out pages.

### Vietnam GeoEstate RAG

https://github.com/taingph/Vietnam-GeoEstate-RAG

Nov 2026 - Dec 2026

A natural-language search engine and assistant for homes on sale in Ho Chi Minh City that explains why each listing matched.

_Next.js, TypeScript, FastAPI, PostgreSQL, Neo4j, Ollama, Docker_

- Built a graph-enhanced RAG assistant over 3,700+ real-estate listings with an idempotent data and embedding pipeline.
- Developed a multi-turn tool-calling agent with SSE streaming, read-only guardrails, and citation ID validation.
- Improved nDCG@10 from 0.38 to 0.92 on 200 relational queries by adding Neo4j graph retrieval to hybrid search.

### Lightweight Voice Agent

https://github.com/taingph/Lightweight-Voice-Agent

Nov 2026 - Dec 2026

A Vietnamese voice assistant that answers from your documents, with speech recognition, retrieval, LLM, and speech synthesis all running locally on a machine with a 4 GB GPU.

_Qwen3, Ollama, BGE-M3, VietNote ASR, NghiTTS, Silero VAD, ONNX Runtime, FastAPI, Docker_

- Built a local Vietnamese voice agent on a 4GB GPU (VAD, ASR, RAG, LLM, TTS) using FastAPI, WebSocket, and asyncio.
- Engineered a Vietnamese labor-law RAG pipeline with structure-aware chunking and two-stage refusal, fine-tuned Qwen3-1.7B with LoRA, and built a reproducible evaluation suite.
- Achieved 1.1s median latency from end of speech to first audio via speculative drafting and sentence-level TTS streaming.

### Manga Scanlation Workspace

https://github.com/taingph/Manga-Scanlation-Workspace

May 2026 - Jul 2026

A local-first production workspace for translating Japanese manga into Vietnamese or English while keeping every AI-generated artifact editable, reviewable, and traceable.

_FastAPI, PyTorch, Transformers, PaddleOCR-VL, SFT, ONNX Runtime, Ollama, SQLite_

- Architected a local-first, human-in-the-loop AI platform that unifies region detection, OCR, contextual LLM translation, inpainting, typesetting, review, and export in one revisioned workflow.
- Fine-tuned PaddleOCR-VL on 21,000 Manga109 images via SFT, raising Japanese Exact Match from 9.2% to 65.9% and lowering Character Error Rate from 55.4% to 9.1%.
- Built context-aware LLM translation with speaker relationships, glossaries, and translation memory, preserving cross-panel narrative consistency.

### Meta-Agentic RAG | Adaptive Multi-Hop QA Research System

https://github.com/taingph/Meta-Agentic-RAG

Mar 2026 - Jul 2026

A research-oriented multi-hop QA system that lets a RAG agent diagnose weak answers and selectively retrieve or rewrite before returning a final response.

_LangGraph, Qdrant, Elasticsearch, PostgreSQL, DeepSeek, Docker, FastAPI_

- Built a self-correcting agentic RAG pipeline in LangGraph, improving multi-hop QA F1 on 2WikiMultiHopQA from 25.2% to 70.3% via automated failure diagnosis and re-retrieval.
- Designed a hybrid sparse-dense retrieval pipeline (Qdrant + Elasticsearch) with cross-encoder reranking and citation grounding to reduce unsupported answers.
- Implemented cost-aware LLM routing to flag low-quality generations and trigger targeted remediation, balancing accuracy against latency and API cost.

### Carotid Artery Atherosclerosis Detection

https://github.com/taingph/carotid-artery-atherosclerosis-detection

May 2026 - Jul 2026

An explainable multimodal deep learning system that combines carotid ultrasound images and clinical biomarkers for patient-level plaque detection, auxiliary risk modeling, and visual interpretation.

_PyTorch, Torchvision, EfficientNet, Scikit-learn, Pandas, NumPy, Pillow, Matplotlib, Grad-CAM_

- Architected a PyTorch multimodal pipeline that fused EfficientNet-B0 ultrasound embeddings with an MLP over 8–9 clinical variables using gated fusion across 300 patients and 680 images.
- Engineered patient-level mean pooling, focal/masked multi-task losses, and patient-disjoint stratified 5-fold cross-validation, reporting 0.8881 ± 0.1236 mean AUC-ROC for plaque detection.
- Built patient-level Grad-CAM explanations that generated per-image heatmap overlays while preserving multi-image context, enabling visual inspection of evidence behind individual predictions.

### Vietnamese Legal RAG System

https://github.com/taingph/Vietnamese-Legal-RAG-System

Apr 2025 - Apr 2025

An end-to-end experimental RAG system for answering Vietnamese legal questions with domain-adapted retrieval, evidence reranking, grounded generation, and citation-focused evaluation.

_PyTorch, Transformers, Sentence Transformers, FAISS, BM25, RRF, Unsloth, TRL_

- Built a domain-specific RAG experimentation pipeline over 230,000 cleaned Vietnamese legal passages, spanning preprocessing, retrieval, generator fine-tuning, and multi-layer evaluation.
- Fine-tuned a Vietnamese bi-encoder and BGE cross-encoder reranker, combining dense retrieval with BM25 through RRF to raise recall@10 from 61.5% to 87.5%.
- Designed a citation-oriented Gemma 4 LoRA pipeline and evaluation suite covering BERTScore, citation precision and recall, and RAGAS faithfulness and relevance metrics.

### NovelVerse AI

https://github.com/taingph/Novel-Verse-AI

Feb 2026 - Mar 2026

A self-hosted reading companion that turns Chinese web novels into a searchable Vietnamese library enriched with structured story knowledge and character-aware AI experiences.

_Next.js, TypeScript, React, Supabase, PostgreSQL, pgvector, DeepSeek, Gemini_

- Built a self-hosted Chinese-to-Vietnamese novel reading platform that crawls source sites, translates chapters, manages a personal library, synthesizes audio, and exports EPUB3.
- Engineered resumable crawl and translation jobs with layered anti-bot fallbacks, SSE progress streaming, pause, resume, cancel, and retry controls, and pre-run cost estimation.
- Extracted timelines, characters, and terminology into structured knowledge, then used pgvector-backed retrieval for semantic lore search, adaptive story Q&A, and grounded character chat.

### TutorDesk

https://github.com/taingph/TutorDesk

Sep 2026 - Sep 2026

A local-first learning workspace, in early development, that turns sources the learner approves into study material with citations and a learner model they can inspect.

_Next.js, TypeScript, FastAPI, PostgreSQL, SQLAlchemy, Pydantic, Docker_

- Defined a domain model in which citations stay pinned to immutable source versions, so later edits to a source never change earlier claims.
- Set up a modular Next.js and Python monorepo with a versioned, generated API client and one command for linting, type checks, tests, and evaluations.

# VII - Certifications

### Applications of AI for Anomaly Detection

_NVIDIA | Mar 2026_

https://drive.google.com/file/d/1vsKy74spWcGNh7Qscad3LO6xMUkRxslH/view?usp=drive_link

### **IELTS — International English Language Testing System**

_IDP Education Ltd | Oct 2025 | 7.0 overall_

https://drive.google.com/file/d/127eHIz2o6ZOsf4o4nm9XrhAABMKuYtEc/view?usp=drive_link

### Natural Language Processing Specialization

_DeepLearning.AI | Aug 2025_

https://drive.google.com/file/d/1MZ3K403TCrj53htyL7i-IYyO7Yo_RKmT/view?usp=drive_link

### Deep Learning Specialization

_DeepLearning.AI | Aug 2025_

https://drive.google.com/file/d/1BqZqXw1T2_3IAIUYBwxI7941zhgqQyAl/view?usp=drive_link

### Machine Learning Specialization

_DeepLearning.AI | Jul 2025_

https://drive.google.com/file/d/1GBkf0NulgZwU1f8MrKLs3rDKXoZlEFe5/view?usp=drive_link

### Problem Solving Using Computational Thinking

_Coursera | Jun 2024_

https://drive.google.com/file/d/1LEBrhZtYyzz1L9Yh2nFA6cPdxVwH_U4g/view?usp=drive_link

### IELTS — International English Language Testing System

_British Council | Mar 2022 | 7.0 overall_

https://drive.google.com/file/d/1XKpMSHnzu5v5KgajIXiENKpwqI2Rn8ft/view?usp=drive_link

# VIII - Research

### Decomposing and Reducing the Compounding Error of Kolmogorov–Arnold Networks in Recursive Multi-step Forecasting of Multivariate Time Series

_An Empirical Study on Raw Water Quality Data from the Saigon River | Master's thesis, in progress_

https://github.com/taingph/KAN-Recursive-Error-in-Timeseries

# IX - Contact

### Let's Build Reliable AI Systems

Have a role, project, or research idea involving LLM agents, RAG, multimodal document AI, or voice? Email me at [tainguyenphu2502@gmail.com](mailto:tainguyenphu2502@gmail.com) or connect with me on [LinkedIn](https://www.linkedin.com/in/taingph/).
