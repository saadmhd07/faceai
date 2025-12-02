const talkBtn = document.getElementById("talkBtn");
const transcriptDiv = document.getElementById("transcript");
const replyDiv = document.getElementById("reply");
const statusText = document.getElementById("statusText");

const BACKEND_URL = "http://localhost:8000/api/chat";

// --- TTS ---
function speak(text, onStart, onEnd) {
  if (!("speechSynthesis" in window)) return;

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";

  utter.onstart = onStart;
  utter.onend = onEnd;

  speechSynthesis.speak(utter);
}

// --- STT ---
function startListening() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech recognition not supported.");
    return;
  }

  const rec = new SpeechRecognition();
  rec.lang = "en-US";
  rec.interimResults = false;

  rec.onstart = () => {
    talkBtn.textContent = "Listening...";
    talkBtn.disabled = true;
    statusText.textContent = "I'm listening 🎧";
  };

  rec.onerror = () => {
    talkBtn.textContent = "🎤 Talk";
    talkBtn.disabled = false;
    statusText.textContent = "Speech recognition error";
  };

  rec.onend = () => {
    talkBtn.textContent = "🎤 Talk";
    talkBtn.disabled = false;
  };

  rec.onresult = async (event) => {
    const text = event.results[0][0].transcript;
    transcriptDiv.textContent = text;
    statusText.textContent = "Thinking 🤔";

    try {
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: [] }),
      });

      const data = await res.json();

      replyDiv.textContent = data.reply;
      Avatar.setEmotion(data.emotion);

      speak(
        data.reply,
        () => {
          Avatar.setTalking(true);
          statusText.textContent = "I'm answering 🗣️";
        },
        () => {
          Avatar.setTalking(false);
          statusText.textContent = "Click 'Talk' to continue";
        }
      );
    } catch {
      replyDiv.textContent = "Backend error";
      statusText.textContent = "Backend error ❌";
      Avatar.setTalking(false);
    }
  };

  rec.start();
}

talkBtn.addEventListener("click", startListening);
