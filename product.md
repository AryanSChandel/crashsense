# PROJECT.md — Log Analyzer Dashboard (Full-Stack Next.js + Ollama)

> **Purpose**: This document is a complete, step-by-step instruction set for an AI coding assistant (Claude Code, Cursor, Windsurf, etc.) to build a production-grade log file analyzer with a world-class UI. Follow every section in order. Do not skip steps. Do not deviate from the design system.

---

## 0. PROJECT OVERVIEW

**What we're building**: A full-stack web application where users upload log files (server logs, system logs, web server logs, application logs) and instantly see a beautiful, interactive dashboard that:

1. Parses and categorizes every error, warning, and anomaly
2. Shows visual timelines, severity breakdowns, category distributions
3. Provides actionable fix suggestions for every detected issue
4. Offers AI-powered root cause analysis via a local Ollama model (no API keys needed)
5. Supports drag-and-drop, multiple file formats, and export

**Stack**:
- **Frontend**: Next.js 14+ (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Recharts
- **Backend**: Next.js API Routes (Route Handlers)
- **AI Engine**: Ollama running locally in Docker (Mistral 7B or Llama 3.1 8B)
- **No external API keys required** — everything runs offline/locally

---

## 1. DESIGN SYSTEM — THE MOST IMPORTANT SECTION

> **Design philosophy**: We are building a tool that looks like it was designed by a team at Vercel, Linear, or Stripe. Not a hackathon project. Not a Bootstrap template. A product that a Fortune 500 CTO would look at and say "I want this deployed tomorrow."

### 1.1 Design References & Inspiration

Study these before writing a single line of CSS:

| Company | What to steal |
|---------|--------------|
| **Linear.app** | Dark theme execution, sidebar navigation, keyboard-first feel, micro-interactions, the way they show status badges |
| **Vercel Dashboard** | Card layouts, deployment status indicators, the gradient glow effects, monospace data presentation |
| **Stripe Dashboard** | Data density without clutter, chart styling, the way tables feel premium, filter pills |
| **Raycast** | Command palette aesthetics, the frosted glass panels, spotlight-style search |
| **Arc Browser** | Color theming, spatial organization, the "alive" feeling of the UI |
| **Figma** | Toolbar precision, the way panels float and dock, contextual menus |
| **Notion** | Whitespace mastery, typography hierarchy, the calm professional feeling |

### 1.2 Color System

Use CSS variables defined in `globals.css`. The app is **dark-mode only** (log analysis is a developer tool — light mode is not needed for the MVP).

```css
:root {
  /* ── Background Layers (darkest to lightest) ── */
  --bg-root: #09090b;           /* zinc-950 — page background */
  --bg-surface: #0f0f13;        /* raised cards/panels */
  --bg-elevated: #18181b;       /* zinc-900 — modals, dropdowns, popovers */
  --bg-hover: #1c1c22;          /* hover states on surfaces */
  --bg-active: #27272a;         /* zinc-800 — active/pressed states */
  --bg-subtle: rgba(255, 255, 255, 0.03);  /* very subtle separation */

  /* ── Borders ── */
  --border-default: rgba(255, 255, 255, 0.06);
  --border-hover: rgba(255, 255, 255, 0.1);
  --border-focus: rgba(139, 92, 246, 0.5);  /* violet focus rings */

  /* ── Text ── */
  --text-primary: #fafafa;       /* zinc-50 — headings, important content */
  --text-secondary: #a1a1aa;     /* zinc-400 — body text, descriptions */
  --text-tertiary: #52525b;      /* zinc-600 — timestamps, metadata, subtle labels */
  --text-ghost: #3f3f46;         /* zinc-700 — disabled, placeholder */

  /* ── Accent (Primary Brand) ── */
  --accent: #8b5cf6;             /* violet-500 */
  --accent-hover: #7c3aed;       /* violet-600 */
  --accent-subtle: rgba(139, 92, 246, 0.1);
  --accent-glow: rgba(139, 92, 246, 0.15);

  /* ── Semantic: Severity ── */
  --critical: #ef4444;           /* red-500 */
  --critical-subtle: rgba(239, 68, 68, 0.08);
  --critical-border: rgba(239, 68, 68, 0.2);

  --error: #f97316;              /* orange-500 */
  --error-subtle: rgba(249, 115, 22, 0.08);
  --error-border: rgba(249, 115, 22, 0.2);

  --warning: #eab308;            /* yellow-500 */
  --warning-subtle: rgba(234, 179, 8, 0.08);
  --warning-border: rgba(234, 179, 8, 0.2);

  --info: #3b82f6;               /* blue-500 */
  --info-subtle: rgba(59, 130, 246, 0.08);
  --info-border: rgba(59, 130, 246, 0.2);

  --success: #10b981;            /* emerald-500 */
  --success-subtle: rgba(16, 185, 129, 0.08);
  --success-border: rgba(16, 185, 129, 0.2);

  /* ── Semantic: Source Tags ── */
  --tag-java: #f97316;
  --tag-python: #3b82f6;
  --tag-node: #10b981;
  --tag-system: #8b5cf6;
  --tag-web: #ec4899;
  --tag-database: #06b6d4;
  --tag-security: #ef4444;
  --tag-network: #eab308;

  /* ── Charts ── */
  --chart-1: #8b5cf6;
  --chart-2: #3b82f6;
  --chart-3: #10b981;
  --chart-4: #f97316;
  --chart-5: #ef4444;
  --chart-6: #ec4899;
  --chart-7: #06b6d4;
  --chart-8: #eab308;

  /* ── Shadows & Effects ── */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 8px 30px rgba(0, 0, 0, 0.5);
  --shadow-glow: 0 0 40px var(--accent-glow);

  /* ── Radii ── */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 20px;
  --radius-full: 9999px;

  /* ── Transitions ── */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;
}
```

### 1.3 Typography

Install these Google Fonts in `layout.tsx`:

```
Primary (Headings):    "Plus Jakarta Sans" — weights 500, 600, 700, 800
Monospace (Data/Code): "JetBrains Mono" — weights 400, 500, 600
```

**Typography Scale** (use Tailwind classes mapped to these):

| Usage | Font | Size | Weight | Color | Letter Spacing |
|-------|------|------|--------|-------|----------------|
| Page title | Jakarta | 32px | 800 | --text-primary | -0.03em |
| Section heading | Jakarta | 20px | 700 | --text-primary | -0.02em |
| Card title | Jakarta | 14px | 600 | --text-primary | -0.01em |
| Body text | Jakarta | 14px | 400 | --text-secondary | 0 |
| Small label | JetBrains | 11px | 500 | --text-tertiary | 0.06em (uppercase) |
| Data value (big number) | JetBrains | 28px | 700 | varies by severity | -0.02em |
| Code/log line | JetBrains | 12px | 400 | --text-secondary | 0 |
| Badge/tag | JetBrains | 10px | 600 | varies | 0.05em (uppercase) |
| Tooltip | Jakarta | 12px | 400 | --text-primary | 0 |

### 1.4 Component Design Rules

**Cards/Panels**:
- Background: `var(--bg-surface)`
- Border: `1px solid var(--border-default)`
- Border-radius: `var(--radius-lg)` (14px)
- NO box-shadow by default — shadows are for modals and popovers only
- Hover: border transitions to `var(--border-hover)` over 200ms
- Internal padding: 20px–24px

**Buttons**:
- Primary: `bg: var(--accent)`, text white, border-radius 8px, height 36px, padding 0 16px, font-weight 500, font-size 13px
- Secondary: `bg: transparent`, `border: 1px solid var(--border-default)`, text `var(--text-secondary)`, hover bg `var(--bg-hover)`
- Ghost: no border, no bg, text `var(--text-tertiary)`, hover text `var(--text-secondary)`, hover bg `var(--bg-subtle)`
- NEVER use gradients on buttons (except the main CTA on the landing page)
- Transitions: background 150ms, border-color 150ms, color 150ms

**Badges/Tags (severity, source)**:
- Height: 22px, padding: 0 8px, border-radius: var(--radius-full)
- Font: JetBrains Mono, 10px, weight 600, uppercase, letter-spacing 0.05em
- Use `--{severity}-subtle` for background, `--{severity}` for text
- Add a 1px border using `--{severity}-border`

**Input/Upload areas**:
- Border: 2px dashed `var(--border-default)`
- Background: `var(--bg-subtle)`
- Border-radius: `var(--radius-xl)` (20px)
- On drag-over: border becomes `var(--accent)`, bg becomes `var(--accent-subtle)`, add `var(--shadow-glow)`
- Transition: all 300ms var(--ease-out)

**Charts (Recharts)**:
- Use `var(--chart-N)` colors
- Grid lines: `rgba(255,255,255,0.04)` — barely visible
- Axis text: JetBrains Mono, 10px, `var(--text-tertiary)`
- Tooltip: bg `var(--bg-elevated)`, border `var(--border-hover)`, border-radius 8px, shadow `var(--shadow-md)`
- No chart background — transparent
- Line charts: strokeWidth 2, no dots (dot={false})
- Bar charts: radius [4, 4, 0, 0] on top corners, barSize 20–28
- Pie charts: innerRadius for donut style, paddingAngle 2–3

### 1.5 Animation Guidelines (Framer Motion)

```
Page transitions:      initial={{ opacity: 0 }}  animate={{ opacity: 1 }}  duration: 0.3
Card stagger entry:    initial={{ opacity: 0, y: 12 }}  animate={{ opacity: 1, y: 0 }}  stagger: 0.06s
Stat number count-up:  Use a counter hook that animates from 0 to value over 800ms with ease-out
Chart fade-in:         initial={{ opacity: 0, scale: 0.96 }}  animate to full  duration: 0.5, delay: 0.3
Issue row expand:      AnimatePresence + layout animation, height auto, opacity fade
Progress bar:          Animate width with spring physics  { type: "spring", stiffness: 50, damping: 15 }
Skeleton loaders:      Pulse animation on bg-hover colored divs while loading
Drag-over glow:        Animate box-shadow with spring transition
```

**NEVER**:
- Use bouncy/elastic animations on data elements (this isn't a game)
- Animate more than 3 things simultaneously (feels chaotic)
- Use animation duration > 600ms for any element (feels sluggish)
- Use emoji in the production UI — use Lucide icons instead

### 1.6 Layout Structure

```
┌─────────────────────────────────────────────────┐
│  HEADER (sticky, 56px height, blur backdrop)    │
│  [Logo]  [filename]         [AI toggle] [New]   │
├─────────────────────────────────────────────────┤
│                                                 │
│  STAT CARDS ROW (4-5 cards, grid)               │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐  │
│  │Lines │ │Crit  │ │Error │ │Warn  │ │Health│  │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘  │
│                                                 │
│  AI ANALYSIS PANEL (conditional, collapsible)   │
│  ┌─────────────────────────────────────────┐    │
│  │ Summary | Root Cause | AI Fixes         │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
│  CHARTS ROW (3 columns)                         │
│  ┌──────────────┐ ┌─────────┐ ┌─────────┐      │
│  │  Timeline    │ │Category │ │ Source   │      │
│  │  (line)      │ │ (donut) │ │ (bar-h) │      │
│  └──────────────┘ └─────────┘ └─────────┘      │
│                                                 │
│  ISSUES TABLE (filterable, expandable rows)     │
│  ┌─────────────────────────────────────────┐    │
│  │ Filter: [All] [Critical] [Error] [Warn] │    │
│  │ ┌─────────────────────────────────────┐ │    │
│  │ │ Issue row (click to expand fix)     │ │    │
│  │ ├─────────────────────────────────────┤ │    │
│  │ │ Issue row                           │ │    │
│  │ └─────────────────────────────────────┘ │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
└─────────────────────────────────────────────────┘
```

**Responsive behavior**:
- Desktop (≥1024px): Full 3-column chart layout, 5 stat cards in row
- Tablet (768–1023px): 2-column charts, stat cards wrap to 2 rows
- Mobile (< 768px): Single column everything, stat cards 2 per row

---

## 2. PROJECT SETUP

### 2.1 Initialize the project

```bash
npx create-next-app@latest log-analyzer --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd log-analyzer
```

### 2.2 Install dependencies

```bash
# UI & Animation
npm install framer-motion recharts lucide-react clsx

# File handling
npm install react-dropzone

# Utility
npm install date-fns
```

### 2.3 Folder structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with fonts, metadata
│   ├── page.tsx                # Main page (landing → dashboard state machine)
│   ├── globals.css             # CSS variables, base styles, animations
│   └── api/
│       ├── parse/
│       │   └── route.ts        # POST: accepts log file text, returns parsed results
│       └── analyze/
│           └── route.ts        # POST: sends log snippet to Ollama, returns AI analysis
├── components/
│   ├── landing/
│   │   └── DropZone.tsx        # Landing page with drag-drop upload
│   ├── dashboard/
│   │   ├── Header.tsx          # Sticky header with file info, AI toggle, new file btn
│   │   ├── StatCards.tsx       # Row of severity stat cards with count-up animation
│   │   ├── AIPanel.tsx         # AI analysis panel (conditional render)
│   │   ├── TimelineChart.tsx   # Error timeline line chart
│   │   ├── CategoryChart.tsx   # Category donut/pie chart
│   │   ├── SourceChart.tsx     # Source horizontal bar chart
│   │   ├── IssuesList.tsx      # Filterable, expandable issues list
│   │   └── IssueRow.tsx        # Single expandable issue with fix suggestion
│   ├── ui/
│   │   ├── Badge.tsx           # Severity & source tag badges
│   │   ├── Button.tsx          # Button variants (primary, secondary, ghost)
│   │   ├── Card.tsx            # Base card wrapper component
│   │   ├── Toggle.tsx          # AI mode toggle switch
│   │   ├── Skeleton.tsx        # Loading skeleton components
│   │   └── ProgressBar.tsx     # Animated analysis progress bar
│   └── AnalyzingScreen.tsx     # Full-screen analysis progress view
├── lib/
│   ├── parser.ts               # Core log parsing engine (pattern matching)
│   ├── patterns.ts             # Error pattern database with fixes
│   ├── ollama.ts               # Ollama API client
│   ├── types.ts                # TypeScript interfaces
│   ├── sample-logs.ts          # Sample log generators for demo
│   └── utils.ts                # Shared helpers (cn, formatNumber, etc.)
└── hooks/
    ├── useCountUp.ts           # Animated number counter hook
    └── useLogAnalyzer.ts       # Main state machine hook (landing→analyzing→dashboard)
```

---

## 3. DOCKER + OLLAMA SETUP

### 3.1 Docker Compose

Create `docker-compose.yml` in the project root:

```yaml
version: '3.8'

services:
  ollama:
    image: ollama/ollama:latest
    container_name: log-analyzer-ollama
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama
    # Uncomment the below line if you have an NVIDIA GPU
    # deploy:
    #   resources:
    #     reservations:
    #       devices:
    #         - driver: nvidia
    #           count: all
    #           capabilities: [gpu]
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:11434/api/tags"]
      interval: 10s
      timeout: 5s
      retries: 5

  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: log-analyzer-app
    ports:
      - "3000:3000"
    environment:
      - OLLAMA_BASE_URL=http://ollama:11434
    depends_on:
      ollama:
        condition: service_healthy
    restart: unless-stopped

volumes:
  ollama_data:
```

### 3.2 Dockerfile for the Next.js app

Create `Dockerfile` in the project root:

```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

### 3.3 next.config.js — enable standalone output

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
};

module.exports = nextConfig;
```

### 3.4 Ollama model setup script

Create `scripts/setup-ollama.sh`:

```bash
#!/bin/bash
echo "⏳ Waiting for Ollama to be ready..."
until curl -s http://localhost:11434/api/tags > /dev/null 2>&1; do
  sleep 2
done
echo "✅ Ollama is ready"

echo "📦 Pulling mistral model (this may take a few minutes on first run)..."
curl -s http://localhost:11434/api/pull -d '{"name": "mistral"}' | while read line; do
  echo "$line" | grep -o '"status":"[^"]*"' | head -1
done

echo "✅ Model ready! Start the app with: npm run dev"
```

Make it executable: `chmod +x scripts/setup-ollama.sh`

### 3.5 Running instructions

**Option A — Docker (recommended for demo)**:
```bash
docker compose up -d
# Wait for Ollama to be healthy, then pull the model:
docker exec -it log-analyzer-ollama ollama pull mistral
# App is now at http://localhost:3000
```

**Option B — Local development**:
```bash
# Terminal 1: Start Ollama
docker run -d -p 11434:11434 -v ollama_data:/root/.ollama --name ollama ollama/ollama
docker exec -it ollama ollama pull mistral

# Terminal 2: Start Next.js
npm run dev
# App is now at http://localhost:3000
```

### 3.6 Environment variables

Create `.env.local`:

```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=mistral
```

---

## 4. CORE LOGIC — THE PARSING ENGINE

### 4.1 Types (`src/lib/types.ts`)

```typescript
export type Severity = "critical" | "error" | "warning" | "info";
export type SourceTag = "Java" | "Python" | "Node.js" | "System" | "Web Server" | "Database" | "Security" | "Network" | "General";

export interface ErrorPattern {
  regex: RegExp;
  category: string;
  severity: Severity;
  fix: string;
  tag: SourceTag;
}

export interface DetectedIssue {
  id: string;              // unique id for React keys
  line: number;            // line number in original file
  text: string;            // the raw log line (truncated to 300 chars)
  category: string;        // e.g. "Memory", "Network", "Code Error"
  severity: Severity;
  fix: string;             // suggested fix text
  tag: SourceTag;          // e.g. "Java", "Python", "System"
  timestamp?: string;      // extracted timestamp if available
}

export interface TimelinePoint {
  hour: string;
  critical: number;
  error: number;
  warning: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface ParseResult {
  issues: DetectedIssue[];
  timeline: TimelinePoint[];
  categories: ChartDataPoint[];
  sources: ChartDataPoint[];
  severity: Record<Severity, number>;
  totalLines: number;
  totalIssues: number;
  healthScore: number;      // 0-100
  parseTimeMs: number;      // how long parsing took
}

export interface AIAnalysis {
  summary: string;
  rootCause: string;
  fixes: string[];
  riskLevel: "critical" | "high" | "medium" | "low";
  pattern: string;
}

export type AppState = "landing" | "analyzing" | "dashboard";
```

### 4.2 Pattern Database (`src/lib/patterns.ts`)

Build a comprehensive pattern database. Include AT LEAST 40+ patterns covering:

**Java / JVM** (10+ patterns):
- OutOfMemoryError (heap space, metaspace, GC overhead)
- StackOverflowError
- NullPointerException
- ClassNotFoundException / NoClassDefFoundError
- ConcurrentModificationException
- IllegalStateException
- ConnectException
- SocketTimeoutException
- FileNotFoundException
- GC pause warnings (long GC pauses)

**Python** (8+ patterns):
- ModuleNotFoundError / ImportError
- IndentationError / TabError
- RecursionError
- MemoryError
- TypeError (argument mismatches)
- KeyError / IndexError
- ConnectionRefusedError
- PermissionError

**Node.js** (8+ patterns):
- ECONNREFUSED
- EADDRINUSE
- ENOMEM / heap out of memory
- UnhandledPromiseRejection
- Cannot find module
- EACCES (permission)
- EPIPE (broken pipe)
- ERR_HTTP_HEADERS_SENT

**Web Server — Apache/Nginx** (6+ patterns):
- 404 Not Found
- 500 Internal Server Error
- 502 Bad Gateway
- 503 Service Unavailable
- 429 Too Many Requests
- SSL/TLS errors

**System / Linux** (6+ patterns):
- Segmentation fault / SIGSEGV
- OOM Killer
- Permission denied
- No space left on device
- Connection timed out
- Kernel panic

**Database** (4+ patterns):
- Deadlock detected
- Too many connections
- Slow query
- Connection pool exhausted

**Security** (4+ patterns):
- Authentication failed
- SSL certificate expired
- Unauthorized access
- Brute force detection (multiple failed logins)

Every pattern MUST have a detailed, actionable `fix` string (2-3 sentences minimum) that a developer can actually follow.

### 4.3 Parser Logic (`src/lib/parser.ts`)

The parser function should:

1. Split text by newlines, filter empty lines
2. For each line, try to extract a timestamp using multiple regex formats:
   - ISO: `2024-01-15T10:30:45`
   - Syslog: `Jan 15 10:30:45`
   - Apache: `15/Jan/2024:10:30:45`
   - Simple: `2024-01-15 10:30:45`
3. Match each line against the pattern database (first match wins, patterns ordered by specificity)
4. Build the result object with all aggregations
5. Calculate health score: `max(0, 100 - (critical * 15 + error * 5 + warning * 1))`
6. Track parsing time for display
7. Generate unique IDs for each issue using line number + hash

### 4.4 Sample Log Generator (`src/lib/sample-logs.ts`)

Create a function that generates realistic mixed log output. Include:
- 15+ server/application log lines (Java stack traces, Python errors, Node crashes)
- 12+ system log lines (kernel messages, systemd, sshd, cron)
- 10+ web server log lines (Apache/Nginx access + error logs)
- Mix of timestamps spanning a 24-hour period
- At least 3 critical issues, 5 errors, 5 warnings, and some info lines
- Lines should be shuffled randomly to simulate a real mixed log dump

---

## 5. API ROUTES

### 5.1 Parse Endpoint (`src/app/api/parse/route.ts`)

```
POST /api/parse
Body: { text: string }
Response: ParseResult
```

- Accept raw log text in the request body
- Run the parser
- Return the full ParseResult JSON
- Add error handling with proper HTTP status codes

### 5.2 Analyze Endpoint (`src/app/api/analyze/route.ts`)

```
POST /api/analyze
Body: { logSnippet: string }
Response: AIAnalysis
```

- Accept a log snippet (the top 15 critical/error lines concatenated)
- Forward to Ollama API at `${OLLAMA_BASE_URL}/api/generate`
- Use this prompt structure:

```
You are a senior DevOps/SRE engineer. Analyze these log entries and respond ONLY with valid JSON (no markdown, no backticks, no explanation outside the JSON).

JSON format:
{
  "summary": "2-3 sentence overview of what's happening in these logs",
  "rootCause": "The most likely root cause of the issues",
  "fixes": ["actionable fix 1", "actionable fix 2", "actionable fix 3"],
  "riskLevel": "critical|high|medium|low",
  "pattern": "What pattern or trend you notice across these log entries"
}

Log entries:
<LOG_SNIPPET>
```

- Set temperature to 0.3 for consistent output
- Set timeout to 30 seconds
- Parse the response, strip any markdown fences, validate JSON
- If Ollama is unreachable or response is invalid, return a graceful fallback:
  ```json
  {
    "summary": "AI analysis is unavailable. Ollama service may not be running.",
    "rootCause": "Could not connect to the local AI model.",
    "fixes": ["Ensure Ollama is running: docker ps", "Pull the model: ollama pull mistral", "Check OLLAMA_BASE_URL in .env.local"],
    "riskLevel": "low",
    "pattern": "N/A"
  }
  ```

### 5.3 Ollama Client (`src/lib/ollama.ts`)

Create a typed client wrapper:

```typescript
export async function queryOllama(prompt: string): Promise<string> {
  const baseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
  const model = process.env.OLLAMA_MODEL || "mistral";

  const response = await fetch(`${baseUrl}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      prompt,
      stream: false,
      options: {
        temperature: 0.3,
        num_predict: 1024,
      },
    }),
    signal: AbortSignal.timeout(30000),
  });

  if (!response.ok) {
    throw new Error(`Ollama returned ${response.status}`);
  }

  const data = await response.json();
  return data.response;
}
```

---

## 6. FRONTEND COMPONENTS — BUILD ORDER

Build in this exact order. Each component should be fully styled and animated before moving to the next.

### Step 1: `globals.css` + `layout.tsx`
- Paste the full CSS variables from Section 1.2
- Add keyframe animations for fadeIn, slideUp, pulse, shimmer
- Set up fonts (Plus Jakarta Sans + JetBrains Mono) via `next/font/google`
- Set html/body background to `var(--bg-root)`, color to `var(--text-primary)`

### Step 2: `src/lib/utils.ts`
- `cn()` function using `clsx` for conditional classnames
- `formatNumber()` for number display with commas
- `truncate(str, len)` for log line truncation
- `generateId()` for unique issue IDs

### Step 3: UI primitives (`src/components/ui/`)
- `Card.tsx` — wrapper with surface bg, border, radius, optional hover effect
- `Badge.tsx` — severity and source tag badges per design rules
- `Button.tsx` — primary, secondary, ghost variants
- `Toggle.tsx` — smooth animated toggle switch for AI mode
- `Skeleton.tsx` — loading skeleton with shimmer animation
- `ProgressBar.tsx` — animated progress bar with spring physics

### Step 4: `useCountUp.ts` hook
- Takes a target number, animates from 0 to target over ~800ms
- Uses requestAnimationFrame for smooth 60fps animation
- Easing: ease-out cubic

### Step 5: `useLogAnalyzer.ts` hook
- State machine: `landing` → `analyzing` → `dashboard`
- Holds: `appState`, `results`, `aiMode`, `aiAnalysis`, `aiLoading`, `fileName`, `progress`
- Functions: `processFile(text, name)`, `toggleAI()`, `reset()`
- The `processFile` function should:
  1. Set state to "analyzing"
  2. Animate progress from 0→100 over ~1.5 seconds with staged messages
  3. Call `/api/parse` with the log text
  4. Set results and transition to "dashboard"

### Step 6: `DropZone.tsx` (Landing Page)
- Full viewport height, centered content
- Animated background: subtle grid pattern + 2-3 gradient glow orbs (CSS only, no canvas)
- Logo/brand mark at top
- Large heading: "Drop your logs. Get answers." with gradient text on "Get answers."
- Subtitle explaining what the tool does
- Large dashed-border drop zone using `react-dropzone`
- Drag-over state: border color change, background glow, scale micro-animation
- "Try with Sample Logs" button below the drop zone
- File type hint text at bottom
- All elements animate in with staggered fadeSlideUp on mount

### Step 7: `AnalyzingScreen.tsx`
- Full viewport, centered
- Large animated icon (use a Lucide icon like `Scan` with a spin or pulse animation)
- File name display
- Staged status messages that change as progress increases:
  - 0-25%: "Reading log entries..."
  - 25-50%: "Matching error patterns..."
  - 50-75%: "Generating fix suggestions..."
  - 75-100%: "Building dashboard..."
- Animated progress bar (spring physics)
- Percentage counter

### Step 8: `Header.tsx`
- Sticky, 56px height, `backdrop-filter: blur(12px)`
- Left: Logo dot + "LOG ANALYZER" in JetBrains Mono + filename badge
- Right: AI mode toggle with label + "New File" button
- Bottom border: `var(--border-default)`
- Smooth background transition on scroll (more opaque when scrolled)

### Step 9: `StatCards.tsx`
- 5 cards in a CSS grid row (auto-fit, minmax 180px)
- Each card: Lucide icon in tinted circle + label + large number with count-up animation
- Left accent bar (3px wide, card's theme color)
- Cards: Total Lines, Critical, Errors, Warnings, Health Score
- Health score card: color changes based on value (green > 70, yellow > 40, red ≤ 40)
- Staggered entry animation

### Step 10: `AIPanel.tsx`
- Only renders when AI mode is ON
- AnimatePresence for enter/exit animation
- While loading: 3 skeleton cards in a row with shimmer
- When loaded: 2-column grid
  - Full-width summary card at top
  - Root cause card (red tinted) + AI fixes card (green tinted)
  - Risk level badge in the corner
- If Ollama is unreachable, show the fallback message with setup instructions

### Step 11: `TimelineChart.tsx`
- Recharts LineChart with 3 lines (critical, error, warning)
- Custom styled tooltip
- X-axis: hours, Y-axis: count
- Responsive container
- Card wrapper with "ERROR TIMELINE" label

### Step 12: `CategoryChart.tsx`
- Recharts PieChart (donut style — inner radius)
- Custom legend below (small color dots + category names + counts)
- Card wrapper with "BY CATEGORY" label

### Step 13: `SourceChart.tsx`
- Recharts BarChart, horizontal layout
- Rounded bar corners on the right side
- Each bar a different color from the chart palette
- Card wrapper with "BY SOURCE" label

### Step 14: `IssueRow.tsx`
- Compact row showing: severity icon, severity badge, line number badge, source tag badge, category badge, truncated log text
- On click: expands smoothly (Framer Motion layout animation) to reveal the fix suggestion panel
- Fix panel: green-tinted card with lightbulb icon + "SUGGESTED FIX" label + fix text
- Row hover: subtle background change

### Step 15: `IssuesList.tsx`
- Filter bar at top: "All", "Critical", "Error", "Warning" — pill-style filter buttons
- Issue count display
- Scrollable list container (max-height with overflow-y auto, custom scrollbar)
- Maps filtered issues to IssueRow components
- Empty state: "No issues found" with celebration icon if filtering yields nothing
- Card wrapper with "DETECTED ISSUES" label

### Step 16: Main `page.tsx`
- Wire everything together using the `useLogAnalyzer` hook
- Conditional rendering based on `appState`:
  - `landing` → DropZone
  - `analyzing` → AnalyzingScreen
  - `dashboard` → Header + main content area with all dashboard components
- Dashboard layout: max-width 1280px, centered, padded

---

## 7. PRESENTATION-READY FEATURES

### 7.1 Must-have for demo day

- [ ] "Try with Sample Logs" button that instantly loads pre-built demo data
- [ ] Smooth transition from landing → analyzing → dashboard (no jarring state changes)
- [ ] AI toggle works even if Ollama is down (falls back to pattern-only mode gracefully)
- [ ] Click any issue row to see the fix — this is the main "wow" interaction
- [ ] Health score is visually prominent and color-coded
- [ ] All charts render with animation on first load

### 7.2 Nice-to-have (time permitting)

- [ ] Keyboard shortcut: `Cmd+K` or `Ctrl+K` to open a command palette for quick actions
- [ ] Export results as PDF or JSON
- [ ] Dark/light theme toggle (dark default)
- [ ] Search/filter within issues by keyword
- [ ] Compare two log files side-by-side
- [ ] Real-time log tailing via WebSocket (paste a streaming URL)
- [ ] Save analysis history to localStorage

---

## 8. TESTING THE DEMO FLOW

Before the presentation, rehearse this exact flow:

1. **Open the app** → Landing page loads with animation. Wait 1 second for all animations to complete.
2. **Click "Try with Sample Logs"** → Analyzing screen appears, progress animates, dashboard loads.
3. **Walk through stats** → Point out health score, critical count, total lines parsed.
4. **Show the timeline chart** → "You can see there was a spike of errors around 14:00."
5. **Click a critical issue** → Fix suggestion expands. Read it aloud. "The tool not only finds the error but tells you exactly how to fix it."
6. **Toggle AI mode ON** → AI panel appears with loading skeletons, then fills with Ollama's analysis.
7. **Point out root cause** → "The AI identified the root cause as X and suggests these 3 fixes."
8. **Click "New File"** → Back to landing. This time, drag-drop a real file you prepared.
9. **Show different results** → Different errors detected, different fix suggestions.

**Prepare 2-3 log files in advance**:
- `server_crash.log` — Heavy on Java OOM, NullPointers, DB deadlocks
- `security_incident.log` — SSH brute force, SSL errors, auth failures
- `performance_degradation.log` — Slow queries, high connections, disk warnings

---

## 9. COMMON PITFALLS — AVOID THESE

1. **Don't use `localStorage` in artifacts** — Use React state only
2. **Don't hardcode Ollama URL** — Always read from environment variable
3. **Don't make the AI call blocking** — The dashboard should render immediately with pattern-matched results; AI analysis loads asynchronously
4. **Don't use light colors on dark backgrounds for chart axes** — Keep them very dim (`--text-tertiary`)
5. **Don't show raw stack traces in the UI** — Truncate to 300 chars with ellipsis
6. **Don't use emoji as icons in the dashboard** — Use Lucide React icons everywhere
7. **Don't forget error boundaries** — If a chart component crashes, it shouldn't take down the whole page
8. **Don't animate everything** — Be selective. Stat cards animate in, charts fade in, issue rows expand. That's enough.
9. **Don't use default Recharts colors** — Always use the chart color palette from the design system
10. **Don't skip the analyzing screen** — Even if parsing is instant, show the progress animation for at least 1.5 seconds. It builds anticipation and makes the tool feel more substantial.

---

## 10. FINAL CHECKLIST BEFORE PRESENTATION

- [ ] `docker compose up` starts both Ollama and the app
- [ ] Ollama has the mistral model pulled and responding
- [ ] Sample logs button works perfectly
- [ ] Drag-and-drop works with .log, .txt, and .out files
- [ ] All 3 charts render correctly with data
- [ ] Issue rows expand/collapse smoothly
- [ ] AI toggle works (shows loading → results when Ollama is up)
- [ ] AI toggle fails gracefully (shows helpful error when Ollama is down)
- [ ] "New File" button resets to landing cleanly
- [ ] No console errors in browser DevTools
- [ ] App loads in under 2 seconds
- [ ] Mobile responsive (in case you need to show on a phone)
- [ ] Prepared log files are ready on desktop for drag-drop demo