import { Composition, Still } from "remotion";
import { LaunchAd, laTestFrames, LA_FPS } from "./LaunchAd";
import { Beat2Type } from "./Beat2Type";
import { Beat5Quiz } from "./Beat5Quiz";
import { Beat4Tabs } from "./Beat4Tabs";
export const LaunchRoot: React.FC = () => (
  <>
    <Composition id="LaunchAdTest" component={LaunchAd} durationInFrames={laTestFrames} fps={LA_FPS} width={1080} height={1920} />
    <Still id="Beat4Tabs" component={Beat4Tabs} width={1080} height={1920} />
    <Still id="Beat5Quiz" component={Beat5Quiz} width={1080} height={1920} />
    <Still id="Beat2Type" component={Beat2Type} width={1080} height={1920} />
  </>
);
