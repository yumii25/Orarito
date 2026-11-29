import { Composition } from "remotion";
import { OraritoHero, heroFrames, FPS } from "./OraritoHero";
import { OraritoAdFinal, adFrames, AD_FPS } from "./OraritoAdFinal";
import { OraritoTeaserV4, v4Frames, V4FPS } from "./OraritoTeaserV4";
import { OraritoTeaser, teaserFrames, TFPS, EndCard } from "./OraritoTeaser";
export const OraritoRoot: React.FC = () => (
  <>
    <Composition id="OraritoHero" component={OraritoHero} durationInFrames={heroFrames} fps={FPS} width={1280} height={720} />
    <Composition id="OraritoTeaser" component={OraritoTeaser} durationInFrames={teaserFrames} fps={TFPS} width={1280} height={720} />
    <Composition id="EndCardPreview" component={EndCard} durationInFrames={108} fps={24} width={1280} height={720} defaultProps={{ variant: "linen" as "linen" | "terracotta" | "sand" }} />
    <Composition id="OraritoTeaserV4" component={OraritoTeaserV4} durationInFrames={v4Frames} fps={V4FPS} width={1280} height={720} />
    <Composition id="OraritoAdFinal" component={OraritoAdFinal} durationInFrames={adFrames} fps={AD_FPS} width={1920} height={1080} />
  </>
);
