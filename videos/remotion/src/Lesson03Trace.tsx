import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile, Track} from "remotion";
import {CaptionsOverlay, LessonBackground, SceneFrame, VideoChrome} from "./components/Shared";
import {L03Correlation,L03DataOptions,L03Exercise,L03Group,L03Guard,L03Intro,L03Negative,L03Order,L03Pass,L03Product,L03Recap,L03Tags} from "./scenes/Lesson03Scenes";

export const Lesson03Trace = () => (
  <AbsoluteFill>
    <LessonBackground lessonNumber="03" />
    <Track name="Audio"><Audio name="03 · 温润男声" src={staticFile("03/audio.mp3")} /></Track>
    <Track name="Debug trace scenes">
      <Sequence name="00 · 跨请求购买链路" durationInFrames={362}><SceneFrame durationInFrames={362}><L03Intro /></SceneFrame></Sequence>
      <Sequence name="01 · 数据与 options" from={362} durationInFrames={522}><SceneFrame durationInFrames={522}><L03DataOptions /></SceneFrame></Sequence>
      <Sequence name="02 · group 分组" from={884} durationInFrames={216}><SceneFrame durationInFrames={216}><L03Group /></SceneFrame></Sequence>
      <Sequence name="03 · 查询商品与上游 check" from={1100} durationInFrames={330}><SceneFrame durationInFrames={330}><L03Product /></SceneFrame></Sequence>
      <Sequence name="04 · 提前 return 保护" from={1430} durationInFrames={346}><SceneFrame durationInFrames={346}><L03Guard /></SceneFrame></Sequence>
      <Sequence name="05 · POST 创建订单" from={1776} durationInFrames={477}><SceneFrame durationInFrames={477}><L03Order /></SceneFrame></Sequence>
      <Sequence name="06 · id 参数关联" from={2253} durationInFrames={378}><SceneFrame durationInFrames={378}><L03Correlation /></SceneFrame></Sequence>
      <Sequence name="07 · tags.name 聚合" from={2631} durationInFrames={336}><SceneFrame durationInFrames={336}><L03Tags /></SceneFrame></Sequence>
      <Sequence name="08 · 无效订单与 expected 400" from={2967} durationInFrames={574}><SceneFrame durationInFrames={574}><L03Negative /></SceneFrame></Sequence>
      <Sequence name="09 · Run 1 真实结果" from={3541} durationInFrames={458}><SceneFrame durationInFrames={458}><L03Pass /></SceneFrame></Sequence>
      <Sequence name="10 · 去掉 expected 400" from={3999} durationInFrames={774}><SceneFrame durationInFrames={774}><L03Exercise /></SceneFrame></Sequence>
      <Sequence name="11 · 概念回顾" from={4773} durationInFrames={429}><SceneFrame durationInFrames={429}><L03Recap /></SceneFrame></Sequence>
    </Track>
    <CaptionsOverlay src="03/captions.srt" />
    <VideoChrome lessonNumber="03" />
  </AbsoluteFill>
);
