import React from 'react';

const skillGroups = [
  {
    title: 'Generative AI & LLM Engineering',
    accent: 'text-cyan-300',
    hover: 'hover:border-cyan-400/50',
    skills: [
      'Generative AI',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'Agentic AI',
      'Multi-Agent Systems',
      'Prompt Engineering',
      'LangGraph',
      'LlamaIndex',
      'Hugging Face Transformers',
      'Embeddings',
      'Semantic Search',
      'PEFT',
      'LoRA',
      'QLoRA',
      'AWQ Quantization',
    ],
  },
  {
    title: 'Machine Learning & NLP',
    accent: 'text-violet-300',
    hover: 'hover:border-violet-400/50',
    skills: [
      'Natural Language Processing (NLP)',
      'Deep Learning',
      'Model Fine-Tuning',
      'Model Evaluation',
      'TensorFlow',
      'CNN',
      'ColBERT',
      'FAISS',
      'Feature Engineering',
    ],
  },
  {
    title: 'Backend, APIs & Data',
    accent: 'text-blue-300',
    hover: 'hover:border-blue-400/50',
    skills: [
      'Python',
      'FastAPI',
      'Flask',
      'REST APIs',
      'Robyn',
      'Vector Databases',
      'Milvus',
      'Redis',
      'ScyllaDB',
      'MySQL',
      'Apache Spark',
    ],
  },
  {
    title: 'MLOps, Cloud & Deployment',
    accent: 'text-emerald-300',
    hover: 'hover:border-emerald-400/50',
    skills: [
      'AWS EC2 GPU (g4dn, g5)',
      'LLM Inference Optimization',
      'Model Deployment',
      'Docker',
      'Kubernetes',
      'Kubeflow',
      'Prometheus',
      'Linux',
      'Semantic Caching',
    ],
  },
];

const highlights = [
  { value: '1 yr 11 mo', label: 'AI & software experience' },
  { value: '<200 ms', label: 'RAG retrieval latency' },
  { value: '40–60%', label: 'latency reduction' },
];

