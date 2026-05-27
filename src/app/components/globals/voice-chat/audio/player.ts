/**
 * @see https://github.com/Azure-Samples/aisearch-openai-rag-audio/blob/7f685a8969e3b63e8c3ef345326c21f5ab82b1c3/app/frontend/src/components/audio/player.ts
 */
export class Player {
  private playbackNode: AudioWorkletNode | null = null;
  private _isPlaying: boolean = false;

  async init(sampleRate: number) {
    const audioContext = new AudioContext({ sampleRate });
    await audioContext.audioWorklet.addModule("audio-playback-worklet.js");

    this.playbackNode = new AudioWorkletNode(audioContext, "audio-playback-worklet");
    this.playbackNode.connect(audioContext.destination);

    this.playbackNode.port.onmessage = (event) => {
      if (event.data.type === "playbackStarted") {
        this._isPlaying = true;
      } else if (event.data.type === "playbackStopped") {
        this._isPlaying = false;
      }
    };
  }

  play(buffer: Int16Array) {
    if (this.playbackNode) {
      this.playbackNode.port.postMessage(buffer);
    }
  }

  stop() {
    if (this.playbackNode) {
      this.playbackNode.port.postMessage(null);
    }
  }

  isPlaying() {
    return this._isPlaying;
  }
}