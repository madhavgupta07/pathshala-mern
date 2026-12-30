import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight, BookOpen, Eye, EyeOff, FileQuestion, Layers, LayoutDashboard, ListTree,
  Pencil, Plus, Search, Shield, Trash2, Users, X
} from 'lucide-react';
import api from '../services/api';

const STAGES = ['Prelims', 'Mains', 'Prelims & Mains'];
const DIFFICULTIES = ['Easy', 'Moderate', 'Advanced'];
const TABS = [
  ['overview', 'Overview', LayoutDashboard],
  ['subjects', 'Subjects', Layers],
  ['topics', 'Topics', ListTree],
  ['lessons', 'Lessons', BookOpen],
  ['quizzes', 'Quizzes', FileQuestion],
  ['users', 'Users', Users]
];

const emptyQuestion = (topicLabel = '') => ({
  topicLabel, prompt: '', options: ['', '', '', ''], correctIndex: 0, explanation: ''
});
const defaults = {
  subjects: { name: '', slug: '', code: '', description: '', stage: 'Prelims & Mains', published: true, order: 0 },
  topics: { subject: '', title: '', slug: '', description: '', stage: 'Prelims & Mains', published: true, order: 0 },
  lessons: {
    subject: '', topic: '', title: '', slug: '', subtitle: '', stage: 'Prelims & Mains',
    readingMinutes: 4, tags: '', published: true,
    sections: [{ heading: 'The essential idea', body: '' }],
    keyFact: { value: '', label: '' },
    checkQuestion: emptyQuestion()
  },
  quizzes: {
    title: '', description: '', subject: '', stage: 'Prelims', difficulty: 'Moderate',
    published: true, questions: [emptyQuestion()]
  }
};

