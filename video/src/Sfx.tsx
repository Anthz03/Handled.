import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { sec } from "./anim";

// Sound cues (seconds), lined up with the animation beats. Files are ElevenLabs sound effects in public/sfx.
type Cue = [file: string, at: number, vol: number];
const CUES: Cue[] = [
  // opening stickers + shop labels
  ["pop", 0.2, 0.35], ["pop", 1.76, 0.4], ["pop", 6.8, 0.4], ["pop", 9.04, 0.4], ["pop", 10.96, 0.4],
  // phone search
  ["whoosh", 12.45, 0.35], ["pop", 14.72, 0.3], ["pop", 14.89, 0.3], ["pop", 15.05, 0.3], ["stamp", 15.92, 0.55],
  // the idea
  ["idea", 18.0, 0.55], ["stamp", 20.24, 0.6],
  // brand + services
  ["whoosh", 21.05, 0.35], ["pop", 22.16, 0.35], ["pop", 23.44, 0.4], ["pop", 24.24, 0.4], ["pop", 26.16, 0.4], ["stamp", 28.32, 0.35],
  // twist
  ["whoosh", 29.2, 0.35], ["whoosh", 30.5, 0.25], ["pop", 31.52, 0.35], ["stamp", 33.04, 0.45], ["stamp", 36.0, 0.5],
  // prices
  ["whoosh", 36.85, 0.35], ["pop", 39.28, 0.4], ["kaching", 39.45, 0.22], ["pop", 41.76, 0.4], ["pop", 44.56, 0.4], ["pop", 46.8, 0.35],
  // AI chat
  ["whoosh", 48.65, 0.35], ["blip", 50.0, 0.4], ["blip", 51.3, 0.4], ["blip", 52.3, 0.4], ["blip", 53.3, 0.4],
  // tagline + end
  ["whoosh", 54.1, 0.4], ["whoosh", 55.15, 0.3], ["stamp", 56.72, 0.6], ["pop", 57.6, 0.4], ["pop", 58.04, 0.35],
];

export const Sfx: React.FC = () => (
  <>
    {CUES.map(([file, at, vol], i) => (
      <Sequence key={i} from={sec(at)} durationInFrames={sec(5)} layout="none">
        <Audio src={staticFile(`sfx/${file}.mp3`)} volume={vol} />
      </Sequence>
    ))}
  </>
);
