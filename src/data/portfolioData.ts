import { ProjectItem, ExperienceItem, EducationItem, SkillCategory, CertificationItem } from '../types';

export const PERSONAL_INFO = {
  name: "Madumida D.",
  title: "MCA Student | Full-Stack Developer | AI & Data Enthusiast",
  subTitleRole: "Full-Stack Developer & Applied AI Builder",
  institution: "Dr. G. R. Damodaran College of Science, Coimbatore",
  location: "Coimbatore, Tamil Nadu, India",
  phone: "+91 8667335722",
  email: "madumida711@gmail.com",
  academicEmail: "25mca029@grd.edu.in",
  github: "https://github.com/madumida7",
  resumePdfUrl: "./documents/Madumida_D_Resume.pdf",
  resumeOnePagePdfUrl: "./documents/Madumida_D_Resume_OnePage.pdf",
  tagline: "Designing meaningful digital solutions by blending technology, creativity, and real-world understanding.",
  heroIntro: "MCA student and full-stack developer who builds AI-powered web applications and interactive data dashboards end to end—from React and TypeScript interfaces to FastAPI/Flask APIs, databases, RAG pipelines, and cloud deployment.",
  aboutStory: [
    "I am an MCA student (2025–2027, 84.50%) at Dr. G. R. Damodaran College of Science, Coimbatore, building practical, user-focused software across full-stack web development, applied AI, and data analytics.",
    "I completed my Bachelor of Computer Applications (BCA) at St. Joseph’s College of Arts & Science, Cuddalore (2022–2025) with 88.70%, establishing a strong foundation in computer science, programming logic, and software engineering.",
    "My hands-on project work spans LLM-powered agents using LangChain, FAISS, RAG, and Groq LPU inference, interactive data visualization platforms with React, TypeScript, and Recharts, Flask & MySQL production planning dashboards, and OpenCV-based computer vision systems.",
    "Alongside my technical projects, industrial exposure as a Data Analytics Intern at Roots Industries India Pvt. Ltd. (SAP fundamentals and Power BI) and a full year as a Computer Science Teacher have strengthened my communication, adaptability, and real-world problem solving.",
    "Beyond software, I am pursuing a PG Diploma in Robotics and have maintained a 750+ day Duolingo Japanese learning streak—reflecting daily discipline, curiosity, and readiness for global technology opportunities."
  ],
  coreStrengths: [
    {
      title: "Full-Stack Development",
      description: "React, TypeScript, FastAPI, Flask, Node.js, Express.js with MongoDB & MySQL"
    },
    {
      title: "AI & LLM Applications",
      description: "RAG pipelines, LangChain, FAISS vector search, Groq LPU inference, Gradio"
    },
    {
      title: "Data & Visualisation",
      description: "Recharts dashboards, dataset profiling, forecasting, predictive analytics, Power BI"
    },
    {
      title: "Computer Vision",
      description: "Image processing and multi-tone skin analysis using OpenCV and NumPy"
    }
  ],
  problemSolvingApproach: "I approach every project by first understanding the real-world problem, then breaking it down into clean logical components across UI, API, and data layers. Whether grounding LLM responses with RAG or designing interactive dashboards, my goal is to ship reliable systems that create genuine everyday value.",
  careerGoals: {
    shortTerm: "Seeking an internship or entry-level software / AI / full-stack developer role where I can ship practical, user-focused technology while completing my MCA.",
    longTerm: "To engineer impactful, intelligent software solutions and grow into a versatile developer specializing in full-stack AI-integrated systems and data-driven products."
  },
  quotes: {
    primary: "Built with patience, growing with purpose.",
    secondary: "Growing through challenges, building with purpose."
  }
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "job-application-agent-ai",
    title: "Job Application Agent AI",
    subtitle: "LLM-Powered Career & Resume Intelligence Agent",
    period: "Oct 2026 – Nov 2026",
    type: "AI & LLM Project",
    category: "AI & LLM",
    role: "AI & LLM Application Developer",
    description: "An LLM-powered agent that analyses a candidate’s resume and automates job discovery, salary estimation, and personalised application-pitch generation.",
    highlights: [
      "Built an LLM-powered agent that parses resumes and automates job discovery, salary estimation, and personalised pitch generation",
      "Implemented Retrieval-Augmented Generation (RAG) with LangChain and FAISS so responses stay grounded in the candidate’s context",
      "Developed an interactive Gradio interface powered by Groq LPU inference for fast, real-time job-application assistance"
    ],
    techStack: ["Python", "Groq LPU", "LangChain", "RAG", "FAISS", "Gradio", "LLMs"],
    liveLink: "https://colab.research.google.com/github/madumida7/job-application-AI-AGENT/blob/main/Job_Application_Agent.ipynb",
    liveLabel: "Open Colab Notebook",
    githubLink: "https://github.com/madumida7/job-application-AI-AGENT",
    outcomeOrImpact: "Delivers fast, context-grounded career insights and tailored outreach drafts through low-latency Groq inference.",
    badge: "Generative AI & RAG",
    accentColor: "from-fuchsia-500 to-pink-500"
  },
  {
    id: "production-intelligence-dashboard",
    title: "Production Intelligence Dashboard",
    subtitle: "Flask & MySQL Analytics Platform for Production Planning",
    period: "Jun 2026 – Aug 2026",
    type: "Analytics & Forecasting System",
    category: "Data & Analytics",
    role: "Full-Stack & Data Analytics Developer",
    description: "A Flask and MySQL analytics dashboard built for production planning, turning operational manufacturing data into actionable forecasting and scheduling insights.",
    highlights: [
      "Built a Flask and MySQL analytics dashboard for production planning, turning operational data into visual insights for decision-making",
      "Integrated forecasting techniques to project demand and workload trends across production cycles",
      "Created interactive modules for scheduling, machine allocation, and simulation of production data"
    ],
    techStack: ["Flask", "Python", "MySQL", "Data Analytics", "Predictive Forecasting"],
    githubLink: "https://github.com/madumida7",
    outcomeOrImpact: "Streamlines production scheduling visibility and supports data-backed operational planning.",
    badge: "Data & Forecasting",
    accentColor: "from-amber-400 to-rose-500"
  },
  {
    id: "trendscope",
    title: "TrendScope",
    subtitle: "Data Visualization & Prediction Platform",
    period: "Apr 2026 – May 2026",
    type: "Full-Stack Analytics Web App",
    category: "Data & Analytics",
    role: "Full-Stack Developer",
    description: "A responsive, interactive data visualization and predictive analytics platform built with React, TypeScript, Recharts, and Node.js/Express.",
    highlights: [
      "Developed responsive, interactive dashboards in React, TypeScript, and Tailwind CSS with dynamic Recharts visualisations, filters, and a Smart Insights panel",
      "Contributed to dataset profiling, predictive analytics features, and data-driven dashboard enhancements",
      "Supported testing, backend integration with Node.js/Express.js & AlaSQL, and cloud deployment on Render"
    ],
    techStack: ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "Recharts", "Node.js", "Express.js", "AlaSQL"],
    liveLink: "https://trendscope-uohq.onrender.com",
    liveLabel: "Open Live TrendScope App",
    githubLink: "https://github.com/madumida7",
    outcomeOrImpact: "Empowers users to explore datasets dynamically, surface smart insights, and inspect predictive trends in the browser.",
    badge: "Live Deployed App",
    accentColor: "from-rose-500 to-pink-500"
  },
  {
    id: "c-tone-pro",
    title: "C-Tone Pro",
    subtitle: "AI-Based Personalized Beauty Intelligence System",
    period: "Dec 2025 – Feb 2026",
    type: "Major MCA Full-Stack AI Project",
    category: "Full-Stack Web",
    role: "Full-Stack Developer",
    description: "A full-stack AI beauty intelligence application that analyses skin tone from user images and delivers personalised makeup, fashion, accessory, and styling recommendations.",
    highlights: [
      "Engineered a full-stack AI application using React.js, FastAPI, and MongoDB for personalised beauty and styling guidance",
      "Applied computer vision and image processing with OpenCV and NumPy to analyse 25+ skin tones and undertones",
      "Designed a responsive UI integrating personalised insights, a confidence assessment module, and beauty-service booking"
    ],
    techStack: ["React.js", "FastAPI", "Python", "MongoDB", "OpenCV", "NumPy"],
    liveLink: "https://c-tone-pro-562617068063.asia-southeast1.run.app",
    liveLabel: "Open C-Tone Pro on Cloud Run",
    githubLink: "https://github.com/madumida7",
    outcomeOrImpact: "Improves user confidence and simplifies shade and style selection through accessible, real-time computer vision.",
    badge: "Featured AI Vision Project",
    accentColor: "from-pink-500 to-rose-400"
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "roots-industries-intern",
    role: "Data Analytics Intern",
    organization: "Roots Industries India Private Limited",
    location: "Coimbatore",
    period: "Jan 2026 – Mar 2026",
    badge: "Industrial Internship",
    highlights: [
      "Worked in an automotive manufacturing environment, gaining exposure to SAP fundamentals and enterprise business-process integration.",
      "Used Power BI for basic data visualisation, operational reporting, and KPI tracking.",
      "Studied production workflows, quality control procedures, and operational efficiency, connecting academic concepts with real industrial practice."
    ],
    skillsApplied: ["Power BI", "SAP (Basics)", "Data Visualization", "Manufacturing Workflows", "Quality Control"]
  },
  {
    id: "cs-teacher",
    role: "Computer Science Teacher",
    organization: "Darshan Zwislang Gurukulam School",
    location: "Cuddalore",
    period: "Jan 2024 – Dec 2024",
    badge: "Teaching & Leadership",
    highlights: [
      "Taught computer fundamentals and programming concepts through practical examples and hands-on laboratory sessions.",
      "Designed interactive learning activities to simplify core technical concepts for school students.",
      "Tracked student progress, cleared doubts, and provided individual academic support—strengthening communication, leadership, and classroom-management skills."
    ],
    skillsApplied: ["Computer Fundamentals", "Programming Logic", "Mentoring", "Communication", "Lab Instruction"]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Dr. G. R. Damodaran College of Science, Coimbatore",
    period: "2025 – 2027",
    score: "84.50%",
    details: "Specializing in full-stack software engineering, data analytics, and applied AI / LLM systems.",
    highlight: "Current Postgraduate Degree"
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "St. Joseph’s College of Arts & Science, Cuddalore",
    period: "2022 – 2025",
    score: "88.70%",
    details: "Graduated with strong academic distinction across core computer science, database systems, and programming coursework.",
    highlight: "88.70% Distinction"
  },
  {
    degree: "Higher Secondary Certificate (HSC), Science",
    institution: "St. Anne’s Girls Higher Secondary School, Cuddalore",
    period: "2022",
    score: "72.00%",
    details: "Higher secondary science stream foundation in mathematics and computing."
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "St. Anne’s High School, Cuddalore",
    period: "2020",
    score: "92.50%",
    details: "Strong foundational academic performance across mathematics, science, and languages.",
    highlight: "92.50% Distinction"
  }
];

