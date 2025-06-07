/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import { Mic } from "@/app/components/globals/svg/mic";

export function VoiceRecorder({ setRecording }: { setRecording: Dispatch<SetStateAction<boolean>> }) {
  const [isActive, setIsActive] = useState(false);
  const isActiveRef = useRef(false);
  const recording = useRef(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const silenceTimer = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playAudio = (blob: Blob) => {
    if (!isActiveRef.current) return;
    stopAudio();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audioRef.current = audio;
    audio.play();
    audio.onended = () => {
      audioRef.current = null;
    };
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  };

  const stopConversation = () => {
    setIsActive(false);
    setRecording(false);
    isActiveRef.current = false;

    if (mediaRecorder.current && recording.current) {
      mediaRecorder.current.stop();
      recording.current = false;
    }

    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;

    audioContextRef.current?.close();
    audioContextRef.current = null;

    stopAudio();
  };

  async function ensureMicrophone(): Promise<MediaStream | null> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const hasMic = devices.some((device) => device.kind === "audioinput");
        if (!hasMic) {
          alert("No microphone detected. Please connect one to use voice chat.");
          return null;
        }
      } catch (err) {
        console.warn("Could not verify mic devices. Proceeding anyway.", err);
      }
      return stream;
    } catch (err: any) {
      console.error("Microphone access failed:", err);
      if (err.name === "NotAllowedError") {
        alert("Microphone access was denied. Please allow access in your browser settings.");
      } else if (err.name === "NotFoundError") {
        alert("No microphone found. Please connect one and try again.");
      } else {
        alert("Failed to access microphone: " + err.message);
      }
      return null;
    }
  }

  async function startConversation(audioContext: AudioContext, stream: MediaStream): Promise<void> {
    setIsActive(true);
    setRecording(true);
    isActiveRef.current = true;

    audioContextRef.current = audioContext;
    streamRef.current = stream;

    const source = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    source.connect(analyser);
    analyser.fftSize = 512;
    const dataArray = new Uint8Array(analyser.fftSize);

    mediaRecorder.current = new MediaRecorder(stream, {
      mimeType: "audio/webm",
    });

    mediaRecorder.current.onstart = () => console.log("MediaRecorder started");
    mediaRecorder.current.onerror = (e) => console.error("MediaRecorder error", e);
    mediaRecorder.current.ondataavailable = (e) => {
      if (e.data.size > 0) {
        chunks.current.push(e.data);
      }
    };

    mediaRecorder.current.onstop = async () => {
      const audioBlob = new Blob(chunks.current, { type: "audio/webm" });
      chunks.current = [];

      if (audioBlob.size === 0) {
        console.warn("Empty recording");
        return;
      }

      const formData = new FormData();
      formData.append("file", new File([audioBlob], "voice.webm", { type: "audio/webm" }));

      const res = await fetch("/api/voice-chat", {
        method: "POST",
        body: formData,
      });

      const audioRes = await res.blob();
      playAudio(audioRes);
    };

    const detectSpeech = () => {
      analyser.getByteTimeDomainData(dataArray);
      const max = Math.max(...dataArray);
      const volume = Math.abs(max - 128);
      const speakingThreshold = 20;

      if (volume > speakingThreshold) {
        stopAudio();

        if (!recording.current) {
          mediaRecorder.current?.start();
          recording.current = true;
        }

        if (silenceTimer.current) clearTimeout(silenceTimer.current);
        silenceTimer.current = setTimeout(() => {
          if (recording.current) {
            mediaRecorder.current?.stop();
            recording.current = false;
          }
        }, 600);
      }

      if (isActiveRef.current) requestAnimationFrame(detectSpeech);
    };

    detectSpeech();
  }

  const onMicClick = async () => {
    if (isActive) {
      stopConversation();
      return;
    }

    const audioContext = new AudioContext();
    const stream = await ensureMicrophone();
    if (!stream) return;

    await startConversation(audioContext, stream);
  };

  return (
    <div>
      <button onClick={onMicClick}>
        <Mic />
      </button>
    </div>
  );
}