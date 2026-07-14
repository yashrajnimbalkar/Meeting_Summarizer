# PulseMeet — Meeting Intelligence

> Internship project: **transcribe meeting audio → executive summary + action graph**, with a distinctive **Meeting Health Score** and polished React UI.

![Stack](https://img.shields.io/badge/Next.js-16-black) ![ORM](https://img.shields.io/badge/Drizzle-PostgreSQL-336791) ![AI](https://img.shields.io/badge/OpenAI-Whisper%20%2B%20GPT-412991)

## Why this stands out

Most meeting summarizers dump a transcript and a paragraph of text. **PulseMeet** is designed for interview demos and real PM workflows:

| Feature | Why it matters |
|---|---|
| **Meeting Health Score (0–100)** | Compresses decision clarity, ownership, risk handling, and tone into one memorable metric |
| **Sentiment radar** | Visual tone trajectory across the meeting |
| **Action graph** | Live status (`open` → `in_progress` → `done` / `blocked`) with owners & due dates |
| **Source-quoted tasks** | Every AI action item can cite the exact utterance — auditability |
| **Markdown export** | One-click brief for Notion / GitHub / email |
| **Graceful offline demo** | Full product experience without API keys; flips to Whisper + GPT when `OPENAI_API_KEY` is set |

## Architecture

```
Audio / Transcript
        │
        ▼
┌───────────────────┐
│  Next.js API      │  POST /api/meetings
│  (App Router)     │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐     optional      ┌────────────────┐
│  Pipeline         │ ───────────────▶  │ OpenAI Whisper │
│  transcribe →     │                   │ + Chat Completions │
│  summarize        │ ◀── fallback ───  │ Demo ASR/LLM   │
└─────────┬─────────┘                   └────────────────┘
          │
          ▼
┌───────────────────┐
│  PostgreSQL       │  meetings · transcript_segments · action_items
│  (Drizzle ORM)    │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│  React UI         │  Command Center · Upload Studio · Action Board · Detail
└───────────────────┘
```

## Tech stack

- **Frontend:** React 19 + Next.js App Router, Tailwind CSS 4, Lucide icons
- **Backend:** Route handlers, fire-and-forget processing pipeline
- **DB:** PostgreSQL via Drizzle ORM
- **AI:** OpenAI Whisper (ASR) + GPT (structured JSON summary) when keyed
- **Unique product layer:** health score, sentiment timeline, action board, MD export

## Getting started

```bash
# install
npm install

# env
cp .env.example .env   # or edit .env
# DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db
# OPENAI_API_KEY=sk-...   # optional but recommended for live ASR

# schema
npx drizzle-kit push

# dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Without an API key

Use **Instant demo** on `/upload` — two curated scenarios (product sync & engineering standup) with realistic multi-speaker transcripts, decisions, and actions.

### With OpenAI

1. Set `OPENAI_API_KEY` in `.env`
2. Optionally set `OPENAI_MODEL` (default `gpt-4o-mini`) and `OPENAI_WHISPER_MODEL` (default `whisper-1`)
3. Upload real audio or paste a transcript

## API surface

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/health` | DB healthcheck |
| `GET` | `/api/stats` | Dashboard stats + open actions |
| `GET` | `/api/meetings?q=` | List / search meetings |
| `POST` | `/api/meetings` | Create from multipart audio, JSON transcript, or demo |
| `GET` | `/api/meetings/:id` | Meeting detail + segments + actions |
| `DELETE` | `/api/meetings/:id` | Delete meeting |
| `PATCH` | `/api/meetings/:id/actions/:actionId` | Update action status/priority |
| `GET` | `/api/meetings/:id/export?format=markdown\|json` | Export brief |

## LLM prompt strategy

The system prompt forces **strict JSON** with fields for:

- executive summary
- key decisions
- topics / speakers
- meeting health score + insights
- sentiment timeline
- action items with owner, priority, due date, confidence, **source quote**
- diarized segments

Temperature is kept low (`0.2`) for stable, interviewer-ready extractions.

## Project structure

```
src/
  app/                 # App Router pages + API routes
  components/          # Client UI (dashboard, upload, detail, actions)
  db/                  # Drizzle client + schema
  lib/                 # AI pipeline, demo data, meeting services, formatters
  types/               # Shared TypeScript types
uploads/               # Local audio storage (gitignored in production setups)
```

## Demo script (for video)

1. Open **Command Center** — empty state or seeded stats  
2. **New Intelligence** → Instant demo → Product Sync  
3. Walk **Overview** (summary, decisions, health ring)  
4. **Action Graph** — flip an item to `in_progress` / `done`  
5. **Transcript** — speaker-colored, timestamped turns  
6. **Health & Sentiment** — radar + unique value prop  
7. **Export MD** — download the brief  
8. (Optional) Paste a custom transcript to show heuristic/LLM path  

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `OPENAI_API_KEY` | ❌ | Enables live Whisper + GPT |
| `OPENAI_MODEL` | ❌ | Chat model (default `gpt-4o-mini`) |
| `OPENAI_WHISPER_MODEL` | ❌ | ASR model (default `whisper-1`) |

## License

MIT — built as an internship portfolio project.
