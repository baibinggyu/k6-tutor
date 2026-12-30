import {Audio} from "@remotion/media";
import {AbsoluteFill, Sequence, staticFile, Track} from "remotion";
import {
  CaptionsOverlay,
  LessonBackground,
  SceneFrame,
  VideoChrome,
} from "./components/Shared";
import {
  SceneCheck1,
  SceneCheck2Run1,
  SceneEditData,
  SceneInspectData,
  SceneOptions,
  SceneParseData,
  SceneRecheck1,
  SceneRecheckFail,
  SceneRequestRun1,
  SceneRequestRun2,
  SceneTraceConclusion,
  SceneTraceIntro,
} from "./scenes/Lesson01Scenes";

export const Lesson01SmokeTest = () => {
  return (
    <AbsoluteFill>
      <LessonBackground />

      <Track name="Audio">
        <Audio name="温润男声 · 第 01 章调试与概念讲解" src={staticFile("01/audio.mp3")} />
      </Track>

      <Track name="Debug trace scenes">
        <Sequence name="00 · 调试视角与概念路线" durationInFrames={360}>
          <SceneFrame durationInFrames={360}><SceneTraceIntro /></SceneFrame>
        </Sequence>
        <Sequence name="01 · data.json 与数据驱动" from={360} durationInFrames={508}>
          <SceneFrame durationInFrames={508}><SceneInspectData /></SceneFrame>
        </Sequence>
        <Sequence name="02 · open 与 JSON.parse" from={868} durationInFrames={329}>
          <SceneFrame durationInFrames={329}><SceneParseData /></SceneFrame>
        </Sequence>
        <Sequence name="03 · options：VU、迭代与阈值" from={1197} durationInFrames={588}>
          <SceneFrame durationInFrames={588}><SceneOptions /></SceneFrame>
        </Sequence>
        <Sequence name="04 · http.get 与冒烟测试" from={1785} durationInFrames={678}>
          <SceneFrame durationInFrames={678}><SceneRequestRun1 /></SceneFrame>
        </Sequence>
        <Sequence name="05 · check：第一条断言" from={2463} durationInFrames={422}>
          <SceneFrame durationInFrames={422}><SceneCheck1 /></SceneFrame>
        </Sequence>
        <Sequence name="06 · 业务断言、checks 与 Run 1 结果" from={2885} durationInFrames={831}>
          <SceneFrame durationInFrames={831}><SceneCheck2Run1 /></SceneFrame>
        </Sequence>
        <Sequence name="07 · 修改期望值做对照" from={3716} durationInFrames={333}>
          <SceneFrame durationInFrames={333}><SceneEditData /></SceneFrame>
        </Sequence>
        <Sequence name="08 · Run 2 请求与 http_req_failed" from={4049} durationInFrames={446}>
          <SceneFrame durationInFrames={446}><SceneRequestRun2 /></SceneFrame>
        </Sequence>
        <Sequence name="09 · Run 2 Check 1 与 check 行为" from={4495} durationInFrames={403}>
          <SceneFrame durationInFrames={403}><SceneRecheck1 /></SceneFrame>
        </Sequence>
        <Sequence name="10 · Run 2 Check 2 失败与退出码 99" from={4898} durationInFrames={614}>
          <SceneFrame durationInFrames={614}><SceneRecheckFail /></SceneFrame>
        </Sequence>
        <Sequence name="11 · 概念回顾与恢复" from={5512} durationInFrames={517}>
          <SceneFrame durationInFrames={517}><SceneTraceConclusion /></SceneFrame>
        </Sequence>
      </Track>

      <CaptionsOverlay src="01/captions.srt" />
      <VideoChrome />
    </AbsoluteFill>
  );
};
