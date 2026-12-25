# KagazSaathi AI

**Show the photo. Understand by voice.**  
Telugu: **ఫోటో చూపించండి, వాయిస్లో అర్థం చేసుకోండి.**

KagazSaathi AI is a browser project that helps people read everyday papers and get simple guidance in Telugu, Hindi, or English.

> **Current online version:** [Open KagazSaathi AI](https://pvnharsha10-dotcom.github.io/pavan-harsha/). The published GitHub Pages site is the OCR MVP. A newer source build adds Gemini chat, voice input and output, a sample bill OCR flow, and message checks; its AI connection needs to be deployed on Vercel and configured with a server-side Gemini key before it works online.

## What the source build includes

- Tesseract.js reads JPG, PNG, and WebP photos in the browser.
- A synthetic bill sample contains clearly marked demo amounts and a due date, and can be read with OCR.
- Local rules provide basic document cues; they can be wrong.
- Gemini chat can answer general questions in the selected language.
- Browser speech recognition can fill the question box, and available browser voices can read replies aloud.
- A pasted-message check can ask Gemini to describe warning signs and safer next steps.
- Extracted photo text is sent to Gemini only when the visitor checks the opt-in box.

The first language set is Telugu, Hindi, and English. Speech recognition and spoken voices depend on the visitor's browser and device. Responses are not official advice or proof that a document or message is genuine.

## Privacy and safety

- The photo itself stays in the browser. OCR text is sent to Google Gemini only after the visitor opts in.
- Typed questions and pasted messages are sent to Google Gemini when submitted. The free tier may use submitted content to improve Google products, so the site warns visitors not to send private details.
- The site does not keep chat history after the page is closed.
- Do not submit identity numbers, passwords, OTPs, full bank or card numbers, medical papers, or tax papers.
- OCR and AI can misread or invent details. Confirm important amounts, deadlines, and decisions with the relevant office or professional.
- Never put the Gemini API key in browser code or commit it to GitHub. Configure it as a Vercel environment variable named `GEMINI_API_KEY`.

## Technology

- HTML, CSS, and JavaScript
- Tesseract.js for in-browser OCR
- Web Speech API for speech input and spoken replies when the browser supports it
- Google Gemini API through a server-side Vercel function in `api/chat.js`
- Vercel for hosting the API and static page

## Deploying the AI version

Import this repository into Vercel. Add `GEMINI_API_KEY` under the Vercel project's Environment Variables, set it for Production, and redeploy. The key must remain private. The optional model setting is `GEMINI_MODEL`; the code defaults to `gemini-3.8-flash`.

## About

Project creator: **Pavan Harsha Sala**  
Built to make everyday information easier to understand through voice, photos, and local languages.
