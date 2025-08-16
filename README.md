# AI-Powered Meeting Notes Summarizer

Transform meeting transcripts into structured summaries using AI with split-panel interface.

## Features

- 📁 Upload .txt files or paste transcripts
- 🤖 AI summarization with custom instructions (Groq API)
- ✏️ Rich text formatting (**bold**, *italic*, bullets)
- 📧 Email sharing (Brevo API)
- 🎯 Split interface: input (left) + output (right)

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **AI**: Groq API (Llama3-8B)
- **Email**: Brevo API

## Setup

### Backend
```bash
cd backend
npm install
```

Create `.env`:
```
GROQ_API_KEY=your_groq_api_key
BREVO_API_KEY=your_brevo_api_key
PORT=5000
```

Start server:
```bash
node src/server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## Usage

1. **Left Panel**: Upload/paste transcript + instruction
2. **Right Panel**: View/edit summary + email sharing

## Formatting

- `**text**` → **Bold highlight**
- `*text*` → *Italic highlight*
- `• item` → Bullet points

## API Keys

- **Groq**: https://console.groq.com/
- **Brevo**: https://www.brevo.com/ (300 emails/day free)

## API Endpoints

- `POST /api/summarize` - Generate summary
- `POST /api/email/send` - Send email