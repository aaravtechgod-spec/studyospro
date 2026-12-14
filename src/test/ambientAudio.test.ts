import { describe, expect, it } from "vitest";
import { AMBIENT_SOUND_OPTIONS, clampAmbientVolume } from "@/lib/ambientAudio";

describe("timer ambient audio settings", () => {
  it("keeps volume within the slider's 0–100 range", () => {
    expect(clampAmbientVolume(-10)).toBe(0);
    expect(clampAmbientVolume(45)).toBe(45);
    expect(clampAmbientVolume(140)).toBe(100);
  });

  it("provides the selected soundscapes", () => {
    expect(AMBIENT_SOUND_OPTIONS.map(({ id }) => id)).toEqual([
      "brown-noise",
      "gentle-rain",
      "binaural-alpha",
      "binaural-gamma",
      "cafe",
    ]);
  });
});