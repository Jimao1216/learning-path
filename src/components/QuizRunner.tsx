import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Question } from '../../content/schema';
import { useStore } from '../lib/store';
import { gradeAttempt } from '../lib/grading';
import { outstandingWrong } from '../lib/mastery';
import type { Attempt } from '../lib/types';
import { Markdown } from './Markdown';

const DIM_HINT: Record<string, string> = { 概念: '概念', 机制: '机制理解', 应用: '业务应用', 数据分析: '数据分析', 诊断: '问题诊断', 策略: '策略判断', 迁移: '知识迁移' };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Props {
  questions: Question[];
  scope: 'lesson' | 'chapter';
  refId: string;
  contentVersion: number;
  passScore: number;
  reviewLink?: (stepId: string) => string;
  stepTitle?: (stepId: string) => string | undefined;
}

export function QuizRunner({ questions, scope, refId, contentVersion, passScore, reviewLink, stepTitle }: Props) {
  const { data, apply } = useStore();
  const attempts = (data?.attempts ?? []).filter((a) => a.scope === scope && a.refId === refId);
  const wrongIds = outstandingWrong(data, scope, refId).filter((id) => questions.some((q) => q.id === id));
  const [phase, setPhase] = useState<'start' | 'run' | 'result'>('start');
  const [mode, setMode] = useState<'full' | 'wrong-only'>('full');
  const [set, setSet] = useState<Question[]>([]);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[] | string>>({});
  const [orders, setOrders] = useState<Record<string, string[]>>({});
  // Option display order is shuffled per attempt so the answer position can't be memorised.
  const [optOrder, setOptOrder] = useState<Record<string, string[]>>({});
  const [rubricOpen, setRubricOpen] = useState<Record<string, boolean>>({});
  const [rubric, setRubric] = useState<Record<string, boolean[]>>({});
  const [result, setResult] = useState<Attempt | null>(null);
  const [viewing, setViewing] = useState<Attempt | null>(null);

  const start = (m: 'full' | 'wrong-only') => {
    const qs = m === 'full' ? questions : questions.filter((q) => wrongIds.includes(q.id));
    setMode(m);
    setSet(qs);
    setI(0);
    setAnswers({});
    setRubric({});
    setRubricOpen({});
    const o: Record<string, string[]> = {};
    for (const q of qs) if (q.type === 'order') {
      let s = shuffle(q.items.map((x) => x.id));
      if (s.every((id, k) => id === q.items[k].id)) s = s.reverse();
      o[q.id] = s;
    }
    setOrders(o);
    const oo: Record<string, string[]> = {};
    for (const q of qs) if (q.type === 'single' || q.type === 'multiple') oo[q.id] = shuffle(q.options.map((x) => x.id));
    setOptOrder(oo);
    setPhase('run');
  };

  const q = set[i];
  const answered = (qq: Question) => {
    if (qq.type === 'order') return true;
    if (qq.type === 'open') return typeof answers[qq.id] === 'string' && (answers[qq.id] as string).trim().length >= 10 && rubricOpen[qq.id];
    return Array.isArray(answers[qq.id]) && (answers[qq.id] as string[]).length > 0;
  };

  const submit = () => {
    const final: Record<string, string[] | string> = { ...answers };
    for (const [qid, ord] of Object.entries(orders)) final[qid] = ord;
    const self: Record<string, number> = {};
    for (const [qid, arr] of Object.entries(rubric)) self[qid] = arr.filter(Boolean).length;
    const g = gradeAttempt(set, final, self);
    const attempt: Attempt = {
      id: `${refId}-${Date.now()}`,
      scope,
      refId,
      contentVersion,
      mode,
      submittedAt: new Date().toISOString(),
      ...g,
    };
    apply([{ op: 'push', path: ['attempts'], value: attempt }]);
    setResult(attempt);
    setPhase('result');
    window.scrollTo({ top: 0 });
  };

  const byId = useMemo(() => Object.fromEntries(questions.map((x) => [x.id, x])), [questions]);

  if (viewing) return <ResultView attempt={viewing} byId={byId} passScore={passScore} reviewLink={reviewLink} stepTitle={stepTitle} onBack={() => setViewing(null)} />;

  if (phase === 'start') {
    const dims = [...new Set(questions.map((x) => x.dimension))];
    const best = attempts.filter((a) => a.mode === 'full').reduce((m, a) => Math.max(m, a.score), -1);
    return (
      <div className="quiz-start">
        <p>共 <b>{questions.length}</b> 题，覆盖：{dims.map((d) => <span key={d} className="tag">{DIM_HINT[d]}</span>)}</p>
        <p className="muted">选择题与排序题自动评分，{passScore}% 以上视为掌握。开放题没有唯一答案：写下你的方案后对照评估标准自评，不计入自动得分。作答过程中不显示对错，交卷后逐题解析。</p>
        <div className="row">
          <button className="btn primary" onClick={() => start('full')}>{attempts.length ? '重新考核' : '开始考核'}</button>
          {wrongIds.length > 0 && <button className="btn" onClick={() => start('wrong-only')}>只练错题（{wrongIds.length}）</button>}
        </div>
        {best >= 0 && <p>最好成绩：<b>{best}%</b> {best >= passScore ? '· 已掌握' : '· 未达掌握线'}</p>}
        {attempts.length > 0 && (
          <table className="table">
            <thead><tr><th>时间</th><th>类型</th><th>得分</th><th></th></tr></thead>
            <tbody>
              {[...attempts].reverse().map((a) => (
                <tr key={a.id}>
                  <td>{new Date(a.submittedAt).toLocaleString('zh-CN')}</td>
                  <td>{a.mode === 'full' ? '完整考核' : '错题重练'}</td>
                  <td>{a.score}%（{a.earned}/{a.max}）</td>
                  <td><button className="btn ghost small" onClick={() => setViewing(a)}>查看解析</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    );
  }

  if (phase === 'result' && result) return <ResultView attempt={result} byId={byId} passScore={passScore} reviewLink={reviewLink} stepTitle={stepTitle} onBack={() => setPhase('start')} />;

  return (
    <div className="quiz-run">
      <div className="quiz-progress">
        <span>第 {i + 1} / {set.length} 题</span>
        <span className="tag">{DIM_HINT[q.dimension]}</span>
        <div className="step-bar"><div style={{ width: `${((i + 1) / set.length) * 100}%` }} /></div>
      </div>
      <div className="question">
        {q.context && <div className="q-context"><Markdown md={q.context} /></div>}
        <Markdown md={q.prompt} className="q-prompt" />
        {(q.type === 'single' || q.type === 'multiple') && (
          <div className="options">
            {q.type === 'multiple' && <div className="muted small">多选：选出所有正确项</div>}
            {(optOrder[q.id] ?? q.options.map((x) => x.id)).map((oid) => q.options.find((x) => x.id === oid)!).map((o) => {
              const cur = (answers[q.id] as string[]) ?? [];
              const picked = cur.includes(o.id);
              return (
                <button key={o.id} className={`opt ${picked ? 'opt-picked' : ''}`} aria-pressed={picked} onClick={() => setAnswers({ ...answers, [q.id]: q.type === 'single' ? [o.id] : picked ? cur.filter((x) => x !== o.id) : [...cur, o.id] })}>
                  <Markdown md={o.text} inline />
                </button>
              );
            })}
          </div>
        )}
        {q.type === 'order' && (
          <ol className="order-list">
            {orders[q.id].map((id, k) => (
              <li key={id}>
                <span>{q.items.find((x) => x.id === id)?.text}</span>
                <span className="order-btns">
                  <button className="btn ghost small" disabled={k === 0} aria-label="上移" onClick={() => { const a = [...orders[q.id]]; [a[k - 1], a[k]] = [a[k], a[k - 1]]; setOrders({ ...orders, [q.id]: a }); }}>↑</button>
                  <button className="btn ghost small" disabled={k === orders[q.id].length - 1} aria-label="下移" onClick={() => { const a = [...orders[q.id]]; [a[k + 1], a[k]] = [a[k], a[k + 1]]; setOrders({ ...orders, [q.id]: a }); }}>↓</button>
                </span>
              </li>
            ))}
          </ol>
        )}
        {q.type === 'open' && (
          <div className="open-q">
            <textarea rows={7} value={(answers[q.id] as string) ?? ''} disabled={rubricOpen[q.id]} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} placeholder="写下你的方案和理由（至少 10 个字）。写完再看评估标准。" />
            {!rubricOpen[q.id] ? (
              <button className="btn" disabled={((answers[q.id] as string) ?? '').trim().length < 10} onClick={() => setRubricOpen({ ...rubricOpen, [q.id]: true })}>写好了，对照评估标准自评</button>
            ) : (
              <div className="rubric">
                <div className="verdict">评估标准 — 勾选你的答案真正做到的项</div>
                {q.rubric.map((r, k) => (
                  <label key={k} className="rubric-item">
                    <input type="checkbox" checked={!!rubric[q.id]?.[k]} onChange={(e) => { const arr = [...(rubric[q.id] ?? q.rubric.map(() => false))]; arr[k] = e.target.checked; setRubric({ ...rubric, [q.id]: arr }); }} />
                    <span>{r}</span>
                  </label>
                ))}
                <details><summary>参考思路与取舍</summary><Markdown md={q.reference} /></details>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="step-foot">
        {i > 0 && <button className="btn ghost" onClick={() => setI(i - 1)}>上一题</button>}
        {i + 1 < set.length ? (
          <button className="btn primary next" disabled={!answered(q)} onClick={() => setI(i + 1)}>下一题</button>
        ) : (
          <button className="btn primary next" disabled={!set.every(answered)} onClick={submit}>交卷</button>
        )}
      </div>
    </div>
  );
}

function ResultView({ attempt, byId, passScore, reviewLink, stepTitle, onBack }: { attempt: Attempt; byId: Record<string, Question>; passScore: number; reviewLink?: (s: string) => string; stepTitle?: (s: string) => string | undefined; onBack: () => void }) {
  const wrong = Object.entries(attempt.answers).filter(([, a]) => a.correct === false).map(([id]) => byId[id]).filter(Boolean);
  const reviewSteps = [...new Set(wrong.map((w) => w.reviewStepId).filter(Boolean))] as string[];
  return (
    <div className="quiz-result">
      <div className={`score-card ${attempt.score >= passScore ? 'pass' : 'fail'}`}>
        <div className="score">{attempt.score}%</div>
        <div>
          <div className="score-label">{attempt.mode === 'wrong-only' ? '错题重练' : attempt.score >= passScore ? '达到掌握线' : `未达掌握线（${passScore}%）`}</div>
          <div className="muted">自动评分 {attempt.earned}/{attempt.max} · {new Date(attempt.submittedAt).toLocaleString('zh-CN')}</div>
        </div>
      </div>
      {reviewSteps.length > 0 && reviewLink && (
        <div className="callout callout-tip">
          <div className="callout-title">建议复习</div>
          <ul>{reviewSteps.map((s) => <li key={s}><Link to={reviewLink(s)}>{stepTitle?.(s) ?? s}</Link></li>)}</ul>
        </div>
      )}
      {Object.entries(attempt.answers).map(([qid, a], n) => {
        const q = byId[qid];
        if (!q) return <div key={qid} className="question muted">该题已在课程更新中移除（作答记录仍保留）。</div>;
        const given = Array.isArray(a.answer) ? a.answer : [];
        return (
          <div key={qid} className={`question reviewed ${a.correct === null ? 'is-open' : a.correct ? 'is-right' : 'is-wrong'}`}>
            <div className="q-meta">
              <span>第 {n + 1} 题</span>
              <span className="tag">{DIM_HINT[q.dimension]}</span>
              <span className="q-verdict">{a.correct === null ? `开放题 · 自评达成 ${a.selfScore ?? 0}/${q.type === 'open' ? q.rubric.length : 0} 项` : a.correct ? '✓ 正确' : '✗ 错误'}</span>
            </div>
            {q.context && <div className="q-context"><Markdown md={q.context} /></div>}
            <Markdown md={q.prompt} className="q-prompt" />
            {(q.type === 'single' || q.type === 'multiple') && (
              <div className="options">
                {q.options.map((o) => {
                  const picked = given.includes(o.id);
                  if (!picked && !o.correct) return <div key={o.id} className="opt opt-dim"><Markdown md={o.text} inline /></div>;
                  return (
                    <div key={o.id} className="opt-wrap">
                      <div className={`opt ${o.correct ? 'opt-right' : 'opt-wrong'}`}>{picked && <b className="you">你的选择 · </b>}<Markdown md={o.text} inline /></div>
                      <div className={`opt-feedback ${o.correct ? 'fb-right' : 'fb-wrong'}`}><Markdown md={o.feedback} /></div>
                    </div>
                  );
                })}
              </div>
            )}
            {q.type === 'order' && (
              <div className="two-col">
                <div><div className="small muted">你的顺序</div><ol>{given.map((id) => <li key={id}>{q.items.find((x) => x.id === id)?.text}</li>)}</ol></div>
                <div><div className="small muted">正确顺序</div><ol>{q.items.map((x) => <li key={x.id}>{x.text}</li>)}</ol></div>
              </div>
            )}
            {q.type === 'open' && (
              <>
                <div className="small muted">你的答案</div>
                <blockquote className="your-answer">{typeof a.answer === 'string' ? a.answer : ''}</blockquote>
                <details><summary>评估标准与参考思路</summary><ul>{q.rubric.map((r) => <li key={r}>{r}</li>)}</ul><Markdown md={q.reference} /></details>
              </>
            )}
            <div className="explanation"><div className="small muted">解析</div><Markdown md={q.explanation} /></div>
            {a.correct === false && q.reviewStepId && reviewLink && <Link className="small" to={reviewLink(q.reviewStepId)}>→ 复习：{stepTitle?.(q.reviewStepId) ?? q.reviewStepId}</Link>}
          </div>
        );
      })}
      <button className="btn primary" onClick={onBack}>返回考核首页</button>
    </div>
  );
}
