"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { NexaLanguage } from "@/types/nexa";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike extends Event {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface UseNexaVoiceOptions {
  onTranscript: (text: string) => void;
  language: NexaLanguage;
}

const VOICE_LOCALES: Record<NexaLanguage, string> = {
  en: "en-NG",
  yo: "yo-NG",
  ha: "ha-NG",
};

export function useNexaVoice({ onTranscript, language }: UseNexaVoiceOptions) {
  const voiceLocale = VOICE_LOCALES[language];
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [audioLevel, setAudioLevel] = useState(0);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const recognitionSupported = useSyncExternalStore(
    () => () => {},
    () => {
      const w = window as unknown as {
        SpeechRecognition?: SpeechRecognitionConstructor;
        webkitSpeechRecognition?: SpeechRecognitionConstructor;
      };
      return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
    },
    () => false
  );

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const waveFrameRef = useRef<number | null>(null);
  const onTranscriptRef = useRef(onTranscript);
  const finalTranscriptRef = useRef("");

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  const stopWaveEnvelope = useCallback(() => {
    if (waveFrameRef.current !== null) {
      cancelAnimationFrame(waveFrameRef.current);
      waveFrameRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  const startWaveEnvelope = useCallback((baseSpeed = 0.015) => {
    stopWaveEnvelope();
    let tick = 0;
    const step = () => {
      tick += 1;
      // Smooth multi-sine speech cadence so NEXA's glowing mouth moves organically
      const wave =
        0.45 +
        0.28 * Math.sin(tick * baseSpeed * 12) +
        0.18 * Math.sin(tick * baseSpeed * 29) +
        0.09 * Math.cos(tick * baseSpeed * 43);
      setAudioLevel(Math.max(0.12, Math.min(1, wave)));
      waveFrameRef.current = requestAnimationFrame(step);
    };
    waveFrameRef.current = requestAnimationFrame(step);
  }, [stopWaveEnvelope]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    stopWaveEnvelope();
  }, [stopWaveEnvelope]);

  const speak = useCallback(
    (text: string, options?: { rate?: number; pitch?: number; onEnd?: () => void }) => {
      if (isMuted || typeof window === "undefined" || !("speechSynthesis" in window)) {
        options?.onEnd?.();
        return;
      }

      const synthesis = window.speechSynthesis;
      synthesis.cancel();

      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        setIsSpeaking(false);
        stopWaveEnvelope();
        options?.onEnd?.();
      };

      const speakWhenReady = () => {
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = synthesis.getVoices();
        const prefix = language.toLowerCase();
        const preferredVoice =
          voices.find((v) => v.lang.toLowerCase() === voiceLocale.toLowerCase()) ??
          voices.find((v) => v.lang.toLowerCase().startsWith(`${prefix}-`)) ??
          voices.find((v) => v.lang.toLowerCase() === prefix) ??
          voices.find((v) => v.default) ??
          voices[0];

        utterance.voice = preferredVoice ?? null;
        utterance.lang = preferredVoice?.lang || voiceLocale || "en-US";
        utterance.rate = options?.rate ?? 1.02;
        utterance.pitch = options?.pitch ?? 1.08;

        utterance.onstart = () => {
          setIsSpeaking(true);
          startWaveEnvelope();
        };
        utterance.onend = finish;
        utterance.onerror = (event) => {
          console.error("NEXA speech synthesis:", event.error);
          finish();
        };

        synthesis.resume();
        synthesis.speak(utterance);
      };

      if (synthesis.getVoices().length) {
        speakWhenReady();
      } else {
        let settled = false;
        const ready = () => {
          if (settled) return;
          settled = true;
          synthesis.removeEventListener("voiceschanged", ready);
          speakWhenReady();
        };
        synthesis.addEventListener("voiceschanged", ready);
        window.setTimeout(ready, 1200);
      }
    },
    [isMuted, language, voiceLocale, startWaveEnvelope, stopWaveEnvelope]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
    stopWaveEnvelope();
  }, [stopWaveEnvelope]);

  const startListening = useCallback(() => {
    if (typeof window === "undefined") return;
    setVoiceError(null);
    stopSpeaking();

    const w = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceError("Voice mic requires Chrome/Edge/Safari. You can still type below!");
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = voiceLocale;
      finalTranscriptRef.current = "";

      recognition.onresult = (event) => {
        let interim = "";
        let finalized = "";
        for (let i = 0; i < event.results.length; i += 1) {
          const res = event.results[i];
          if (res.isFinal) {
            finalized += `${res[0].transcript} `;
          } else {
            interim += res[0].transcript;
          }
        }
        if (finalized.trim()) {
          finalTranscriptRef.current = finalized.trim();
        }
        setInterimTranscript(interim || finalized);
      };

      recognition.onerror = (event) => {
        if (event.error === "not-allowed") {
          setVoiceError("Microphone access was blocked. Allow mic permission or type below.");
        } else if (event.error !== "aborted" && event.error !== "no-speech") {
          setVoiceError(`Voice hiccup (${event.error}). Try again or type below.`);
        }
        setIsListening(false);
        stopWaveEnvelope();
      };

      recognition.onend = () => {
        setIsListening(false);
        stopWaveEnvelope();
        const finalText = finalTranscriptRef.current.trim();
        setInterimTranscript("");
        finalTranscriptRef.current = "";
        if (finalText) {
          onTranscriptRef.current(finalText);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
      startWaveEnvelope(0.01);
    } catch {
      setVoiceError("Could not start microphone. Try typing below.");
      setIsListening(false);
      stopWaveEnvelope();
    }
  }, [startWaveEnvelope, stopSpeaking, stopWaveEnvelope, voiceLocale]);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      stopWaveEnvelope();
    };
  }, [stopWaveEnvelope]);

  return {
    isListening,
    isSpeaking,
    isMuted,
    setIsMuted,
    interimTranscript,
    audioLevel,
    voiceError,
    setVoiceError,
    recognitionSupported,
    startListening,
    stopListening,
    toggleListening,
    speak,
    stopSpeaking,
  };
}
