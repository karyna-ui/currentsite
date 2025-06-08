"use client";

import React, { SetStateAction, useCallback, useEffect, useRef, useState, Dispatch } from "react";

import { AudioPlayerProvider, useAudioPlayer } from "./hooks/useAudioPlayer";
import { AudioRecorderProvider, useAudioRecorder } from "./hooks/useAudioRecorder";
import { useRealTime } from "./hooks/useRealTime";
import { Mic } from "../svg/mic";


export const VoiceChat = ({ setRecording }: { setRecording: Dispatch<SetStateAction<boolean>> }) => {
  const [isRecording, setIsRecording] = useState(false);

  const characterSlug = "rolypoly"
  const { startSession, addUserAudio, inputAudioBufferClear } = useRealTime({
    character: characterSlug,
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
  const { reset: resetAudioPlayer, play: playAudio, stop: stopAudioPlayer } = audioPlayer;

  const audioRecorder = useAudioRecorder({ onAudioRecorded: addUserAudio });
  const { start: startAudioRecording, stop: stopAudioRecording } = audioRecorder;

  const stopRecording = useCallback(async () => {
    await stopAudioRecording();
    stopAudioPlayer();
    inputAudioBufferClear();

    setIsRecording(false);
    setRecording(false)
  }, [inputAudioBufferClear, stopAudioPlayer, stopAudioRecording]);

  const isRecordingRef = useRef(isRecording);
  const stopRecordingRef = useRef(stopRecording);
  useEffect(() => {
    isRecordingRef.current = isRecording;
    stopRecordingRef.current = stopRecording;
  }, [isRecording, stopRecording]);

  useEffect(() => {
    if (isRecordingRef.current) stopRecordingRef.current();
  }, [characterSlug]);

  const onToggleListening = async () => {
    if (!isRecording) {
      startSession();
      await startAudioRecording();
      resetAudioPlayer();

      setIsRecording(true);
      setRecording(true)
    } else {
      await stopRecording();
    }
  };

  return (
    <AudioPlayerProvider audioPlayer={audioPlayer}>
      <AudioRecorderProvider audioRecorder={audioRecorder}>
          <RecordingMicButton
            onClick={onToggleListening}
          />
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
      <button 
        ref={ref}
        onClick={onClick}
      >
        <Mic/>
      </button>
    </div>
  );
});
RecordingMicButton.displayName = "RecordingMicButton";