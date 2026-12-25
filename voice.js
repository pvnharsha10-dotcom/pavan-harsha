function speakText(value, statusElement) {
  if (!("speechSynthesis" in window)) {
    if (statusElement) statusElement.textContent = text[language].noSpeech;
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(value);
  const locale = language === "te" ? "te-IN" : language === "hi" ? "hi-IN" : "en-IN";
  const prefix = locale.slice(0, 2).toLowerCase();
  utterance.lang = locale;
  utterance.rate = 0.93;
  const voices = window.speechSynthesis.getVoices();
  const matchingVoice = voices.find(voice => voice.lang.toLowerCase().startsWith(prefix));
  if (matchingVoice) utterance.voice = matchingVoice;
  else if (voices.length && statusElement) statusElement.textContent = text[language].voiceMissingLanguage;
  utterance.onend = () => { if (statusElement && statusElement.textContent === text[language].voiceMissingLanguage) return; if (statusElement) statusElement.textContent = ""; };
  utterance.onerror = () => { if (statusElement) statusElement.textContent = text[language].noSpeech; };
  window.speechSynthesis.speak(utterance);
  return true;
}

async function askGemini(payload) {
  const response = await fetch("/api/chat", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(payload)
  });
  let data = {};
  try { data = await response.json(); } catch (error) { /* show a translated generic error */ }
  if (!response.ok) {
    const failure = new Error(data.message || "Gemini request failed");
    failure.code = data.code || "request_failed";
    throw failure;
  }
  if (typeof data.answer !== "string" || !data.answer.trim()) throw new Error("Empty reply");
  return data.answer.trim();
}

function addChatMessage(role, message) {
  const item = document.createElement("article");
  item.className = `chat-message ${role === "user" ? "user" : "assistant"}`;
  const label = document.createElement("span");
  label.className = "chat-speaker";
  label.textContent = role === "user" ? text[language].voiceYou : text[language].voiceAssistant;
  const body = document.createElement("p");
  body.textContent = message;
  item.append(label, body);
  const log = document.getElementById("chatLog");
  log.append(item);
  log.scrollTop = log.scrollHeight;
}

document.getElementById("chatForm").addEventListener("submit", async event => {
  event.preventDefault();
  const input = document.getElementById("chatInput");
  const status = document.getElementById("chatStatus");
  const send = document.getElementById("sendButton");
  const question = input.value.trim();
  if (!question) { status.textContent = text[language].voiceEmpty; return; }
  if (activeRecognition) { try { activeRecognition.stop(); } catch (error) {} }
  const previous = chatHistory.slice(-8);
  chatHistory.push({role:"user",content:question});
  addChatMessage("user", question);
  input.value = "";
  send.disabled = true;
  status.textContent = text[language].voiceThinking;
  const includeDocument = document.getElementById("includeDocument").checked && lastRecognizedText;
  try {
    const answer = await askGemini({
      mode:"chat",language,message:question,
      documentText:includeDocument ? lastRecognizedText : "",
      history:previous
    });
    chatHistory.push({role:"assistant",content:answer});
    addChatMessage("assistant", answer);
    status.textContent = "";
    if (document.getElementById("autoSpeak").checked) speakText(answer, status);
  } catch (error) {
    chatHistory.pop();
    status.textContent = error.code === "not_configured" ? text[language].voiceNotReady : text[language].voiceError;
  } finally {
    send.disabled = false;
  }
});

document.getElementById("scamForm").addEventListener("submit", async event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const input = document.getElementById("scamInput");
  const status = document.getElementById("scamStatus");
  const resultBox = document.getElementById("scamResult");
  const send = document.getElementById("scamSend");
  const message = input.value.trim();
  if (!message) return;
  send.disabled = true;
  status.textContent = text[language].scamCheckWait;
  resultBox.hidden = true;
  try {
    const answer = await askGemini({mode:"scam",language,message,history:[]});
    resultBox.textContent = answer;
    resultBox.hidden = false;
    status.textContent = "";
    document.getElementById("scamConsent").checked = false;
    if (document.getElementById("autoSpeak").checked) speakText(answer, status);
  } catch (error) {
    status.textContent = error.code === "not_configured" ? text[language].scamCheckSetup : text[language].scamCheckError;
  } finally {
    send.disabled = false;
  }
});

document.getElementById("micButton").addEventListener("click", () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const button = document.getElementById("micButton");
  const status = document.getElementById("chatStatus");
  if (activeRecognition) {
    try { activeRecognition.stop(); } catch (error) {}
    return;
  }
  if (!SpeechRecognition) { status.textContent = text[language].voiceMicUnsupported; return; }
  const recognition = new SpeechRecognition();
  recognition.lang = language === "te" ? "te-IN" : language === "hi" ? "hi-IN" : "en-IN";
  recognition.continuous = false;
  recognition.interimResults = true;
  let finalText = "";
  recognition.onstart = () => {
    activeRecognition = recognition;
    button.setAttribute("aria-pressed","true");
    button.querySelector("span[data-i18n]").textContent = text[language].voiceStopMic;
    status.textContent = text[language].voiceListening;
  };
  recognition.onresult = event => {
    let interim = "";
    for (let index=event.resultIndex; index<event.results.length; index++) {
      const fragment = event.results[index][0].transcript;
      if (event.results[index].isFinal) finalText += fragment;
      else interim += fragment;
    }
    document.getElementById("chatInput").value = `${finalText}${interim ? ` ${interim}` : ""}`.trim().slice(0,1200);
  };
  recognition.onerror = event => {
    status.textContent = event.error === "not-allowed" || event.error === "service-not-allowed"
      ? text[language].voiceMicPermission
      : text[language].voiceError;
  };
  recognition.onend = () => {
    activeRecognition = null;
    button.setAttribute("aria-pressed","false");
    button.querySelector("span[data-i18n]").textContent = text[language].voiceMic;
    if (finalText.trim()) status.textContent = "";
  };
  try { recognition.start(); }
  catch (error) { activeRecognition = null; status.textContent = text[language].voiceMicPermission; }
});
