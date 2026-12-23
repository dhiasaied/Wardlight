import { q } from './make.js';

export default {
  id: 'm11', code: 'M11', room: 'The calm studio', title: 'Mental Health and Disability', short: 'Mental health and disability',
  tagline: 'See the person first, then what gets in their way.',
  summary: 'Support people who live with depression, anxiety, autism, an intellectual disability, or sight or hearing loss, by adapting yourself and the surroundings.',
  outcomes: ['Notice depression and anxiety and respond without judging', 'Communicate with autistic people and people with an intellectual disability', 'Adapt your help to sight and hearing loss'],
  lessons: [
    { id: 'depression-anxiety', title: 'Depression and anxiety', minutes: 12, summary: 'Not a mood and not normal ageing: what to notice and what to say.',
      sections: [
        { h: 'Depression is an illness', p: ['Depression in older people is often missed because everyone thinks sadness is part of age. It isn’t. It can be treated.'], list: ['No interest in things once enjoyed', 'Eating or sleeping much less, or much more', 'Slower, tired, neglected appearance', 'Complaints of pain without a clear cause', '“I’m a burden to everyone”'] },
        { h: 'Anxiety lives in the body', p: ['Racing heart, tight chest, sweating, trembling, a need to escape. During a panic attack people often think they are dying. The first time it happens, or whenever you are unsure, treat chest pain or breathlessness as an emergency.'] },
        { h: 'What helps', table: { head: ['Less helpful', 'Better'], rows: [['“Cheer up.”', '“You seem to be having a hard time. Do you want to tell me?”'], ['“Calm down.”', '“I’m staying with you. Breathe out slowly with me.”'], ['Doing everything for them', 'One small thing together, today'], ['Ignoring it', 'Telling the nurse what has changed and since when']] }, note: { t: 'Talking about suicide', d: 'Asking directly does not put the idea into someone’s head. If a person says they want to die, stay with them, remove obvious dangers and get help immediately.' } },
        { h: 'What you are not', p: ['You are not the therapist. You are the person who notices, listens and passes it on. That is often where treatment begins.'] },
      ],
      terms: ['Depression', 'Panic attack'],
      lab: { type: 'dialogue', title: 'The curtains stay closed', intro: 'Julia, 74, hasn’t left her room for a week. It is eleven o’clock and she is still in the dark.',
        person: { name: 'Julia', role: 'Resident, 74', hair: '#8B8F96', skin: '#E3B08C', tunic: '#46566B', style: 'bob' },
        steps: [
          { say: 'Leave the curtains. There’s nothing to see.', o: [{ t: 'I’ll leave them. May I sit with you for a bit?', s: 2, r: 'If you have nothing better to do.' }, { t: 'Come on, it’s a beautiful day!', s: 0, r: 'For you, maybe.' }, { t: 'I’ll come back later.', s: 1, r: 'Everybody says that.' }] },
          { say: 'I don’t enjoy anything any more. I’m only a burden.', o: [{ t: 'That sounds very heavy. How long have you felt like this?', s: 2, r: 'Since the summer. I don’t sleep either.' }, { t: 'You have no reason to be sad.', s: 0, r: 'See? Nobody understands.' }, { t: 'You’re not a burden to me.', s: 1, r: 'That’s kind.' }] },
          { say: 'Sometimes I wish I wouldn’t wake up.', o: [{ t: 'Thank you for telling me. Are you thinking of ending your life? I’m staying here, and I’ll call the nurse so you’re not alone with this.', s: 2, r: 'I… don’t know. Yes. Stay, please.' }, { t: 'Don’t say such things!', s: 0, r: 'Then I’ll say nothing.' }, { t: 'You’ll feel better tomorrow.', s: 0, r: 'Yes. Surely.' }] },
        ] },
      check: [
        q('Sadness and loss of interest for several weeks in an older person is:', ['Possibly depression, and worth reporting', 'Normal ageing', 'Laziness', 'Dementia in every case'], 'It can be treated, once somebody notices it.'),
        q('Someone is having a panic attack. You:', ['Stay, speak slowly and breathe out with them', 'Say “calm down” firmly', 'Leave them alone', 'Give them your own tablets'], 'A calm presence shortens it. If in doubt about the heart, call 112.'),
        q('A resident says he wants to die. You:', ['Ask directly, stay and get help now', 'Avoid the subject', 'Promise to tell nobody', 'Wait for the next team meeting'], 'Asking does not plant the idea. It opens a way to help.'),
        q('What do you tell the nurse?', ['What has changed, since when, and the words used', 'That the resident is difficult', 'Your diagnosis', 'Nothing without proof'], 'Precise observation is your contribution to treatment.'),
      ] },
    { id: 'autism-intellectual', title: 'Autism and intellectual disability', minutes: 12, summary: 'Predictability, clear language and time to answer.',
      sections: [
        { h: 'Two different things', p: ['Autism affects how a person communicates and experiences the world, especially sounds, light, touch and change. An intellectual disability affects learning and everyday skills. Some people have both, many have only one.'] },
        { h: 'With an autistic person', list: ['Say what will happen, and in what order', 'Use concrete words: “in five minutes”, not “soon”', 'Don’t insist on eye contact', 'Ask before touching', 'Lower noise, light and smells', 'Repetitive movements often calm: don’t stop them unless they cause harm'] },
        { h: 'With a person with an intellectual disability', list: ['Speak to them, not to the person beside them', 'Short sentences, one idea at a time', 'Show objects or pictures', 'Wait ten seconds before repeating', 'Speak to an adult as an adult'], note: { t: 'Behaviour can be pain', d: 'A sudden change in someone who can’t describe pain may be toothache, constipation or an infection. Do not put it down to the disability.' } },
        { h: 'Pictures and gestures', p: ['Pictograms, signs, photographs and facial expressions are full communication, not second best. Learn the person’s own signals and write them in the plan, so every shift understands them.'] },
      ],
      terms: ['Autism', 'Intellectual disability', 'Pictogram'],
      lab: { type: 'nonverbal', title: 'Talking without words', intro: 'Bruno, 34, doesn’t speak. Read his face and gestures, then answer with pictograms.',
        rounds: [
          { look: { pose: 'thirst', mood: 0.4 }, say: 'He lifts his hand to his mouth and tips his head back.', o: ['He is thirsty', 'He is tired', 'He wants to go out'], why: 'The hand shows a cup.', ask: 'Offer him a drink. Which picture do you show?', pick: ['drink', 'sleep', 'toilet', 'music'] },
          { look: { pose: 'ears', mood: 0 }, say: 'He covers his ears and squeezes his shoulders.', o: ['The noise is too much for him', 'He is angry with you', 'He is hungry'], why: 'He protects himself from the sound. It isn’t about you.', ask: 'Tell him you are going somewhere calm. Which picture?', pick: ['quiet', 'music', 'eat', 'walk'] },
          { look: { pose: 'belly', mood: 0.05 }, say: 'He bends forward and holds his belly. His face is tense.', o: ['He is in pain', 'He is playing', 'He is cold'], why: 'Posture and face together show pain. Tell the nurse.', ask: 'Ask him where it hurts. Which picture?', pick: ['pain', 'happy', 'phone', 'sleep'] },
          { look: { pose: 'wave', mood: 1 }, say: 'He smiles, waves and points to the garden.', o: ['He wants to go outside with you', 'He wants you to leave', 'He is dizzy'], why: 'A smile, a pointing hand and a look back at you: an invitation.', ask: 'Say yes, let’s go. Which picture?', pick: ['walk', 'toilet', 'pain', 'eat'] },
        ] },
      check: [
        q('How do you prepare an autistic resident for a change?', ['Say what will happen, when and in what order', 'Surprise them', 'Mention it afterwards', 'Say “soon”'], 'Predictability lowers stress.'),
        q('An autistic person avoids eye contact. You:', ['Accept it: they may be listening', 'Hold their chin', 'Repeat it louder', 'Think they are lying'], 'Eye contact can be uncomfortable and says nothing about attention.'),
        q('With an adult with an intellectual disability you speak:', ['To them, in short clear sentences', 'To their companion', 'In a childish voice', 'As little as possible'], 'Simple language, adult respect.'),
        q('A person who doesn’t speak suddenly starts hitting his head. You think first of:', ['Pain, and tell the nurse', 'Bad behaviour', 'A normal part of the disability', 'Boredom only'], 'Toothache, earache and constipation are common hidden causes.'),
      ] },
    { id: 'sight-hearing', title: 'Living with sight or hearing loss', minutes: 11, summary: 'Light, contrast, lip movements and always saying who you are.',
      sections: [
        { h: 'Sight', list: ['Say your name and that you are there. Say when you leave', 'Offer your arm: the person holds you, half a step behind', 'Describe the plate like a clock: “Potatoes at three o’clock”', 'Strong contrast, good light without glare', 'Never move their things'] },
        { h: 'Hearing', list: ['Get attention first: come into view, touch the arm lightly', 'Face the light, keep your mouth visible', 'Speak clearly at normal speed. Don’t shout', 'Say it differently instead of repeating it', 'Turn off the background noise'], note: { t: 'Hearing aids', d: 'Not working? Check that it is switched on, the battery, wax in the tip and that it is in the correct ear. Remove it before the shower and store it in its box.' } },
        { h: 'Loneliness', p: ['Someone who can’t follow the conversation smiles, nods and stops coming. What looks like confusion or bad temper may be poor hearing. Ask for a hearing or eye test before drawing conclusions.'] },
        { h: 'Sudden loss', p: ['Sudden loss of sight or hearing is an emergency, even without pain. Call the nurse or 112 at once.'] },
      ],
      terms: ['Contrast', 'Sighted guide'],
      lab: { type: 'senses', modes: ['blur', 'hearing', 'tremor', 'lost'], title: 'In the resident’s shoes', intro: 'Blurred sight, poor hearing, trembling hands, a place that makes no sense. Try four everyday tasks, then try them again with the right help.' },
      check: [
        q('How do you guide a blind person?', ['Offer your arm and walk half a step ahead', 'Push them from behind', 'Pull them by the hand', 'Hold their stick'], 'They feel your movement and stay in control.'),
        q('A resident with hearing loss didn’t understand you. You:', ['Say it with other words, facing them', 'Shout into the ear', 'Give up', 'Repeat it exactly, faster'], 'Different words give a new chance to understand.'),
        q('Before leaving a blind resident’s room, you:', ['Say that you are leaving', 'Slip out quietly', 'Move the chair', 'Turn off the light without a word'], 'Nobody wants to keep talking to an empty room.'),
        q('Sudden loss of sight in one eye is:', ['An emergency', 'Normal at that age', 'A matter for next week', 'A dirty lens'], 'It can be a stroke or a damaged retina. Every hour counts.'),
      ] },
  ],
  extra: [
    q('A resident no longer joins in at meals and nods at everything. You check first:', ['Whether she can hear', 'Whether she is rude', 'Whether she likes you', 'Nothing'], 'Poor hearing is often mistaken for confusion or disinterest.'),
    q('Repetitive rocking that harms nobody should be:', ['Left alone, it often calms', 'Stopped at once', 'Punished', 'Filmed'], 'It is a way of handling too many stimuli.'),
    q('Which phrase is easiest to understand for someone who needs concrete language?', ['“We eat in five minutes.”', '“We’ll eat in a bit.”', '“Food is on the horizon.”', '“Let’s see about lunch.”'], 'Concrete words leave no room for guessing.'),
    q('How long do you wait for an answer from a person who needs time?', ['About ten seconds', 'Half a second', 'You answer for them', 'You ask three more questions'], 'Repeating too early makes them start again.'),
  ],
};