export const ROBOTICS_QUALIFICATION = {
  title: "PG Diploma in Robotics",
  status: "Currently Pursuing",
  description: "Alongside my MCA, I am pursuing a Postgraduate Diploma in Robotics, gaining interdisciplinary exposure to automation, logical control systems, and real-time engineering problem solving."
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming Languages",
    icon: "Code2",
    description: "Core application logic, scripting, and typed development",
    skills: [
      { name: "Python", level: "Proficient", note: "FastAPI, Flask, AI/RAG pipelines, OpenCV, Pandas" },
      { name: "JavaScript & TypeScript", level: "Proficient", note: "ES6+, typed React interfaces, Node.js" },
      { name: "Java", level: "Intermediate", note: "Core Java, OOP principles" },
      { name: "PHP", level: "Familiar", note: "Server-side web scripting" }
    ]
  },
  {
    category: "Frontend Development",
    icon: "Layout",
    description: "Responsive interfaces and interactive data visualizations",
    skills: [
      { name: "React.js & Tailwind CSS", level: "Proficient", note: "Component architecture, hooks, responsive UI" },
      { name: "Recharts", level: "Practical", note: "Dynamic charts, filters, Smart Insights dashboards" },
      { name: "HTML5 & CSS3", level: "Advanced", note: "Semantic markup, Flexbox, Grid, accessibility" }
    ]
  },
  {
    category: "Backend & Databases",
    icon: "Server",
    description: "REST APIs, relational modeling, and document stores",
    skills: [
      { name: "FastAPI & Flask", level: "Proficient", note: "Python REST APIs, forecasting & ML serving" },
      { name: "Node.js & Express.js", level: "Intermediate", note: "Server routes, API integration, AlaSQL" },
      { name: "MongoDB & MySQL", level: "Intermediate", note: "NoSQL collections & relational SQL schemas" }
    ]
  },
  {
    category: "AI, LLMs & Computer Vision",
    icon: "Cpu",
    description: "Retrieval-augmented generation and image processing",
    skills: [
      { name: "Generative AI, LLMs & RAG", level: "Hands-On", note: "LangChain, FAISS vector stores, grounded Q&A" },
      { name: "Groq LPU & Gradio", level: "Practical", note: "Low-latency inference & interactive AI apps" },
      { name: "OpenCV & NumPy", level: "Practical", note: "Image processing, colour & skin-tone analysis" }
    ]
  },
  {
    category: "Data Science & Analytics",
    icon: "Sparkles",
    description: "Dataset profiling, forecasting, and BI reporting",
    skills: [
      { name: "Pandas & Predictive Analytics", level: "Practical", note: "Dataset profiling, forecasting models" },
      { name: "Data Visualization", level: "Proficient", note: "Interactive KPI & operational dashboards" },
      { name: "Power BI", level: "Practical", note: "Industrial reporting & operational metrics" }
    ]
  },
  {
    category: "Enterprise, Tools & Core",
    icon: "Wrench",
    description: "Enterprise basics, networking, and developer workflow",
    skills: [
      { name: "SAP (Basics) & .NET (Basics)", level: "Foundational", note: "Enterprise process & framework exposure" },
      { name: "Cisco Packet Tracer", level: "Certified", note: "Network simulation & foundational protocols" },
      { name: "Git, GitHub, Postman & VS Code", level: "Proficient", note: "Version control, API testing, cloud deployment" }
    ]
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: "IBM SkillsBuild – AI Fundamentals",
    issuer: "IBM SkillsBuild",
    category: "Artificial Intelligence",
    badgeColor: "bg-pink-100 text-pink-800",
    certificateUrl: "./documents/IBM_AI_Fundamentals_Certificate.pdf"
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco / Data Science Specialization",
    category: "Data Science & Analytics",
    badgeColor: "bg-fuchsia-100 text-fuchsia-800",
    certificateUrl: "./documents/Introduction_to_Data_Science_Certificate.pdf"
  },
  {
    title: "Cisco Networking Academy – Packet Tracer",
    issuer: "Cisco Networking Academy",
    category: "Network Simulation",
    badgeColor: "bg-purple-100 text-purple-800"
  },
  {
    title: "Cisco Networking Basics",
    issuer: "Cisco Networking Academy",
    category: "Networking & Infrastructure",
    badgeColor: "bg-rose-100 text-rose-800"
  }
];

export const PROBLEM_SOLVING_STEPS = [
  {
    step: "01",
    title: "Deconstruct Real-World Need",
    description: "I begin by understanding real user friction—whether a job seeker tailoring pitches, an analyst exploring trends, or a user matching skin undertones."
  },
  {
    step: "02",
    title: "Architect APIs, Data & AI Pipelines",
    description: "Next, I design clean schemas and pipelines: MongoDB or MySQL models, FastAPI/Flask/Express endpoints, or LangChain + FAISS retrieval workflows."
  },
  {
    step: "03",
    title: "Craft Responsive, Clear Interfaces",
    description: "Using React, TypeScript, Tailwind CSS, and Recharts, I build approachable interfaces that turn complex backend or AI outputs into clear visual insights."
  },
  {
    step: "04",
    title: "Test, Deploy & Iterate",
    description: "I validate with real datasets and user inputs, deploy end to end on cloud platforms like Render and Cloud Run, and refine for reliability."
  }
];
