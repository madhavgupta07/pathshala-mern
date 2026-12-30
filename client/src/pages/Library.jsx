import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock3, Search, BookOpen, Layers, FileQuestion, Sparkles, X } from 'lucide-react';
import api from '../services/api';

const STAGES = ['All', 'Prelims', 'Mains'];

export default function Library() {
  const navigate = useNavigate();
  const [overview, setOverview] = useState(null);
  const [q, setQ] = useState('');
  const [stage, setStage] = useState('All');
  const [subject, setSubject] = useState('');
  const [lessons, setLessons] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/library').then(r => setOverview(r.data)).catch(() => setError('Could not load the BPSC library.'));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: 12 };
    if (q.trim()) params.q = q.trim();
    if (stage !== 'All') params.stage = stage;
    if (subject) params.subject = subject;
    api.get('/lessons', { params })
      .then(r => { setLessons(r.data.lessons); setTotal(r.data.total); setError(''); })
      .catch(() => setError('Could not load lessons.'))
      .finally(() => setLoading(false));
  }, [q, stage, subject, page]);

  const stats = overview?.stats;
  const subjects = overview?.subjects || [];

  return (
    <>
      <section className="page-intro library-intro">
        <div className="eyebrow">COMPLETE BPSC CONTENT LIBRARY</div>
        <h1 className="display-title">The syllabus,<br />mapped out.</h1>
        <p className="intro-copy">Every subject, topic, lesson and practice set you need for BPSC Prelims and Mains — organised in one place and searchable instantly.</p>
      </section>

      {stats && (
        <div className="library-stats">
          <div><BookOpen size={16} /><strong>{stats.subjects}</strong><small>Subjects</small></div>
          <div><Layers size={16} /><strong>{stats.topics}</strong><small>Topics</small></div>
          <div><Sparkles size={16} /><strong>{stats.lessons}</strong><small>Lessons</small></div>
          <div><FileQuestion size={16} /><strong>{stats.questions}</strong><small>Practice questions</small></div>
        </div>
      )}
      {error && <p className="notice error">{error}</p>}

      <section className="library-search-wrap">
        <div className="search-field">
          <Search size={17} />
          <input
            value={q}
            onChange={e => { setQ(e.target.value); setPage(1); }}
            placeholder="Search lessons, topics, facts or subjects…"
            aria-label="Search the BPSC library"
          />
          {q && <button className="clear-search" onClick={() => { setQ(''); setPage(1); }} aria-label="Clear search"><X size={15} /></button>}
        </div>
        <div className="filter-row">
          <div className="chip-group">
            {STAGES.map(s => (
              <button key={s} className={`chip ${stage === s ? 'active' : ''}`} onClick={() => { setStage(s); setPage(1); }}>{s}</button>
            ))}
          </div>
          <Link to="/practice" className="text-link">Go to practice sets <ArrowRight size={14} /></Link>
        </div>
      </section>

      <h2 className="section-title">Browse by subject</h2>
      <div className="subject-grid">
        {subjects.map((s, i) => (
          <Link key={s._id} to={`/subjects/${s.slug}`} className={`subject-card ${subject === s.slug ? 'selected' : ''}`}
            onClick={() => { setSubject(subject === s.slug ? '' : s.slug); setPage(1); }}>
            <div className="subject-card-top">
              <span className="subject-code">{s.code || String(i + 1).padStart(2, '0')}</span>
              <span className="stage-tag">{s.stage}</span>
            </div>
            <b>{s.name}</b>
            <small>{s.description}</small>
            <div className="subject-card-foot">
              <span>{s.topicCount} topics · {s.lessonCount} lessons</span>
              <ArrowRight size={15} />
            </div>
          </Link>
        ))}
      </div>
      {subject && (
        <div className="active-filter">
          Showing lessons from <b>{subjects.find(s => s.slug === subject)?.name || subject}</b>
          <button className="text-link" onClick={() => { setSubject(''); setPage(1); }}>Clear filter <X size={13} /></button>
        </div>
      )}

      <div className="section-heading library-lessons-heading">
        <h2>{q ? `Search results (${total})` : 'Lessons in the library'}</h2>
        <span className="micro-meta">{total} lesson{total === 1 ? '' : 's'}</span>
      </div>

      {loading ? <div className="loading-state">Loading lessons…</div> : lessons.length ? (
        <div className="lesson-list">
          {lessons.map((lesson, index) => (
            <Link to={`/lesson/${lesson._id}`} className="lesson-row" key={lesson._id}>
              <span className="lesson-index">{String((page - 1) * 12 + index + 1).padStart(2, '0')}</span>
              <span className="lesson-info">
                <span className="eyebrow">{lesson.subject?.name} · {lesson.topic?.title}</span>
                <b>{lesson.title}</b>
                <small>{lesson.subtitle}</small>
              </span>
              <span className="lesson-meta">
                <span className="stage-tag">{lesson.stage}</span>
                <span><Clock3 size={13} />{lesson.readingMinutes} min</span>
                <ArrowRight size={17} />
              </span>
            </Link>
          ))}
        </div>
      ) : <div className="empty-state">No lessons matched your filters. Try another keyword or clear the subject filter.</div>}

      {total > 12 && (
        <div className="pagination">
          <button className="button button-light" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Previous</button>
          <span className="micro-meta">Page {page} of {Math.ceil(total / 12)}</span>
          <button className="button button-light" disabled={page >= Math.ceil(total / 12)} onClick={() => setPage(p => p + 1)}>Next</button>
        </div>
      )}

      {overview?.quizzes?.length > 0 && (
        <section className="library-quiz-shelf">
          <div className="section-heading">
            <h2>Practice sets</h2>
            <Link to="/practice" className="text-link">All {stats.quizzes} sets <ArrowRight size={14} /></Link>
          </div>
          <div className="quiz-shelf-grid">
            {overview.quizzes.map(quiz => (
              <button key={quiz._id} className="quiz-shelf-card" onClick={() => navigate('/practice')}>
                <span className="eyebrow">{quiz.subject?.name || 'MIXED'} · {quiz.stage}</span>
                <b>{quiz.title}</b>
                <small>{quiz.questionCount} questions · {quiz.difficulty}</small>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
