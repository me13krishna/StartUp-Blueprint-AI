# 🚀 StartUp Mentor

> Transform any startup idea into a complete, AI-powered business blueprint — powered by **IBM watsonx Orchestrate**.

---

## ✨ Features

- **19 Blueprint Sections** — Executive Summary, Market Research, Competitor Analysis, Revenue Model, SWOT, 90-Day Roadmap, and more
- **IBM watsonx Orchestrate Integration** — Real AI analysis, no mock data
- **Premium UI** — Glassmorphism, Framer Motion animations, Dark Mode
- **Editable Cards** — Every section is inline-editable
- **PDF Export** — Download your full blueprint as a PDF
- **Responsive** — Desktop, tablet, and mobile

---

## 🗂 Project Structure

```
startup-mentor/
├── server/                         # Express backend (API proxy)
│   ├── index.js                    # Entry point & middleware
│   ├── routes/blueprint.js         # POST /api/generate-blueprint
│   └── services/watsonxOrchestrate.js  # IBM watsonx Orchestrate integration
├── src/
│   ├── components/
│   │   ├── Navbar.jsx              # Premium sticky navbar
│   │   ├── LoadingExperience.jsx   # Animated loading steps
│   │   └── BlueprintDashboard.jsx  # 19-card blueprint renderer
│   ├── pages/
│   │   ├── LandingPage.jsx         # Hero + Features + How It Works
│   │   └── GeneratePage.jsx        # Form + Generate flow
│   ├── hooks/
│   │   ├── useBlueprint.js         # Blueprint generation state
│   │   ├── useDarkMode.js          # Dark mode toggle
│   │   └── useCopyToClipboard.js   # Clipboard utility hook
│   ├── services/
│   │   └── blueprintApi.js         # Frontend API client (Axios)
│   ├── lib/
│   │   └── utils.js                # Helpers, PDF export, cn()
│   ├── App.jsx                     # Router + dark mode provider
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Tailwind + custom CSS
├── .env.example                    # Environment variable template
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 🔧 Setup & Configuration

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and fill in your IBM credentials:

```dotenv
# Server-side credentials (never sent to browser)
WATSONX_API_KEY=your_ibm_cloud_api_key
WATSONX_BASE_URL=https://api.us-south.watson-orchestrate.cloud.ibm.com
WATSONX_AGENT_ID=your_agent_id          # if using chat/agent endpoint
WATSONX_DEPLOYMENT_ID=your_deployment_id # if using ML deployment endpoint
IBM_IAM_URL=https://iam.cloud.ibm.com/identity/token
WATSONX_SPACE_ID=your_space_id          # optional

PORT=3001
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Run the app

```bash
npm run dev
```

This starts both the frontend (Vite, port 5173) and the backend (Express, port 3001) concurrently.

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔌 IBM watsonx Orchestrate API Details

The backend (`server/services/watsonxOrchestrate.js`) handles:

| Step | Action |
|------|--------|
| 1 | Exchange IBM Cloud API key → IAM Bearer token (cached with expiry) |
| 2 | Build a structured prompt requesting JSON blueprint output |
| 3 | POST to `/ml/v1/deployments/{id}/predictions` (or chat agent endpoint) |
| 4 | Parse structured JSON from response |
| 5 | Return blueprint to frontend |

**Supported endpoint types:**
- `WATSONX_DEPLOYMENT_ID` → Uses ML Deployment Predictions API
- `WATSONX_AGENT_ID` → Uses watsonx Orchestrate Chat Agent API
- Automatic fallback from deployment to chat if deployment endpoint fails

**Retry logic:** 3 attempts with exponential backoff (2s → 4s → 8s)

---

## 📋 Blueprint Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | Executive Summary | High-level startup overview |
| 2 | Problem Statement | Core problem being solved |
| 3 | Solution | Product/service description |
| 4 | Target Customers | Personas, TAM/SAM/SOM |
| 5 | Market Research | Market size, growth, trends |
| 6 | Competitor Analysis | Key players, differentiators |
| 7 | Business Model Canvas | All 9 BMC blocks |
| 8 | Revenue Model | Pricing, projections, break-even |
| 9 | Marketing Strategy | Channels, SEO, paid ads |
| 10 | Go-To-Market Strategy | Launch → Growth → Scale |
| 11 | Estimated Budget | Breakdown by category |
| 12 | Funding Opportunities | Angels, VCs, grants |
| 13 | Government Schemes | Country-specific programs |
| 14 | Legal Requirements | Structure, IP, compliance |
| 15 | Technology Stack | Frontend, backend, cloud |
| 16 | SWOT Analysis | Strengths, Weaknesses, Opportunities, Threats |
| 17 | 90-Day Roadmap | Month-by-month tasks |
| 18 | Risk Analysis | Probability, impact, mitigation |
| 19 | Action Plan | Immediate actions + success metrics |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS 3 + custom glass components |
| Animation | Framer Motion |
| Icons | Lucide React |
| Routing | React Router v6 |
| HTTP Client | Axios |
| Backend | Node.js + Express |
| Rate Limiting | express-rate-limit |
| PDF Export | jsPDF + html2canvas |
| AI | IBM watsonx Orchestrate |

---

## 🚀 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start frontend + backend concurrently |
| `npm run dev:client` | Start Vite frontend only |
| `npm run dev:server` | Start Express backend only |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

---

## 📄 License

MIT © StartUp Mentor · Krishna Mishra
