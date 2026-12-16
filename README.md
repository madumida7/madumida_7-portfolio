# Madumida D. — Developer Portfolio

**MCA Student • Full-Stack Developer • AI & Data Enthusiast**

Live Portfolio: [madumida7.github.io/madumida_7-portfolio](https://madumida7.github.io/madumida_7-portfolio/)

A responsive portfolio web application highlighting full-stack engineering, generative AI & RAG pipelines, interactive data visualization platforms, computer vision systems, industrial data analytics internship work, and academic milestones—crafted with soft glassmorphic design, flowing SVG motion, and interactive UI/UX project showcases.

---

## Featured Projects

| Project | Domain | Stack | Live / Notebook |
| --- | --- | --- | --- |
| **Job Application Agent AI** | Generative AI & RAG | Python, Groq LPU, LangChain, FAISS, Gradio | [Open Colab Notebook](https://colab.research.google.com/github/madumida7/job-application-AI-AGENT/blob/main/Job_Application_Agent.ipynb) · [GitHub Repo](https://github.com/madumida7/job-application-AI-AGENT) |
| **TrendScope** | Data Visualization & Prediction | React, TypeScript, Tailwind CSS, Recharts, Node.js, Express, AlaSQL | [trendscope-uohq.onrender.com](https://trendscope-uohq.onrender.com) |
| **Production Intelligence Dashboard** | Analytics & Forecasting | Flask, Python, MySQL, Predictive Forecasting | Source modules & analytics preview included in portfolio |
| **C-Tone Pro** | Computer Vision & Full-Stack AI | React, FastAPI, Python, MongoDB, OpenCV, NumPy | [Open on Google Cloud Run](https://c-tone-pro-562617068063.asia-southeast1.run.app) |

---

## Interactive Portfolio Highlights

- **Flowing Ambient Motion & Scroll Ribbon**: Smooth silk-wave SVG ribbons, ambient drifting aura toggle (`Aura Active / Aura Paused`), and a spring-smoothed reading progress bar (`motion/react`).
- **UI/UX Project Showcases**:
  - **Job Application Agent AI**: Clickable 4-stage RAG data-flow explorer (`Resume Parse → FAISS + RAG → Groq LPU → Gradio UI Output`).
  - **TrendScope**: Interactive browser dashboard mockup toggling between dynamic **Trend Chart** curves and **Smart Insights** metrics.
  - **Production Intelligence Dashboard**: Animated production line utilization bars alongside a demand forecast curve.
  - **C-Tone Pro**: Interactive skin-tone swatch matcher previewing undertone classification, foundation matches, lipstick harmonies, and wardrobe palettes.
- **Resume & Certificates**: Built-in interactive resume viewer modal and direct PDF downloads (`public/documents/`).

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Motion (`motion/react`) + custom CSS keyframes (`flowDash`, `gentleWave`, `prefers-reduced-motion` support)
- **Icons & Typography**: Lucide React, `Playfair Display`, and `Plus Jakarta Sans`
- **Deployment**: GitHub Actions + GitHub Pages

---

## Folder Structure

```text
madumida_7-portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automated GitHub Pages build & deploy
├── public/
│   └── documents/                      # Tracked resume & certificate PDFs
│       ├── Madumida_D_Resume.pdf
│       ├── Madumida_D_Resume_OnePage.pdf
│       ├── IBM_AI_Fundamentals_Certificate.pdf
│       └── Introduction_to_Data_Science_Certificate.pdf
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── CertificationsGoalsSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PetalBackground.tsx
│   │   ├── ProblemSolvingSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeModal.tsx
│   │   └── SkillsSection.tsx
│   ├── data/
│   │   └── portfolioData.ts            # Structured profile, projects, skills & education data
│   ├── App.tsx
│   ├── index.css                       # Global Tailwind v4 & flowing animation styles
│   ├── main.tsx
│   └── types.ts
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Start local development server (port 3000)
npm run dev

# Type-check codebase
npm run lint

# Build production bundle into dist/
npm run build
```

---

## GitHub Pages Deployment

The repository includes `.github/workflows/deploy.yml`, configured to trigger automatically on every push to `main`:

1. Checks out the repository and sets up Node.js 20.
2. Installs dependencies via `npm install` and compiles the production bundle with `npm run build` (`base: './'` in `vite.config.ts`).
3. Uploads `./dist` and deploys directly to GitHub Pages.

---

## Contact

- **Email**: [madumida711@gmail.com](mailto:madumida711@gmail.com)
- **GitHub**: [github.com/madumida7](https://github.com/madumida7)
- **Location**: Coimbatore, Tamil Nadu, India
