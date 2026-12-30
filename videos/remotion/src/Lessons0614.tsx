import {LessonDeck} from "./components/LessonDeck";
import {
  lesson06Scenes, lesson07Scenes, lesson08Scenes, lesson09Scenes, lesson10Scenes,
  lesson11Scenes, lesson12Scenes, lesson13Scenes, lesson14Scenes,
} from "./scenes/lessons0614";

export const Lesson06Trace = () => <LessonDeck lessonNumber="06" scenes={lesson06Scenes} />;
export const Lesson07Trace = () => <LessonDeck lessonNumber="07" scenes={lesson07Scenes} />;
export const Lesson08Trace = () => <LessonDeck lessonNumber="08" scenes={lesson08Scenes} />;
export const Lesson09Trace = () => <LessonDeck lessonNumber="09" scenes={lesson09Scenes} />;
export const Lesson10Trace = () => <LessonDeck lessonNumber="10" scenes={lesson10Scenes} />;
export const Lesson11Trace = () => <LessonDeck lessonNumber="11" scenes={lesson11Scenes} />;
export const Lesson12Trace = () => <LessonDeck lessonNumber="12" scenes={lesson12Scenes} />;
export const Lesson13Trace = () => <LessonDeck lessonNumber="13" scenes={lesson13Scenes} />;
export const Lesson14Trace = () => <LessonDeck lessonNumber="14" scenes={lesson14Scenes} />;
