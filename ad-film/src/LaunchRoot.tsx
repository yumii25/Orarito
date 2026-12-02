import { Composition, Still } from "remotion";
import { LaunchAd, laTestFrames, LA_FPS } from "./LaunchAd";
import { Beat2Type } from "./Beat2Type";
import { Beat5Quiz } from "./Beat5Quiz";
import { Beat4Tabs } from "./Beat4Tabs";
import { Beats45, b45Frames, B45_FPS } from "./Beats45";
import { LaunchFull, lfFrames, LF_FPS } from "./LaunchFull";
import { GroupAlone, EndCard } from "./EndStills";
import { Scene3Still, Scene5Still, Scene6Still } from "./AdCards";
import { LaunchFull2, l2Frames, L2_FPS } from "./LaunchFull2";
import { LaunchH, lhFrames, LH_FPS } from "./LaunchH";
import { LaunchFull3, l3Frames, L3_FPS } from "./LaunchFull3";
export const LaunchRoot: React.FC = () => (
  <>
    <Composition id="LaunchFull3" component={LaunchFull3} durationInFrames={l3Frames} fps={L3_FPS} width={1920} height={1080} />
    <Composition id="LaunchH" component={LaunchH} durationInFrames={lhFrames} fps={LH_FPS} width={1920} height={1080} defaultProps={{ a: "The new", b: "beauty ritual", c: "is happening in your" }} />
    <Composition id="LaunchFull2" component={LaunchFull2} durationInFrames={l2Frames} fps={L2_FPS} width={1080} height={1920} />
    <Still id="S3" component={Scene3Still} width={1080} height={1920} />
    <Still id="S5" component={Scene5Still} width={1080} height={1920} />
    <Still id="S6" component={Scene6Still} width={1080} height={1920} />
    <Still id="GroupAlone" component={GroupAlone} width={1080} height={1920} />
    <Still id="EndBoutique" component={EndCard} width={1080} height={1920} defaultProps={{ bg: "booth-boutique-wall.jpg" }} />
    <Still id="EndLounge" component={EndCard} width={1080} height={1920} defaultProps={{ bg: "hero-room-hq.jpg" }} />
    <Composition id="LaunchFull" component={LaunchFull} durationInFrames={lfFrames} fps={LF_FPS} width={1080} height={1920} />
    <Composition id="LaunchAdTest" component={LaunchAd} durationInFrames={laTestFrames} fps={LA_FPS} width={1080} height={1920} />
    <Composition id="Beats45A" component={Beats45} durationInFrames={b45Frames} fps={B45_FPS} width={1080} height={1920} defaultProps={{ variant: "A" as const }} />
    <Composition id="Beats45B" component={Beats45} durationInFrames={b45Frames} fps={B45_FPS} width={1080} height={1920} defaultProps={{ variant: "B" as const }} />
    <Still id="Beat4Tabs" component={Beat4Tabs} width={1080} height={1920} />
    <Still id="Beat5Quiz" component={Beat5Quiz} width={1080} height={1920} />
    <Still id="Beat2Type" component={Beat2Type} width={1080} height={1920} />
  </>
);
