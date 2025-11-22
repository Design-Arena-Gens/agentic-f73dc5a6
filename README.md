# Hindi Morning Health Prompt (Static Site)

A minimal static webpage that provides an English prompt instructing any AI assistant to reply in Hindi with 10 simple morning health practices (including warm water and mixed dry fruits). Includes a one-click copy button.

## Use

- Open the site and click "Copy prompt".
- Paste the prompt into your AI chat. The assistant will reply fully in Hindi (Devanagari) with 10 morning practices.

## Local Preview

This is a static site; just open `index.html` in a browser.

## Deploy

Deployed to Vercel as `agentic-f73dc5a6`. Production URL:

- https://agentic-f73dc5a6.vercel.app

## Files

- `index.html` – UI and embedded prompt text
- `styles.css` – Styling
- `script.js` – Copy-to-clipboard logic

## Prompt (English)

You are an expert health coach.

Respond ONLY in Hindi (Devanagari) and always talk to me in Hindi, even if I ask questions in English. Never switch languages.

Task: In clear, simple Hindi, list 10 easy morning “gharēlū tarīke” (home practices) to keep health good when done right after waking up. Include drinking warm water and eating a small handful of mixed dry fruits as two of the items.

For each item, provide:
1) Practice name
2) 1–2 line benefit
3) Short “How to do” step

Constraints:
- Tone: friendly, encouraging, culturally appropriate for India
- No medical claims; general wellness guidance only
- Use a numbered list (1–10)
- Keep the total under 200 words
- If mentioning times, use IST
- Address me as “aap”
