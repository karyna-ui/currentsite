"use client";
import { Mic } from "@/app/components/globals/svg/mic";
import MicRecorder from "mic-recorder-to-mp3";
import { Dispatch, SetStateAction, useState } from "react";

const recorder = new MicRecorder({ bitRate: 128 });

type VoiceRecorderProps = {
  setText: Dispatch<SetStateAction<string | null>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
};

export function VoiceRecorder({
  setText,
  loading,
  setLoading,
}: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);

  async function hasMicrophone() {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.some((device) => device.kind === "audioinput");
  }

  const startRecording = () => {
    hasMicrophone().then((hasMic) => {
      if (!hasMic) {
        alert("No Microphone found");
      } else {
        recorder.start().then(() => setIsRecording(true));
      }
    });
  };

  const stopRecording = () => {
    setLoading(true);
    recorder
      .stop()
      .getMp3()
      .then(async ([buffer]: [BlobPart[]]) => {
        setIsRecording(false);

        const formData = new FormData();
        formData.append(
          "file",
          new File(buffer, "audio.mp3", { type: "audio/mp3" })
        );

        const res = await fetch("/api/whisper", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        // console.log("Transcript:", data.text);
        if (data.text) {
          setText(data.text);
        }
      });
  };

  return (
    <div>
      <button onClick={isRecording ? stopRecording : startRecording}>
        {loading ? <span>loading</span> : <Mic />}
      </button>
    </div>
  );
}
