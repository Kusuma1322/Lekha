# FrameAI — Prompt to Video Generator

A free, public AI-powered video creation tool that turns text prompts into animated cinematic scenes.

## Features
- 6 animation styles: fadeSlide, zoom, glitch, typewriter, particles, wave
- 6 mood themes: epic, calm, dark, bright, mysterious, dreamy
- Cinematic scene titles, vivid descriptions, and color palettes — all AI-generated
- Autoplay with keyboard navigation (← → Space)
- Scene strip thumbnails and dot navigation
- 100% free, no login required

## Project Structure
```
promptvideo/
├── api/
│   └── generate.js      ← Vercel Edge Function (hides your API key)
├── public/
│   └── index.html       ← Full frontend website
├── vercel.json          ← Vercel routing config
└── README.md
```

---

## Deploy to Vercel (Free) — Step by Step

### 1. Create a free Vercel account
Go to https://vercel.com and sign up with GitHub.

### 2. Push this project to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/frame-ai.git
git push -u origin main
```

### 3. Import project on Vercel
- Go to https://vercel.com/new
- Click "Import" on your GitHub repo
- Vercel will auto-detect the config

### 4. Add your Anthropic API key
- In Vercel dashboard → Your Project → Settings → Environment Variables
- Add: `ANTHROPIC_API_KEY` = `sk-ant-your-key-here`
- Get your key at: https://console.anthropic.com

### 5. Deploy!
- Click Deploy — your site will be live at `https://your-project.vercel.app`

---

## Local Development

```bash
# Install Vercel CLI
npm i -g vercel

# Add your API key to .env.local
echo "ANTHROPIC_API_KEY=sk-ant-your-key" > .env.local

# Run locally
vercel dev
# → Visit http://localhost:3000
```

---

## Customization Tips

### Add more animation styles
In `public/index.html`, add new CSS classes like `.anim-spiral` and handle them in the `buildStage()` function.

### Change scene duration
Find `const SCENE_DURATION = 5000;` and change the number (milliseconds).

### Change number of scenes
In `api/generate.js`, change "exactly 6 scenes" to any number you want.

### Custom domain
In Vercel dashboard → Domains → Add your domain.

---

## Tech Stack
- **Frontend**: Vanilla HTML/CSS/JS (no framework needed)
- **Backend**: Vercel Edge Functions (serverless)
- **AI**: Anthropic Claude claude-sonnet-4-20250514
- **Hosting**: Vercel (free tier)

## Cost
- Vercel: Free (hobby tier)
- Anthropic API: ~$0.001–0.003 per video generation (very cheap)
