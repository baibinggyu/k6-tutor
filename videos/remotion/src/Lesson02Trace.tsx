import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile, Track} from "remotion";
import {CaptionsOverlay, LessonBackground, SceneFrame, VideoChrome} from "./components/Shared";
import {L02Check,L02DataTable,L02Exec,L02Exercise,L02ExpectedStatuses,L02Intro,L02Options,L02Pass,L02Recap,L02SharedArray} from "./scenes/Lesson02Scenes";

export const Lesson02Trace = () => (
  <AbsoluteFill>
    <LessonBackground lessonNumber="02" />
    <Track name="Audio"><Audio name="02 · 温润男声" src={staticFile("02/audio.mp3")} /></Track>
    <Track name="Debug trace scenes">
      <Sequence name="00 · 目标与概念路线" durationInFrames={418}><SceneFrame durationInFrames={418}><L02Intro /></SceneFrame></Sequence>
      <Sequence name="01 · 7 条边界记录" from={418} durationInFrames={792}><SceneFrame durationInFrames={792}><L02DataTable /></SceneFrame></Sequence>
      <Sequence name="02 · SharedArray" from={1210} durationInFrames={305}><SceneFrame durationInFrames={305}><L02SharedArray /></SceneFrame></Sequence>
      <Sequence name="03 · VU 与共享迭代" from={1515} durationInFrames={396}><SceneFrame durationInFrames={396}><L02Options /></SceneFrame></Sequence>
      <Sequence name="04 · iterationInTest 映射" from={1911} durationInFrames={536}><SceneFrame durationInFrames={536}><L02Exec /></SceneFrame></Sequence>
      <Sequence name="05 · expectedStatuses" from={2447} durationInFrames={609}><SceneFrame durationInFrames={609}><L02ExpectedStatuses /></SceneFrame></Sequence>
      <Sequence name="06 · 动态 check" from={3056} durationInFrames={341}><SceneFrame durationInFrames={341}><L02Check /></SceneFrame></Sequence>
      <Sequence name="07 · Run 1 真实结果" from={3397} durationInFrames={475}><SceneFrame durationInFrames={475}><L02Pass /></SceneFrame></Sequence>
      <Sequence name="08 · 练习扩展到 11 条" from={3872} durationInFrames={568}><SceneFrame durationInFrames={568}><L02Exercise /></SceneFrame></Sequence>
      <Sequence name="09 · 概念回顾" from={4440} durationInFrames={442}><SceneFrame durationInFrames={442}><L02Recap /></SceneFrame></Sequence>
    </Track>
    <CaptionsOverlay src="02/captions.srt" />
    <VideoChrome lessonNumber="02" />
  </AbsoluteFill>
);
