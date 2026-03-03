import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./VoiceAssistant.css";

const SUPPORTED_LANGUAGES = [
  { code: "en-IN", label: "English (India)" },
  { code: "hi-IN", label: "Hindi" },
  { code: "kn-IN", label: "Kannada" },
  { code: "ta-IN", label: "Tamil" },
  { code: "te-IN", label: "Telugu" },
];

const STORAGE_KEY = "bakehub_voice_language";

// Multi-language translations for status & hints
const TRANSLATIONS = {
  "en-IN": {
    listening: "Listening...",
    tapToSpeak: "Tap to speak",
    home: "Opening Home page",
    cart: "Opening Cart",
    login: "Opening Login",
    profile: "Opening Profile",
    contact: "Opening Contact",
    about: "Opening About",
    delivery: "Opening Delivery Address page",
    payment: "Opening Payment page",
    summary: "Opening Order Summary page",
    confirmed: "Opening Order Confirmed page",
    shipping: "Opening Shipping page",
    unmatched: "I heard you, but didn't match a page.",
    hint:
      'Try commands like: "Go to home", "Open cart", "Open login", "Open delivery address", "Open payment page", "Open order summary", "Open order confirmed", "Open shipping"',
  },
  "hi-IN": {
    listening: "सुन रहे हैं...",
    tapToSpeak: "बोलने के लिए टैप करें",
    home: "मुख्य पृष्ठ खोलें",
    cart: "कार्ट खोलें",
    login: "लॉगिन पृष्ठ खोलें",
    profile: "प्रोफ़ाइल खोलें",
    contact: "संपर्क पृष्ठ खोलें",
    about: "अबाउट पेज खोलें",
    delivery: "डिलीवरी पता पृष्ठ खोलें",
    payment: "भुगतान पृष्ठ खोलें",
    summary: "ऑर्डर सारांश पृष्ठ खोलें",
    confirmed: "ऑर्डर पुष्टि पृष्ठ खोलें",
    shipping: "शिपिंग पृष्ठ खोलें",
    unmatched: "मैंने सुना, लेकिन कोई पृष्ठ नहीं मिला।",
    hint:
      'कमांड आज़माएँ: "मुख्य पृष्ठ खोलें", "कार्ट खोलें", "लॉगिन खोलें", "डिलीवरी पता खोलें", "भुगतान खोलें", "ऑर्डर सारांश खोलें", "ऑर्डर पुष्टि", "शिपिंग"',
  },
  "kn-IN": {
    listening: "ಕೇಳುತ್ತಿರುವುದು...",
    tapToSpeak: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    home: "ಮುಖಪುಟ ತೆರೆಯುವುದು",
    cart: "ಕಾರ್ಟ್ ತೆರೆಯುವುದು",
    login: "ಲಾಗಿನ್ ತೆರೆಯುವುದು",
    profile: "ಪ್ರೊಫೈಲ್ ತೆರೆಯುವುದು",
    contact: "ಸಂಪರ್ಕ ತೆರೆಯುವುದು",
    about: "ಬಗ್ಗೆ ತೆರೆಯುವುದು",
    delivery: "ಡೆಲಿವರಿ ವಿಳಾಸ ತೆರೆಯುವುದು",
    payment: "ಪಾವತಿ ಪುಟ ತೆರೆಯುವುದು",
    summary: "ಆರ್ಡರ್ ಸಾರಾಂಶ ಪುಟ ತೆರೆಯುವುದು",
    confirmed: "ಆರ್ಡರ್ ದೃಢೀಕರಣ ಪುಟ ತೆರೆಯುವುದು",
    shipping: "ಶಿಪ್ಪಿಂಗ್ ಪುಟ ತೆರೆಯುವುದು",
    unmatched: "ನಾನು ಕೇಳಿದೆ, ಆದರೆ ಪುಟವನ್ನು ಹೊಂದಿಸಲಾಗಲಿಲ್ಲ.",
    hint:
      'ಕಮಾಂಡ್ ಪ್ರಯತ್ನಿಸಿ: "ಮುಖಪುಟ ತೆರೆಯು", "ಕಾರ್ಟ್ ತೆರೆಯು", "ಲಾಗಿನ್ ತೆರೆಯು", "ಡೆಲಿವರಿ ವಿಳಾಸ ತೆರೆಯು", "ಪಾವತಿ ತೆರೆಯು", "ಆರ್ಡರ್ ಸಾರಾಂಶ ತೆರೆಯು", "ಆರ್ಡರ್ ದೃಢೀಕರಣ", "ಶಿಪ್ಪಿಂಗ್"',
  },
  "ta-IN": {
    listening: "கேட்கப்படுகிறது...",
    tapToSpeak: "பேச தடுக்கும்",
    home: "முகப்புப் பக்கம் திறக்கவும்",
    cart: "கார்ட் திறக்கவும்",
    login: "உள்நுழைவு பக்கம் திறக்கவும்",
    profile: "புரோஃபைல் திறக்கவும்",
    contact: "தொடர்பு பக்கம் திறக்கவும்",
    about: "பற்றி பக்கம் திறக்கவும்",
    delivery: "விநியோக முகவரி பக்கம் திறக்கவும்",
    payment: "பணம் பக்கம் திறக்கவும்",
    summary: "ஆர்டர் சுருக்கம் பக்கம் திறக்கவும்",
    confirmed: "ஆர்டர் உறுதிப்படுத்தல் பக்கம் திறக்கவும்",
    shipping: "கப்பல் பக்கம் திறக்கவும்",
    unmatched: "நான் கேட்டேன், ஆனால் பக்கம் பொருந்தவில்லை.",
    hint:
      'கமாண்டுகளை முயற்சிக்கவும்: "முகப்பு திறக்கவும்", "கார்ட் திறக்கவும்", "உள்நுழைவு திறக்கவும்", "விநியோக முகவரி திறக்கவும்", "பணம் திறக்கவும்", "ஆர்டர் சுருக்கம் திறக்கவும்", "ஆர்டர் உறுதி", "கப்பல்"',
  },
  "te-IN": {
    listening: "వినడం జరుగుతోంది...",
    tapToSpeak: "మాట్లాడటానికి తాకండి",
    home: "హోమ్ పేజీ తెరవండి",
    cart: "కార్ట్ తెరవండి",
    login: "లాగిన్ పేజీ తెరవండి",
    profile: "ప్రొఫైల్ తెరవండి",
    contact: "కాంటాక్ట్ పేజీ తెరవండి",
    about: "గురించి పేజీ తెరవండి",
    delivery: "డెలివరీ చిరునామా పేజీ తెరవండి",
    payment: "పేమెంట్ పేజీ తెరవండి",
    summary: "ఆర్డర్ సారాంశం పేజీ తెరవండి",
    confirmed: "ఆర్డర్ కన్ఫర్మ్ పేజీ తెరవండి",
    shipping: "షిప్పింగ్ పేజీ తెరవండి",
    unmatched: "నేను విన్నాను, కానీ పేజీ కనుగొనబడలేదు.",
    hint:
      'కమాండ్స్ ప్రయత్నించండి: "హోమ్ తెరవండి", "కార్ట్ తెరవండి", "లాగిన్ తెరవండి", "డెలివరీ చిరునామా తెరవండి", "పేమెంట్ తెరవండి", "ఆర్డర్ సారాంశం తెరవండి", "ఆర్డర్ కన్ఫర్మ్", "షిప్పింగ్"',
  },
};

