import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock3, Search } from 'lucide-react';
import api from '../services/api';

export default function SubjectDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [q, setQ] = useState('');
  useEffect(() => {
    api.get(`/subjects/${slug}/topics`).then(r => setData(r.data)).catch(() => {});
    api.get(`/lessons?subject=${slug}&limit=100`).then(r => setLessons(r.data.lessons || r.data)).catch(() => {});
  }, [slug]);
  if (!data) return <div className="loading-state">Loading subject…</div>;

  const query = q.trim().toLowerCase();
  const topics = data.topics.filter(t => !query || t.title.toLowerCase().includes(query) || lessons.some(l => l.topic?._id === t._id && (l.title.toLowerCase().includes(query) || l.subtitle?.toLowerCase().includes(query))));

  return (
    <>
      <Link to="/subjects" className="back-link"><ArrowLeft size={15} /> All subjects</Link>
      <section className="page-intro">
        <div className="eyebrow">{data.subject.code || 'SUBJECT GUIDE'} · {data.subject.stage}</div>
        <h1 className="display-title">{data.subject.name}.</h1>
        <p className="intro-copy">{data.subject.description}</p>
        <div className="subject-detail-meta">
          <span>{data.topics.length} topics</span>
          <span>{lessons.length} lessons</span>
          <Link to="/practice" className="text-link">Subject practice <ArrowRight size={14} /></Link>
        </div>
      </section>
      <div className="search-field compact-search">
        <Search size={16} />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Filter topics or lessons…" aria-label="Filter topics or lessons" />
      </div>
      {topics.map((t, i) => {
        const topicLessons = lessons.filter(l => l.topic?._id === t._id && (!query || l.title.toLowerCase().includes(query) || l.subtitle?.toLowerCase().includes(query) || t.title.toLowerCase().includes(query)));
        return (
          <section className="topic-block" key={t._id}>
            <div className="topic-heading">
              <span className="lesson-index">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <b>{t.title}</b>
                <small>{t.description || `${t.lessonCount} lessons`} · {topicLessons.length} shown</small>
              </div>
            </div>
            {topicLessons.map(l => (
              <Link to={`/lesson/${l._id}`} className="topic-lesson" key={l._id}>
                <span>{l.title}</span>
                <span className="topic-lesson-meta"><Clock3 size={13} /> {l.readingMinutes} min <ArrowRight size={15} /></span>
              </Link>
            ))}
            {!topicLessons.length && <p className="topic-empty">No lessons in this topic yet.</p>}
          </section>
        );
      })}
      {!topics.length && <div className="empty-state">No topics matched your search.</div>}
    </>
  );
}
