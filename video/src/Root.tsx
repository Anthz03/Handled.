import React from "react";
import { Composition } from "remotion";
import { HandledPromo } from "./Video";
import { DURATION_S, FPS, H, W } from "./theme";

export const Root: React.FC = () => (
  <>
    <Composition id="HandledPromo" component={HandledPromo} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={W} height={H} defaultProps={{ captions: true }} />
    <Composition id="HandledPromoClean" component={HandledPromo} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={W} height={H} defaultProps={{ captions: false }} />
  </>
);
