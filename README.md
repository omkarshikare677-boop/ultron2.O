# ULTRON — Live internet AI (Gemini + Google Search)

Phone var chalto, internet var live shodhto, tumchi API key surakshit rahte.

## Setup (10 minute)

### 1. Navin Gemini API key ghya
1. https://aistudio.google.com/apikey ughada
2. "Create API key" → tumcha project (gen-lang-client-...) nivda
3. "AIza..." ne suru honari key copy kara. **Hi key kunalahi dau naka, chat madhe pan nahi.**

### 2. Vercel var deploy kara
**Sopa marg (GitHub):**
1. Hya folder che sagle files navin GitHub repo madhe upload kara
2. https://vercel.com → "Add New → Project" → te repo nivda → Deploy

**Kinva CLI:** `npm i -g vercel` ani folder madhe `vercel`

### 3. Environment Variables (khup mahatvache)
Vercel → Project → Settings → Environment Variables:
- `GEMINI_API_KEY` = tumchi AIza... key
- `ACCESS_CODE` = tumhi thevlela gupt code (ithe code nasel tar koni pan tumchi key vaprun tumcha quota sampavu shakto)

Tyanantar **Redeploy** kara.

### 4. Phone var
1. Vercel cha link phone chya Chrome madhe ughada, ACCESS_CODE taka
2. Menu (⋮) → "Add to Home screen" → Ultron app sarkha disel
3. Mic 🎤 Chrome madhe chalto

## Files
- `api/chat.js` — Gemini 2.5 Flash + Google Search (live internet), key fakt server var
- `index.html` — UI (chat, tasks, memory, voice)
- `manifest.json`, `sw.js`, `icon.svg` — phone install sathi

## Mahiti
- Google Search grounding la Google chya free tier madhe limit aste; jast vaparlyas billing lagu shakte. Quota aistudio.google.com var pahaa.
- Calls/meetings attend karne, YouTube connect karne he ya version madhe nahi.
