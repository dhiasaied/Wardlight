export default {
  id: 'm4',
  code: 'M4',
  room: 'The living room',
  title: 'Psychosocial and Communicative Support',
  short: 'Communication and company',
  tagline: 'Listening is something you do with your whole body.',
  summary:
    'People move into a residence with a whole life behind them. Learn to listen well, to stay calm and kind with someone living with dementia, and to help residents keep doing things that matter to them.',
  outcomes: [
    'Use active listening and adapt your communication to hearing, sight and speech',
    'Respond to a person with dementia without arguing or lying',
    'Remove the barriers that keep residents out of activities',
  ],
  lessons: [
    {
      id: 'listening',
      title: 'Listening and being understood',
      minutes: 13,
      summary: 'Active listening, body language, and simple changes for people who hear, see or speak differently.',
      sections: [
        {
          h: 'Before the words',
          p: ['Sit down, face the person at eye level and turn off the television. Tone, posture and speed say more than the sentence. A hurried “How are you?” from the doorway tells someone not to answer.'],
        },
        {
          h: 'Active listening',
          list: ['Ask open questions: “How was your night?”', 'Leave silence. Count to five before you fill it', 'Say back what you heard: “You miss your kitchen.”', 'Name the feeling rather than correcting it', 'Avoid “Don’t worry” and “It’s nothing”'],
        },
        {
          h: 'Adapting to the person',
          table: {
            head: ['The person', 'What helps'],
            rows: [
              ['Hears poorly', 'Check the hearing aid, face the light, speak clearly without shouting'],
              ['Sees poorly', 'Say your name, describe what you do, tell them when you leave'],
              ['Has aphasia after a stroke', 'Short sentences, yes/no questions, pictures, and time'],
              ['Speaks another language', 'Gestures, pictures, a translator for anything important'],
            ],
          },
          note: { t: 'Adults, always', d: 'Use the name and form of address the person prefers. “Sweetie” and baby talk take dignity away, however kindly they are meant.' },
        },
        {
          h: 'Touch',
          p: ['A hand on the forearm can calm or unsettle. Offer yours and let the person decide.'],
        },
      ],
      terms: ['Active listening', 'Aphasia', 'Empathy'],
      lab: {
        type: 'dialogue',
        title: 'Rosa’s first week',
        intro: 'Rosa, 82, moved in five days ago and has stopped coming to dinner. Sit down with her.',
        person: { name: 'Rosa', role: 'Resident, 82', hair: '#D9DDE0', skin: '#E3B08C', tunic: '#8C3A5E', style: 'bun', glasses: true },
        steps: [
          { say: 'I’m not hungry. You can take the tray away.', o: [
            { t: 'May I sit with you for a moment? How has today been?', s: 2, r: 'Long. The days are long here.' },
            { t: 'You must eat, or the nurse will be cross with you.', s: 0, r: 'I am not a child.' },
            { t: 'All right. I’ll leave it here in case you want it.', s: 1, r: 'Do as you like.' },
          ] },
          { say: 'At home I cooked at eight, with the radio on. Every night, forty years.', o: [
            { t: 'You miss your kitchen. What did you like to cook?', s: 2, r: 'Lentils. With a little bay leaf. My husband used to ask for them.' },
            { t: 'Don’t worry, you’ll get used to it.', s: 0, r: 'That’s what everybody says.' },
            { t: 'The food here is good too, you know.', s: 1, r: 'I’m sure it is. That isn’t it.' },
          ] },
          { say: 'It’s silly, being sad about a radio.', o: [
            { t: 'It doesn’t sound silly to me. Would you like a radio at your table tonight?', s: 2, r: 'You’d do that? Then perhaps I’ll come down for a little while.' },
            { t: 'Cheer up. Others here have it much worse.', s: 0, r: 'I’d like to be alone now.' },
            { t: 'I’ll tell the psychologist that you are sad.', s: 1, r: 'If you think so. I was just talking.' },
          ] },
        ],
      },
      check: [
        { q: 'Which is an open question?', o: ['“How was your night?”', '“Did you sleep well?”', '“Are you cold?”', '“Is it eight o’clock?”'], why: 'Open questions invite a story, closed ones a yes or no.' },
        { q: 'A resident says: “I miss my house.” The best reply is:', o: ['“You miss it. What was it like?”', '“Don’t think about it.”', '“This is your house now.”', '“Everybody says that at first.”'], why: 'Reflecting the feeling and asking more shows you heard it.' },
        { q: 'How do you speak to someone who hears poorly?', o: ['Facing them, clearly, without shouting', 'Loudly into their ear', 'From behind, so as not to startle them', 'Very fast'], why: 'Shouting distorts words and hides the lip movements people rely on.' },
        { q: 'A resident has aphasia after a stroke. What helps most?', o: ['Short sentences, yes/no questions and time', 'Finishing every sentence for them', 'Speaking as you would to a child', 'Avoiding conversation'], why: 'Aphasia affects language, not intelligence. Time and simple choices help.' },
      ],
    },
    {
      id: 'dementia',
      title: 'Living with dementia',
      minutes: 14,
      summary: 'Behaviour is a message. How to read it, answer the feeling and keep the day predictable.',
      sections: [
        {
          h: 'More than memory',
          p: ['Dementia is a set of symptoms with several causes, Alzheimer’s disease being the most common. It affects memory, language, orientation, judgement and mood. Emotions stay. A person may forget your visit and still feel better all afternoon because of it.'],
        },
        {
          h: 'Behaviour says something',
          p: ['Restlessness, shouting or refusing care usually has a reason the person can’t put into words. Look for it before you react.'],
          list: ['Pain, hunger, thirst or needing the toilet', 'Noise, crowds or bad light', 'Boredom, fear or loneliness', 'A sudden change: suspect illness and call the nurse'],
        },
        {
          h: 'Answer the feeling',
          p: ['Arguing about facts rarely helps. Neither does lying. Acknowledge what the person feels, ask about it, then offer something to do together.'],
          note: { t: 'Never “Don’t you remember?”', d: 'It turns a conversation into a test. Give the information instead: “I’m Nadia, I help you in the mornings.”' },
        },
        {
          h: 'A day that makes sense',
          list: ['The same order every day', 'One instruction at a time', 'Two choices, not ten', 'Clocks, labels and pictures on doors', 'Good light in the late afternoon, when confusion often increases'],
        },
      ],
      terms: ['Dementia', 'Validation', 'Sundowning', 'Orientation'],
      lab: {
        type: 'dialogue',
        title: 'Mr Navarro wants to go home',
        intro: 'It is six in the evening. Mr Navarro, 86, has dementia. He has his coat on and is trying the front door.',
        person: { name: 'Mr Navarro', role: 'Resident, 86', hair: '#C9CDD1', skin: '#D9A27C', tunic: '#46566B', style: 'short' },
        steps: [
          { say: 'Open this door. My mother is waiting for me!', o: [
            { t: 'You want to go home to your mother. Tell me about her.', s: 2, r: 'She’s strict. Dinner at seven, not a minute later.' },
            { t: 'Your mother died many years ago.', s: 0, r: 'What? When? Nobody told me!' },
            { t: 'The door is broken, it won’t open.', s: 0, r: 'Liar! Somebody just walked through it!' },
          ] },
          { say: 'She’ll be worried. I’m never late.', o: [
            { t: 'You care about being on time. What does she cook on a night like this?', s: 2, r: 'Soup. You can smell it from the street.' },
            { t: 'You live here now. Don’t you remember?', s: 0, r: 'I don’t know you. Leave me alone.' },
            { t: 'Calm down, please.', s: 0, r: 'I am calm!' },
          ] },
          { say: 'I’m cold standing here.', o: [
            { t: 'Shall we sit where it’s warm? You can help me set the table for soup.', s: 2, r: 'All right. But I do the glasses. I do them properly.' },
            { t: 'Then go to your room.', s: 0, r: 'I don’t have a room here.' },
            { t: 'Keep your coat on, then.', s: 1, r: 'Hmm. It’s an old coat.' },
          ] },
        ],
      },
      check: [
        { q: 'A person with dementia asks for her late husband. You:', o: ['Acknowledge that she misses him and ask about him', 'Remind her each time that he has died', 'Say he will be back at five', 'Change the subject without answering'], why: 'Answering the feeling comforts. Repeating the loss makes her live it again.' },
        { q: 'Someone with dementia is suddenly much more confused than yesterday. You:', o: ['Call the nurse, it may be an illness', 'Assume it is the dementia', 'Wait a week', 'Turn on the television'], why: 'Sudden change suggests infection, pain, dehydration or a medicine effect.' },
        { q: 'Which way of offering clothes works best?', o: ['“The blue one or the green one?”', '“What would you like to wear?” in front of a full wardrobe', '“Get dressed.”', 'Choosing without asking'], why: 'Two choices keep control with the person without overwhelming them.' },
        { q: 'Refusing care usually means:', o: ['There is a reason worth looking for', 'The person is being difficult', 'The care is not needed', 'You should use force'], why: 'Pain, fear, cold or shame are common reasons.' },
      ],
    },
    {
      id: 'activities-family',
      title: 'Activities, family and community',
      minutes: 11,
      summary: 'Why a good activity starts with a life story, and how rooms can invite people in or keep them out.',
      sections: [
        {
          h: 'Start from the life story',
          p: ['A retired carpenter may not care for bingo, but might sand a birdhouse all afternoon. Ask what someone did, loved and was good at, and write it in the plan.'],
        },
        {
          h: 'What an activity is for',
          table: {
            head: ['Aim', 'Example'],
            rows: [
              ['Memory and attention', 'Songs, photographs, reading the newspaper aloud'],
              ['Movement', 'Chair exercises, gardening, dancing'],
              ['Company', 'Cards, cooking, a shared coffee'],
              ['Purpose', 'Folding napkins, watering plants, welcoming a new neighbour'],
            ],
          },
          note: { t: 'Taking part is voluntary', d: 'Watching counts. So does saying no. Invite again tomorrow.' },
        },
        {
          h: 'The room decides too',
          p: ['Chairs in a row along the wall end conversations. Chairs around a small table start them. Turn off the television nobody is watching, use large print, and hang notices where a person in a wheelchair can read them.'],
        },
        {
          h: 'Families',
          p: ['Relatives know the person’s history and may be carrying guilt or exhaustion. Welcome them, invite them to join in, and send clinical questions to the nurse. Outings, neighbours and local clubs keep the front door open in both directions.'],
        },
      ],
      terms: ['Life story', 'Participation', 'Cognitive stimulation'],
      lab: {
        type: 'hazard',
        scene: 'lounge',
        title: 'A room that invites people in',
        intro: 'Card club starts in ten minutes and nobody ever stays. Find four things that push people away.',
        items: [
          { id: 'tv', label: 'Television at full volume', bad: true, why: 'Nobody can talk over it, least of all with a hearing aid. Turn it off.' },
          { id: 'chairs', label: 'Chairs in a row along the wall', bad: true, why: 'People can’t see each other. Move them around the table.' },
          { id: 'notice', label: 'Notice board hung very high', bad: true, why: 'It can’t be read from a wheelchair. Lower it to seated eye level.' },
          { id: 'cards', label: 'Tiny playing cards', bad: true, why: 'Large-print cards and a card holder let more people play.' },
          { id: 'plant', label: 'Potted plant', bad: false, why: 'Leave it. Someone here waters it every day.' },
          { id: 'books', label: 'Bookshelf', bad: false, why: 'Good as it is, and within reach.' },
        ],
      },
      check: [
        { q: 'What is the best starting point for choosing an activity?', o: ['The person’s life story and interests', 'Whatever fills the timetable', 'What the staff enjoy', 'What the largest group wants'], why: 'Interest brings people back. The timetable comes second.' },
        { q: 'A resident only wants to watch the dance group. You:', o: ['Welcome them. Watching is taking part', 'Ask them to dance or leave', 'Take them back to their room', 'Record that they refuse activities'], why: 'Participation has many forms, and it is voluntary.' },
        { q: 'Which arrangement helps conversation?', o: ['Chairs around a small table', 'Chairs in a line facing the television', 'Chairs along the walls', 'Chairs back to back'], why: 'People need to see faces to talk.' },
        { q: 'A daughter asks you why her father’s treatment changed. You:', o: ['Put her in touch with the nurse', 'Give your own theory', 'Say it is none of her business', 'Tell her to look it up'], why: 'Welcome the question and send clinical matters to the right person.' },
      ],
    },
  ],
  extra: [
    { q: 'Which phrase shows active listening?', o: ['“So the nights are the hardest part.”', '“You should sleep more.”', '“That happens to everyone.”', '“Let’s talk about something nicer.”'], why: 'It says back what the person told you.' },
    { q: 'For a resident who sees poorly, you should:', o: ['Say who you are and tell them when you leave', 'Move their things to tidier places', 'Enter silently', 'Speak very loudly'], why: 'Sight loss does not affect hearing, and moved objects can’t be found.' },
    { q: 'In the late afternoon, many people with dementia:', o: ['Become more restless or confused', 'Remember more clearly', 'Need less light', 'Lose all emotions'], why: 'It is often called sundowning. Good light and a calm routine help.' },
    { q: 'How many instructions should you give at once to a person with dementia?', o: ['One', 'Three', 'Five', 'As many as needed'], why: 'One step at a time can be followed. A list can’t.' },
  ],
};
