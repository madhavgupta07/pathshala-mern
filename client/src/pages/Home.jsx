import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Shield } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  const [lessons, setLessons] = useState([]);
  const [stats, setStats] = useState(null);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/lessons?limit=6').then(r => setLessons(r.data.lessons || [])).catch(() => setError('Could not load lessons. Check that the API and database are running.'));
    api.get('/library').then(r => setStats(r.data.stats)).catch(() => {});
    api.get('/progress/me').then(r => setProgress(r.data)).catch(() => {});
  }, []);

  return (
    <>
      <section className="intro">
        <div className="eyebrow">YOUR BPSC STUDY SPACE</div>
        <h1 className="display-title">Make today<br />count{user?.name ? `, ${user.name.split(' ')[0]}` : ''}.</h1>
        <p className="intro-copy">The full BPSC syllabus in focused lessons, with practice sets that explain every answer.</p>
      </section>

      <section className="stats-strip">
        <div><span className="eyebrow">LESSONS COMPLETED</span><strong>{progress?.summary?.lessonsCompleted ?? 0}</strong></div>
        <div><span className="eyebrow">QUIZ ACCURACY</span><strong>{progress?.summary?.accuracy == null ? '—' : `${progress.summary.accuracy}%`}</strong></div>
      </section>

      {stats && (
        <section className="home-library-banner">
          <div>
            <span className="eyebrow">FULL BPSC CONTENT LIBRARY</span>
            <h3>{stats.subjects} subjects · {stats.topics} topics · {stats.lessons} lessons</h3>
            <p>{stats.quizzes} practice sets with {stats.questions} explained questions for Prelims and Mains.</p>
          </div>
          <Link to="/library" className="button button-dark">Explore library <ArrowRight size={15} /></Link>
        </section>
      )}

      <div className="section-heading">
        <h2>Continue learning</h2>
        <Link to="/library" className="text-link">All lessons <ArrowRight size={14} /></Link>
      </div>
      {error && <p className="notice error">{error}</p>}
      <div className="lesson-list">
        {lessons.map((lesson, index) => (
          <Link to={`/lesson/${lesson._id}`} className="lesson-row" key={lesson._id}>
            <span className="lesson-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="lesson-info">
              <span className="eyebrow">{lesson.subject?.name} · {lesson.topic?.title}</span>
              <b>{lesson.title}</b>
              <small>{lesson.subtitle}</small>
            </span>
            <span className="lesson-meta">
              <span><Clock3 size={13} />{lesson.readingMinutes} min</span>
              <ArrowRight size={17} />
            </span>
          </Link>
        ))}
      </div>

      <section className="callout">
        <span className="eyebrow">A QUICK CHECK</span>
        <h3>Ready to test what you know?</h3>
        <p>Try a mixed BPSC Prelims mock or a subject-specific practice set.</p>
        <Link to="/practice" className="button button-dark">Start practice <ArrowRight size={15} /></Link>
      </section>

      {user?.role === 'admin' && (
        <section className="admin-quick-link">
          <div><span className="eyebrow">CONTENT MANAGEMENT</span><h3>Manage the BPSC library</h3><p>Add, edit and publish subjects, topics, lessons and quizzes.</p></div>
          <Link to="/admin" className="button button-light"><Shield size={15} /> Open admin dashboard</Link>
        </section>
      )}
    </>
  );
}
