import {Composition, Folder} from "remotion";
import {Lesson01SmokeTest} from "./Lesson01SmokeTest";
import {Lesson02Trace} from "./Lesson02Trace";
import {Lesson03Trace} from "./Lesson03Trace";
import {Lesson04Trace} from "./Lesson04Trace";
import {Lesson05Trace} from "./Lesson05Trace";
import {Lesson06Trace, Lesson07Trace, Lesson08Trace, Lesson09Trace, Lesson10Trace, Lesson11Trace, Lesson12Trace, Lesson13Trace, Lesson14Trace} from "./Lessons0614";

export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="k6-tutor">
      <Composition id="Lesson01SmokeTest" component={Lesson01SmokeTest} durationInFrames={6029} fps={30} width={1920} height={1080} />
      <Composition id="Lesson02DataBoundary" component={Lesson02Trace} durationInFrames={4882} fps={30} width={1920} height={1080} />
      <Composition id="Lesson03FlowCorrelation" component={Lesson03Trace} durationInFrames={5202} fps={30} width={1920} height={1080} />
      <Composition id="Lesson04AuthIsolation" component={Lesson04Trace} durationInFrames={4932} fps={30} width={1920} height={1080} />
      <Composition id="Lesson05Idempotency" component={Lesson05Trace} durationInFrames={5196} fps={30} width={1920} height={1080} />
      <Composition id="Lesson06BaselineLoad" component={Lesson06Trace} durationInFrames={3970} fps={30} width={1920} height={1080} />
      <Composition id="Lesson07ArrivalRate" component={Lesson07Trace} durationInFrames={3689} fps={30} width={1920} height={1080} />
      <Composition id="Lesson08MixedWorkload" component={Lesson08Trace} durationInFrames={4340} fps={30} width={1920} height={1080} />
      <Composition id="Lesson09StepLoad" component={Lesson09Trace} durationInFrames={3918} fps={30} width={1920} height={1080} />
      <Composition id="Lesson10BurstRecovery" component={Lesson10Trace} durationInFrames={3879} fps={30} width={1920} height={1080} />
      <Composition id="Lesson11SoakTrend" component={Lesson11Trace} durationInFrames={4194} fps={30} width={1920} height={1080} />
      <Composition id="Lesson12FaultIsolation" component={Lesson12Trace} durationInFrames={3903} fps={30} width={1920} height={1080} />
      <Composition id="Lesson13CIGates" component={Lesson13Trace} durationInFrames={3771} fps={30} width={1920} height={1080} />
      <Composition id="Lesson14LaunchReview" component={Lesson14Trace} durationInFrames={5539} fps={30} width={1920} height={1080} />
    </Folder>
  );
};
