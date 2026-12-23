import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { emptyRecord, isoDay, markLesson, recordTest } from './progress.js';
import { answered, missed } from './review.js';
import { setLanguage, tr } from '../i18n/tr.js';

const id = () => Math.random().toString(36).slice(2, 9);
export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** What belongs to the student and goes into the exported file. */
export const SAVED = [...Object.keys(emptyRecord()), 'notes', 'threads', 'events'];

export const useStore = create(
  persist(
    (set, get) => ({
      ...emptyRecord(),
      notes: {},
      threads: [],
      events: [],
      calm: false,
      lang: 'en',
      size: 1, // text size
      contrast: false,
      timers: [], // repositioning timers, labelled by room and never by name
      dialog: null, // enroll dialog: null or { course, then }
      toast: null,

      openEnroll: (options = {}) => set({ dialog: options }),
      closeEnroll: () => set({ dialog: null }),
      say: (text) => set({ toast: { text: tr(text), key: Date.now() } }),

      saveStudent: (student) => set((s) => ({ student: { since: Date.now(), ...s.student, ...student } })),
      enroll: (ids) => set((s) => ({ enrolled: { ...Object.fromEntries(ids.map((c) => [c, Date.now()])), ...s.enrolled } })),
      markLesson: (c, l, patch) => {
        const before = get().lessons[`${c}/${l}`]?.done;
        set((s) => markLesson(s, c, l, patch));
        return !before && Boolean(get().lessons[`${c}/${l}`]?.done);
      },
      recordTest: (t, score, total) => set((s) => recordTest(s, t, score, total)),

      setNote: (key, text) => set((s) => {
        const notes = { ...s.notes };
        if (text.trim()) notes[key] = { text, at: Date.now() };
        else delete notes[key];
        return { notes };
      }),
      addThread: (board, title, body) => set((s) => ({ threads: [{ id: id(), board, title, body, author: s.student?.name || 'You', at: Date.now(), replies: [] }, ...s.threads] })),
      addReply: (thread, body) => set((s) => {
        const reply = { id: id(), body, author: s.student?.name || 'You', at: Date.now() };
        const known = s.threads.some((t) => t.id === thread);
        // Replies to the starter threads are stored under their id.
        return { threads: known ? s.threads.map((t) => (t.id === thread ? { ...t, replies: [...t.replies, reply] } : t)) : [...s.threads, { id: thread, starter: true, replies: [reply] }] };
      }),
      removeThread: (thread) => set((s) => ({ threads: s.threads.filter((t) => t.id !== thread) })),
      addEvent: (event) => set((s) => ({ events: [...s.events, { id: id(), ...event }] })),
      removeEvent: (event) => set((s) => ({ events: s.events.filter((e) => e.id !== event) })),
      setPlan: (plan) => set((s) => ({ events: [...s.events.filter((e) => !e.plan), ...plan.map((p) => ({ id: id(), plan: true, ...p }))] })),
      remember: (list) => set((s) => ({ review: missed(s.review, list) })),
      reviewed: (key, right) => set((s) => ({ review: answered(s.review, key, right) })),
      setDaily: (points) => set((s) => { const d = isoDay(new Date()); return s.daily[d] !== undefined ? {} : { daily: { ...s.daily, [d]: points } }; }),
      setSkill: (skill, patch) => set((s) => { const logbook = { ...s.logbook }; if (patch) logbook[skill] = { ...logbook[skill], ...patch }; else delete logbook[skill]; return { logbook }; }),
      seeEnding: (story, ending) => set((s) => ({ stories: { ...s.stories, [story]: [...new Set([...(s.stories[story] || []), ending])] } })),
      addShift: (shift) => set((s) => ({ shifts: [{ at: Date.now(), ...shift }, ...s.shifts].slice(0, 20) })),
      readFamily: (step) => set((s) => ({ family: { ...s.family, [step]: Date.now() } })),
      saveQuiz: (quiz) => set((s) => ({ quizzes: [quiz, ...s.quizzes.filter((q) => q.id !== quiz.id)] })),
      removeQuiz: (quiz) => set((s) => ({ quizzes: s.quizzes.filter((q) => q.id !== quiz) })),
      setTimers: (timers) => set({ timers }),
      setCalm: (calm) => set({ calm }),
      setReading: (patch) => set(patch),
      restore: (record) => set(record),
      reset: () => set({ ...emptyRecord(), notes: {}, threads: [], events: [] }),
    }),
    {
      name: 'wardlight:v1',
      partialize: (s) => Object.fromEntries([...SAVED, 'calm', 'lang', 'size', 'contrast', 'timers'].map((k) => [k, s[k]])),
    },
  ),
);

export const exportRecord = () => {
  const s = useStore.getState();
  return JSON.stringify({ app: 'wardlight', version: 1, record: Object.fromEntries(SAVED.map((k) => [k, s[k]])) }, null, 2);
};
export const isCalm = () => useStore.getState().calm || reducedMotion();
export function download(name, content, type = 'text/plain') {
  const url = URL.createObjectURL(content instanceof Blob ? content : new Blob([content], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Keeps the page in step with the reading settings. */
export function applyReading({ lang, size, contrast }) {
  setLanguage(lang);
  const h = document.documentElement;
  h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr';
  h.style.fontSize = `${size * 100}%`;
  h.classList.toggle('contrast', contrast);
}
if (typeof document !== 'undefined') { applyReading(useStore.getState()); useStore.subscribe(applyReading); }