function SectionTitle({ eyebrow, children }) {
  return (
    <div className="mb-9">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{children}</h2>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-cyan-400 selection:text-slate-950">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[480px] bg-[radial-gradient(circle_at_18%_0%,rgba(34,211,238,0.13),transparent_42%),radial-gradient(circle_at_82%_10%,rgba(59,130,246,0.12),transparent_35%)]" />

      <main className="relative mx-auto max-w-5xl px-6 py-12 md:py-20">
        <header className="pb-24 pt-4 md:pb-32">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <a href="#top" className="text-sm font-bold tracking-wide text-white" aria-label="Ojjala Sowmyanath Sharma portfolio home">
              Ojjala Sowmyanath Sharma<span className="text-cyan-400">.</span>
            </a>
            <nav className="flex gap-5 text-sm text-slate-400" aria-label="Primary navigation">
              <a className="transition-colors hover:text-cyan-300" href="#skills">Skills</a>
              <a className="transition-colors hover:text-cyan-300" href="#experience">Experience</a>
              <a className="transition-colors hover:text-cyan-300" href="#projects">Projects</a>
            </nav>
          </div>

          <div id="top" className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
                AI Engineer · GenAI Engineer · Software Engineer
              </p>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl md:text-7xl">
                <span className="mb-2 block text-3xl tracking-[-0.025em] text-slate-300 sm:text-4xl md:text-5xl">Ojjala</span>
                Sowmyanath<br />
                <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">Sharma</span>
              </h1>
              <p className="mt-7 max-w-3xl text-lg font-medium leading-relaxed text-slate-300 md:text-xl">
                AI and Software Engineer with <strong className="text-white">1 year 11 months of experience</strong> building production-grade Generative AI applications, LLM systems, RAG pipelines, agentic workflows, and real-time voice bots.
              </p>
              <p className="mt-4 max-w-3xl leading-relaxed text-slate-400">
                Focused on low-latency LLM inference, semantic search, model fine-tuning with LoRA and QLoRA, vector databases, and scalable AI deployment on AWS GPU infrastructure.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#experience" className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.28)]">
                  View my impact
                </a>
                <a href="mailto:sowmyanaths@gmail.com" className="rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-bold text-white transition hover:border-cyan-400/50 hover:text-cyan-300">
                  Let&apos;s connect
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
              {highlights.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 backdrop-blur md:p-5">
                  <p className="text-xl font-black tracking-tight text-white md:text-2xl">{item.value}</p>
                  <p className="mt-1 text-xs leading-snug text-slate-500 md:text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-slate-800/80 pt-6 text-sm font-medium text-slate-400">
            <a className="transition-colors hover:text-cyan-300" href="tel:+916305109959">+91 63051 09959</a>
            <a className="transition-colors hover:text-cyan-300" href="mailto:sowmyanaths@gmail.com">sowmyanaths@gmail.com</a>
            <a className="transition-colors hover:text-cyan-300" href="https://www.linkedin.com/in/ojjala-sowmyanath-sharma-93a102300/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <span>Bengaluru, India</span>
          </div>
        </header>

        <section id="skills" className="scroll-mt-8 border-t border-slate-800/80 py-24">
          <SectionTitle eyebrow="Core capabilities">Technical Skills</SectionTitle>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.title} className={`rounded-2xl border border-slate-800 bg-slate-900/65 p-6 transition-all ${group.hover}`}>
                <h3 className={`mb-5 text-lg font-bold ${group.accent}`}>{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="rounded-md border border-slate-700/80 bg-slate-950/80 px-3 py-1.5 text-sm text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-8 border-t border-slate-800/80 py-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionTitle eyebrow="Production experience">Engineering AI that performs</SectionTitle>
            <p className="mb-9 w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300">
              Total experience: 1 yr 11 months
            </p>
          </div>

          <div className="relative ml-3 space-y-14 border-l border-slate-700 pl-8">
            <article className="relative">
              <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-cyan-400/15" />
              <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <div>
                  <h3 className="text-2xl font-bold text-white">Software Engineer</h3>
                  <p className="mt-1 font-medium text-slate-400">Nouveau Labs · Bengaluru, India</p>
                </div>
                <span className="w-fit rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-sm text-cyan-300">Aug 2025 – Present</span>
              </div>
              <ul className="space-y-4 text-slate-300">
                <li className="flex gap-3 leading-relaxed"><span className="mt-1 text-cyan-400">◆</span><span>Engineered production-grade <strong className="text-white">LLM conversational agents</strong> with LangGraph, multi-agent orchestration, tool calling, and contextual memory.</span></li>
                <li className="flex gap-3 leading-relaxed"><span className="mt-1 text-cyan-400">◆</span><span>Built high-performance <strong className="text-white">Retrieval-Augmented Generation (RAG)</strong> pipelines using ColBERT and Milvus, achieving sub-200 ms retrieval latency.</span></li>
                <li className="flex gap-3 leading-relaxed"><span className="mt-1 text-cyan-400">◆</span><span>Implemented smart semantic caching with vector similarity search, reducing response latency by <strong className="text-white">40–60%</strong>.</span></li>
                <li className="flex gap-3 leading-relaxed"><span className="mt-1 text-cyan-400">◆</span><span>Fine-tuned Llama-based models with LoRA, QLoRA, and PEFT; applied AWQ quantization to optimize memory use and LLM inference.</span></li>
                <li className="flex gap-3 leading-relaxed"><span className="mt-1 text-cyan-400">◆</span><span>Deployed and optimized AI models on AWS EC2 GPU instances (g4dn and g5) using containerized, scalable inference services.</span></li>
              </ul>
            </article>

            <article className="relative">
              <span className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full bg-slate-500 ring-4 ring-slate-500/15" />
              <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-start">
                <div>
                  <h3 className="text-2xl font-bold text-white">Software Development Engineer Intern</h3>
                  <p className="mt-1 font-medium text-slate-400">Nouveau Labs · Bengaluru, India</p>
                </div>
                <span className="w-fit rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-sm text-slate-400">Feb 2025 – Jul 2025</span>
              </div>
              <ul className="space-y-4 text-slate-300">
                <li className="flex gap-3 leading-relaxed"><span className="mt-1 text-slate-500">◆</span><span>Developed scalable Python backend services and REST APIs using Flask, with emphasis on maintainability and production readiness.</span></li>
                <li className="flex gap-3 leading-relaxed"><span className="mt-1 text-slate-500">◆</span><span>Prepared machine learning datasets, evaluated model performance, and validated models against production benchmarks.</span></li>
              </ul>
            </article>
          </div>
        </section>

        <section id="projects" className="scroll-mt-8 border-t border-slate-800/80 py-24">
          <SectionTitle eyebrow="Selected work">Featured AI Projects</SectionTitle>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <article className="group rounded-2xl border border-slate-800 bg-slate-900/65 p-7 transition-all hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_18px_60px_rgba(6,182,212,0.09)]">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Generative AI · RAG</p>
              <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-cyan-300">Enterprise Q&amp;A Assistant</h3>
              <p className="my-5 leading-relaxed text-slate-400">LLM-powered document intelligence system supporting file ingestion, vector embeddings, semantic retrieval, and natural-language answers grounded in enterprise knowledge.</p>
              <div className="flex flex-wrap gap-2">
                {['TensorFlow', 'LlamaIndex', 'FAISS', 'Gradio', 'Vector Search'].map((tech) => (
                  <span key={tech} className="rounded bg-cyan-400/10 px-2.5 py-1 font-mono text-xs text-cyan-300">{tech}</span>
                ))}
              </div>
            </article>

            <article className="group rounded-2xl border border-slate-800 bg-slate-900/65 p-7 transition-all hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_18px_60px_rgba(59,130,246,0.09)]">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Computer Vision · MLOps</p>
              <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-blue-300">Facial Emotion Emoji Predictor</h3>
              <p className="my-5 leading-relaxed text-slate-400">CNN-based computer vision application that predicts emojis from facial expressions, served through a Flask API and containerized for Kubernetes deployment.</p>
              <div className="flex flex-wrap gap-2">
                {['CNN', 'Flask', 'Docker', 'Kubernetes'].map((tech) => (
                  <span key={tech} className="rounded bg-blue-400/10 px-2.5 py-1 font-mono text-xs text-blue-300">{tech}</span>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-10 border-y border-slate-800/80 py-16 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Education</p>
            <h2 className="text-xl font-bold text-white">B.Tech in Computer Science</h2>
            <p className="mt-1 text-cyan-300">Artificial Intelligence &amp; Machine Learning</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">Dayananda Sagar University · Bengaluru, India<br />Graduated May 2025 · GPA: 7.46</p>
          </div>
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Certifications</p>
            <h2 className="text-xl font-bold text-white">Continuous AI learning</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-400">
              <li><strong className="text-slate-200">AI Engineer Core Track:</strong> LLM Engineering, RAG, QLoRA, and AI Agents · Udemy</li>
              <li><strong className="text-slate-200">Machine Learning with Python</strong> · Great Learning</li>
            </ul>
          </div>
        </section>

        <section className="py-24 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">Build with intelligence</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black tracking-tight text-white md:text-5xl">Looking for an AI engineer who ships production systems?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-slate-400">Let&apos;s discuss Generative AI, RAG, agentic workflows, or scalable LLM deployment.</p>
          <a href="mailto:sowmyanaths@gmail.com" className="mt-8 inline-block rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.28)]">Start a conversation</a>
        </section>

        <footer className="flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 py-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ojjala Sowmyanath Sharma</p>
          <p>AI Engineer · GenAI Engineer · Software Engineer</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
