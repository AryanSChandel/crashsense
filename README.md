# crashsense AI

A modern, professional-grade Next.js dashboard that turns raw log dumps into visual, actionable insights — with optional local-AI root-cause analysis via Ollama.

**Features:**
- 🚀 Instant analysis with 40+ pattern detection rules
- 🤖 AI-powered root cause analysis (runs locally on your machine)
- 🔒 100% private — logs never leave your system
- 📊 Interactive charts and timeline visualization
- ⚡ Fast response times with optimized Phi AI model (~12s per analysis)

## Stack

- **Frontend**: Next.js 14 (App Router) + React 18 + TypeScript
- **Styling**: Tailwind CSS + custom CSS variables (professional dark theme)
- **Animations**: Framer Motion
- **Charts**: Recharts (timeline, category, source distribution)
- **File Upload**: React Dropzone
- **AI Engine**: Ollama (local, runs in Docker)
- **AI Model**: Phi 2.7B (fast & lightweight, can swap for Mistral if needed)

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- Docker (for Ollama)

### 1. Install dependencies
```bash
npm install
```

### 2. Start Ollama in Docker
```bash
docker compose up -d
```

This starts only the Ollama service. The Phi model must be pulled:
```bash
docker exec log-analyzer-ollama ollama pull phi
```

### 3. Start the dev server
```bash
npm run dev
# Open http://localhost:3000
```

### Try it immediately
Click **"Try Sample Logs"** on the landing page — no Ollama setup needed for basic analysis. AI features will gracefully degrade if Ollama isn't available.

## Environment Setup

Create `.env.local`:
```
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=phi
```

**Available models:**
- `phi` (recommended) — 2.7B, ~12s response time, lightweight
- `mistral` — 7.2B, ~60s response time, more powerful
- `llama2` — 7B, good balance

To switch models, just change `OLLAMA_MODEL` and pull the new model:
```bash
docker exec log-analyzer-ollama ollama pull mistral
```

## What It Detects

40+ pattern rules detect issues across:

| Category | Patterns |
|----------|----------|
| **Java/JVM** | NullPointerException, OutOfMemoryError, GC pauses, deadlocks |
| **Python** | ImportError, RecursionError, MemoryError, SyntaxError |
| **Node.js** | ECONNREFUSED, EADDRINUSE, heap OOM, Promise rejections |
| **Databases** | Connection pool exhausted, slow queries, deadlocks (Postgres) |
| **Web Servers** | 5xx errors, 429 rate limits, SSL handshake failures (nginx/Apache) |
| **Linux/System** | OOM killer, segfaults, kernel panics |
| **Security** | Auth failures, certificate expiry, permission denied |

Every detected issue includes an **actionable 2-3 line fix** that developers can implement immediately.

## Docker Compose Setup

Easy one-command setup:
```bash
docker compose up -d
docker exec log-analyzer-ollama ollama pull phi
```

The docker-compose only runs Ollama. Your Next.js app runs locally on your machine for fast development.

**To clean up orphaned containers:**
```bash
docker compose up -d --remove-orphans
```

## Production Build

```bash
npm run build
npm start
# Runs on http://localhost:3000
```

For Docker production deployment:
```bash
docker build -t log-analyzer .
docker run -d -p 3000:3000 log-analyzer
```

## Development Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (hot reload) |
| `npm run build` | Build for production |
| `npm start` | Run production build locally |
| `npm run typecheck` | TypeScript check without emit |

## UI/UX Highlights

- **Premium Design**: Inspired by Linear, Stripe, and Vercel
- **Responsive**: Works seamlessly on mobile, tablet, desktop
- **Accessibility**: Keyboard navigation, proper ARIA labels
- **Performance**: Optimized animations, instant chart updates
- **Dark Mode Only**: Perfect for log analysis workflows

## Performance

- **Parsing**: <100ms for typical logs
- **AI Analysis** (Phi): ~12 seconds per request
- **AI Analysis** (Mistral): ~60 seconds per request
- **File Size**: Up to 20 MB supported

## Architecture

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API endpoints
│   │   ├── parse/         # Log parsing
│   │   └── analyze/       # Ollama AI analysis
│   ├── page.tsx           # Main app shell
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── landing/           # Landing page (upload zone)
│   ├── dashboard/         # Dashboard (charts, stats, issues)
│   └── ui/                # Reusable UI components
├── lib/                   # Utilities
│   ├── patterns.ts        # 40+ detection rules
│   ├── ollama.ts          # Ollama integration
│   ├── types.ts           # TypeScript types
│   └── utils.ts           # Helpers
└── hooks/                 # Custom React hooks
```

## Troubleshooting

### Ollama not responding
```bash
# Check if container is running
docker ps | grep ollama

# View logs
docker logs log-analyzer-ollama

# Restart
docker compose restart
```

### Model not installed
```bash
docker exec log-analyzer-ollama ollama list
docker exec log-analyzer-ollama ollama pull phi
```

### Ports already in use
```bash
# Find process using port 3000
lsof -i :3000  # macOS/Linux

# Kill it
kill -9 <PID>
```

## Contributing

Feel free to submit issues and enhancements!

## License

MIT
