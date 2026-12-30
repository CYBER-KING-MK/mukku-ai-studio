# MUKKU AI STUDIO

Responsive AI creative workspace with Vercel serverless API routes.

## Features
- AI Chat using OpenAI Responses API (`/api/chat`)
- AI Image generation using OpenAI Images API (`/api/image`)
- Local photo preview, brightness/contrast adjustment and PNG download
- Video and Audio prompt workspaces (provider integration not included)
- Prompt builder
- Responsive PWA-ready interface

## Deploy to Vercel
1. Push the contents of this repository to GitHub.
2. In Vercel choose **Add New → Project**, import `CYBER-KING-MK/mukku-ai-studio`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. In Project Settings → Environment Variables add:
   - `OPENAI_API_KEY` = your secret key
   - `OPENAI_CHAT_MODEL` = `gpt-4.1-mini` (optional)
   - `OPENAI_IMAGE_MODEL` = `gpt-image-1` (optional)
5. Redeploy after adding variables.

## Local development
Requires Node.js 20+.
```bash
npm install
cp .env.example .env.local
# Put your key in .env.local; do not commit this file.
npm run dev
```
For local API routes, deploy to Vercel or use Vercel CLI (`vercel dev`).

## Important
- Never place API keys in frontend JavaScript, HTML, screenshots, or GitHub.
- AI provider usage is billed separately from hosting and may not be free.
- Vercel Hobby has plan limits and is intended for personal, non-commercial use. Check current plan terms before public/commercial launch.
- AI Video and Audio generation are interface workspaces only until a separate provider is connected.
- Add rate limiting, abuse prevention, authentication and usage controls before opening a public endpoint to everyone.
