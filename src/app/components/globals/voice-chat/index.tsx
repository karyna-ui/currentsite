"use client";

import { useTracking } from "@/libs/analytics/useTracking";
import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Mic } from "../svg/mic";
import { AudioPlayerProvider, useAudioPlayer } from "./hooks/useAudioPlayer";
import {
  AudioRecorderProvider,
  useAudioRecorder,
} from "./hooks/useAudioRecorder";
import { useRealTime } from "./hooks/useRealTime";

export const VoiceChat = ({
  setRecording,
}: {
  setRecording: Dispatch<SetStateAction<boolean>>;
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState<number | null>(null);
  const { trackEvent } = useTracking();

  const { startSession, addUserAudio, inputAudioBufferClear } = useRealTime({
    onWebSocketOpen: () => console.log("WebSocket connection opened"),
    onWebSocketClose: () => console.log("WebSocket connection closed"),
    onWebSocketError: (event) => {
      console.error("WebSocket error:", event);
    },
    onReceivedError: (message) => console.error("error", message),
    onReceivedResponseAudioDelta: (message) => {
      if (isRecording) playAudio(message.delta);
    },
    onReceivedInputAudioBufferSpeechStarted: () => {
      stopAudioPlayer();
    },
    onReceivedAudioClear: () => {
      stopAudioPlayer();
    },
  });

  const audioPlayer = useAudioPlayer();
  const {
    reset: resetAudioPlayer,
    play: playAudio,
    stop: stopAudioPlayer,
  } = audioPlayer;

  const audioRecorder = useAudioRecorder({ onAudioRecorded: addUserAudio });
  const { start: startAudioRecording, stop: stopAudioRecording } =
    audioRecorder;

  const stopRecording = useCallback(async () => {
    await stopAudioRecording();
    stopAudioPlayer();
    inputAudioBufferClear();

    // Track session duration if we have a start time
    if (sessionStartTime) {
      const duration = Date.now() - sessionStartTime;
      trackEvent("stopVoiceChat", {
        session_id: `session_${sessionStartTime}`,
        audio_duration: duration,
      });
    }

    setIsRecording(false);
    setRecording(false);
    setSessionStartTime(null);
  }, [
    inputAudioBufferClear,
    stopAudioPlayer,
    stopAudioRecording,
    sessionStartTime,
    trackEvent,
  ]);

  const isRecordingRef = useRef(isRecording);
  const stopRecordingRef = useRef(stopRecording);
  useEffect(() => {
    isRecordingRef.current = isRecording;
    stopRecordingRef.current = stopRecording;
  }, [isRecording, stopRecording]);

  const onToggleListening = async () => {
    if (!isRecording) {
      const startTime = Date.now();
      setSessionStartTime(startTime);

      // Track voice chat session start
      trackEvent("startVoiceChat", {
        session_id: `session_${startTime}`,
      });

      startSession();
      try {
        await startAudioRecording();

        // Track successful permission grant
        trackEvent("voiceChatPermission", {
          permission_granted: true,
          session_id: `session_${startTime}`,
        });
      } catch (err) {
        // Track permission denied or other errors
        // @ts-expect-error I cant figure out how to type an error
        if (err.name === "NotAllowedError") {
          trackEvent("voiceChatPermission", {
            permission_granted: false,
            session_id: `session_${startTime}`,
          });
          trackEvent("voiceChatError", {
            error_type: "NotAllowedError",
            error_message: "Microphone permission was denied",
            session_id: `session_${startTime}`,
          });
          alert("Microphone permission was denied.");
          setSessionStartTime(null);
          return;
          // @ts-expect-error I cant figure out how to type an error
        } else if (err.name === "NotFoundError") {
          trackEvent("voiceChatError", {
            error_type: "NotFoundError",
            error_message: "No microphone device found",
            session_id: `session_${startTime}`,
          });
          alert("No microphone device found.");
          setSessionStartTime(null);
          return;
        } else {
          trackEvent("voiceChatError", {
            error_type: "UnknownError",
            error_message: "Microphone access failed",
            session_id: `session_${startTime}`,
          });
          alert(
            "Microphone access failed: Please check your microphone connection and grant permission"
          );
          setSessionStartTime(null);
          return;
        }
      }
      resetAudioPlayer();

      setIsRecording(true);
      setRecording(true);
    } else {
      await stopRecording();
    }
  };

  return (
    <AudioPlayerProvider audioPlayer={audioPlayer}>
      <AudioRecorderProvider audioRecorder={audioRecorder}>
        <RecordingMicButton onClick={onToggleListening} />
      </AudioRecorderProvider>
    </AudioPlayerProvider>
  );
};

interface RecordingMicButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export const RecordingMicButton = React.forwardRef<
  HTMLButtonElement,
  RecordingMicButtonProps
>(({ onClick }, ref) => {
  return (
    <div>
      <button ref={ref} onClick={onClick}>
        <Mic />
      </button>
    </div>
  );
});
RecordingMicButton.displayName = "RecordingMicButton";
