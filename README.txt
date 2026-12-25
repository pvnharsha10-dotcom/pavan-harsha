KagazSaathi AI — working browser prototype

What works
- Choose English, Telugu, or Hindi.
- Choose a JPG, PNG, or WebP photo up to 8 MB.
- Read printed text with Tesseract.js in the browser.
- Show basic keyword-based guidance and speak it with browser text-to-speech.
- Try the sample bill, school notice, and suspicious-message examples.
- View three original generated photos and privacy-first guidance notes.

Privacy and limits
- The photo is processed in this browser. This website does not upload or save it.
- The OCR engine and language files are downloaded from public CDNs when needed.
- Guidance uses simple local rules. There is no generative AI model, account, or API key.
- OCR and keyword checks can be wrong. This is not a scam detector or document verifier.
- Do not use real identity, medical, bank, tax, password, or OTP documents in this prototype.

Open index.html in Chrome to try it. The OCR needs an internet connection the first time so Chrome can load the Tesseract.js engine and language data.

To publish as a free static site, upload index.html, styles.css, script.js, bill-photo.png, school-notice.png, and message-warning.png to the root of the chosen GitHub repository, then enable GitHub Pages in Settings > Pages. Choose Deploy from a branch, main, and /(root). GitHub will show the public website link there after it finishes publishing.