function Modal({ title, onClose, children, wide }) {
  return (
    <div className="modal-backdrop" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal-panel ${wide ? 'wide' : ''}`}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

function QuestionEditor({ question, index, onChange, onRemove, allowRemove }) {
  const setField = (key, value) => onChange({ ...question, [key]: value });
  const setOption = (i, value) => {
    const options = [...question.options];
    options[i] = value;
    setField('options', options);
  };
  return (
    <div className="editor-block">
      <div className="editor-block-head">
        <b>Question {index + 1}</b>
        {allowRemove && <button type="button" className="text-link danger-link" onClick={onRemove}><Trash2 size={13} /> Remove</button>}
      </div>
      <div className="form-grid two">
        <label className="form-field">Topic label<input value={question.topicLabel || ''} onChange={e => setField('topicLabel', e.target.value)} placeholder="e.g. POLITY" /></label>
        <label className="form-field">Correct option
          <select value={question.correctIndex ?? 0} onChange={e => setField('correctIndex', Number(e.target.value))}>
            {(question.options || []).map((_, i) => <option key={i} value={i}>{String.fromCharCode(65 + i)}</option>)}
          </select>
        </label>
      </div>
      <label className="form-field">Question prompt<textarea rows={2} value={question.prompt || ''} onChange={e => setField('prompt', e.target.value)} required /></label>
      <div className="form-grid two">
        {(question.options || ['', '', '', '']).map((opt, i) => (
          <label className="form-field" key={i}>Option {String.fromCharCode(65 + i)}
            <input value={opt} onChange={e => setOption(i, e.target.value)} required />
          </label>
        ))}
      </div>
      <label className="form-field">Explanation<textarea rows={2} value={question.explanation || ''} onChange={e => setField('explanation', e.target.value)} /></label>
    </div>
  );
}

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [items, setItems] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadOverview = useCallback(async () => {
    try { const { data } = await api.get('/admin/overview'); setOverview(data); setError(''); }
    catch (err) { setError(err.response?.data?.message || 'Could not load overview.'); }
  }, []);

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      if (tab === 'overview') return await loadOverview();
      const endpoint = `/admin/${tab}`;
      const params = {};
      if (search.trim() && tab !== 'subjects' && tab !== 'quizzes' && tab !== 'users') params.q = search.trim();
      if (filterSubject && (tab === 'topics' || tab === 'lessons')) params.subject = filterSubject;
      const { data } = await api.get(endpoint, { params });
      setItems(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load content.');
    } finally { setLoading(false); }
  }, [tab, search, filterSubject, loadOverview]);

  useEffect(() => {
    api.get('/admin/subjects').then(r => setSubjects(r.data)).catch(() => {});
    api.get('/admin/topics').then(r => setTopics(r.data)).catch(() => {});
  }, []);

  useEffect(() => { setSearch(''); setFilterSubject(''); loadItems(); }, [tab, loadItems]);

  const flash = message => { setNotice(message); setTimeout(() => setNotice(''), 3500); };

  const openCreate = (entity = tab) => {
    const base = JSON.parse(JSON.stringify(defaults[entity]));
    if (entity === 'topics' || entity === 'lessons') base.subject = subjects[0]?._id || '';
    if (entity === 'lessons') base.topic = topics.find(t => t.subject === base.subject)?._id || '';
    if (entity === 'quizzes') base.subject = '';
    setEditingId(null);
    setForm(base);
  };

  const openEdit = item => {
    const copy = JSON.parse(JSON.stringify(item));
    if (tab === 'lessons') {
      copy.tags = Array.isArray(copy.tags) ? copy.tags.join(', ') : '';
      copy.checkQuestion = copy.checkQuestion || emptyQuestion();
      copy.keyFact = copy.keyFact || { value: '', label: '' };
      copy.sections = copy.sections?.length ? copy.sections : [{ heading: 'The essential idea', body: '' }];
    }
    if (tab === 'quizzes') {
      copy.questions = copy.questions?.length ? copy.questions : [emptyQuestion()];
    }
    setEditingId(item._id);
    setForm(copy);
  };

  const updateForm = patch => setForm(f => ({ ...f, ...patch }));

  const save = async e => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form };
      if (tab === 'lessons') {
        payload.tags = String(form.tags || '').split(',').map(t => t.trim()).filter(Boolean);
        if (!form.checkQuestion?.prompt?.trim()) delete payload.checkQuestion;
        if (!form.keyFact?.value?.trim()) delete payload.keyFact;
      }
      if (editingId) await api.put(`/admin/${tab}/${editingId}`, payload);
      else await api.post(`/admin/${tab}`, payload);
      setForm(null);
      flash(`${tab.slice(0, -1)} ${editingId ? 'updated' : 'created'} successfully.`);
      await loadItems();
      if (tab !== 'users') {
        const [s, t] = await Promise.all([api.get('/admin/subjects'), api.get('/admin/topics')]);
        setSubjects(s.data); setTopics(t.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save changes.');
    } finally { setSaving(false); }
  };

  const remove = async item => {
    if (!window.confirm(`Delete "${item.title || item.name || item.email}"? This also removes dependent content and is irreversible.`)) return;
    try {
      await api.delete(`/admin/${tab}/${item._id}`);
      flash('Deleted successfully.');
      await loadItems();
      const [s, t] = await Promise.all([api.get('/admin/subjects'), api.get('/admin/topics')]);
      setSubjects(s.data); setTopics(t.data);
    } catch (err) { setError(err.response?.data?.message || 'Could not delete.'); }
  };

  const togglePublish = async item => {
    try {
      await api.put(`/admin/${tab}/${item._id}`, { published: !item.published });
      await loadItems();
      flash(item.published ? 'Moved to drafts.' : 'Published.');
    } catch (err) { setError(err.response?.data?.message || 'Could not update publish status.'); }
  };

  const toggleRole = async user => {
    const role = user.role === 'admin' ? 'student' : 'admin';
    try {
      await api.patch(`/admin/users/${user._id}/role`, { role });
      await loadItems();
      flash(`${user.name} is now ${role}.`);
    } catch (err) { setError(err.response?.data?.message || 'Could not update role.'); }
  };

  const availableTopics = topics.filter(t => !form?.subject || t.subject === form.subject || t.subject?._id === form.subject);

  return (
    <div className="admin-page">
      <section className="page-intro admin-intro">
        <div className="eyebrow"><Shield size={12} /> CONTENT MANAGEMENT</div>
        <h1 className="display-title">Admin desk.</h1>
        <p className="intro-copy">Curate the BPSC content library: subjects, topics, lessons, practice quizzes and user roles.</p>
      </section>

      <nav className="admin-tabs">
        {TABS.map(([key, label, Icon]) => (
          <button key={key} className={`admin-tab ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </nav>

      {notice && <p className="notice success">{notice}</p>}
      {error && <p className="notice error">{error}</p>}

      {tab === 'overview' && overview && (
        <>
          <div className="admin-kpi-grid">
            {[
              ['Subjects', overview.stats.subjects], ['Topics', overview.stats.topics],
              ['Lessons', overview.stats.lessons], ['Quizzes', overview.stats.quizzes],
              ['Questions', overview.stats.questions], ['Users', overview.stats.users]
            ].map(([label, value]) => (
              <div key={label} className="admin-kpi"><span className="eyebrow">{label}</span><strong>{value}</strong></div>
            ))}
          </div>
          <div className="admin-panels">
            <section className="admin-panel">
              <div className="section-heading"><h2>Content by subject</h2><button className="text-link" onClick={() => setTab('subjects')}>Manage <ArrowRight size={14} /></button></div>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Subject</th><th>Code</th><th>Topics</th><th>Lessons</th><th>Quizzes</th><th>Status</th></tr></thead>
                  <tbody>
                    {overview.subjectBreakdown.map(s => (
                      <tr key={s._id}>
                        <td><b>{s.name}</b></td><td>{s.code || '—'}</td><td>{s.topics}</td><td>{s.lessons}</td><td>{s.quizzes}</td>
                        <td><span className={`status-pill ${s.published ? 'live' : 'draft'}`}>{s.published ? 'Live' : 'Draft'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section className="admin-panel">
              <div className="section-heading"><h2>Publish status</h2></div>
              <div className="status-list">
                <div><span>Published lessons</span><b>{overview.stats.publishedLessons}</b></div>
                <div><span>Draft lessons</span><b>{overview.stats.draftLessons}</b></div>
                <div><span>Published quizzes</span><b>{overview.stats.publishedQuizzes}</b></div>
                <div><span>Draft quizzes</span><b>{overview.stats.draftQuizzes}</b></div>
                <div><span>Admin accounts</span><b>{overview.stats.admins}</b></div>
              </div>
              <div className="admin-actions-row">
                <button className="button button-dark" onClick={() => { setTab('lessons'); openCreate('lessons'); }}><Plus size={15} /> New lesson</button>
                <button className="button button-light" onClick={() => { setTab('quizzes'); openCreate('quizzes'); }}><Plus size={15} /> New quiz</button>
              </div>
            </section>
          </div>
        </>
      )}

      {tab !== 'overview' && (
        <>
          <div className="admin-toolbar">
            {tab !== 'subjects' && tab !== 'quizzes' && tab !== 'users' && (
              <div className="search-field compact-search admin-search">
                <Search size={16} />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${tab}…`} aria-label={`Search ${tab}`} />
              </div>
            )}
            {(tab === 'topics' || tab === 'lessons') && (
              <select className="select-field" value={filterSubject} onChange={e => setFilterSubject(e.target.value)} aria-label="Filter by subject">
                <option value="">All subjects</option>
                {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
            )}
            <button className="button button-dark" onClick={openCreate}><Plus size={15} /> New {tab.slice(0, -1)}</button>
          </div>

          {loading ? <div className="loading-state">Loading…</div> : (
            <div className="admin-list">
              {items.map(item => (
                <div className="admin-row" key={item._id}>
                  <div className="admin-row-main">
                    <div className="eyebrow">
                      {tab === 'subjects' && `${item.code || 'SUBJECT'} · ${item.stage} · ${item.topicCount} topics · ${item.lessonCount} lessons`}
                      {tab === 'topics' && `${item.subject?.name || 'Subject'} · ${item.lessonCount} lessons · ${item.stage}`}
                      {tab === 'lessons' && `${item.subject?.name || 'Subject'} · ${item.topic?.title || 'Topic'} · ${item.stage} · ${item.readingMinutes} min`}
                      {tab === 'quizzes' && `${item.subject?.name || 'Mixed mock'} · ${item.stage} · ${item.difficulty} · ${item.questionCount} questions`}
                      {tab === 'users' && `${item.email} · Joined ${new Date(item.createdAt).toLocaleDateString()}`}
                    </div>
                    <b>{item.title || item.name}</b>
                    {item.subtitle && <small>{item.subtitle}</small>}
                    {item.description && <small>{item.description}</small>}
                  </div>
                  <div className="admin-row-actions">
                    {tab === 'users' ? (
                      <button className={`status-pill ${item.role === 'admin' ? 'live' : 'draft'}`} onClick={() => toggleRole(item)}>
                        {item.role === 'admin' ? 'Admin · Demote' : 'Student · Promote'}
                      </button>
                    ) : (
                      <>
                        <span className={`status-pill ${item.published ? 'live' : 'draft'}`}>{item.published ? 'Live' : 'Draft'}</span>
                        <button className="icon-button" title={item.published ? 'Unpublish' : 'Publish'} onClick={() => togglePublish(item)}>
                          {item.published ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                        <button className="icon-button" title="Edit" onClick={() => openEdit(item)}><Pencil size={16} /></button>
                        <button className="icon-button danger" title="Delete" onClick={() => remove(item)}><Trash2 size={16} /></button>
                      </>
                    )}
                  </div>
                </div>
              ))}
              {!items.length && <div className="empty-state">No {tab} found.</div>}
            </div>
          )}
        </>
      )}

      {form && (
        <Modal title={`${editingId ? 'Edit' : 'Create'} ${tab.slice(0, -1)}`} wide={tab === 'lessons' || tab === 'quizzes'} onClose={() => setForm(null)}>
          <form onSubmit={save} className="admin-form">
            {tab === 'subjects' && (
              <>
                <div className="form-grid two">
                  <label className="form-field">Name<input value={form.name} onChange={e => updateForm({ name: e.target.value, ...(!editingId && !form.slug ? { slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') } : {}) })} required /></label>
                  <label className="form-field">Slug<input value={form.slug} onChange={e => updateForm({ slug: e.target.value })} required /></label>
                  <label className="form-field">Code<input value={form.code} onChange={e => updateForm({ code: e.target.value })} placeholder="e.g. GS-1" /></label>
                  <label className="form-field">Stage<select value={form.stage} onChange={e => updateForm({ stage: e.target.value })}>{STAGES.map(s => <option key={s}>{s}</option>)}</select></label>
                  <label className="form-field">Display order<input type="number" value={form.order} onChange={e => updateForm({ order: Number(e.target.value) })} /></label>
                  <label className="form-field checkbox-field"><input type="checkbox" checked={!!form.published} onChange={e => updateForm({ published: e.target.checked })} /> Published</label>
                </div>
                <label className="form-field">Description<textarea rows={3} value={form.description} onChange={e => updateForm({ description: e.target.value })} /></label>
              </>
            )}

            {tab === 'topics' && (
              <>
                <div className="form-grid two">
                  <label className="form-field">Subject<select value={form.subject} onChange={e => updateForm({ subject: e.target.value })} required>
                    <option value="">Select subject</option>
                    {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                  </select></label>
                  <label className="form-field">Stage<select value={form.stage} onChange={e => updateForm({ stage: e.target.value })}>{STAGES.map(s => <option key={s}>{s}</option>)}</select></label>
                  <label className="form-field">Title<input value={form.title} onChange={e => updateForm({ title: e.target.value, ...(!editingId ? { slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') } : {}) })} required /></label>
                  <label className="form-field">Slug<input value={form.slug} onChange={e => updateForm({ slug: e.target.value })} required /></label>
                  <label className="form-field">Display order<input type="number" value={form.order} onChange={e => updateForm({ order: Number(e.target.value) })} /></label>
                  <label className="form-field checkbox-field"><input type="checkbox" checked={!!form.published} onChange={e => updateForm({ published: e.target.checked })} /> Published</label>
                </div>
                <label className="form-field">Description<textarea rows={2} value={form.description} onChange={e => updateForm({ description: e.target.value })} /></label>
              </>
            )}

            {tab === 'lessons' && (
              <>
                <div className="form-grid three">
                  <label className="form-field">Subject<select value={form.subject} onChange={e => updateForm({ subject: e.target.value, topic: '' })} required>
                    <option value="">Select subject</option>
                    {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                  </select></label>
                  <label className="form-field">Topic<select value={form.topic} onChange={e => updateForm({ topic: e.target.value })} required>
                    <option value="">Select topic</option>
                    {availableTopics.map(t => <option key={t._id} value={t._id}>{t.title}</option>)}
                  </select></label>
                  <label className="form-field">Stage<select value={form.stage} onChange={e => updateForm({ stage: e.target.value })}>{STAGES.map(s => <option key={s}>{s}</option>)}</select></label>
                </div>
                <div className="form-grid two">
                  <label className="form-field">Title<input value={form.title} onChange={e => updateForm({ title: e.target.value, ...(!editingId && !form.slug ? { slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-') } : {}) })} required /></label>
                  <label className="form-field">Slug<input value={form.slug} onChange={e => updateForm({ slug: e.target.value })} required /></label>
                  <label className="form-field">Subtitle<input value={form.subtitle} onChange={e => updateForm({ subtitle: e.target.value })} /></label>
                  <label className="form-field">Reading minutes<input type="number" min="1" value={form.readingMinutes} onChange={e => updateForm({ readingMinutes: Number(e.target.value) })} /></label>
                  <label className="form-field">Tags (comma separated)<input value={form.tags} onChange={e => updateForm({ tags: e.target.value })} placeholder="GS-1, polity, prelims" /></label>
                  <label className="form-field checkbox-field"><input type="checkbox" checked={!!form.published} onChange={e => updateForm({ published: e.target.checked })} /> Published</label>
                </div>
                <div className="editor-section-head">
                  <b>Lesson sections</b>
                  <button type="button" className="text-link" onClick={() => updateForm({ sections: [...(form.sections || []), { heading: '', body: '' }] })}><Plus size={13} /> Add section</button>
                </div>
                {(form.sections || []).map((sec, i) => (
                  <div className="editor-block" key={i}>
                    <div className="editor-block-head">
                      <b>Section {i + 1}</b>
                      {form.sections.length > 1 && <button type="button" className="text-link danger-link" onClick={() => updateForm({ sections: form.sections.filter((_, j) => j !== i) })}><Trash2 size={13} /> Remove</button>}
                    </div>
                    <label className="form-field">Heading<input value={sec.heading} onChange={e => {
                      const sections = [...form.sections]; sections[i] = { ...sec, heading: e.target.value }; updateForm({ sections });
                    }} /></label>
                    <label className="form-field">Body<textarea rows={4} value={sec.body} onChange={e => {
                      const sections = [...form.sections]; sections[i] = { ...sec, body: e.target.value }; updateForm({ sections });
                    }} /></label>
                  </div>
                ))}
                <div className="form-grid two">
                  <label className="form-field">Key fact value<input value={form.keyFact?.value || ''} onChange={e => updateForm({ keyFact: { ...form.keyFact, value: e.target.value } })} placeholder="e.g. 26 January 1950" /></label>
                  <label className="form-field">Key fact label<input value={form.keyFact?.label || ''} onChange={e => updateForm({ keyFact: { ...form.keyFact, label: e.target.value } })} /></label>
                </div>
                <QuestionEditor
                  question={form.checkQuestion || emptyQuestion()}
                  index={0}
                  allowRemove={false}
                  onChange={checkQuestion => updateForm({ checkQuestion })}
                />
              </>
            )}

            {tab === 'quizzes' && (
              <>
                <div className="form-grid two">
                  <label className="form-field">Title<input value={form.title} onChange={e => updateForm({ title: e.target.value })} required /></label>
                  <label className="form-field">Subject<select value={form.subject || ''} onChange={e => updateForm({ subject: e.target.value })}>
                    <option value="">Mixed / Full syllabus</option>
                    {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                  </select></label>
                  <label className="form-field">Stage<select value={form.stage} onChange={e => updateForm({ stage: e.target.value })}>{STAGES.map(s => <option key={s}>{s}</option>)}</select></label>
                  <label className="form-field">Difficulty<select value={form.difficulty} onChange={e => updateForm({ difficulty: e.target.value })}>{DIFFICULTIES.map(s => <option key={s}>{s}</option>)}</select></label>
                </div>
                <label className="form-field">Description<textarea rows={2} value={form.description} onChange={e => updateForm({ description: e.target.value })} /></label>
                <label className="form-field checkbox-field"><input type="checkbox" checked={!!form.published} onChange={e => updateForm({ published: e.target.checked })} /> Published</label>
                <div className="editor-section-head">
                  <b>Questions ({form.questions?.length || 0})</b>
                  <button type="button" className="text-link" onClick={() => updateForm({ questions: [...(form.questions || []), emptyQuestion()] })}><Plus size={13} /> Add question</button>
                </div>
                {(form.questions || []).map((question, i) => (
                  <QuestionEditor
                    key={question._id || i}
                    question={question}
                    index={i}
                    allowRemove={form.questions.length > 1}
                    onChange={updated => {
                      const questions = [...form.questions]; questions[i] = updated; updateForm({ questions });
                    }}
                    onRemove={() => updateForm({ questions: form.questions.filter((_, j) => j !== i) })}
                  />
                ))}
              </>
            )}

            <div className="modal-footer">
              <button type="button" className="button button-light" onClick={() => setForm(null)}>Cancel</button>
              <button type="submit" className="button button-dark" disabled={saving}>{saving ? 'Saving…' : editingId ? 'Save changes' : 'Create'}</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
