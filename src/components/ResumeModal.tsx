import React, { useState } from 'react';
import { PERSONAL_INFO, PROJECTS_DATA, EXPERIENCE_DATA, EDUCATION_DATA, ROBOTICS_QUALIFICATION } from '../data/portfolioData';
import { X, Printer, Copy, Check, Download, GraduationCap, Briefcase, Award, Code, Sparkles, FolderGit2 } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-[#fffafc] border border-pink-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Bar */}
        <div className="px-6 py-4 border-b border-pink-200/80 bg-white/90 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#2d1120]">
              Curriculum Vitae Preview • Madumida D.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              download="Madumida_D_Resume.pdf"
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-pink-900 bg-rose-100 hover:bg-rose-200/80 transition-colors flex items-center gap-1.5"
              title="Download official PDF resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={handleCopySummary}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-pink-800 bg-pink-50 hover:bg-pink-100 transition-colors flex items-center gap-1.5"
              title="Copy text summary"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied!" : "Copy Summary"}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-pink-600 hover:bg-pink-700 transition-colors flex items-center gap-1.5 shadow-xs"
              title="Print or Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-pink-100/60 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content Container */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-7 print:p-0 print:space-y-5">
          
          {/* Resume Header */}
          <div className="border-b border-pink-200/80 pb-5 space-y-1.5 text-center">
            <h1 className="font-serif text-3xl font-bold text-[#2d1120]">
              MADUMIDA D
            </h1>
            <p className="text-xs font-semibold text-pink-700 uppercase tracking-wider">
              {PERSONAL_INFO.title}
            </p>
            <p className="text-xs text-[#592b41]">
              {PERSONAL_INFO.location} • <span className="font-mono">{PERSONAL_INFO.phone}</span> • <span className="font-mono">{PERSONAL_INFO.email}</span> • <span className="font-mono">github.com/madumida7</span>
            </p>
          </div>

          {/* Academic Profile & Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2d1120] flex items-center gap-2 border-b border-pink-100 pb-1">
              <Sparkles className="w-3.5 h-3.5 text-pink-600" />
              <span>Professional Summary</span>
            </h2>
            <p className="text-xs text-[#442131] leading-relaxed">
              MCA student and full-stack developer who builds AI-powered web applications and interactive data dashboards end to end, from the React interface to the API, database, and cloud deployment. Hands-on with LLM tools (RAG, LangChain, FAISS, Groq LPU), computer vision (OpenCV), and data visualisation (Recharts, Power BI), backed by industrial analytics exposure and teaching experience.
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2d1120] flex items-center gap-2 border-b border-pink-100 pb-1">
              <Code className="w-3.5 h-3.5 text-pink-600" />
              <span>Technical Skills</span>
            </h2>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-[#442131]">
              <div><span className="font-semibold text-[#2d1120]">Languages:</span> Python, JavaScript, TypeScript, Java, PHP</div>
              <div><span className="font-semibold text-[#2d1120]">Frontend:</span> React.js, HTML5, CSS3, Tailwind CSS, Recharts</div>
              <div><span className="font-semibold text-[#2d1120]">Backend & Databases:</span> FastAPI, Flask, Node.js, Express.js, MongoDB, MySQL, AlaSQL</div>
              <div><span className="font-semibold text-[#2d1120]">AI & Data Science:</span> Generative AI, LLMs, RAG, LangChain, FAISS, Groq, Gradio, OpenCV, NumPy, Pandas, Data Visualization, Predictive Analytics</div>
              <div><span className="font-semibold text-[#2d1120]">Tools & Others:</span> Power BI, SAP (Basics), .NET (Basics), Cisco Packet Tracer, Git, Postman</div>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2d1120] flex items-center gap-2 border-b border-pink-100 pb-1">
              <FolderGit2 className="w-3.5 h-3.5 text-pink-600" />
              <span>Projects</span>
            </h2>
            <div className="space-y-3.5">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="text-xs space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-[#2d1120]">{proj.title} – {proj.subtitle}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-pink-100 text-pink-800 font-medium shrink-0">
                      {proj.period}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#4f273b]">{proj.description}</p>
                  <p className="text-[10px] text-[#66354e]">
                    <span className="font-semibold">Tech:</span> {proj.techStack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2d1120] flex items-center gap-2 border-b border-pink-100 pb-1">
              <Briefcase className="w-3.5 h-3.5 text-pink-600" />
              <span>Experience</span>
            </h2>
            <div className="space-y-3">
              {EXPERIENCE_DATA.map((exp) => (
                <div key={exp.id} className="text-xs space-y-1">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-[#2d1120]">{exp.role} — {exp.organization}, {exp.location}</span>
                    <span className="text-[10px] text-gray-600 font-medium shrink-0">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-[#4f273b] space-y-0.5">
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
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2d1120] flex items-center gap-2 border-b border-pink-100 pb-1">
              <GraduationCap className="w-3.5 h-3.5 text-pink-600" />
              <span>Education</span>
            </h2>
            <div className="space-y-2.5">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.degree} className="flex justify-between items-start text-xs gap-2">
                  <div>
                    <span className="font-bold text-[#2d1120]">{edu.degree}</span>
                    <p className="text-[11px] text-[#63334a]">{edu.institution}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-semibold text-pink-900">{edu.score}</span>
                    <p className="text-[10px] text-gray-500">{edu.period}</p>
                  </div>
                </div>
              ))}
              <div className="flex justify-between items-start text-xs pt-0.5">
                <span className="font-bold text-[#2d1120]">{ROBOTICS_QUALIFICATION.title}</span>
                <span className="font-semibold text-purple-900">{ROBOTICS_QUALIFICATION.status}</span>
              </div>
            </div>
          </div>

          {/* Certifications & Additional Highlights */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2d1120] flex items-center gap-2 border-b border-pink-100 pb-1">
              <Award className="w-3.5 h-3.5 text-pink-600" />
              <span>Certifications & Additional Highlights</span>
            </h2>
            <div className="text-xs text-[#52293e] space-y-1">
              <p>• Cisco Networking Academy – Packet Tracer & Cisco Networking Basics</p>
              <p>• IBM SkillsBuild – AI Fundamentals • Introduction to Data Science</p>
              <p>• Japanese (written proficiency) – 750+ day Duolingo learning streak</p>
              <p>• Interests: AI, web development, image processing, and robotics</p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-pink-200/80 bg-pink-50/50 flex items-center justify-between text-xs text-[#703b54]">
          <span>Available for internships and entry-level roles.</span>
          <button
            onClick={onClose}
            className="font-medium text-pink-700 hover:text-pink-900"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
