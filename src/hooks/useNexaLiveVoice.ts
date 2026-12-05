"use client";

import { useCallback, useRef, useState } from "react";
import { GoogleGenAI } from "@google/genai";
import type { NexaLanguage } from "@/types/nexa";

type Options = {
  systemInstruction: string;
  language: NexaLanguage;
};

function floatTo16BitPCM(input: Float32Array): Uint8Array {
  const output = new Int16Array(input.length);

  for (let i = 0; i < input.length; i++) {
    const sample = Math.max(-1, Math.min(1, input[i]));
    output[i] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
  }

  return new Uint8Array(output.buffer);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;

  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(
      ...bytes.subarray(i, Math.min(i + chunkSize, bytes.length)),
    );
  }

  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

export function useNexaLiveVoice({ systemInstruction, language }: Options) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const [audioLevel, setAudioLevel] = useState(0);

  const sessionRef = useRef<Awaited<
    ReturnType<GoogleGenAI["live"]["connect"]>
  > | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const outputContextRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextPlayTimeRef = useRef(0);
  const mutedRef = useRef(false);
  const activeRef = useRef(false);

  const stopPlayback = useCallback(() => {
    nextPlayTimeRef.current = outputContextRef.current?.currentTime ?? 0;
    setIsSpeaking(false);
  }, []);

  const stopListening = useCallback(() => {
    activeRef.current = false;

    try {
      sessionRef.current?.close();
    } catch {}
    sessionRef.current = null;

    processorRef.current?.disconnect();
    sourceRef.current?.disconnect();
    processorRef.current = null;
    sourceRef.current = null;

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    void inputContextRef.current?.close().catch(() => {});
    inputContextRef.current = null;

    stopPlayback();
    const outputContext = outputContextRef.current;
    if (outputContext) {
      void outputContext.close().catch(() => {});
      outputContextRef.current = null;
    }
    setIsListening(false);
    setAudioLevel(0);
  }, [stopPlayback]);

  const startListening = useCallback(async () => {
    if (activeRef.current) return;

    setVoiceError("");
    setIsListening(true);

    try {
      // Create and resume playback audio directly from the microphone-button gesture.
      let outputContext = outputContextRef.current;
      if (!outputContext || outputContext.state === "closed") {
        outputContext = new AudioContext({ sampleRate: 24000 });
        outputContextRef.current = outputContext;
      }
      await outputContext.resume();
      nextPlayTimeRef.current = outputContext.currentTime;

      const response = await fetch("/api/live-token", {
        method: "POST",
      });

      const tokenData = (await response.json()) as {
        token?: string;
        model?: string;
        error?: string;
      };

      if (!response.ok || !tokenData.token || !tokenData.model) {
        throw new Error(tokenData.error || "Couldn't connect to NEXA.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      streamRef.current = stream;

      const ai = new GoogleGenAI({
        apiKey: tokenData.token,
        httpOptions: { apiVersion: "v1alpha" },
      });

      const session = await ai.live.connect({
        model: tokenData.model,
        config: {
          responseModalities: ["AUDIO" as never],
          ...(language === "en"
            ? {
                speechConfig: {
                  languageCode: "en-US",
                  voiceConfig: {
                    prebuiltVoiceConfig: {
                      voiceName: "Aoede",
                    },
                  },
                },
              }
            : {}),
          systemInstruction: `${systemInstruction}

STRICT NEXA VOICE LANGUAGE POLICY:
- The language selected in NEXA's top language selector is the ONLY language you may speak.
- Selected language: ${language === "yo" ? "Yoruba" : language === "ha" ? "Hausa" : "English"}.
- Understand visitors who speak other languages when possible, but never copy their language or switch to it.
- Keep every spoken response, greeting, explanation, and follow-up question in the selected language.
- If you do not understand the visitor, ask them to repeat in the selected language.
- Do not let the visitor's spoken language or any other application text setting override the selected language.`,
          sessionResumption: {},
        },
        callbacks: {
          onmessage: (message) => {
            const content = message.serverContent;

            if (content?.interrupted) {
              stopPlayback();
            }

            const parts = content?.modelTurn?.parts ?? [];

            for (const part of parts) {
              const encoded = part.inlineData?.data;
              if (!encoded) continue;

              const bytes = base64ToBytes(encoded);
              const samples = new Int16Array(
                bytes.buffer,
                bytes.byteOffset,
                Math.floor(bytes.byteLength / 2),
              );

              const audio = new Float32Array(samples.length);

              for (let i = 0; i < samples.length; i++) {
                audio[i] = samples[i] / 32768;
              }

              let context = outputContextRef.current;
              if (!context || context.state === "closed") {
                console.error("NEXA Live: playback audio context is unavailable.");
                setVoiceError("Audio playback is unavailable. Please reconnect.");
                continue;
              }
              if (context.state === "suspended") {
                void context.resume().catch((error) => {
                  console.error("NEXA Live audio resume:", error);
                });
              }

              const buffer = context.createBuffer(
                1,
                audio.length,
                24000,
              );
              buffer.copyToChannel(audio, 0);

              const source = context.createBufferSource();
              source.buffer = buffer;
              source.connect(context.destination);

              const startAt = Math.max(
                context.currentTime,
                nextPlayTimeRef.current,
              );

              source.start(startAt);
              nextPlayTimeRef.current = startAt + buffer.duration;

              setIsSpeaking(true);
              source.onended = () => {
                if (
                  outputContextRef.current === context &&
                  context &&
                  context.currentTime >= nextPlayTimeRef.current - 0.05
                ) {
                  setIsSpeaking(false);
                }
              };
            }
          },
          onerror: (event) => {
            console.error("NEXA Live:", event);
            setVoiceError("Voice connection interrupted. Please reconnect.");
          },
          onclose: () => {
            if (activeRef.current) {
              setVoiceError("Voice connection closed. Please reconnect.");
              stopListening();
            }
          },
        },
      });

      if (!activeRef.current && streamRef.current !== stream) {
        session.close();
        return;
      }

      sessionRef.current = session;
      activeRef.current = true;

      const inputContext = new AudioContext({ sampleRate: 16000 });
      inputContextRef.current = inputContext;

      await inputContext.resume();

      const microphone = inputContext.createMediaStreamSource(stream);
      const processor = inputContext.createScriptProcessor(4096, 1, 1);

      sourceRef.current = microphone;
      processorRef.current = processor;

      processor.onaudioprocess = (event) => {
        if (!activeRef.current || mutedRef.current) return;

        const input = event.inputBuffer.getChannelData(0);
        let peak = 0;

        for (let i = 0; i < input.length; i++) {
          peak = Math.max(peak, Math.abs(input[i]));
        }

        setAudioLevel(peak);

        const pcm = floatTo16BitPCM(input);

        session.sendRealtimeInput({
          audio: {
            data: bytesToBase64(pcm),
            mimeType: "audio/pcm;rate=16000",
          },
        });
      };

      microphone.connect(processor);
      processor.connect(inputContext.destination);

      setIsListening(true);
    } catch (error) {
      console.error("NEXA voice setup:", error);
      setVoiceError(
        error instanceof Error
          ? error.message
          : "Couldn't start voice chat. Check microphone permission.",
      );
      stopListening();
    }
  }, [stopListening, stopPlayback, systemInstruction, language]);

  const toggleListening = useCallback(() => {
    if (activeRef.current) {
      stopListening();
    } else {
      void startListening();
    }
  }, [startListening, stopListening]);

  const setMuted = useCallback((value: boolean) => {
    mutedRef.current = value;
    setIsMuted(value);
  }, []);

  return {
    isListening,
    isSpeaking,
    isMuted,
    setIsMuted: setMuted,
    audioLevel,
    voiceError,
    recognitionSupported:
      typeof navigator !== "undefined" &&
      !!navigator.mediaDevices?.getUserMedia,
    startListening,
    stopListening,
    toggleListening,
    stopSpeaking: stopPlayback,
  };
}
