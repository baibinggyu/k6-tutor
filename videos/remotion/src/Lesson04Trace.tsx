import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile, Track} from "remotion";
import {CaptionsOverlay, LessonBackground, SceneFrame, VideoChrome} from "./components/Shared";
import {L04Anon,L04Create,L04Data,L04Exercise,L04Expected,L04Intro,L04Isolation,L04Login,L04Owner,L04Pass,L04ReadIntro,L04Recap,L04Setup} from "./scenes/Lesson04Scenes";

export const Lesson04Trace = () => (
  <AbsoluteFill>
    <LessonBackground lessonNumber="04" />
    <Track name="Audio"><Audio name="04 · 温润男声" src={staticFile("04/audio.mp3")} /></Track>
    <Track name="Debug trace scenes">
      <Sequence name="00 · 身份与隔离问题" durationInFrames={326}><SceneFrame durationInFrames={326}><L04Intro /></SceneFrame></Sequence>
      <Sequence name="01 · alice / bob / quantity" from={326} durationInFrames={204}><SceneFrame durationInFrames={204}><L04Data /></SceneFrame></Sequence>
      <Sequence name="02 · setup 生命周期" from={530} durationInFrames={321}><SceneFrame durationInFrames={321}><L04Setup /></SceneFrame></Sequence>
      <Sequence name="03 · 本地登录与 token" from={851} durationInFrames={460}><SceneFrame durationInFrames={460}><L04Login /></SceneFrame></Sequence>
      <Sequence name="04 · Bearer 创建私有订单" from={1311} durationInFrames={334}><SceneFrame durationInFrames={334}><L04Create /></SceneFrame></Sequence>
      <Sequence name="05 · 三条读取检查" from={1645} durationInFrames={130}><SceneFrame durationInFrames={130}><L04ReadIntro /></SceneFrame></Sequence>
      <Sequence name="06 · 本人读取 200" from={1775} durationInFrames={204}><SceneFrame durationInFrames={204}><L04Owner /></SceneFrame></Sequence>
      <Sequence name="07 · 跨账户读取与 404 合同" from={1979} durationInFrames={679}><SceneFrame durationInFrames={679}><L04Isolation /></SceneFrame></Sequence>
      <Sequence name="08 · 匿名读取 401" from={2658} durationInFrames={204}><SceneFrame durationInFrames={204}><L04Anon /></SceneFrame></Sequence>
      <Sequence name="09 · expectedStatuses" from={2862} durationInFrames={715}><SceneFrame durationInFrames={715}><L04Expected /></SceneFrame></Sequence>
      <Sequence name="10 · Run 1 真实结果" from={3577} durationInFrames={367}><SceneFrame durationInFrames={367}><L04Pass /></SceneFrame></Sequence>
      <Sequence name="11 · 角色互换与泄露检查" from={3944} durationInFrames={625}><SceneFrame durationInFrames={625}><L04Exercise /></SceneFrame></Sequence>
      <Sequence name="12 · 概念回顾" from={4569} durationInFrames={363}><SceneFrame durationInFrames={363}><L04Recap /></SceneFrame></Sequence>
    </Track>
    <CaptionsOverlay src="04/captions.srt" />
    <VideoChrome lessonNumber="04" />
  </AbsoluteFill>
);
