import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, PROJECTS_DATA, EXPERIENCE_DATA, EDUCATION_DATA, ROBOTICS_QUALIFICATION } from '../data/portfolioData';
import { X, Printer, Copy, Check, Download, ArrowUpRight } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = () => {
    const summaryText = `
MADUMIDA D
MCA STUDENT | FULL-STACK DEVELOPER | AI & DATA ENTHUSIAST
${PERSONAL_INFO.location} | ${PERSONAL_INFO.phone} | ${PERSONAL_INFO.email} | github.com/madumida7

EDUCATION:
- MCA: Dr. G. R. Damodaran College of Science, Coimbatore (2025–2027 | 84.50%)
- BCA: St. Joseph's College of Arts & Science, Cuddalore (2022–2025 | 88.70%)
- PG Diploma in Robotics (Currently Pursuing)
- HSC (Science): St. Anne's Girls Higher Secondary School (2022 | 72.00%)
- SSLC: St. Anne's High School (2020 | 92.50%)

TECHNICAL SKILLS:
- Languages: Python, JavaScript, TypeScript, Java, PHP
- Frontend: React.js, HTML5, CSS3, Tailwind CSS, Recharts
- Backend & Databases: FastAPI, Flask, Node.js, Express.js, MongoDB, MySQL, AlaSQL
- AI & Data Science: Generative AI, LLMs, RAG, LangChain, FAISS, Groq LPU, Gradio, OpenCV, NumPy, Pandas, Predictive Analytics
- Tools & Others: Power BI, SAP (Basics), .NET (Basics), Cisco Packet Tracer

PROJECTS:
- Job Application Agent AI (Oct 2026 – Nov 2026): Python, Groq LPU, LangChain, RAG, FAISS, Gradio, LLMs
- Production Intelligence Dashboard (Jun 2026 – Aug 2026): Flask, Python, MySQL, Data Analytics
- TrendScope – Data Visualization & Prediction Platform (Apr 2026 – May 2026): React, TypeScript, Recharts, Node.js, Express.js, AlaSQL | trendscope-uohq.onrender.com
- C-Tone Pro – AI-Based Personalized Beauty Intelligence System (Dec 2025 – Feb 2026): React, FastAPI, MongoDB, OpenCV, NumPy

EXPERIENCE:
- Data Analytics Intern – Roots Industries India Private Limited, Coimbatore (Jan 2026 – Mar 2026)
- Computer Science Teacher – Darshan Zwislang Gurukulam School, Cuddalore (Jan 2024 – Dec 2024)
    `.trim();

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/45 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae Preview"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-white border border-pink-200/90 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Bar */}
        <div className="px-6 py-4 border-b border-pink-100 bg-gradient-to-r from-[#fff0f6] via-white to-[#fff5f9] flex flex-wrap items-center justify-between gap-2 print:hidden">
          <span className="text-xs font-bold text-[#831843]">
            Curriculum Vitae · Madumida D.
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download="Madumida_D_Resume.pdf"
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#831843] bg-white border border-pink-200 hover:bg-pink-50 transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-pink-600" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={handleCopySummary}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#2d1120] bg-white border border-pink-200 hover:bg-pink-50 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5 text-pink-600" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-700 hover:to-rose-600 shadow-xs transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-[#5c434e] hover:text-[#2d1120] hover:bg-pink-100/70 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-7 print:p-0 print:space-y-5">
          {/* Header */}
          <div className="border-b border-[#eadce2] pb-5 space-y-1.5 text-center">
            <h1 className="font-serif text-3xl font-bold text-[#1e1117]">
              MADUMIDA D
            </h1>
            <p className="text-xs font-semibold text-[#9f1239]">
              {PERSONAL_INFO.title}
            </p>
            <p className="text-xs text-[#5c434e]">
              {PERSONAL_INFO.location} · <span className="font-mono">{PERSONAL_INFO.phone}</span> ·{' '}
              <span className="font-mono">{PERSONAL_INFO.email}</span> ·{' '}
              <span className="font-mono">github.com/madumida7</span>
            </p>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-[#1e1117] border-b border-[#eadce2] pb-1">
              Professional Summary
            </h2>
            <p className="text-xs text-[#3a252f] leading-relaxed">
              MCA student and full-stack developer who builds AI-powered web applications and interactive data dashboards end to end, from the React interface to the API, database, and cloud deployment. Hands-on with LLM tools (RAG, LangChain, FAISS, Groq LPU), computer vision (OpenCV), and data visualisation (Recharts, Power BI), backed by industrial analytics exposure and teaching experience.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-[#1e1117] border-b border-[#eadce2] pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-[#3a252f]">
              <div><span className="font-semibold text-[#1e1117]">Languages:</span> Python, JavaScript, TypeScript, Java, PHP</div>
              <div><span className="font-semibold text-[#1e1117]">Frontend:</span> React.js, HTML5, CSS3, Tailwind CSS, Recharts</div>
              <div><span className="font-semibold text-[#1e1117]">Backend &amp; Databases:</span> FastAPI, Flask, Node.js, Express.js, MongoDB, MySQL, AlaSQL</div>
              <div><span className="font-semibold text-[#1e1117]">AI &amp; Data Science:</span> Generative AI, LLMs, RAG, LangChain, FAISS, Groq, Gradio, OpenCV, NumPy, Pandas, Data Visualization, Predictive Analytics</div>
              <div><span className="font-semibold text-[#1e1117]">Tools &amp; Others:</span> Power BI, SAP (Basics), .NET (Basics), Cisco Packet Tracer, Git, Postman</div>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-[#1e1117] border-b border-[#eadce2] pb-1">
              Projects
            </h2>
            <div className="space-y-3.5">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="text-xs space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-[#1e1117]">
                      {proj.title} – {proj.subtitle}
                      {proj.liveLink && (
                        <a
                          href={proj.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 ml-2 font-medium text-[#9f1239] hover:underline print:hidden"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </span>
                    <span className="font-mono text-[11px] text-[#5c434e] shrink-0">
                      {proj.period}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#3a252f]">{proj.description}</p>
                  <p className="text-[10px] font-mono text-[#6e525f]">
                    Tech: {proj.techStack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-[#1e1117] border-b border-[#eadce2] pb-1">
              Experience
            </h2>
            <div className="space-y-3">
              {EXPERIENCE_DATA.map((exp) => (
                <div key={exp.id} className="text-xs space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-[#1e1117]">
                      {exp.role} — {exp.organization}, {exp.location}
                    </span>
                    <span className="font-mono text-[11px] text-[#5c434e] shrink-0">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-[#3a252f] space-y-0.5">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold text-[#1e1117] border-b border-[#eadce2] pb-1">
              Education
            </h2>
            <div className="space-y-2.5">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.degree} className="flex justify-between items-start text-xs gap-2">
                  <div>
                    <span className="font-bold text-[#1e1117]">{edu.degree}</span>
                    <p className="text-[11px] text-[#5c434e]">{edu.institution}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono font-semibold text-[#1e1117]">{edu.score}</span>
                    <p className="font-mono text-[10px] text-[#6e525f]">{edu.period}</p>
                  </div>
                </div>
              ))}
              <div className="flex justify-between items-start text-xs pt-0.5">
                <span className="font-bold text-[#1e1117]">{ROBOTICS_QUALIFICATION.title}</span>
                <span className="font-mono font-semibold text-[#9f1239]">{ROBOTICS_QUALIFICATION.status}</span>
              </div>
            </div>
          </div>

          {/* Certifications & Highlights */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-[#1e1117] border-b border-[#eadce2] pb-1">
              Certifications &amp; Additional Highlights
            </h2>
            <div className="text-xs text-[#3a252f] space-y-1">
              <p>• Cisco Networking Academy – Packet Tracer &amp; Cisco Networking Basics</p>
              <p>• IBM SkillsBuild – AI Fundamentals · Introduction to Data Science</p>
              <p>• Japanese (written proficiency) – 750+ day Duolingo learning streak</p>
              <p>• Interests: AI, web development, image processing, and robotics</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#eadce2] bg-[#fcf9fa] flex items-center justify-between text-xs text-[#5c434e] print:hidden">
          <span>Available for internships and entry-level roles.</span>
          <button
            onClick={onClose}
            className="font-semibold text-[#9f1239] hover:text-[#881337] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
