# SevaiFlow AI 🇮🇳
### Government services, made simpler.

SevaiFlow AI is an AI-powered citizen assistance platform designed to simplify how people understand and navigate government service application processes.

Built as an independent educational prototype for **Problem Statement B2 – AI for the Government Office**, SevaiFlow AI combines conversational AI, guided application workflows and structured information checks to make public-service guidance easier to access and understand.

---

## 🚩 The Problem

Navigating government services can be challenging for citizens. People may struggle to:

- Understand application procedures and requirements.
- Identify the documents needed for an application.
- Check whether their information meets stated criteria.
- Recognise missing information before completing an application.
- Track application progress and understand its status.

These difficulties can make public-service processes confusing and time-consuming.

## 💡 Our Solution

SevaiFlow AI brings citizen guidance and a simulated application workflow together in one multilingual platform.

### ✨ Key Features

**1. AI Citizen Assistant**
- Provides conversational guidance using Google Gemini.
- Answers questions about application procedures.
- Supports English, Tamil and Hindi.

**2. Guided Application Workflow**
- Demonstrates a step-by-step Income Certificate application.
- Organises applicant and household information.
- Provides a structured application preparation experience.

**3. Eligibility & Completeness Checker**
- Evaluates entered information against fictional sample eligibility rules.
- Checks whether required sample fields and document categories are complete.
- Separates information completeness from sample eligibility results.

**4. Document Checklist**
- Helps users understand the sample document categories required in the demonstration.
- Highlights missing information.

**5. Application Tracking**
- Generates a simulated application reference.
- Allows users to explore the status of demo applications.

**6. Officer Dashboard & Analytics**
- Provides a demonstration workspace for reviewing applications.
- Allows simulated application status updates.
- Presents insights based on demo application records.

## 🔄 How It Works

1. **Explore:** Citizens access the platform and explore available guidance.
2. **Ask:** The AI Citizen Assistant answers questions in the selected language.
3. **Prepare:** Users follow the guided application workflow.
4. **Check:** The platform evaluates information completeness and fictional sample eligibility criteria.
5. **Track:** A simulated reference number allows users to explore application status.
6. **Review:** The officer dashboard demonstrates application review and status management.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | React 19, TypeScript |
| Development & Build | Vite |
| Backend | Node.js, Express |
| AI Integration | Google Gemini API |
| AI SDK | Google GenAI SDK |
| Styling | CSS |
| Demo Data Persistence | Browser localStorage |

## 🏗️ Project Structure

```text
SevaiFlow-AI/
│
├── src/
│   ├── assets/          # Images and visual assets
│   ├── components/      # Reusable UI components
│   ├── context/         # Application state management
│   ├── data/            # Demo data and assistant knowledge base
│   ├── i18n/            # Multilingual translations
│   ├── pages/           # Application pages
│   ├── utils/           # Helper functions and eligibility logic
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── types.ts
│
├── server.ts            # Express server and Gemini integration
├── index.html
├── package.json
├── bun.lock
├── vite.config.ts
├── tsconfig.json
├── .env.example
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- A Google Gemini API key for the AI Assistant functionality

### 1. Clone the repository

```bash
git clone https://github.com/vidharini626/SevaiFlow-AI.git
```

### 2. Navigate to the project directory

```bash
cd SevaiFlow-AI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Keep your actual API key private. Never commit `.env.local` or expose API credentials in frontend code.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore the application.

## 🔐 Privacy & Prototype Limitations

SevaiFlow AI is an independent educational prototype and is **not an official government portal**.

- All application records and eligibility rules used in the demonstration are simulated.
- The prototype does not submit, verify, process or approve real government applications.
- Sample eligibility criteria are not official government requirements.
- Demo application information is stored in browser localStorage.
- The AI assistant requires a configured Gemini API key.
- No integration with official government databases or application systems is claimed.

**Please do not enter real Aadhaar details, bank information or sensitive identity documents.**

## 🌱 Future Scope

- Integration with verified government service information.
- More regional language support.
- Secure authentication and privacy-focused data management.
- Integration with authorised application tracking systems.
- Improved accessibility for citizens with different needs.
- Expanded service guidance across additional government departments.

## 🎯 Project Information

**Project:** SevaiFlow AI  
**Problem Statement:** B2 – AI for the Government Office  
**Track:** Automation  
**Category:** AI-powered Civic Technology  
**Development:** Hackathon Prototype

---

*SevaiFlow AI — Making public-service guidance simpler
