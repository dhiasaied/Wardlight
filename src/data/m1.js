// Course 1. Rewritten and extended from the original MF1 and MF1.TEMA2 pages.
export default {
  id: 'm1',
  code: 'M1',
  room: 'The bedroom',
  title: 'Organising Support in Institutional Care',
  short: 'Organising support',
  tagline: 'Know the person, the room and the team before you start.',
  summary:
    'The groundwork of the job. You learn what dependency means in law and in daily life, how to set up a resident’s unit, how the care team shares information, and how to help someone move without hurting them or yourself.',
  outcomes: [
    'Explain the three degrees of dependency and tell basic from instrumental activities',
    'Prepare a resident’s unit that is safe, comfortable and personal',
    'Report an incident with facts the nurse can act on',
    'Guide a bed-to-wheelchair transfer in the right order',
  ],
  lessons: [
    {
      id: 'dependency',
      title: 'Dependency and the person',
      minutes: 14,
      summary: 'What dependency means, how it is graded, and why the person comes before the condition.',
      sections: [
        {
          h: 'A legal definition with a person inside it',
          p: [
            'Spain’s Law 39/2006 describes dependency as a permanent state in which someone, because of age, illness or disability, needs another person’s help with the basic activities of daily living, or needs support to keep their personal autonomy.',
            'The law gives people a right to support. Your work is how that right arrives: a hand at breakfast, a steady arm on the way to the garden, a door closed for privacy.',
          ],
        },
        {
          h: 'Three degrees',
          p: ['An official assessment places a person in one of three degrees. The degree describes how often help is needed. It says nothing about character, history or taste.'],
          table: {
            head: ['Degree', 'Help is needed'],
            rows: [
              ['Grade I, moderate', 'With several basic activities, at least once a day'],
              ['Grade II, severe', 'With several basic activities, two or three times a day'],
              ['Grade III, great dependency', 'With several basic activities, many times a day, with continuous support'],
            ],
          },
        },
        {
          h: 'Basic and instrumental activities',
          p: [
            'Basic activities (ABVD in Spanish, BADL in English) keep the body going: eating, washing, dressing, using the toilet, moving. Instrumental activities (AIVD, IADL) keep a life going: using a phone, handling money, managing medicines, shopping.',
            'Instrumental skills are often lost first. Someone who can still dress alone may already need help paying a bill.',
          ],
        },
        {
          h: 'Disability, in the words of the WHO',
          p: ['The International Classification of Functioning (ICF) uses disability as an umbrella term for impairments, activity limitations and participation restrictions. The surroundings count as much as the body: a ramp can remove a restriction that no treatment could.'],
          note: { t: 'Do with, not for', d: 'If a resident can wash their own face, hand them the cloth. Doing it for them is quicker today and costs them the skill by next month.' },
        },
      ],
      terms: ['Dependency', 'Autonomy', 'ABVD', 'AIVD', 'ICF'],
      lab: {
        type: 'sort',
        title: 'Basic or instrumental?',
        intro: 'Six everyday objects. Decide whether each belongs to a basic or an instrumental activity.',
        bins: [
          { id: 'basic', label: 'Basic (ABVD)', color: '#2F69B8' },
          { id: 'inst', label: 'Instrumental (AIVD)', color: '#B9500F' },
        ],
        items: [
          { id: 'spoon', model: 'spoon', label: 'Spoon and bowl', bin: 'basic', why: 'Eating is a basic activity.' },
          { id: 'phone', model: 'phone', label: 'Telephone', bin: 'inst', why: 'Using a phone keeps someone connected. It is instrumental.' },
          { id: 'brush', model: 'toothbrush', label: 'Toothbrush', bin: 'basic', why: 'Personal hygiene is basic.' },
          { id: 'coins', model: 'coins', label: 'Coins and bills', bin: 'inst', why: 'Managing money is instrumental, and often one of the first things to need help.' },
          { id: 'shoes', model: 'shoes', label: 'Slippers', bin: 'basic', why: 'Dressing, footwear included, is basic.' },
          { id: 'cart', model: 'basket', label: 'Shopping basket', bin: 'inst', why: 'Shopping needs planning, travel and money. It is instrumental.' },
        ],
      },
      check: [
        { q: 'What does Law 39/2006 describe as dependency?', o: ['A permanent state of needing another person’s help with basic daily activities', 'Any stay in hospital longer than a month', 'A temporary loss of income', 'A medical diagnosis made by a nurse'], why: 'The definition rests on needing help with daily living, on a permanent basis, because of age, illness or disability.' },
        { q: 'A resident needs help with several basic activities two or three times a day, but not continuous support. Which degree fits?', o: ['Grade II, severe', 'Grade I, moderate', 'Grade III, great dependency', 'No recognised degree'], why: 'Two or three times a day describes Grade II.' },
        { q: 'Which of these is an instrumental activity?', o: ['Managing money', 'Eating', 'Getting dressed', 'Using the toilet'], why: 'Instrumental activities involve organising life around you. The other three are basic.' },
        { q: 'Marta can button her blouse slowly. What do you do?', o: ['Give her the time and help only if she asks', 'Button it for her to save time', 'Choose clothes without buttons from now on', 'Ask her daughter to come earlier'], why: 'Keeping an ability needs daily use. Time is the support she needs.' },
      ],
    },
    {
      id: 'resident-unit',
      title: 'The resident’s unit',
      minutes: 13,
      summary: 'Bed, chair, light, air and the call bell. How to make a room safe and still leave it personal.',
      sections: [
        {
          h: 'Someone lives here',
          p: ['The unit is the set of space, furniture and belongings assigned to one person: an adjustable bed with rails, an ergonomic chair, a bedside locker, a wardrobe, and whatever they brought from home. Knock, wait, and say who you are, even when the door is open.'],
        },
        {
          h: 'Air, warmth, light and noise',
          p: ['Small settings decide whether someone sleeps, eats and recovers well.'],
          table: {
            head: ['Condition', 'Aim for'],
            rows: [
              ['Temperature', '20 to 22 °C'],
              ['Ventilation', 'Air the room daily, without a draught on the resident'],
              ['Light', 'Daylight first, then soft indirect light, and a night light for safety'],
              ['Noise', 'As little as possible, above all at night'],
            ],
          },
        },
        {
          h: 'Before you leave the room',
          list: [
            'Bed at its lowest height, brakes on',
            'Call bell where the resident can reach it',
            'Water, glasses and hearing aids within reach',
            'Floor dry and clear from bed to bathroom',
            'Rails only as the care plan says',
          ],
          note: { t: 'Rails are not a harmless extra', d: 'A raised rail can be a restraint, and a confused person may climb over it and fall further. Follow the care plan.' },
        },
        {
          h: 'Why people fall',
          p: ['Fall risks come from inside the person, such as age, poor sight, dizziness or the side effects of a medicine, and from outside, such as rugs, cables, wet floors, bad light and loose slippers. You can fix most of the outside ones in a minute. Report the inside ones.'],
        },
      ],
      terms: ['Resident’s unit', 'Call bell', 'Fall risk', 'Restraint'],
      lab: {
        type: 'hazard',
        scene: 'bedroom',
        title: 'Make the room safe',
        intro: 'Carmen is about to come back from lunch. Find the five things that could hurt her. Leave alone what is fine.',
        items: [
          { id: 'rug', label: 'Loose rug by the bed', bad: true, why: 'Loose rugs are a classic trip hazard. Take it away or fix it down.' },
          { id: 'puddle', label: 'Water on the floor', bad: true, why: 'Dry it at once. Don’t leave it for the cleaning round.' },
          { id: 'bell', label: 'Call bell on the floor', bad: true, why: 'A bell out of reach is no bell. Clip it to the pillow.' },
          { id: 'height', label: 'Bed left at working height', bad: true, why: 'You raise the bed to protect your back. Lower it before you go.' },
          { id: 'cable', label: 'Lamp cable across the path', bad: true, why: 'Run cables along the wall, away from feet and walkers.' },
          { id: 'photo', label: 'Family photograph', bad: false, why: 'Leave it. Belongings make the room hers and help with orientation.' },
          { id: 'chair', label: 'Armchair by the window', bad: false, why: 'The chair is steady and out of the way. It can stay.' },
        ],
      },
      check: [
        { q: 'What room temperature suits a resident’s unit?', o: ['20 to 22 °C', '15 to 17 °C', '25 to 28 °C', 'Whatever the staff prefer'], why: '20 to 22 °C is comfortable for someone who moves little.' },
        { q: 'You have finished making the bed with the resident in it. What comes last?', o: ['Lower the bed, check the brakes and place the bell within reach', 'Raise both rails, whatever the plan says', 'Turn off every light', 'Leave the bed high for the next colleague'], why: 'Low bed, locked brakes and a reachable bell prevent the most common accidents.' },
        { q: 'Which fall risk comes from inside the person?', o: ['Dizziness caused by a medicine', 'A wet floor', 'A cable across the room', 'Poor lighting'], why: 'Intrinsic risks belong to the person. The rest belong to the surroundings.' },
        { q: 'Before you enter a resident’s room you should:', o: ['Knock, wait and introduce yourself', 'Walk in if the door is open', 'Enter quietly so as not to disturb', 'Call the resident’s family'], why: 'The room is their home. Knocking applies even with an open door.' },
      ],
    },
    {
      id: 'care-team',
      title: 'The care team and its records',
      minutes: 12,
      summary: 'Who does what, and how to pass on what you saw so somebody can act on it.',
      sections: [
        {
          h: 'One plan, many hands',
          p: ['Each resident has an individual care plan: written down, known by the whole team and reviewed when things change. Every profession adds a piece to it.'],
          table: {
            head: ['Professional', 'Main role'],
            rows: [
              ['Physician', 'Assesses, prescribes and oversees treatment'],
              ['Nurse', 'Manages daily health care, medication and wound care'],
              ['Psychologist', 'Assesses mood and memory, supports residents and staff'],
              ['Physiotherapist', 'Designs rehabilitation, advises on moving safely'],
              ['Occupational therapist', 'Adapts tasks and tools so people can do more alone'],
              ['Social worker', 'Works with the family, paperwork and the community'],
              ['Sociocultural technician', 'Plans cultural and group activities'],
              ['Sociosanitary assistant', 'Carries out the plan day by day, and notices change first'],
            ],
          },
        },
        {
          h: 'You are the one who sees it',
          p: ['You spend more time with residents than anyone else on the team. A half-eaten plate, a new bruise or an unusual silence reaches the nurse only if you report it.'],
        },
        {
          h: 'Facts first',
          p: ['Write what you saw, heard or measured, when it happened, and what you did. Keep opinions out, or label them as such.'],
          list: [
            'Weak: “Joan was difficult at lunch.”',
            'Strong: “13:10. Joan ate a quarter of his meal and pushed the plate away. He said his stomach hurt. I told Nurse Vidal at 13:15.”',
          ],
          note: { t: 'Confidential means confidential', d: 'Records are for the team caring for that person. Not for the lift, the bus or a group chat.' },
        },
        {
          h: 'Welcoming someone new',
          p: ['A new resident meets the staff, the building and the timetable a little at a time. Explain, repeat and invite. Joining an activity is always their choice.'],
        },
      ],
      terms: ['Care plan', 'Incident report', 'Handover', 'Confidentiality'],
      lab: {
        type: 'dialogue',
        title: 'The two-minute handover',
        intro: 'Joan, 81, left most of his lunch. Nurse Vidal has two minutes. Tell her what she needs to know.',
        person: { name: 'Nurse Vidal', role: 'Shift nurse', hair: '#3B2A20', skin: '#C98F68', tunic: '#1F7F62', style: 'bun' },
        steps: [
          { say: 'You wanted to tell me something about Joan?', o: [
            { t: 'Yes. At lunch, around 13:10, he ate about a quarter of his plate. He usually finishes it.', s: 2, r: 'That’s helpful. So it is a change for him.' },
            { t: 'He was in one of his moods at lunch again.', s: 0, r: 'I can’t do much with a mood. What did you actually see?' },
            { t: 'He didn’t eat much, I think.', s: 1, r: 'How much, roughly? And is that unusual for him?' },
          ] },
          { say: 'Did he say why he stopped?', o: [
            { t: 'He put a hand on his stomach and said it hurt since the morning.', s: 2, r: 'Since this morning. I’ll ask him about it.' },
            { t: 'I think it’s his gallbladder.', s: 0, r: 'Leave the diagnosis to the doctor. What did he say?' },
            { t: 'I didn’t ask him.', s: 1, r: 'All right. Next time, one simple question can help a lot.' },
          ] },
          { say: 'Is there anything else I should know before I see him?', o: [
            { t: 'He drank one glass of water and is resting in his chair. I’ve written it in the record.', s: 2, r: 'Perfect. I’ll go and see him now. Thank you.' },
            { t: 'No, I’ll write it down tomorrow if I remember.', s: 0, r: 'Please write it now, while it is fresh. The night shift depends on it.' },
            { t: 'His neighbour at the table asked about it, so I told her everything.', s: 0, r: 'That’s confidential. Let’s keep it inside the team.' },
          ] },
        ],
      },
      check: [
        { q: 'Which note is the most useful to the nurse?', o: ['“13:10. Ate a quarter of the meal, said his stomach hurt.”', '“Was difficult at lunch.”', '“Did not seem himself.”', '“Probably has gastritis.”'], why: 'Time, observation and the resident’s own words can be acted on. Labels and guesses can’t.' },
        { q: 'The care plan of a resident should be:', o: ['Individual, documented and known by the whole team', 'The same for everyone, to keep things simple', 'Changed informally without a record', 'Put aside when the shift is busy'], why: 'A plan works only if it fits one person and everybody follows the same version.' },
        { q: 'Who designs a resident’s rehabilitation exercises?', o: ['The physiotherapist', 'The sociosanitary assistant', 'The social worker', 'The receptionist'], why: 'You help carry the exercises out. The physiotherapist designs and evaluates them.' },
        { q: 'A neighbour asks you what is wrong with a resident. You:', o: ['Explain kindly that you can’t discuss it', 'Give only the main diagnosis', 'Tell them if they promise discretion', 'Show them the record so they get it right'], why: 'Health information is shared only with the team that cares for the person.' },
      ],
    },
    {
      id: 'moving-safely',
      title: 'Moving people safely',
      minutes: 16,
      summary: 'Body mechanics, support products and a bed-to-wheelchair transfer, one step at a time.',
      sections: [
        {
          h: 'Two bodies to protect',
          p: ['Every transfer involves two people who can be hurt. Helping someone move prevents the damage that long bed rest causes and keeps them independent. Doing it badly injures backs, yours included.'],
        },
        {
          h: 'Body mechanics',
          list: [
            'Feet apart, one slightly forward, in closed non-slip shoes',
            'Bend at the knees and hips, keep your back straight',
            'Stay close to the person',
            'Turn with your feet, never by twisting your back',
            'Raise the bed to your working height while you work, and lower it after',
            'If you are unsure, get a colleague or a hoist',
          ],
          note: { t: 'Never by the armpits', d: 'Pulling under the arms or on the arms can injure a shoulder. Support the trunk and pelvis, or use a transfer belt.' },
        },
        {
          h: 'The right aid for the right person',
          p: ['Match the product to how much the person can do.'],
          table: {
            head: ['The person can…', 'Useful aid'],
            rows: [
              ['Walk, but unsteadily', 'Cane, crutches or walker'],
              ['Stand with help', 'Transfer belt, raised armrests'],
              ['Sit but not stand', 'Sliding board'],
              ['Not support their own weight', 'Hoist with the correct sling, normally with two people'],
            ],
          },
        },
        {
          h: 'Say it before you do it',
          p: ['Tell the person what will happen, agree on a signal and count together. People who know what is coming help you. Pause once they are sitting: blood pressure can drop on getting up and make them dizzy.'],
        },
      ],
      terms: ['Body mechanics', 'Transfer belt', 'Sliding board', 'Hoist'],
      lab: {
        type: 'sequence',
        scene: 'transfer',
        title: 'From bed to wheelchair',
        intro: 'Mr Ortega can stand with help. Choose the steps in the right order and watch the transfer happen.',
        steps: [
          { t: 'Explain the move and agree on a signal', why: 'He helps you if he knows what is coming.' },
          { t: 'Place the wheelchair beside the bed and lock its brakes', why: 'An unlocked chair rolls away just when he needs it.' },
          { t: 'Help him sit on the edge of the bed', why: 'Then wait a moment and ask if he feels dizzy.' },
          { t: 'Stand him up on the count of three', why: 'Knees bent, back straight, his weight close to you.' },
          { t: 'Turn together with small steps', why: 'Move your feet. Don’t twist your back.' },
          { t: 'Lower him into the chair and set the footrests', why: 'He should feel the seat behind his legs before he sits.' },
        ],
      },
      check: [
        { q: 'When you lift or support someone, your back should be:', o: ['Straight, while your knees and hips bend', 'Rounded, with straight legs', 'Twisted towards the chair', 'Leaning back as far as possible'], why: 'Legs are stronger than the lower back. Let them do the work.' },
        { q: 'Which aid suits a person who can’t support their own weight at all?', o: ['A hoist with the correct sling', 'A cane', 'A walker', 'A transfer belt'], why: 'The other three need the person to carry some of their weight.' },
        { q: 'Why wait a moment after the person sits up on the edge of the bed?', o: ['Blood pressure may drop and cause dizziness', 'The mattress needs to recover', 'It is a legal requirement', 'To let the wheelchair cool'], why: 'A short pause catches dizziness while they are still seated.' },
        { q: 'What must you do before a transfer to a wheelchair?', o: ['Lock the brakes on the chair and the bed', 'Remove the armrests from both', 'Ask the resident to hold your neck', 'Inflate the tyres'], why: 'Unlocked brakes are among the most avoidable causes of a fall. Holding your neck can injure you.' },
      ],
    },
  ],
  extra: [
    { q: 'Before any intervention with a resident you should:', o: ['Check the care plan and introduce yourself', 'Start at once to save time', 'Ask another resident how it is done', 'Improvise if you know them well'], why: 'The plan may have changed since yesterday, and the person has a right to know who you are.' },
    { q: 'Good coordination between professionals matters because it:', o: ['Improves the quality and continuity of care', 'Lets each professional work alone', 'Removes the need for a handover', 'Makes the care plan unnecessary'], why: 'Continuity is what a resident feels when shifts talk to each other.' },
    { q: 'An incident happened near the end of your shift. You:', o: ['Record it and tell the team before you leave', 'Mention it next week', 'Tell the resident’s relatives to write it down', 'Only report it if somebody asks'], why: 'The next shift needs it. Spoken reports without a record get lost.' },
  ],
};
