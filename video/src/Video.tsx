import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame, interpolate } from "remotion";
import { sec } from "./anim";
import { Captions, Grain, TapeWipe } from "./components";
import { Sfx } from "./Sfx";
import { SceneClick, SceneNowhere, SceneStreet } from "./scenes/Story";
import { SceneAI, SceneEnd, SceneHandled, ScenePrices, SceneTagline, SceneTwist } from "./scenes/Offer";
import { DURATION_S, F } from "./theme";

// Wait for the webfonts before capturing frames (with a fallback so a slow tab never hangs the render)
const useFonts = () => {
  const [handle] = useState(() => delayRender("fonts", { timeoutInMilliseconds: 60000 }));
  useEffect(() => {
    let done = false;
    const finish = () => { if (!done) { done = true; continueRender(handle); } };
    Promise.all([`800 100px ${F.display}`, `600 40px ${F.body}`, `600 30px ${F.mono}`, `italic 600 40px ${F.serif}`].map((d) => document.fonts.load(d)))
      .then(() => document.fonts.ready)
      .catch(() => undefined)
      .then(finish);
    const t = setTimeout(finish, 8000);
    return () => clearTimeout(t);
  }, [handle]);
};

// Scene cut points (seconds), locked to the voiceover's word timestamps in words.ts
export const CUTS = [
  { at: 0, C: SceneStreet },
  { at: 12.7, C: SceneNowhere },
  { at: 17.3, C: SceneClick },
  { at: 21.2, C: SceneHandled },
  { at: 29.45, C: SceneTwist },
  { at: 37.1, C: ScenePrices },
  { at: 48.9, C: SceneAI },
  { at: 54.15, C: SceneTagline },
  { at: 56.65, C: SceneEnd },
];
const WIPES = [12.7, 29.45, 37.1, 48.9];

export type PromoProps = { captions: boolean };

export const HandledPromo: React.FC<PromoProps> = ({ captions }) => {
  useFonts();
  const f = useCurrentFrame();
  const fadeIn = interpolate(f, [0, 10], [1, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#EEF1F2" }}>
      {CUTS.map(({ at, C }, i) => {
        const end = CUTS[i + 1]?.at ?? DURATION_S;
        return (
          <Sequence key={at} from={sec(at)} durationInFrames={sec(end) - sec(at)} name={C.name}>
            <C />
          </Sequence>
        );
      })}
      {WIPES.map((w) => (
        <TapeWipe key={w} at={sec(w)} />
      ))}
      <Grain />
      {captions && <Captions hideBetween={[[56.65, 70]]} />}
      <Audio src={staticFile("vo.mp3")} />
      <Sfx />
      <AbsoluteFill style={{ background: "#1F2426", opacity: fadeIn }} />
    </AbsoluteFill>
  );
};
