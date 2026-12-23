import { q } from './make.js';

export default {
  id: 'm7', code: 'M7', room: 'The memory garden', title: 'Alzheimer’s, Disorientation and Agitation', short: 'Memory garden',
  tagline: 'The path here is a circle, so nobody reaches a locked gate.',
  summary: 'Understand how Alzheimer’s disease changes daily life, guide a person who is lost in time or place, and calm agitation by finding out what is behind it.',
  outcomes: ['Adapt your help to the stage of Alzheimer’s disease', 'Guide a disoriented person with signs, light and calm words', 'Look for the need behind agitation before you react'],
  lessons: [
    { id: 'alzheimer', title: 'Living with Alzheimer’s', minutes: 12, summary: 'What fades, what stays and how your help should change over time.',
      sections: [
        { h: 'More than forgetting', p: ['Alzheimer’s disease slowly damages the brain. Recent memory usually goes first. Later, words, gestures, recognition and judgement become difficult. Feelings, music, rhythm and habits often last much longer.'] },
        { h: 'Helping at each stage', table: { head: ['Stage', 'What you may see', 'What helps'], rows: [['Early', 'Repeated questions, lost objects', 'Notes, routines, time to answer'], ['Middle', 'Help needed to dress, getting lost', 'One step at a time, objects that show the task'], ['Late', 'Few words, needs full care', 'Touch, music, comfort, watching for pain']] } },
        { h: 'Do with, not for', p: ['Begin a gesture and let the person finish it. Put the comb in their hand. Show the toothbrush instead of explaining it. Abilities that are not used disappear.'], note: { t: 'Tests hurt', d: 'Avoid “Who am I?” and “What day is it?”. Give the answer in your greeting: “Good morning Ana, it’s Leo. It’s Tuesday, and it’s sunny.”' } },
        { h: 'When it looks different today', p: ['Alzheimer’s changes over months. Confusion that appears in hours or days is another problem, often delirium from infection, pain, dehydration or a medicine. Call the nurse the same day.'] },
      ],
      terms: ['Alzheimer’s disease', 'Delirium', 'Procedural memory'],
      lab: { type: 'senses', modes: ['lost'], title: 'Which door is it?', intro: 'You need the toilet, quickly. Live one minute of disorientation, then see what a small change can do.' },
      check: [
        q('Which abilities often last longest in Alzheimer’s disease?', ['Feelings, music and long-held habits', 'Remembering this morning', 'Learning phone numbers', 'Planning a journey'], 'Use them: they open a door when words fail.'),
        q('Confusion became much worse since yesterday. You suspect:', ['Delirium, and you call the nurse', 'Normal Alzheimer’s disease', 'Bad mood', 'Too much sleep'], 'A change within hours or days has a cause that needs treating.'),
        q('How do you help someone who has forgotten how to brush their teeth?', ['Place the brush in their hand and start the gesture', 'Do it all yourself, every time', 'Explain all the steps at once', 'Skip it'], 'The hands often remember what words can’t explain.'),
        q('Which greeting is best?', ['“Good morning Ana, it’s Leo. It’s Tuesday.”', '“Do you remember my name?”', '“What day is it today?”', '“Who am I?”'], 'Give information instead of testing memory.'),
      ] },
    { id: 'disorientation', title: 'Lost in time and place', minutes: 11, summary: 'Signs, light and routines that help people find their way.',
      sections: [
        { h: 'Walking has a purpose', p: ['A person who walks up and down may be looking for the toilet, for company, for work to do or for home. Walk alongside, ask, and turn together. Blocking the way creates fear.'] },
        { h: 'Let the place speak', list: ['A picture and a word on each door, at eye level', 'Toilet door in a strong colour, always the same', 'A photo or familiar object at the bedroom door', 'A large clock that shows the day', 'Even light, without shiny floors or dark patches that look like holes'], note: { t: 'Contrast', d: 'A white plate on a white table disappears. A red plate, or a coloured toilet seat, can be found.' } },
        { h: 'Late afternoon', p: ['Many people become more restless as light fades. Turn lamps on early, lower the noise, offer a drink and a simple task, and keep evenings the same.'] },
        { h: 'If someone is missing', p: ['Search the building at once, including toilets, cupboards and the garden. Tell the nurse immediately and follow the centre’s missing-person plan. If the person is not found quickly, call the emergency services: do not wait for hours to pass.'], list: ['What they are wearing', 'Where and when they were last seen', 'Places they talk about', 'Health risks: diabetes, heart, cold'] },
      ],
      terms: ['Orientation', 'Sundowning', 'Wayfinding'],
      lab: { type: 'dialogue', title: 'Late for work', intro: 'It is 5 in the morning. Mr Haddad, 81, was a baker. He is dressed and walking towards the exit.',
        person: { name: 'Mr Haddad', role: 'Resident, 81', hair: '#C9CDD1', skin: '#C98F68', tunic: '#F2B233', style: 'short', glasses: true },
        steps: [
          { say: 'Let me through, the ovens must be lit by five!', o: [{ t: 'You’re up early for the ovens. May I walk with you?', s: 2, r: 'Walk fast, then. People want their bread.' }, { t: 'You retired twenty years ago.', s: 0, r: 'Nonsense! Who are you?' }, { t: 'It’s night. Go back to bed.', s: 0, r: 'Bakers work at night, young lady!' }] },
          { say: 'If the dough waits, it’s ruined.', o: [{ t: 'You know your dough. What did you bake first?', s: 2, r: 'The round loaves. My hands know them.' }, { t: 'There’s no dough here.', s: 0, r: 'Then somebody has stolen it!' }, { t: 'Yes, yes.', s: 1, r: 'You’re not listening.' }] },
          { say: 'My hands are cold.', o: [{ t: 'Come to the kitchen with me. Warm tea, and you can help me lay out the bread.', s: 2, r: 'Tea first. Then the bread, in straight rows.' }, { t: 'Put your hands in your pockets.', s: 1, r: 'Hmm.' }, { t: 'That’s because you should be in bed.', s: 0, r: 'I’m going out.' }] },
        ] },
      check: [
        q('A resident walks up and down the corridor. What do you do first?', ['Walk alongside and look for what they need', 'Block the door', 'Take them back to bed', 'Ask for a sedative'], 'Walking usually has a purpose. Find it.'),
        q('What makes a toilet easier to find?', ['A door in a strong colour with a picture', 'A small printed notice', 'A door the same colour as the wall', 'A locked door'], 'Contrast and pictures work even when words don’t.'),
        q('A resident can’t be found. When do you raise the alarm?', ['Immediately', 'After the coffee break', 'After two hours', 'At the end of the shift'], 'Cold, traffic and missed medicines make every minute count.'),
        q('A dark mat in front of the door may look like:', ['A hole in the floor', 'A chair', 'A window', 'A plate'], 'Changes in vision make dark patches look like holes, so people stop or step over them.'),
      ] },
    { id: 'agitation', title: 'Calming agitation', minutes: 12, summary: 'Read the signals, look for the cause and keep everyone safe.',
      sections: [
        { h: 'Early signals', p: ['Agitation rarely explodes without warning. Look for a tense face, a louder voice, pulling at clothes, pacing or pushing objects away.'] },
        { h: 'Look for the need', table: { head: ['Possible cause', 'What to check'], rows: [['Pain', 'Face, movements, mouth, feet, constipation'], ['Physical need', 'Toilet, thirst, hunger, cold, tiredness'], ['Surroundings', 'Noise, crowds, glare, strangers'], ['Fear', 'Being touched without warning, hurried care'], ['Illness', 'Fever, sudden change, new medicine']] } },
        { h: 'In the moment', list: ['Stop the care and take a step back', 'Stand at an angle, hands visible, at eye level', 'Speak low and slowly, in short sentences', 'Say what you see: “This hurts you. I’m stopping.”', 'Offer a way out: a walk, music, a drink, a familiar object'], note: { t: 'Your own safety', d: 'Keep a clear way to the door. If someone may get hurt, move other people away and call for help. Never hold someone down alone.' } },
        { h: 'Afterwards', p: ['Write down what happened before, during and after. Patterns appear: the same hour, the same noise, the same gesture. That is how the team finds the cause.'] },
      ],
      terms: ['Agitation', 'Validation', 'ABC record'],
      lab: { type: 'cases', title: 'What is behind it?', intro: 'Four residents are agitated for four different reasons. Read the signs, then choose what to do.',
        cases: [
          { name: 'Ana, 83', look: { mood: 0, pose: 'hold', hair: '#E1E4E6', style: 'bun', tunic: '#8C3A5E' }, say: 'She pushes the washcloth away and shouts when you lift her left arm.', clues: ['She holds her left shoulder', 'It started this morning', 'Her face tightens when she moves'], o: ['Stop, support the arm and tell the nurse about possible pain', 'Finish quickly', 'Hold her arm still'], why: 'Shouting on movement points to pain. She can’t say it, but her face does.' },
          { name: 'Joan, 79', look: { mood: 0.2, pose: 'pace', hair: '#8B8F96', style: 'short', tunic: '#2F69B8' }, say: 'He walks up and down, pulls at his trousers and tries every door.', clues: ['Lunch ended an hour ago', 'He pulls at his belt', 'He looks behind each door'], o: ['Show him the toilet', 'Ask him to sit down', 'Close all the doors'], why: 'Pulling at a belt and searching often means “I need the toilet”.' },
          { name: 'Fatima, 88', look: { mood: 0.1, pose: 'ears', hair: '#C9CDD1', style: 'bob', tunic: '#B9500F' }, say: 'She covers her ears and calls out during the afternoon activity.', clues: ['The television and the radio are both on', 'Twelve people are talking', 'She was calm before the group arrived'], o: ['Take her somewhere quiet and lower the noise', 'Turn the radio up to cover the talking', 'Tell her to be quiet'], why: 'The room is too much. Take away the noise and the shouting has no reason.' },
          { name: 'Luis, 86', look: { mood: 0.05, pose: 'slump', skin: '#DB8E74', hair: '#D9DDE0', style: 'short', tunic: '#1F7F62' }, say: 'Calm yesterday. Today he sees insects on the wall and falls asleep in the middle of a sentence.', clues: ['His skin is hot', 'He has barely drunk since last night', 'The change happened overnight'], o: ['Call the nurse now: this may be delirium', 'Explain that there are no insects', 'Let him sleep and check tomorrow'], why: 'Sudden change, fever and drowsiness suggest delirium. It has a cause and needs care today.' },
        ] },
      check: [
        q('A resident becomes tense during care. You:', ['Stop, step back and find out why', 'Go faster', 'Call three colleagues to hold her', 'Raise your voice'], 'Continuing confirms her fear. Stopping lowers it.'),
        q('Which voice helps?', ['Low, slow, short sentences', 'Loud and firm', 'Long explanations', 'Silence from behind'], 'People in distress hear tone before words.'),
        q('Why record what happened before the agitation?', ['It shows patterns and causes', 'To decide who is to blame', 'It is only for the family', 'It is not useful'], 'The same hour or noise coming back tells the team what to change.'),
        q('Someone may get hurt. What do you do first?', ['Create space and call for help', 'Hold the person down alone', 'Lock them in', 'Argue calmly for longer'], 'Space and help protect everybody.'),
      ] },
  ],
  extra: [
    q('A person asks the same question for the tenth time. You:', ['Answer calmly, as if it were the first', 'Say you already answered', 'Ignore it', 'Laugh about it'], 'For the person it is the first time. The feeling you leave stays.'),
    q('Which plate is easiest to see on a white tablecloth?', ['A red one', 'A white one', 'A transparent one', 'A pale cream one'], 'Contrast helps people see, and therefore eat.'),
    q('Delirium differs from dementia because it:', ['Starts suddenly and has a treatable cause', 'Never improves', 'Takes years to appear', 'Only affects children'], 'That is why sudden confusion is reported the same day.'),
    q('What helps most in the late afternoon?', ['Lamps on early, less noise, a simple task', 'Darkness and silence', 'A new activity with many people', 'A long bath'], 'Fading light and tiredness increase confusion.'),
  ],
};
