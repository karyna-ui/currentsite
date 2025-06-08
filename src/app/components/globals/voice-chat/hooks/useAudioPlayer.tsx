import { createContext, useCallback, useContext, useRef } from "react";

import { Player } from "../audio/player"

const SAMPLE_RATE = 24000;

/**
 * Hook for playing audio from base64-encoded PCM data. Handles initializing an audio player,
 * converting base64 audio to PCM samples, and controlling playback.
 *
 * @see https://github.com/Azure-Samples/aisearch-openai-rag-audio/blob/7f685a8969e3b63e8c3ef345326c21f5ab82b1c3/app/frontend/src/hooks/useAudioPlayer.tsx
 */
export const useAudioPlayer = () => {
  const audioPlayer = useRef<Player>(null);

  const reset = useCallback(() => {
    audioPlayer.current = new Player();
    audioPlayer.current.init(SAMPLE_RATE);
  }, []);

  const play = useCallback((base64Audio: string) => {
    const binary = atob(base64Audio);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const pcmData = new Int16Array(bytes.buffer);

    audioPlayer.current?.play(pcmData);
  }, []);

  const stop = useCallback(() => {
    audioPlayer.current?.stop();
  }, []);

  const getIsPlaying = useCallback(() => {
    return audioPlayer.current?.isPlaying() ?? false;
  }, []);

  return { reset, play, stop, getIsPlaying };
};

const AudioPlayerContext = createContext<ReturnType<typeof useAudioPlayer> | undefined>(undefined);

export const AudioPlayerProvider = ({
  audioPlayer,
  children,
}: {
  audioPlayer: ReturnType<typeof useAudioPlayer>;
  children: React.ReactNode;
}) => {
  return <AudioPlayerContext.Provider value={audioPlayer}>{children}</AudioPlayerContext.Provider>;
};

export const useAudioPlayerContext = () => {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    throw new Error("useAudioPlayerContext must be used within an AudioPlayerProvider");
  }
  return context;
};