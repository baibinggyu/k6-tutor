import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile, Track} from "remotion";
import {CaptionsOverlay, LessonBackground, SceneFrame, VideoChrome} from "./components/Shared";
import {L05Conflict,L05DataOptions,L05Exercise,L05First,L05Headers,L05Intro,L05Keys,L05Pass,L05Recap,L05Retry,L05Sequence,L05Server} from "./scenes/Lesson05Scenes";

export const Lesson05Trace = () => (
  <AbsoluteFill>
    <LessonBackground lessonNumber="05" />
    <Track name="Audio"><Audio name="05 · 温润男声" src={staticFile("05/audio.mp3")} /></Track>
    <Track name="Debug trace scenes">
      <Sequence name="00 · 重试与幂等问题" durationInFrames={394}><SceneFrame durationInFrames={394}><L05Intro /></SceneFrame></Sequence>
      <Sequence name="01 · 数据与 options" from={394} durationInFrames={653}><SceneFrame durationInFrames={653}><L05DataOptions /></SceneFrame></Sequence>
      <Sequence name="02 · 幂等键与 iterationInTest" from={1047} durationInFrames={630}><SceneFrame durationInFrames={630}><L05Keys /></SceneFrame></Sequence>
      <Sequence name="03 · 首次创建 201" from={1677} durationInFrames={213}><SceneFrame durationInFrames={213}><L05First /></SceneFrame></Sequence>
      <Sequence name="04 · 同键重试 200" from={1890} durationInFrames={298}><SceneFrame durationInFrames={298}><L05Retry /></SceneFrame></Sequence>
      <Sequence name="05 · 同键不同数量 409" from={2188} durationInFrames={257}><SceneFrame durationInFrames={257}><L05Conflict /></SceneFrame></Sequence>
      <Sequence name="06 · 真实幂等序列" from={2445} durationInFrames={103}><SceneFrame durationInFrames={103}><L05Sequence /></SceneFrame></Sequence>
      <Sequence name="07 · 请求头与 expectedStatuses" from={2548} durationInFrames={475}><SceneFrame durationInFrames={475}><L05Headers /></SceneFrame></Sequence>
      <Sequence name="08 · 服务端幂等规则" from={3023} durationInFrames={389}><SceneFrame durationInFrames={389}><L05Server /></SceneFrame></Sequence>
      <Sequence name="09 · Run 1 真实结果" from={3412} durationInFrames={573}><SceneFrame durationInFrames={573}><L05Pass /></SceneFrame></Sequence>
      <Sequence name="10 · 重试换新键的练习" from={3985} durationInFrames={824}><SceneFrame durationInFrames={824}><L05Exercise /></SceneFrame></Sequence>
      <Sequence name="11 · 概念回顾与并发局限" from={4809} durationInFrames={387}><SceneFrame durationInFrames={387}><L05Recap /></SceneFrame></Sequence>
    </Track>
    <CaptionsOverlay src="05/captions.srt" />
    <VideoChrome lessonNumber="05" />
  </AbsoluteFill>
);
