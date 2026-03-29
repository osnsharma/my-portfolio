import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-cyan-900 selection:text-cyan-50">
      <div className="max-w-4xl mx-auto px-6 py-20 space-y-28">
        
        {/* --- HERO SECTION --- */}
        <header className="space-y-8 animate-fade-in-up">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 pb-2">
              Sowmyanath Sharma
            </h1>
            <h2 className="text-2xl font-medium text-slate-400">AI & Software Engineer</h2>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <a href="tel:+916305109959" className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-full hover:border-cyan-500/50 hover:bg-slate-800 transition-all shadow-sm">
              📞 +91 6305109959
            </a>
            <a href="mailto:sowmyanaths@gmail.com" className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-full hover:border-cyan-500/50 hover:bg-slate-800 transition-all shadow-sm">
              ✉️ sowmyanaths@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/ojjala-sowmyanath-sharma-93a102300/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-800 rounded-full hover:border-cyan-500/50 hover:bg-slate-800 transition-all shadow-sm">
              🔗 LinkedIn
            </a>
          </div>
          
          <p className="text-lg leading-relaxed text-slate-400 max-w-3xl border-l-4 border-cyan-500 pl-6 py-3 bg-slate-900/40 rounded-r-lg shadow-inner">
            Software Engineer with ~1.2 years of hands-on experience building production-grade LLM systems, RAG pipelines, multi-agent chatbots, and real-time voice bots. Specialized in low-latency inference, model fine-tuning (LoRA/QLoRA), and scalable AWS GPU deployments. 
          </p>
        </header>

        {/* --- SKILLS GRID --- */}
        <section>
          <h2 className="text-2xl font-bold text-slate-100 mb-8 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-cyan-500"></span> Technical Arsenal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-cyan-500/40 transition-colors shadow-lg">
              <h3 className="text-cyan-400 font-semibold mb-4 text-lg">AI, ML & Big Data</h3>
              <div className="flex flex-wrap gap-2">
                {['Deep Learning', 'NLP', 'LLMs', 'RAG', 'LoRA/QLoRA', 'LangGraph', 'Kubeflow', 'Spark'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-950 border border-slate-700 rounded-md text-sm text-slate-300 shadow-sm">{skill}</span>
                ))}
              </div>
            </div>
            
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/40 transition-colors shadow-lg">
              <h3 className="text-blue-400 font-semibold mb-4 text-lg">Backend & Web</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'FastAPI', 'Flask', 'REST APIs', 'Robyn'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-950 border border-slate-700 rounded-md text-sm text-slate-300 shadow-sm">{skill}</span>
                ))}
              </div>
            </div>
            
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-purple-500/40 transition-colors shadow-lg">
              <h3 className="text-purple-400 font-semibold mb-4 text-lg">Databases</h3>
              <div className="flex flex-wrap gap-2">
                {['Milvus (Vector DB)', 'Redis', 'ScyllaDB', 'MySQL'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-950 border border-slate-700 rounded-md text-sm text-slate-300 shadow-sm">{skill}</span>
                ))}
              </div>
            </div>
            
            <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl hover:border-green-500/40 transition-colors shadow-lg">
              <h3 className="text-green-400 font-semibold mb-4 text-lg">Cloud & DevOps</h3>
              <div className="flex flex-wrap gap-2">
                {['AWS GPUs', 'Docker', 'Kubernetes', 'Prometheus', 'Linux'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-slate-950 border border-slate-700 rounded-md text-sm text-slate-300 shadow-sm">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- EXPERIENCE TIMELINE --- */}
        <section>
          <h2 className="text-2xl font-bold text-slate-100 mb-8 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-cyan-500"></span> Experience
          </h2>
          <div className="space-y-12 border-l-2 border-slate-800 ml-3 pl-8 relative">
            
            {/* Full Time Role */}
            <div className="relative group">
              <span className="absolute -left-[41px] top-2 h-5 w-5 rounded-full border-4 border-slate-950 bg-cyan-500 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-shadow"></span>
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                <h3 className="text-xl font-bold text-slate-100">Software Engineer</h3>
                <span className="text-cyan-400 font-mono text-sm px-3 py-1 bg-cyan-400/10 rounded-full mt-2 md:mt-0 border border-cyan-400/20">Aug 2025 – Present</span>
              </div>
              <p className="text-slate-400 font-medium mb-6">Nouveau Labs | Bangalore, India</p>
              <ul className="space-y-3 text-slate-300">
                <li className="flex gap-3 leading-relaxed"><span className="text-cyan-500 mt-1">▹</span> Built LLM-driven conversational chatbots using LangGraph and multi-agent workflows with contextual memory.</li>
                <li className="flex gap-3 leading-relaxed"><span className="text-cyan-500 mt-1">▹</span> Implemented high-performance RAG pipelines using ColBERT + Milvus, achieving sub-200ms retrieval latency.</li>
                <li className="flex gap-3 leading-relaxed"><span className="text-cyan-500 mt-1">▹</span> Developed Smart Semantic Caching reducing latency by 40–60%.</li>
                <li className="flex gap-3 leading-relaxed"><span className="text-cyan-500 mt-1">▹</span> Fine-tuned Llama-based models using LoRA/QLoRA/PEFT and applied AWQ quantization.</li>
                <li className="flex gap-3 leading-relaxed"><span className="text-cyan-500 mt-1">▹</span> Deployed and optimized LLM models on AWS GPU instances (g4dn, g5).</li>
              </ul>
            </div>

            {/* Intern Role */}
            <div className="relative group">
              <span className="absolute -left-[41px] top-2 h-5 w-5 rounded-full border-4 border-slate-950 bg-slate-600 group-hover:bg-slate-400 transition-colors"></span>
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                <h3 className="text-xl font-bold text-slate-100">SDE Intern</h3>
                <span className="text-slate-400 font-mono text-sm px-3 py-1 bg-slate-800 rounded-full mt-2 md:mt-0 border border-slate-700">Feb 2025 – Jul 2025</span>
              </div>
              <p className="text-slate-400 font-medium mb-6">Nouveau Labs | Bangalore, India</p>
              <ul className="space-y-3 text-slate-300">
                <li className="flex gap-3 leading-relaxed"><span className="text-slate-500 mt-1">▹</span> Developed backend APIs using Flask and REST principles focusing on scalability.</li>
                <li className="flex gap-3 leading-relaxed"><span className="text-slate-500 mt-1">▹</span> Prepared datasets, evaluated ML models, and ensured production benchmarks.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* --- PROJECTS --- */}
        <section>
          <h2 className="text-2xl font-bold text-slate-100 mb-8 flex items-center gap-3">
            <span className="w-8 h-[2px] bg-cyan-500"></span> Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group block p-8 bg-slate-900 border border-slate-800 rounded-2xl hover:-translate-y-2 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]">
              <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors">Q&A Bot (RAG System)</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">LLM-powered RAG system enabling document uploads, semantic search, and natural language querying for enterprise knowledge bases.</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['TensorFlow', 'Llama Index', 'FAISS', 'Gradio'].map(tech => (
                  <span key={tech} className="text-xs font-mono text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 px-2.5 py-1 rounded">{tech}</span>
                ))}
              </div>
            </div>

            <div className="group block p-8 bg-slate-900 border border-slate-800 rounded-2xl hover:-translate-y-2 hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
              <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-blue-400 transition-colors">Emoji Predictor</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">CNN-based emoji prediction system using facial expressions with a Flask backend and containerized deployment via Docker/K8s.</p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {['CNN', 'Flask', 'Docker', 'Kubernetes'].map(tech => (
                  <span key={tech} className="text-xs font-mono text-blue-300 bg-blue-400/10 border border-blue-400/20 px-2.5 py-1 rounded">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- EDUCATION & CERTS --- */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-slate-900/50 p-8 rounded-2xl border border-slate-800/50">
          <div>
            <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">🎓 Education</h2>
            <h3 className="font-bold text-slate-300">Dayananda Sagar University</h3>
            <p className="text-slate-500 text-sm mb-2">Bangalore, India</p>
            <p className="text-cyan-400 text-sm font-medium mb-1">B.Tech. in Computer Science (Artificial Intelligence & Machine Learning)</p>
            <p className="text-slate-400 font-mono text-sm">Graduated: May 2025 | GPA: 7.46</p>
          </div>
          
          <div>
            <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">🏆 Certifications</h2>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-cyan-500 mt-0.5">▪</span>
                <span><strong className="text-slate-300">AI Engineer Core Track:</strong> LLM Engineering, RAG, QLoRA, Agents (Udemy)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-500 mt-0.5">▪</span>
                <span><strong className="text-slate-300">Machine Learning With Python</strong> (Great Learning)</span>
              </li>
            </ul>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="pt-8 border-t border-slate-800 flex flex-col items-center justify-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Ojjala Sowmyanath Sharma. All rights reserved.</p>
        </footer>

      </div>
    </div>
  );
}

export default App;