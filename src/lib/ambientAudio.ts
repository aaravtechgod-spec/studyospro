export const AMBIENT_SOUND_OPTIONS = [
  { id: "brown-noise", label: "Brown noise", detail: "Low, steady noise for a softer background" },
  { id: "gentle-rain", label: "Gentle rain", detail: "Soft filtered rain-like noise" },
  { id: "binaural-alpha", label: "Binaural alpha · 10 Hz", detail: "A quiet stereo tone; headphones recommended" },
  { id: "binaural-gamma", label: "Binaural gamma · 40 Hz", detail: "A quiet stereo tone; headphones recommended" },
  { id: "cafe", label: "Café ambience", detail: "Warm, low simulated room murmur" },
] as const;

export type AmbientSoundId = (typeof AMBIENT_SOUND_OPTIONS)[number]["id"];

export const clampAmbientVolume = (volume: number) =>
  Number.isFinite(volume) ? Math.round(Math.max(0, Math.min(100, volume))) : 0;

export const isAmbientAudioSupported = () => typeof window !== "undefined" && Boolean(
  window.AudioContext
  ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext,
);

type NoiseColor = "pink" | "brown";

export class AmbientAudioEngine {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private sources: AudioScheduledSourceNode[] = [];
  private soundLevel = 0.25;

  get isSupported() {
    return isAmbientAudioSupported();
  }

  private getContext() {
    if (this.context) return this.context;
    const AudioContextConstructor = window.AudioContext
      ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextConstructor) throw new Error("Ambient audio is not supported in this browser.");
    this.context = new AudioContextConstructor();
    return this.context;
  }

  private noiseBuffer(context: AudioContext, color: NoiseColor) {
    const length = context.sampleRate * 3;
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let brown = 0;
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;

    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      if (color === "brown") {
        brown = (brown + 0.02 * white) / 1.02;
        samples[i] = brown * 3.5;
      } else {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.969 * b2 + white * 0.153852;
        b3 = 0.8665 * b3 + white * 0.3104856;
        b4 = 0.55 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.016898;
        samples[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
        b6 = white * 0.115926;
      }
    }

    return buffer;
  }

  private createNoiseSource(context: AudioContext, color: NoiseColor) {
    const source = context.createBufferSource();
    source.buffer = this.noiseBuffer(context, color);
    source.loop = true;
    this.sources.push(source);
    this.nodes.push(source);
    return source;
  }

  private connect(...nodes: AudioNode[]) {
    nodes.forEach((node, index) => {
      if (index < nodes.length - 1) node.connect(nodes[index + 1]);
      this.nodes.push(node);
    });
  }

  private disconnectGraph() {
    this.sources.forEach((source) => {
      try { source.stop(); } catch { /* already stopped */ }
    });
    this.nodes.forEach((node) => {
      try { node.disconnect(); } catch { /* already disconnected */ }
    });
    this.sources = [];
    this.nodes = [];
    this.masterGain = null;
  }

  async start(sound: AmbientSoundId, volume: number) {
    const context = this.getContext();
    await context.resume();
    this.disconnectGraph();

    const master = context.createGain();
    master.gain.value = 0.0001;
    master.connect(context.destination);
    this.masterGain = master;
    this.nodes.push(master);

    if (sound === "brown-noise") {
      this.soundLevel = 0.32;
      const source = this.createNoiseSource(context, "brown");
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 380;
      this.connect(source, filter, master);
      source.start();
    } else if (sound === "gentle-rain") {
      this.soundLevel = 0.24;
      const source = this.createNoiseSource(context, "pink");
      const highpass = context.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 420;
      const lowpass = context.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 6800;
      this.connect(source, highpass, lowpass, master);
      source.start();
    } else if (sound === "cafe") {
      this.soundLevel = 0.18;
      const lowSource = this.createNoiseSource(context, "pink");
      const lowpass = context.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 900;
      const lowGain = context.createGain();
      lowGain.gain.value = 0.65;
      this.connect(lowSource, lowpass, lowGain, master);
      lowSource.start();

      const murmurSource = this.createNoiseSource(context, "pink");
      const bandpass = context.createBiquadFilter();
      bandpass.type = "bandpass";
      bandpass.frequency.value = 1250;
      bandpass.Q.value = 0.7;
      const murmurGain = context.createGain();
      murmurGain.gain.value = 0.2;
      this.connect(murmurSource, bandpass, murmurGain, master);
      murmurSource.start();

      const lfo = context.createOscillator();
      lfo.frequency.value = 0.07;
      const modulation = context.createGain();
      modulation.gain.value = 0.035;
      lfo.connect(modulation);
      modulation.connect(murmurGain.gain);
      this.nodes.push(lfo, modulation);
      this.sources.push(lfo);
      lfo.start();
    } else if (sound === "binaural-alpha" || sound === "binaural-gamma") {
      this.soundLevel = 0.12;
      const merger = context.createChannelMerger(2);
      merger.connect(master);
      this.nodes.push(merger);
      const left = context.createOscillator();
      const right = context.createOscillator();
      const leftGain = context.createGain();
      const rightGain = context.createGain();
      left.type = "sine";
      right.type = "sine";
      left.frequency.value = 220;
      right.frequency.value = sound === "binaural-alpha" ? 230 : 260;
      leftGain.gain.value = 0.35;
      rightGain.gain.value = 0.35;
      left.connect(leftGain);
      right.connect(rightGain);
      leftGain.connect(merger, 0, 0);
      rightGain.connect(merger, 0, 1);
      this.nodes.push(left, right, leftGain, rightGain);
      this.sources.push(left, right);
      left.start();
      right.start();
    }

    const now = context.currentTime;
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(this.targetVolume(volume), now + 0.5);
  }

  private targetVolume(volume: number) {
    return (clampAmbientVolume(volume) / 100) * this.soundLevel;
  }

  setVolume(volume: number) {
    if (!this.context || !this.masterGain) return;
    const now = this.context.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.targetVolume(volume), now, 0.04);
  }

  stop() {
    if (!this.context || !this.masterGain) return;
    const context = this.context;
    const master = this.masterGain;
    const stopAt = context.currentTime + 0.4;
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), context.currentTime);
    master.gain.linearRampToValueAtTime(0.0001, stopAt);
    this.sources.forEach((source) => {
      try { source.stop(stopAt + 0.02); } catch { /* already stopped */ }
    });
    window.setTimeout(() => {
      if (this.masterGain === master) this.disconnectGraph();
    }, 460);
  }

  dispose() {
    this.disconnectGraph();
    const context = this.context;
    this.context = null;
    if (context && context.state !== "closed") void context.close();
  }
}