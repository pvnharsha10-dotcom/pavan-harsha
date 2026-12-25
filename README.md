# KagazSaathi AI

**Show the photo. Understand by voice.**  
Telugu: **ఫోటో చూపించండి, వాయిస్లో అర్థం చేసుకోండి.**

KagazSaathi AI is a planned voice-first, photo-first assistant for understanding everyday documents in simple local languages. A person takes or uploads a photo of a bill, notice, form, hospital slip, or suspicious message, then gets a clear explanation and spoken guidance.

> **Project status:** Planning and MVP design. A working prototype, user-test results, and deployment are not included yet.

## The problem

Important everyday papers can be difficult to understand when they use English or formal language. People may need help figuring out what a notice means, what to do next, or whether a message looks suspicious.

## The idea

KagazSaathi AI is designed around three simple steps:

1. Choose Telugu, Hindi, or English.
2. Take or upload a photo, or check a message for scam warning signs.
3. Hear a plain-language explanation and next steps.

The planned explanation covers:

- What the document appears to be
- What it may mean for the reader
- Clear next steps
- Amounts or deadlines only when clearly visible
- Documents to bring only when the paper says so
- A short script for an office counter
- Any visible safety or scam warning

## MVP plan

- Camera capture and photo upload with image compression
- Telugu, Hindi, and English language selection
- Simple result cards with text-to-speech
- Scam Check for SMS or WhatsApp screenshots
- Three sample papers for a quick demo
- Privacy reminders and a feedback question
- No login, payments, document history, or saved uploads in Version 1

## Safety and privacy by design

- Never guess names, account numbers, amounts, or dates that are unclear.
- Warn users not to upload Aadhaar numbers, OTPs, bank passwords, or full card numbers.
- The planned MVP should process uploads without storing document images.
- Scam results should explain uncertainty and never promise that a message is completely safe.
- Medical, legal, and financial explanations should direct users to confirm decisions with the relevant professional or office.

## Planned technology

- Next.js and Tailwind CSS for a mobile-first interface
- Gemini API for image and language understanding (OpenAI API is an alternative)
- Browser Web Speech API for spoken output
- Vercel for hosting

These are planned choices and may change during implementation.

## Current scope and next steps

The current deliverable is the project concept and MVP plan. The next steps are to build the home screen, add photo upload, connect the document explanation flow, add spoken output, and test with a small group of users. Any user-test numbers will be added only after real testing.

## About

Project concept and product direction: **Pavan Harsha**  
Built to make everyday information easier to understand through voice, photos, and local languages.
