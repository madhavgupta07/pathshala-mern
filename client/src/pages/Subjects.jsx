import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Layers } from 'lucide-react';
import api from '../services/api';

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [q, setQ] = useState('');
  const [stage, setStage] = useState('All');
  useEffect(() => { api.get('/subjects').then(r => setSubjects(r.data)).catch(() => {}); }, []);

  const visible = subjects.filter(s =>
    (stage === 'All' || s.stage === stage || s.stage === 'Prelims & Mains') &&
    (!q.trim() || `${s.name} ${s.description} ${s.code}`.toLowerCase().includes(q.trim().toLowerCase()))
  );

  return (
    <>
      <section className="page-intro">
        <div className="eyebrow">YOUR SYLLABUS</div>
        <h1 className="display-title">Subjects.</h1>
        <p className="intro-copy">The complete BPSC syllabus, broken into subjects and topics. Choose one and work through it at your own pace.</p>
      </section>
      <div className="search-field compact-search">
        <Search size={16} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Find a subject…" aria-label="Find a subject" />
      </div>
      <div className="filter-row subjects-filter">
        <div className="chip-group">
          {['All', 'Prelims', 'Mains'].map(s => (
            <button key={s} className={`chip ${stage === s ? 'active' : ''}`} onClick={() => setStage(s)}>{s}</button>
          ))}
        </div>
        <Link to="/library" className="text-link">Open full library <ArrowRight size={14} /></Link>
      </div>
      <div className="subject-list">
        {visible.map((s, i) => (
          <Link to={`/subjects/${s.slug}`} key={s._id} className="subject-row">
            <span className="lesson-index">{String(i + 1).padStart(2, '0')}</span>
            <span className="subject-info">
              <span className="eyebrow">{s.code} · {s.stage}</span>
              <b>{s.name}</b>
              <small>{s.description}</small>
            </span>
            <span className="subject-count"><Layers size={13} /> {s.topicCount} topics · {s.lessonCount} lessons <ArrowRight size={15} /></span>
          </Link>
        ))}
      </div>
      {!visible.length && <div className="empty-state">No subjects matched your search.</div>}
    </>
  );
}
