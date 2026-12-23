// The working videos from the original site's topic pages, with their real titles.
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;
const list = (id) => `https://www.youtube.com/playlist?list=${id}`;
export const videos = [
  { c: 'm1', t: 'Transfer from bed to wheelchair', by: 'Playlist', url: list('PLvquF5Wm4YzHay4xDBc3X8HmADOT2EQAK'), d: 'Several versions of the same transfer, worth comparing.' },
  { c: 'm1', t: 'Hoyer Advance Lift', by: 'Playlist', url: list('PL0EDF9B2F7B855020'), d: 'A mobile hoist in use, from sling to landing.' },
  { c: 'm1', t: 'Making an Occupied Bed', by: 'WisTech Open | Open RN', url: yt('AN9pvC499P4'), d: 'Changing the sheets with the person in bed.' },
  { c: 'm1', t: 'CNA Skill #6 Occupied Bed Making', by: 'SacMed Training Video Tutorials', url: yt('xyw1TN5BQQU'), d: 'The same skill as an exam demonstration.' },
  { c: 'm1', t: 'Making an Occupied Bed', by: 'hawknurse', url: yt('6tF9GZfG3z8'), d: 'A third approach, with attention to turning the person.' },
  { c: 'm4', t: 'L’approche relationnelle de soins : Le regard', by: 'Santé Québec Chaudière-Appalaches', url: yt('_XJneTSDd_M'), d: 'In French. How eye contact opens a care relationship.' },
  { c: 'm4', t: 'L’approche relationnelle de soins : La parole', by: 'Santé Québec Chaudière-Appalaches', url: yt('v--31ucuLtI'), d: 'In French. What to say, and how, while you care.' },
  { c: 'm4', t: 'L’approche relationnelle de soins : Le toucher', by: 'Santé Québec Chaudière-Appalaches', url: yt('piF_x15GgQA'), d: 'In French. Touch that reassures.' },
  { c: 'm5', t: 'How to do the Primary Survey', by: 'St John Ambulance', url: yt('ea1RJUOiNfQ'), d: 'Checking an unresponsive person, step by step.' },
  { c: 'm5', t: 'CPR / AED Emergency Response Refresher', by: 'Action First Aid', url: yt('msRft-g-k_s'), d: 'Compressions and the defibrillator.' },
  { c: 'm5', t: 'Basic First Aid Training Video', by: 'GotSafety', url: yt('5OKFljZ2GQE'), d: 'An overview of common situations.' },
];

export const boards = [
  { id: 'notices', name: 'Notices', d: 'What is new in the house.' },
  { id: 'introductions', name: 'Introductions', d: 'Who you are and what brought you here.' },
  { id: 'questions', name: 'Questions and doubts', d: 'Anything a lesson left open.' },
  { id: 'cafeteria', name: 'Cafeteria', d: 'Study habits, music and everything else.' },
];

export const starterThreads = [
  { id: 's1', board: 'notices', title: 'How the lamps work', author: 'Wardlight', body: 'Each lesson you complete lights more of its room. Pass the course assessment and the lamp stays at full brightness. The lantern on the roof is for the final exam.' },
  { id: 's2', board: 'notices', title: 'Your progress lives in this browser', author: 'Wardlight', body: 'Nothing is sent to a server. Use Profile to export a copy before you change computer or clear your browser.' },
  { id: 's3', board: 'introductions', title: 'Start with a short presentation', author: 'Wardlight', body: 'Write who you are, whether you already work in care, and what you hope to learn.' },
  { id: 's4', board: 'questions', title: 'How do I structure a hygiene plan for an older resident?', author: 'Wardlight', body: 'Start from the care plan and the person’s habits. Note what they can do alone, the order of the wash, skin areas to check and the products they use. The lesson “Skin and personal hygiene” covers each part.', link: '/learn/m2/skin-hygiene' },
  { id: 's5', board: 'questions', title: 'Any good way to memorise the nutrition lesson?', author: 'Wardlight', body: 'Do the lab first, then read. Play Word Lamp with the hygiene and nutrition words and come back two days later.', link: '/library?tab=game' },
  { id: 's6', board: 'cafeteria', title: 'How do you stay focused in long study sessions?', author: 'Wardlight', body: 'Lessons here take 11 to 16 minutes on purpose. One a day is a good rhythm. What works for you?' },
];

export const faq = [
  { q: 'What do I need to start?', a: 'A current browser and a name for your certificate. There is no password, because your progress is kept in this browser and is not sent anywhere.' },
  { q: 'How do I complete a lesson?', a: 'Read it, finish the lab, then answer at least 3 of the 4 questions correctly. You can repeat the lab and the questions as often as you like.' },
  { q: 'How do course assessments work?', a: 'Ten questions, drawn at random. You need 7 correct answers. An assessment opens once every lesson in the course is complete, and you can retake it.' },
  { q: 'And the final exam?', a: 'Twenty-five questions from the five courses of the main house, with 30 minutes on the clock. It opens when their five assessments are passed. The annex courses are extra, and each has its own certificate. You need 19 correct answers.' },
  { q: 'Is the certificate an official qualification?', a: 'No. It confirms that you completed the training on Wardlight. It does not replace an accredited professional certificate, a first aid course with an instructor, or your centre’s own protocols.' },
  { q: 'Can I practise first aid only here?', a: 'Use Wardlight to learn the order of actions and the rhythm. Compressions, back blows and transfers also need hands-on practice with an instructor.' },
  { q: 'Can I use it without the 3D scenes?', a: 'Yes. Every lab has ordinary buttons that do the same as clicking in the scene, and they work with a keyboard and a screen reader. Calm motion can be switched on under “Language and reading” at the top of the page.' },
  { q: 'Which languages are there?', a: 'The menus, tools, course titles and family path come in English, French, Spanish, Italian and Arabic. Lessons, stories and quizzes are in English for now. The phrasebook and the communication board work in all five languages.' },
  { q: 'Does it work without internet?', a: 'Yes, once you have opened the published site. Your browser then keeps a copy of the pages. The videos in the library need a connection.' },
  { q: 'Why does the voice sound different on my phone?', a: 'Wardlight uses the voices installed on your device. If a language has no voice there, you can add one in the settings of your phone or computer.' },
  { q: 'I changed computer. Where is my progress?', a: 'Open Profile on the old computer, export your record, then import the file on the new one.' },
];
