import { polityHistoryLibrary } from './bpsc/libraryPolityHistory.js';
import { geoEconSciLibrary } from './bpsc/libraryGeoEconSci.js';
import { mainsSkillsLibrary, mixedMocks } from './bpsc/libraryMainsSkills.js';

export const bpscLibrary = [...polityHistoryLibrary, ...geoEconSciLibrary, ...mainsSkillsLibrary];
export { mixedMocks };

export const slugify = text => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Flattens the curriculum definitions into database-ready documents.
export function flattenLibrary(library) {
  const subjects = [];
  const topics = [];
  const lessons = [];
  const quizzes = [];

  library.forEach((s, subjectOrder) => {
    const subjectSlug = s.slug || slugify(s.name);
    subjects.push({
      name: s.name,
      slug: subjectSlug,
      code: s.code || '',
      description: s.description || '',
      stage: s.stage || 'Prelims & Mains',
      order: subjectOrder,
      published: true
    });

    s.topics.forEach((t, topicOrder) => {
      const topicSlug = t.slug || slugify(t.title);
      topics.push({
        subjectSlug,
        title: t.title,
        slug: topicSlug,
        description: t.description || '',
        stage: t.stage || s.stage || 'Prelims & Mains',
        order: topicOrder,
        published: true
      });

      t.lessons.forEach((l, lessonOrder) => {
        const bodyChars = (l.sections || []).reduce((sum, sec) => sum + (sec.body?.length || 0), 0);
        lessons.push({
          subjectSlug,
          topicSlug,
          title: l.title,
          slug: l.slug || slugify(l.title),
          subtitle: l.subtitle || '',
          stage: l.stage || t.stage || s.stage || 'Prelims & Mains',
          tags: [s.code || s.name, subjectSlug, ...(l.tags || [])].filter(Boolean),
          readingMinutes: l.readingMinutes || Math.max(3, Math.round(bodyChars / 180)),
          order: lessonOrder,
          sections: l.sections || [],
          keyFact: l.keyFact || { value: '', label: '' },
          checkQuestion: l.checkQuestion || null,
          published: true
        });
      });

      (t.quizzes || []).forEach(q => quizzes.push({ ...q, subjectSlug }));
    });

    (s.quizzes || []).forEach(q => quizzes.push({ ...q, subjectSlug }));
  });

  return { subjects, topics, lessons, quizzes };
}
