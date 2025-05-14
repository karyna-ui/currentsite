"use client";
import { Dispatch, SetStateAction } from 'react'
import MicRecorder from "mic-recorder-to-mp3";
import { useState } from "react";
import { Mic } from "@/app/components/globals/svg/mic";

const recorder = new MicRecorder({ bitRate: 128 });

type VoiceRecorderProps = {
  setText: Dispatch<SetStateAction<string>>
}

export function VoiceRecorder({ setText } : VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = () => {
    recorder.start().then(() => setIsRecording(true));
  };

  const stopRecording = () => {
    recorder.stop()
      .getMp3()
      .then(async ([buffer]: [BlobPart[]]) => {
        setIsRecording(false);

        const formData = new FormData();
        formData.append("file", new File(buffer, "audio.mp3", { type: "audio/mp3" }));

        const res = await fetch("/api/whisper", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        console.log("Transcript:", data.text);
        if (data.text) {
          setText(data.text)
        }
      });
  };

  return (
    <div>
      <button onClick={isRecording ? stopRecording : startRecording}>
        <Mic />
      </button>
    </div>
  );
}