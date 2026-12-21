import type { Lesson } from '../../content/schema';
import { QuizRunner } from '../components/QuizRunner';
import { useStore } from '../lib/store';
import { Link } from 'react-router-dom';

export default function LessonQuiz({ lesson }: { lesson: Lesson }) {
  const { data } = useStore();
  const completed = !!data?.lessons[lesson.id]?.completedAt;
  return (
    <div className="quiz">
      <div className="eyebrow">课后考核</div>
      <h1>检验你是否真的掌握了</h1>
      {!completed && <div className="callout callout-info"><div className="callout-title">建议先学完全部步骤</div><p>考核题会测试机制理解与业务应用，直接作答也可以，但成绩会更像“诊断”。<Link to={`/lesson/${lesson.id}`}>回到学习</Link></p></div>}
      <QuizRunner
        questions={lesson.quiz}
        scope="lesson"
        refId={lesson.id}
        contentVersion={lesson.version}
        passScore={lesson.passScore}
        reviewLink={(s) => `/lesson/${lesson.id}?step=${s}`}
        stepTitle={(s) => lesson.steps.find((x) => x.id === s)?.title}
      />
    </div>
  );
}
