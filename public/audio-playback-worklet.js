// @ts-expect-error -- copied from aisearch-openai-rag-audio
class AudioPlaybackWorklet extends AudioWorkletProcessor {
  constructor() {
    super();
    // @ts-expect-error -- copied from aisearch-openai-rag-audio
    this.port.onmessage = this.handleMessage.bind(this);
    // @ts-expect-error -- copied from aisearch-openai-rag-audio
    this.buffer = [];
  }

  // @ts-expect-error -- copied from aisearch-openai-rag-audio
  handleMessage(event) {
    if (event.data === null) {
      this.buffer = [];
      return;
    }
    this.buffer.push(...event.data);
  }

  // @ts-expect-error -- copied from aisearch-openai-rag-audio
  process(inputs, outputs, _parameters) {
    const output = outputs[0];
    const channel = output[0];

    // Track buffer state changes and send events
    const wasEmpty = this.previousBufferLength === 0;
    const isEmpty = this.buffer.length === 0;
    const hasStarted = wasEmpty && !isEmpty;
    const hasStopped = !wasEmpty && isEmpty;

    if (hasStarted) {
      // @ts-expect-error -- this works
      this.port.postMessage({ type: "playbackStarted" });
    } else if (hasStopped) {
      // @ts-expect-error -- this works
      this.port.postMessage({ type: "playbackStopped" });
    }

    this.previousBufferLength = this.buffer.length;

    if (this.buffer.length > channel.length) {
      const toProcess = this.buffer.slice(0, channel.length);
      this.buffer = this.buffer.slice(channel.length);
      channel.set(toProcess.map((v) => v / 32768));
    } else {
      channel.set(this.buffer.map((v) => v / 32768));
      this.buffer = [];
    }

    return true;
  }
}

// @ts-expect-error -- copied from aisearch-openai-rag-audio
registerProcessor("audio-playback-worklet", AudioPlaybackWorklet);