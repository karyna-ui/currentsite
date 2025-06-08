import { useCallback } from "react";
import useWebSocket from "react-use-websocket";

import type { CharacterSlug } from "../lib/character";
import type {
  AudioClear,
  ExtensionMiddleTierToolResponse,
  InputAudioBufferAppendCommand,
  InputAudioBufferClearCommand,
  Message,
  ResponseAudioDelta,
  ResponseAudioTranscriptDelta,
  ResponseDone,
  ResponseInputAudioTranscriptionCompleted,
  SessionUpdateCommand,
} from "../types";

type Parameters = {
  character: CharacterSlug;
  enableInputAudioTranscription?: boolean;
  onWebSocketOpen?: () => void;
  onWebSocketClose?: () => void;
  onWebSocketError?: (event: Event) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- copied from aisearch-openai-rag-audio
  onWebSocketMessage?: (event: MessageEvent<any>) => void;

  onReceivedAudioClear?: (message: AudioClear) => void;
  onReceivedResponseAudioDelta?: (message: ResponseAudioDelta) => void;
  onReceivedInputAudioBufferSpeechStarted?: (message: Message) => void;
  onReceivedResponseDone?: (message: ResponseDone) => void;
  onReceivedExtensionMiddleTierToolResponse?: (message: ExtensionMiddleTierToolResponse) => void;
  onReceivedResponseAudioTranscriptDelta?: (message: ResponseAudioTranscriptDelta) => void;
  onReceivedInputAudioTranscriptionCompleted?: (message: ResponseInputAudioTranscriptionCompleted) => void;
  onReceivedError?: (message: Message) => void;
};

/**
 * Hook for managing real-time WebSocket communication with the audio agent server.
 * Handles session management, audio streaming, and message processing.
 *
 * Features:
 * - WebSocket connection management with automatic reconnection
 * - Audio session initialization with optional transcription
 * - Streaming audio data to server
 * - Processing various response types (audio deltas, transcripts, etc)
 *
 * @see https://github.com/Azure-Samples/aisearch-openai-rag-audio/blob/7f685a8969e3b63e8c3ef345326c21f5ab82b1c3/app/frontend/src/hooks/useRealtime.tsx
 */
export const useRealTime = ({
  character,
  enableInputAudioTranscription,
  onWebSocketOpen,
  onWebSocketClose,
  onWebSocketError,
  onWebSocketMessage,
  onReceivedAudioClear,
  onReceivedResponseDone,
  onReceivedResponseAudioDelta,
  onReceivedResponseAudioTranscriptDelta,
  onReceivedInputAudioBufferSpeechStarted,
  onReceivedExtensionMiddleTierToolResponse,
  onReceivedInputAudioTranscriptionCompleted,
  onReceivedError,
}: Parameters) => {
  const { sendJsonMessage } = useWebSocket(process.env.NEXT_PUBLIC_FAQ_SERVER_URL, {
    onOpen: () => onWebSocketOpen?.(),
    onClose: () => onWebSocketClose?.(),
    onError: (event) => onWebSocketError?.(event),
    onMessage: (event) => onMessageReceived(event),
    shouldReconnect: () => true,
  });

  const startSession = () => {
    const command: SessionUpdateCommand = {
      type: "user_question",
      text: "How can I help you?"
    };

    if (enableInputAudioTranscription) {
      command.session.input_audio_transcription = {
        model: "whisper-1",
      };
    }

    sendJsonMessage(command);
  };

  const addUserAudio = (base64Audio: string) => {
    const command: InputAudioBufferAppendCommand = {
      type: "input_audio_buffer.append",
      audio: base64Audio,
    };

    sendJsonMessage(command);
  };

  const inputAudioBufferClear = useCallback(() => {
    const command: InputAudioBufferClearCommand = {
      type: "input_audio_buffer.clear",
    };

    sendJsonMessage(command);
  }, [sendJsonMessage]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- copied from aisearch-openai-rag-audio
  const onMessageReceived = (event: MessageEvent<any>) => {
    onWebSocketMessage?.(event);

    let message: Message;
    try {
      message = JSON.parse(event.data);
    } catch (e) {
      console.error("Failed to parse JSON message:", e);
      throw e;
    }

    switch (message.type) {
      case "response.done":
        onReceivedResponseDone?.(message as ResponseDone);
        break;
      case "response.audio.delta":
        onReceivedResponseAudioDelta?.(message as ResponseAudioDelta);
        break;
      case "response.audio_transcript.delta":
        onReceivedResponseAudioTranscriptDelta?.(message as ResponseAudioTranscriptDelta);
        break;
      case "input_audio_buffer.speech_started":
        onReceivedInputAudioBufferSpeechStarted?.(message);
        break;
      case "conversation.item.input_audio_transcription.completed":
        onReceivedInputAudioTranscriptionCompleted?.(message as ResponseInputAudioTranscriptionCompleted);
        break;
      case "extension.middle_tier_tool_response":
        onReceivedExtensionMiddleTierToolResponse?.(message as ExtensionMiddleTierToolResponse);
        break;
      case "audio.clear":
        onReceivedAudioClear?.(message as AudioClear);
        break;
      case "error":
        onReceivedError?.(message);
        break;
    }
  };

  return { startSession, addUserAudio, inputAudioBufferClear };
};