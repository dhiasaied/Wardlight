// Family carers, the carer's own wellbeing, work, and the skills a trainer signs.
export const family = [
  { id: 'start', t: 'You are not alone', min: 3, p: ['You are looking after someone you love. That is work, even if nobody calls it that.', 'You do not have to know everything. Start with what is hard today.'], do: ['Write down who can help: family, neighbours, doctor, social services.', 'Ask your doctor or town hall about home help and respite care.', 'Keep one list with medicines, illnesses and phone numbers.'], ask: 'Who could take over for one hour this week?' },
  { id: 'wash', t: 'Washing without a fight', min: 4, p: ['Being washed by someone is embarrassing. Go slowly and say what you are doing.'], do: ['Get everything ready first: warm water, towels, clean clothes.', 'Keep the body covered. Uncover only the part you are washing.', 'Start with the face, finish with the intimate area.', 'Let the person do whatever they still can.', 'If they say no, try again later.'], ask: 'What time of day is the person calmest?' },
  { id: 'move', t: 'Moving safely', min: 4, p: ['Your back matters too. Do not lift a whole person on your own.'], do: ['Remove loose rugs and put on a light.', 'Bring the chair close and lock its brakes.', 'Bend your knees and keep your back straight.', 'Count to three and stand up together.', 'If the person falls, do not lift them. Check for pain first and call for help.'], ask: 'Which rug or cable will you remove today?' },
  { id: 'eat', t: 'Eating and drinking', min: 3, p: ['Older people often feel less thirst. Coughing at meals can be a warning.'], do: ['Sit upright to eat, and for 30 minutes afterwards.', 'Offer a drink every hour, even without thirst.', 'Small bites, no hurry, no television.', 'Coughing at every meal or a wet voice: call the doctor.'], ask: 'What is the person’s favourite drink?' },
  { id: 'forget', t: 'When memory fades', min: 4, p: ['Your loved one is not doing it on purpose. The illness is speaking.', 'You cannot win an argument against dementia. You can calm the feeling behind it.'], do: ['Do not correct. Answer the feeling: “You miss home.”', 'Keep the same order every day.', 'Put a picture on the toilet door and the cupboard.', 'Sudden confusion within hours or days is not normal: call the doctor.'], ask: 'Which song or photo makes them smile?' },
  { id: 'you', t: 'Look after yourself', min: 3, p: ['You are allowed to be tired, sad or angry. It does not make you a bad person.', 'If you are ill, two people need care.'], do: ['Plan one fixed hour a week that belongs to you.', 'Say yes when somebody offers help, and give them a small task.', 'Talk to your doctor if you sleep badly, cry often or feel nothing any more.', 'If you are afraid of hurting yourself or someone else, call for help at once.'], ask: 'What will you do in your hour?' },
];
export const wellbeing = [
  'I sleep well enough to feel rested.', 'I take my breaks.', 'I can switch off after work.', 'I have someone I can talk to about hard moments.', 'I still feel close to the people I care for.', 'I have time for something I enjoy.', 'My body is not in constant pain.', 'I can say no when it is too much.',
];
export const recovery = [
  ['After a hard moment', ['Drink a glass of water and sit down for two minutes.', 'Tell a colleague what happened, in three sentences.', 'Ask for a debriefing after a death, an injury or violence.']],
  ['On the way home', ['Change your shoes and clothes. The shift ends there.', 'Name one thing that went well.', 'Walk or listen to music for ten minutes before you go in.']],
  ['For your body', ['Eat a real meal, even on night shift.', 'After nights: dark room, phone away, same bedtime.', 'Stretch your back and neck for one minute, twice a shift.']],
  ['When it does not get better', ['Tell your manager or the occupational doctor what is too much.', 'Exhaustion for weeks, cynicism or feeling empty can be burnout. See a doctor.', 'If you think about hurting yourself, call 112 or a crisis line now.']],
];
export const jobs = [
  { t: 'Care assistant in a residence', d: 'Washing, meals, mobility and company, always in a team.', fit: 'You like people, routine and working together.', c: 'm2' },
  { t: 'Home care assistant', d: 'You visit several people a day in their own homes.', fit: 'You are independent and good at organising.', c: 'm12' },
  { t: 'Hospital care assistant', d: 'Shorter stays, more equipment, a faster pace.', fit: 'You stay calm when things change quickly.', c: 'm3' },
  { t: 'Day centre assistant', d: 'Activities, transport and meals. People go home in the evening.', fit: 'You are creative and like groups.', c: 'm4' },
  { t: 'Disability support worker', d: 'You support independence in everyday life, sometimes for years.', fit: 'You let others decide and have patience.', c: 'm11' },
  { t: 'Palliative care assistant', d: 'Comfort and presence at the end of life.', fit: 'You can bear silence and care for yourself.', c: 'm9' },
  { t: 'Nursing', d: 'A regulated profession with its own degree. Care work is a good start.', fit: 'You want to study further and take on treatment.', c: 'm13' },
];
export const interview = [
  { q: 'Why do you want to work in care?', good: ['A real reason of your own, not only “I like helping”', 'One short example', 'You know that the work is also hard'], sample: 'When my grandmother was ill, I noticed how much a calm morning changed her day. I would like to give others that, and I know that it takes patience and strength.' },
  { q: 'A resident refuses to be washed. What do you do?', good: ['You ask for the reason', 'You offer a choice or come back later', 'You never use force, and you report it'], sample: 'I sit down and ask what is wrong. Perhaps she is cold or would prefer someone else. I offer a smaller wash or another time. If she still says no, I respect it, write it down and tell the nurse.' },
  { q: 'Tell us about a mistake you made.', good: ['A real but not a dangerous one', 'What you did at once', 'What you do differently today'], sample: 'I once forgot to write down how much a man had drunk. I told the nurse as soon as I noticed. Since then I write it down before I leave the room.' },
  { q: 'You see a colleague shouting at a resident. How do you react?', good: ['The resident’s safety comes first', 'You speak up calmly', 'You report it, even about a colleague'], sample: 'I go in and take over, so that both can calm down. I check how the resident is. Then I report what I saw to the person in charge, facts only.' },
  { q: 'How do you cope with stress and with death?', good: ['Concrete habits', 'You talk to the team', 'You notice your limits'], sample: 'I talk about it with my team and I take my breaks. After a death I take a moment to say goodbye. I run twice a week, and I say so when it becomes too much.' },
  { q: 'Do you have any questions for us?', good: ['At least two questions', 'About residents, team or training', 'Not only about pay'], sample: 'How many residents does one person care for in the morning? And how do you introduce new colleagues in their first weeks?' },
];
/** The logbook: observed at work, then signed by a trainer. */
const s = (area, c, list) => ({ area, c, list });
export const skills = [
  s('Hygiene and skin', 'm6', [['hands', 'Cleans hands at the right moments, in the right way'], ['ppe', 'Chooses, puts on and removes protection correctly'], ['wash', 'Washes a person while protecting their privacy'], ['mouth', 'Gives mouth and denture care'], ['skin', 'Finds red areas and reports them']]),
  s('Moving and transfers', 'm8', [['bed', 'Turns and positions a person in bed'], ['chair', 'Helps from bed to wheelchair'], ['hoist', 'Uses the hoist with a second person'], ['back', 'Protects their own back']]),
  s('Meals', 'm13', [['texture', 'Serves the texture and thickness in the plan'], ['help', 'Helps with a meal safely and without hurry'], ['drink', 'Notes what was eaten and drunk']]),
  s('Observing and emergencies', 'm5', [['vital', 'Measures vital signs and knows when to call'], ['alarm', 'Recognises stroke, choking and low blood sugar'], ['cpr', 'Shows CPR and the AED on a manikin'], ['fall', 'Acts correctly after a fall'], ['fire', 'Knows the fire plan of the centre']]),
  s('Communication', 'm7', [['ask', 'Explains each step and asks for agreement'], ['calm', 'Calms an agitated person without force'], ['wordless', 'Uses pictures, gestures and simple language'], ['sbar', 'Gives a clear SBAR handover']]),
  s('Rights and teamwork', 'm10', [['secret', 'Keeps personal information confidential'], ['report', 'Knows how to report a suspicion of abuse'], ['chart', 'Writes facts, on time and legibly'], ['limits', 'Knows the limits of their role']]),
];
export const skillCount = skills.reduce((n, g) => n + g.list.length, 0);
