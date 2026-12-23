import m1 from './m1.js';
import m2 from './m2.js';
import m3 from './m3.js';
import m4 from './m4.js';
import m5 from './m5.js';
import m6 from './m6.js';
import m7 from './m7.js';
import m8 from './m8.js';
import m9 from './m9.js';
import m10 from './m10.js';
import m11 from './m11.js';
import m12 from './m12.js';
import m13 from './m13.js';

// Each course wears the colour of its scrub tunic.
const colours = {
  m1: { solid: '#2F69B8', tint: '#D3E3F6', deep: '#1D4680' },
  m2: { solid: '#1F7F62', tint: '#CBE8DB', deep: '#125240' },
  m3: { solid: '#8C3A5E', tint: '#EFD5E0', deep: '#5E2440' },
  m4: { solid: '#B9500F', tint: '#FBDFC6', deep: '#7D340A' },
  m5: { solid: '#C42D35', tint: '#F9D4D3', deep: '#861B22' },
  m6: { solid: '#0F7387', tint: '#CDE8EE', deep: '#094C5A' },
  m7: { solid: '#4F7424', tint: '#DDEBC7', deep: '#334C15' },
  m8: { solid: '#8A5A00', tint: '#F7E3B8', deep: '#5C3C00' },
  m9: { solid: '#5B4B9A', tint: '#DED9F2', deep: '#3B3068' },
  m10: { solid: '#46566B', tint: '#D7DEE6', deep: '#2C3848' },
  m11: { solid: '#A83F78', tint: '#F6D6E6', deep: '#70264E' },
  m12: { solid: '#A6452B', tint: '#F6D9CF', deep: '#6E2B19' },
  m13: { solid: '#1B6A9C', tint: '#CFE5F3', deep: '#104666' },
};

export const PROGRAMME = {
  id: 'programme',
  title: 'Sociosanitary Care for Dependent Persons in Social Institutions',
};

export const courses = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13].map((c) => ({
  ...c,
  colour: colours[c.id],
  minutes: c.lessons.reduce((n, l) => n + l.minutes, 0),
}));

/** The original programme. Its five assessments open the final exam. */
export const core = courses.slice(0, 5);
/** The eight courses of the annex, free to combine. */
export const annex = courses.slice(5);
export const isCore = (id) => core.some((c) => c.id === id);

export const courseById = Object.fromEntries(courses.map((c) => [c.id, c]));
export const lessonCount = courses.reduce((n, c) => n + c.lessons.length, 0);
export const lessonKey = (courseId, lessonId) => `${courseId}/${lessonId}`;
export const findLesson = (courseId, lessonId) => {
  const course = courseById[courseId];
  const index = course ? course.lessons.findIndex((l) => l.id === lessonId) : -1;
  return index < 0 ? null : { course, lesson: course.lessons[index], index };
};
export const labNames = {
  sort: 'Sorting table', hazard: 'Room check', sequence: 'Step by step', bed: 'Adjustable bed',
  vitals: 'Vital signs monitor', dialogue: 'Conversation', cpr: 'CPR trainer',
  hands: 'Hands and protection', pressure: 'Pressure points', cases: 'Read the signs', senses: 'In the resident’s shoes',
  adapt: 'Adapt a home', evacuation: 'Fire evacuation', nonverbal: 'Without words', texture: 'Safe textures',
};

export const paths = [
  { id: 'full', title: PROGRAMME.title, name: 'The whole house', courses: ['m1', 'm2', 'm3', 'm4', 'm5'], exam: true,
    who: 'For anyone preparing to work in a residence or day centre.',
    text: 'The five core courses in the order of the original programme, closed by the final exam. Finish it and you receive the programme certificate.' },
  { id: 'daily', title: 'Daily living support', name: 'Mornings and meals', courses: ['m2', 'm4'],
    who: 'For family carers and home helpers.',
    text: 'Washing, eating, company and conversation. The parts of care that fill an ordinary day.' },
  { id: 'bedside', title: 'Bedside assistance', name: 'Beside the bed', courses: ['m1', 'm3'],
    who: 'For assistants who work closely with nurses.',
    text: 'The resident’s unit, safe transfers, positions, vital signs and medicines.' },
  { id: 'response', title: 'Safe response', name: 'When it matters', courses: ['m1', 'm5'],
    who: 'For everyone on shift, whatever their job.',
    text: 'Prevent falls, report clearly and act in the first minutes of an emergency.' },
  { id: 'dementia', title: 'Dementia and mental health', name: 'The gentle way round', courses: ['m7', 'm11', 'm4'],
    who: 'For anyone who cares for people with dementia, a disability or a mental illness.',
    text: 'Understand what is behind behaviour, adapt the surroundings and communicate with or without words.' },
  { id: 'home', title: 'Home care', name: 'From door to door', courses: ['m12', 'm6', 'm8', 'm13'],
    who: 'For home helpers who work alone.',
    text: 'Plan visits, make homes safer, move people without hurting yourself and know when to call.' },
  { id: 'accompany', title: 'Accompanying people', name: 'Staying close', courses: ['m9', 'm10'],
    who: 'For teams who care for people at the end of life.',
    text: 'Comfort, families and grief, together with residents’ rights and your own limits.' },
];
