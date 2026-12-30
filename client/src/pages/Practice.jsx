import { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import api from '../services/api';

export default function Practice() {
  const [quizzes, setQuizzes] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [subject, setSubject] = useState('');
  const [stage, setStage] = useState('All');
  const [q, setQ] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get('/quizzes').then(r => setQuizzes(r.data)).catch(() => {});
    api.get('/subjects').then(r => setSubjects(r.data)).catch(() => {});
  }, []);

  const start = async id => {
    const { data } = await api.get(`/quizzes/${id}`);
    setQuiz(data); setAnswers({}); setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const submit = async () => {
    setBusy(true);
    try {
      const payload = Object.entries(answers).map(([questionId, selectedIndex]) => ({ questionId, selectedIndex }));
      const { data } = await api.post(`/quizzes/${quiz._id}/submit`, { answers: payload });
      setResult(data);
    } finally { setBusy(false); }
  };

  const visible = quizzes.filter(item =>
    (!subject || String(item.subject?._id || item.subject) === subject) &&
    (stage === 'All' || item.stage === stage || item.stage === 'Prelims & Mains') &&
    (!q.trim() || `${item.title} ${item.description} ${item.subject?.name || ''}`.toLowerCase().includes(q.trim().toLowerCase()))
  );

  if (!quiz) return (
    <>
      <section className="page-intro">
        <div className="eyebrow">TEST YOUR UNDERSTANDING</div>
        <h1 className="display-title">Practice room.</h1>
        <p className="intro-copy">Subject-wise sets and full BPSC mocks with detailed explanations. No guesswork.</p>
      </section>
      <div className="search-field compact-search">
        <Search size={16} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search practice sets…" aria-label="Search practice sets" />
      </div>
      <div className="filter-row">
        <div className="chip-group">
          {['All', 'Prelims', 'Mains'].map(s => <button key={s} className={`chip ${stage === s ? 'active' : ''}`} onClick={() => setStage(s)}>{s}</button>)}
        </div>
        <span className="micro-meta">{visible.length} sets</span>
      </div>
      <select className="select-field" value={subject} onChange={e => setSubject(e.target.value)} aria-label="Filter by subject">
        <option value="">All subjects &amp; mixed sets</option>
        {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
      </select>
      <div className="quiz-list">
        {visible.map(item => (
          <button className="quiz-card" key={item._id} onClick={() => start(item._id)}>
            <span>
              <span className="eyebrow">{item.subject?.name || 'MIXED MOCK'} · {item.stage} · {item.difficulty}</span>
              <b>{item.title}</b>
              <small>{item.questionCount} questions · {item.description}</small>
            </span>
            <ArrowRight />
          </button>
        ))}
      </div>
      {!visible.length && <div className="empty-state">No practice sets matched your filters.</div>}
    </>
  );

  return (
    <>
      <button className="back-link plain-button" onClick={() => setQuiz(null)}>← All practice sets</button>
      <section className="page-intro">
        <div className="eyebrow">{quiz.subject?.name || 'FULL SYLLABUS'} · {quiz.stage} · {quiz.difficulty}</div>
        <h1 className="serif-heading">{quiz.title}</h1>
        <p className="intro-copy">Choose one answer for each question, then submit.</p>
      </section>
      {!result ? quiz.questions.map((question, i) => (
        <section className="quiz-question" key={question._id}>
          <div className="eyebrow">QUESTION {i + 1} OF {quiz.questions.length}{question.topicLabel ? ` · ${question.topicLabel}` : ''}</div>
          <h2>{question.prompt}</h2>
          <div className="answer-list">
            {question.options.map((o, j) => (
              <button key={j} className={`answer-option ${answers[question._id] === j ? 'selected' : ''}`}
                onClick={() => setAnswers(a => ({ ...a, [question._id]: j }))}>
                <span>{String.fromCharCode(65 + j)}</span>{o}
              </button>
            ))}
          </div>
        </section>
      )) : (
        <section className="result-panel">
          <div className="eyebrow">YOUR RESULT</div>
          <strong className="result-score">{result.score}<small> / {result.total}</small></strong>
          <h2>{result.percentage >= 80 ? 'Strong work.' : result.percentage >= 50 ? 'Good effort. Keep going.' : 'A useful first attempt.'}</h2>
          <p className="intro-copy">You scored {result.percentage}%. Review the explanations below to strengthen your fundamentals.</p>
          {result.results.map((r, i) => (
            <div className="result-explanation" key={r.questionId}>
              <b>Question {i + 1} · {r.correct ? 'Correct' : 'Review this'}</b>
              <p>{r.explanation}</p>
            </div>
          ))}
          <button className="button button-dark" onClick={() => { setQuiz(null); setResult(null); }}><RotateCcw size={15} /> Back to practice</button>
        </section>
      )}
      {!result && (
        <button className="button button-dark submit-quiz" disabled={busy || Object.keys(answers).length !== quiz.questions.length} onClick={submit}>
          {busy ? 'Submitting…' : 'Submit answers'} <ArrowRight size={15} />
        </button>
      )}
    </>
  );
}
