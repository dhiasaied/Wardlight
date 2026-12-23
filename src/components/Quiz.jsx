import { useMemo, useState } from 'react';
import { mixOptions, shuffle, RULES } from '../learning/progress.js';

/** Four questions with immediate feedback, used at the end of each lesson. */
export default function LessonCheck({ lesson, onScore }) {
  const [round, setRound] = useState(0); const list = useMemo(() => shuffle(lesson.check).map((q) => mixOptions(q)), [lesson, round]); const [picked, setPicked] = useState({}); const [done, setDone] = useState(false);
  const score = list.filter((q, i) => q.options[picked[i]]?.right).length; const answered = Object.keys(picked).length;
  const finish = () => { setDone(true); onScore(score, list.filter((q, i) => !q.options[picked[i]]?.right).map((q) => q.q)); };
  return (
    <div className="check">
      {list.map((q, i) => (
        <fieldset key={q.q + round} className="question"><legend>{q.q}</legend>
          {q.options.map((o, k) => { const chosen = picked[i] === k; const shown = picked[i] !== undefined; return <label key={o.text} className={`answer ${shown && o.right ? 'right' : ''} ${chosen && !o.right ? 'wrong' : ''}`}><input type="radio" name={`q${i}-${round}`} checked={chosen} disabled={shown} onChange={() => setPicked({ ...picked, [i]: k })} />{o.text}</label>; })}
          <div role="status">{picked[i] !== undefined && <p className="why"><strong>{q.options[picked[i]].right ? 'Correct.' : 'Not this one.'}</strong> {q.why}</p>}</div>
        </fieldset>
      ))}
      {!done ? <button className="btn solid big" disabled={answered < list.length} onClick={finish}>{answered < list.length ? `${answered} of ${list.length} answered` : 'Save my result'}</button>
        : <div className={`result ${score >= RULES.lessonPass ? 'ok' : ''}`} role="status"><strong>{score} of {list.length} correct.</strong> {score >= RULES.lessonPass ? 'That is a pass.' : `You need ${RULES.lessonPass}. Read the explanations and try again.`} <button className="btn line" onClick={() => { setPicked({}); setDone(false); setRound(round + 1); }}>Answer again</button></div>}
    </div>
  );
}
