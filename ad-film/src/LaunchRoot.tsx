import { Composition } from "remotion";
import { LaunchAd, laTestFrames, LA_FPS } from "./LaunchAd";
export const LaunchRoot: React.FC = () => (
  <Composition id="LaunchAdTest" component={LaunchAd} durationInFrames={laTestFrames} fps={LA_FPS} width={1080} height={1920} />
);