const VoiceAssistant = () => {
  const navigate = useNavigate();

  const [language, setLanguage] = useState(() => {
    if (typeof window === "undefined") return SUPPORTED_LANGUAGES[0].code;
    return localStorage.getItem(STORAGE_KEY) || SUPPORTED_LANGUAGES[0].code;
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState(
    TRANSLATIONS[language]?.tapToSpeak || "Tap to speak"
  );

  const saveLanguage = (value) => {
    setLanguage(value);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, value);
    }
    setStatus(TRANSLATIONS[value]?.tapToSpeak || "Tap to speak");
  };

  const getRecognition = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    return SpeechRecognition ? new SpeechRecognition() : null;
  };

  const handleVoiceCommand = useCallback(
    (text) => {
      const lower = text.toLowerCase();
      const t = TRANSLATIONS[language];

      if (lower.includes("home") || lower.includes("main")) {
        navigate("/");
        setStatus(t.home);
        return;
      }

      if (lower.includes("cart") || lower.includes("basket")) {
        navigate("/cart");
        setStatus(t.cart);
        return;
      }

      if (lower.includes("login") || lower.includes("sign in")) {
        navigate("/login");
        setStatus(t.login);
        return;
      }

      if (lower.includes("profile") || lower.includes("account")) {
        navigate("/profile");
        setStatus(t.profile);
        return;
      }

      if (lower.includes("contact")) {
        navigate("/contact");
        setStatus(t.contact);
        return;
      }

      if (lower.includes("about")) {
        navigate("/about");
        setStatus(t.about);
        return;
      }

      if (
        lower.includes("delivery") ||
        lower.includes("address") ||
        lower.includes("shipping address")
      ) {
        navigate("/checkout/delivery");
        setStatus(t.delivery);
        return;
      }

      if (lower.includes("payment") || lower.includes("pay")) {
        navigate("/checkout/payment");
        setStatus(t.payment);
        return;
      }

      if (
        lower.includes("order summary") ||
        lower.includes("summary") ||
        lower.includes("review order")
      ) {
        navigate("/checkout/summary");
        setStatus(t.summary);
        return;
      }

      if (lower.includes("order confirmed") || lower.includes("confirmation")) {
        navigate("/checkout/confirmed");
        setStatus(t.confirmed);
        return;
      }

      if (lower.includes("shipping") || lower.includes("tracking")) {
        navigate("/checkout/shipping");
        setStatus(t.shipping);
        return;
      }

      setStatus(t.unmatched);
    },
    [navigate, language]
  );

  const startListening = () => {
    if (isListening) return;

    const recognition = getRecognition();

    if (!recognition) {
      alert("Voice recognition is not supported in this browser.");
      return;
    }

    recognition.lang = language;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setStatus(TRANSLATIONS[language]?.listening || "Listening...");
      setTranscript("");
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      setStatus("Error: " + (event.error || "please try again"));
    };

    recognition.onend = () => {
      setIsListening(false);
      if (!transcript) {
        setStatus(TRANSLATIONS[language]?.tapToSpeak || "Tap to speak");
      }
    };

    recognition.onresult = (event) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      handleVoiceCommand(result);
    };

    try {
      recognition.start();
    } catch (e) {
      console.error("Recognition start error", e);
    }
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && stored !== language) {
      setLanguage(stored);
      setStatus(TRANSLATIONS[stored]?.tapToSpeak || "Tap to speak");
    }
  }, [language]);

  return (
    <div className="voice-assistant">
      <button
        className="voice-assistant-button"
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="voice-assistant-mic">🎤</span>
      </button>

      {isOpen && (
        <div className="voice-assistant-panel">
          <div className="voice-assistant-header">
            <span className="voice-assistant-title">Voice Assistant</span>
            <button
              type="button"
              className="voice-assistant-close"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="voice-assistant-body">
            <label className="voice-assistant-label">
              Language
              <select
                value={language}
                onChange={(e) => saveLanguage(e.target.value)}
                className="voice-assistant-select"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className={`voice-assistant-mic-button ${
                isListening ? "listening" : ""
              }`}
              onClick={startListening}
            >
              🎤{" "}
              {isListening
                ? TRANSLATIONS[language]?.listening
                : TRANSLATIONS[language]?.tapToSpeak}
            </button>

            <div className="voice-assistant-status">
              <small>{status}</small>
            </div>

            {transcript && (
              <div className="voice-assistant-transcript">
                <strong>Heard:</strong> {transcript}
              </div>
            )}

            <div className="voice-assistant-hint">
              <small>{TRANSLATIONS[language]?.hint}</small>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceAssistant;
