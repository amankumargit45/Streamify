import { useEffect, useState, useRef } from "react";
import { translateSpeechText } from "../lib/api";
import { CaptionsIcon, LanguagesIcon, SparklesIcon, MicIcon, MicOffIcon } from "lucide-react";

const SUPPORTED_LANGUAGES = [
  { label: "English", code: "en-US" },
  { label: "Spanish", code: "es-ES" },
  { label: "French", code: "fr-FR" },
  { label: "German", code: "de-DE" },
  { label: "Japanese", code: "ja-JP" },
  { label: "Hindi", code: "hi-IN" },
  { label: "Mandarin Chinese", code: "zh-CN" },
  { label: "Portuguese", code: "pt-BR" },
  { label: "Italian", code: "it-IT" },
  { label: "Korean", code: "ko-KR" },
];

const LiveCaptionsOverlay = ({ call, authUser }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [targetLanguage, setTargetLanguage] = useState(authUser?.learningLanguage || "English");
  const [currentCaption, setCurrentCaption] = useState(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US"; // Default recognition language

    recognition.onresult = async (event) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      const activeText = finalTranscript || interimTranscript;
      if (activeText && activeText.trim().length > 2) {
        handleLocalSpeech(activeText.trim(), Boolean(finalTranscript));
      }
    };

    recognition.onerror = (err) => {
      console.warn("Speech recognition warning/error:", err.error);
      if (err.error === "not-allowed") {
        setIsEnabled(false);
      }
    };

    recognition.onend = () => {
      // Auto-restart recognition if captions remain enabled
      if (isListeningRef.current) {
        try {
          recognition.start();
        } catch (e) {
          // Silent ignore
        }
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    };
  }, []);

  // Listen to incoming call custom events from other participants
  useEffect(() => {
    if (!call) return;

    const unsubscribe = call.on("custom", (event) => {
      if (event.type === "live-caption" && event.custom) {
        const captionData = event.custom;
        setCurrentCaption({
          senderName: captionData.senderName,
          senderPic: captionData.senderPic,
          originalText: captionData.originalText,
          translatedText: captionData.translatedText,
          targetLanguage: captionData.targetLanguage,
          source: captionData.source,
          timestamp: Date.now(),
        });
      }
    });

    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, [call]);

  // Toggle Live Captions ON / OFF
  const toggleCaptions = () => {
    if (!recognitionRef.current) return;

    if (!isEnabled) {
      try {
        isListeningRef.current = true;
        recognitionRef.current.start();
        setIsEnabled(true);
      } catch (err) {
        console.error("Error starting speech recognition:", err);
      }
    } else {
      try {
        isListeningRef.current = false;
        recognitionRef.current.stop();
        setIsEnabled(false);
        setCurrentCaption(null);
      } catch (err) {
        console.error("Error stopping speech recognition:", err);
      }
    }
  };

  // Handle local speech input, translate via Groq API, and broadcast event
  const handleLocalSpeech = async (text, isFinal) => {
    try {
      setIsTranslating(true);

      // Call backend Groq LLM translation API
      const translationRes = await translateSpeechText({
        text,
        targetLanguage,
      });

      const captionPayload = {
        senderName: authUser?.fullName || "You",
        senderPic: authUser?.profilePic,
        originalText: text,
        translatedText: translationRes.translatedText || text,
        targetLanguage,
        source: translationRes.source || "groq",
        timestamp: Date.now(),
      };

      setCurrentCaption(captionPayload);

      // Broadcast caption to call participants via Stream Video Call custom event
      if (call && isFinal) {
        call.sendCustomEvent({
          type: "live-caption",
          custom: captionPayload,
        });
      }
    } catch (err) {
      console.error("Caption translation error:", err);
    } finally {
      setIsTranslating(false);
    }
  };

  // Auto-hide caption after 7 seconds of silence
  useEffect(() => {
    if (!currentCaption) return;

    const timer = setTimeout(() => {
      setCurrentCaption(null);
    }, 7000);

    return () => clearTimeout(timer);
  }, [currentCaption]);

  return (
    <div className="absolute inset-x-0 bottom-24 flex flex-col items-center justify-end z-40 pointer-events-none px-4">
      {/* CAPTION OVERLAY DISPLAY */}
      {isEnabled && currentCaption && (
        <div className="pointer-events-auto bg-base-300/90 backdrop-blur-md border border-primary/30 text-base-content px-5 py-3.5 rounded-2xl shadow-2xl max-w-xl w-full transition-all animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex items-center justify-between gap-3 mb-1.5 border-b border-base-content/10 pb-1.5">
            <div className="flex items-center gap-2">
              {currentCaption.senderPic ? (
                <img
                  src={currentCaption.senderPic}
                  alt={currentCaption.senderName}
                  className="size-5 rounded-full object-cover"
                />
              ) : (
                <div className="size-5 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                  {currentCaption.senderName?.[0]}
                </div>
              )}
              <span className="font-semibold text-xs text-primary">
                {currentCaption.senderName}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="badge badge-primary badge-xs text-[10px] gap-1 py-1 px-2">
                <SparklesIcon className="size-2.5" />
                Groq AI ({currentCaption.targetLanguage})
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-base-content/70 italic">
              "{currentCaption.originalText}"
            </p>
            <p className="text-sm font-semibold text-base-content leading-snug">
              {currentCaption.translatedText}
            </p>
          </div>
        </div>
      )}

      {/* CAPTION CONTROL BAR */}
      <div className="pointer-events-auto mt-3 flex items-center gap-2 bg-base-200/90 backdrop-blur-md border border-base-300 px-3.5 py-1.5 rounded-full shadow-lg">
        <button
          onClick={toggleCaptions}
          disabled={!speechSupported}
          className={`btn btn-xs rounded-full gap-1.5 normal-case font-medium ${
            isEnabled ? "btn-primary" : "btn-ghost"
          }`}
          title={speechSupported ? "Toggle Live AI Captions" : "Browser does not support Speech Recognition"}
        >
          <CaptionsIcon className="size-3.5" />
          <span>{isEnabled ? "Captions ON" : "Live Captions"}</span>
          {isEnabled && <span className="size-2 rounded-full bg-success animate-pulse" />}
        </button>

        {isEnabled && (
          <div className="flex items-center gap-1 pl-2 border-l border-base-content/20">
            <LanguagesIcon className="size-3.5 opacity-60 ml-1" />
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              className="select select-ghost select-xs text-xs focus:outline-none pr-6"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.label} value={lang.label} className="bg-base-200 text-base-content">
                  Translate to {lang.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveCaptionsOverlay;
