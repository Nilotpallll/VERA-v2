# VERA — Verification & Evidence-based Risk Analyzer

**VERA** is a hackathon-ready full-stack platform that analyzes video and text content for fraud, deepfakes, and scam patterns — delivering evidence-backed risk scores in real time.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     VERA Frontend (PWA)                     │
│  React + Vite + Tailwind │ Tesseract OCR │ Share Target    │
└──────────┬──────────────────────────────┬───────────────────┘
           │                              │
           ▼                              ▼
┌──────────────────┐            ┌─────────────────────┐
│  Supabase        │            │  VERA Backend       │
│  · alerts table  │◄─ Realtime │  FastAPI            │
│  · media bucket  │            │  · /analyze/video   │
│  · Realtime sub  │            │  · /analyze/text    │
└──────────────────┘            └─────────────────────┘
```

### Components

| Layer | Tech | Purpose |
|-------|------|---------|
| Frontend | React, Vite, Tailwind | Dashboard, upload, live alert feed |
| PWA | vite-plugin-pwa | Installable app with Android share target |
| OCR | Tesseract.js | Extract text from shared screenshots |
| Backend | FastAPI | Video deepfake + text fraud analysis |
| Database | Supabase Postgres | Alerts storage + Realtime subscriptions |
| Storage | Supabase Storage | Video/media uploads |

## Quick Start

### 1. Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/setup.sql` in the SQL Editor
3. Enable Realtime for the `alerts` table (Database → Replication)
4. Copy your project URL and anon key

### 2. Backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Frontend

```powershell
cd frontend
copy .env.example .env
# Edit .env with your Supabase credentials

npm install
python scripts/generate_icons.py   # optional: generate PWA icons
npm run dev
```

Open http://localhost:5173

### 4. Production / PWA Testing

```powershell
cd frontend
npm run build
npm run preview
```

Install VERA from Chrome on Android for share target testing.

## Environment Variables

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `VITE_API_URL` | Backend API URL (default: `http://localhost:8000`) |

## API Contract

### `POST /analyze/video`

**Request:**
```json
{
  "media_url": "https://xxx.supabase.co/storage/v1/object/public/media/file.mp4",
  "media_path": "1234-abc.mp4",
  "filename": "suspicious.mp4"
}
```

**Response:**
```json
{
  "verdict": "fraud | suspicious | legitimate",
  "risk_score": 0.85,
  "confidence": 0.92,
  "evidence": ["Potential facial inconsistency detected (stub)"]
}
```

### `POST /analyze/text`

**Request:**
```json
{
  "text": "Urgent! Verify your account immediately. Click here to wire transfer..."
}
```

**Response:**
```json
{
  "verdict": "fraud",
  "risk_score": 0.75,
  "confidence": 0.88,
  "evidence": ["Urgency language detected", "Suspicious payment method mentioned"]
}
```

## Android Share Target Testing

1. Build and serve over HTTPS: `npm run build && npm run preview`
2. Open in Chrome on Android → Menu → **Install app** / **Add to Home screen**
3. Open Gallery or any app with a screenshot
4. Tap **Share** → select **VERA**
5. VERA opens `/share-target`, runs OCR, analyzes text, inserts alert with `input_ref: "mobile-share"`

> Share target requires HTTPS. Use `vite preview` locally or deploy to Vercel/Netlify.

## Project Structure

```
VERA/
├── frontend/
│   ├── src/
│   │   ├── components/     # AlertCard, AlertFeed, StatsBar, UploadPanel
│   │   ├── hooks/          # useAlerts (fetch + Realtime)
│   │   ├── lib/            # supabaseClient
│   │   ├── pages/          # ShareTarget
│   │   └── App.jsx         # Dashboard + routing
│   ├── public/             # PWA icons, share-target SW
│   └── vite.config.js      # PWA manifest + share_target
├── backend/
│   ├── main.py             # FastAPI app
│   ├── models/             # deepfake_detector, text_classifier stubs
│   └── rules/              # fraud_rules (keyword/regex)
├── supabase/
│   └── setup.sql           # Schema, RLS, Realtime, storage
└── README.md
```

## License

MIT — Hackathon project.
