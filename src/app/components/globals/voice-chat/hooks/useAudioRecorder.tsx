import { createContext, useContext, useRef } from "react";

import { Recorder } from "../audio/recorder";

const BUFFER_SIZE = 4800;

type Parameters = {
  onAudioRecorded: (base64: string) => void;
};

/**
 * Hook for recording audio from the user's microphone. Handles initializing a recorder,
 * buffering audio data, and converting to base64 format for transmission.
 *
 * @param onAudioRecorded - Callback function that receives base64-encoded audio chunks
 * @see https://github.com/Azure-Samples/aisearch-openai-rag-audio/blob/7f685a8969e3b63e8c3ef345326c21f5ab82b1c3/app/frontend/src/hooks/useAudioRecorder.tsx
 */
export const useAudioRecorder = ({ onAudioRecorded }: Parameters) => {
  const audioRecorder = useRef<Recorder>(null);

  let buffer = new Uint8Array();

  const appendToBuffer = (newData: Uint8Array) => {
    const newBuffer = new Uint8Array(buffer.length + newData.length);
    newBuffer.set(buffer);
    newBuffer.set(newData, buffer.length);
    buffer = newBuffer;
  };

  const handleAudioData = (data: Iterable<number>) => {
    const uint8Array = new Uint8Array(data);
    appendToBuffer(uint8Array);

    if (buffer.length >= BUFFER_SIZE) {
      const toSend = new Uint8Array(buffer.slice(0, BUFFER_SIZE));
      buffer = new Uint8Array(buffer.slice(BUFFER_SIZE));

      const regularArray = String.fromCharCode(...toSend);
      const base64 = btoa(regularArray);

      onAudioRecorded(base64);
    }
  };

  const start = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    if (!audioRecorder.current) {
      audioRecorder.current = new Recorder(handleAudioData);
    }

    audioRecorder.current.start(stream);

  };

  const stop = async () => {
    await audioRecorder.current?.stop();
  };

  return { start, stop };
};

const AudioRecorderContext = createContext<ReturnType<typeof useAudioRecorder> | undefined>(undefined);

export const AudioRecorderProvider = ({
  audioRecorder,
  children,
}: {
  audioRecorder: ReturnType<typeof useAudioRecorder>;
  children: React.ReactNode;
}) => {
  return <AudioRecorderContext.Provider value={audioRecorder}>{children}</AudioRecorderContext.Provider>;
};

export const useAudioRecorderContext = () => {
  const context = useContext(AudioRecorderContext);
  if (!context) {
    throw new Error("useAudioRecorderContext must be used within an AudioRecorderProvider");
  }
  return context;
};