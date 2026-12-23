// First aid content follows widely taught European basic life support guidance (112, 30:2, AED).
export default {
  id: 'm5',
  code: 'M5',
  room: 'The first aid bay',
  title: 'First Aid in the Residence',
  short: 'First aid',
  tagline: 'Know what to do in the minutes before help arrives.',
  summary:
    'Emergencies in a residence are rarely dramatic and never convenient. Practise the order of actions until it is familiar: protect, alert, assist, then CPR, choking, bleeding, burns, stroke, seizures and low blood sugar.',
  outcomes: [
    'Apply protect, alert, assist to any emergency',
    'Keep chest compressions between 100 and 120 a minute and use an AED',
    'Respond to choking, bleeding and burns',
    'Recognise stroke, seizures and low blood sugar',
  ],
  lessons: [
    {
      id: 'protect-alert-assist',
      title: 'Protect, alert, assist',
      minutes: 12,
      summary: 'The three verbs that put any emergency in order, and how to check someone who has collapsed.',
      sections: [
        {
          h: 'In that order',
          list: ['Protect: make the scene safe for you, then for the person', 'Alert: call for help in the building, and 112', 'Assist: help within what you know, until someone takes over'],
          p: ['It feels wrong to look around before you run in. Do it anyway. A second casualty helps nobody.'],
        },
        {
          h: 'Is the person responding? Are they breathing?',
          p: ['Speak loudly and gently shake the shoulders. No response: call for help, open the airway by tilting the head back and lifting the chin, then look, listen and feel for normal breathing for no more than ten seconds. Occasional gasps are not normal breathing.'],
          table: {
            head: ['You find', 'You do'],
            rows: [
              ['Responds', 'Leave them as they are if it is safe, find out what is wrong, get help'],
              ['No response, breathing normally', 'Recovery position, call 112, keep watching the breathing'],
              ['No response, not breathing normally', 'Call 112, send for an AED, start CPR'],
            ],
          },
        },
        {
          h: 'What to tell 112',
          list: ['Where you are: address, floor, entrance', 'What happened, and to how many people', 'Whether the person responds and breathes', 'What you are doing', 'Do not hang up until they tell you'],
          note: { t: 'After a fall, do not rush to lift', d: 'If you suspect a head, neck or hip injury, keep the person still and warm and wait for the nurse or the ambulance.' },
        },
      ],
      terms: ['Primary survey', '112', 'Airway'],
      lab: {
        type: 'sequence',
        scene: 'survey',
        title: 'Someone is on the floor',
        intro: 'You find a man lying still in the corridor. A trolley has tipped over beside him. What do you do, in order?',
        steps: [
          { t: 'Look around and clear the danger', why: 'Protect comes first. Move the trolley away.' },
          { t: 'Speak loudly and shake his shoulders gently', why: 'Check whether he responds.' },
          { t: 'Shout for help', why: 'He doesn’t answer. You need a second pair of hands.' },
          { t: 'Tilt his head back and lift his chin', why: 'This opens the airway.' },
          { t: 'Look, listen and feel for breathing, up to ten seconds', why: 'His chest rises regularly. He is breathing.' },
          { t: 'Put him in the recovery position and call 112', why: 'Keep checking his breathing until help arrives.' },
        ],
      },
      check: [
        { q: 'What is the first thing to do at an accident?', o: ['Make sure the scene is safe', 'Move the person', 'Give water', 'Take a photograph'], why: 'Protect comes before alert and assist.' },
        { q: 'For how long do you check breathing at most?', o: ['10 seconds', '1 minute', '2 seconds', '3 minutes'], why: 'Long enough to notice, short enough not to delay CPR.' },
        { q: 'Someone does not respond but breathes normally. You:', o: ['Place them in the recovery position and call 112', 'Start chest compressions', 'Give them something to drink', 'Leave them to sleep'], why: 'The recovery position keeps the airway open. Compressions are for someone who is not breathing normally.' },
        { q: 'When can you hang up on 112?', o: ['When the operator tells you to', 'After giving your name', 'As soon as you mention the address', 'After one minute'], why: 'The operator may guide you and may need more information.' },
      ],
    },
    {
      id: 'cpr-aed',
      title: 'CPR and the AED',
      minutes: 15,
      summary: 'Hard, fast and in the centre of the chest. Keep the rhythm, then let the AED talk you through it.',
      sections: [
        {
          h: 'When to start',
          p: ['The person does not respond and is not breathing normally. Call 112, send someone for an AED, and start. If you are alone, put the phone on speaker.'],
        },
        {
          h: 'Chest compressions for an adult',
          table: {
            head: ['What', 'How'],
            rows: [
              ['Where', 'Centre of the chest, on the lower half of the breastbone'],
              ['Depth', '5 to 6 cm'],
              ['Rate', '100 to 120 a minute'],
              ['Between pushes', 'Let the chest rise fully, hands in place'],
              ['With breaths', '30 compressions, then 2 breaths'],
            ],
          },
          note: { t: 'Not trained in breaths?', d: 'Give chest compressions without stopping. They are far better than nothing. Swap with someone every two minutes if you can.' },
        },
        {
          h: 'The AED',
          list: ['Switch it on and follow the voice', 'Stick the pads on bare, dry skin as the pictures show', 'Nobody touches the person while it analyses', 'If it advises a shock, check that all are clear and press the button', 'Go straight back to compressions'],
          p: ['An AED shocks only when it detects a rhythm that needs it. You can’t give a shock by mistake to a healthy heart.'],
        },
        {
          h: 'When to stop',
          p: ['When a professional takes over, when the person starts breathing normally, or when you are exhausted. Some residents have a decision not to be resuscitated in their record. Know your centre’s protocol before you need it.'],
        },
      ],
      terms: ['CPR', 'AED', 'Compression rate'],
      lab: {
        type: 'cpr',
        title: 'Keep the rhythm',
        intro: 'Give 30 compressions. Click the button or press the space bar, and hold the needle between 100 and 120 a minute.',
      },
      check: [
        { q: 'What is the correct compression rate for an adult?', o: ['100 to 120 a minute', '60 to 80 a minute', '140 to 160 a minute', '30 a minute'], why: 'Slower moves too little blood, and faster does not let the heart refill.' },
        { q: 'How deep should compressions be in an adult?', o: ['5 to 6 cm', '1 to 2 cm', '3 cm at most', '10 cm'], why: 'It takes more force than most people expect.' },
        { q: 'What is the ratio of compressions to breaths?', o: ['30 to 2', '15 to 5', '10 to 1', '5 to 5'], why: 'Thirty compressions, two breaths, and as little interruption as possible.' },
        { q: 'The AED says “Analysing, do not touch the patient”. You:', o: ['Make sure nobody touches the person', 'Continue compressions', 'Remove the pads', 'Switch it off'], why: 'Movement disturbs the analysis.' },
      ],
    },
    {
      id: 'choking-bleeding-burns',
      title: 'Choking, bleeding and burns',
      minutes: 13,
      summary: 'Three emergencies where the first minute matters and simple actions work.',
      sections: [
        {
          h: 'Choking',
          p: ['If the person can cough, encourage them to cough and do nothing else. If the cough is weak, or they can’t speak or breathe, act.'],
          list: ['Lean them forward and give up to 5 firm blows between the shoulder blades', 'If that fails, give up to 5 abdominal thrusts', 'Keep alternating 5 and 5', 'If they become unresponsive, lower them to the floor, call 112 and start CPR'],
          note: { t: 'After abdominal thrusts', d: 'The person should be seen by a doctor, because thrusts can cause internal injury.' },
        },
        {
          h: 'Bleeding',
          list: ['Put on gloves', 'Press firmly on the wound with a clean cloth and keep pressing', 'If blood soaks through, keep the pressure on and add more material', 'Call 112 if it is heavy or does not stop', 'For a nosebleed: sit, lean forward, pinch the soft part of the nose for 10 minutes'],
        },
        {
          h: 'Burns',
          list: ['Cool the burn under cool running water for 20 minutes', 'Take off rings and clothing near it, unless they are stuck to the skin', 'Cover loosely with cling film or a clean, non-fluffy dressing', 'No ice, butter, toothpaste or burst blisters'],
          p: ['Older skin is thin. A burn that looks small may need medical attention, so tell the nurse about every one.'],
        },
      ],
      terms: ['Back blows', 'Abdominal thrusts', 'Direct pressure'],
      lab: {
        type: 'sequence',
        scene: 'choking',
        title: 'Lunch goes wrong',
        intro: 'Mr Leal grabs his throat at the table. He can’t speak. Act in the right order.',
        steps: [
          { t: 'Ask “Are you choking?” and see if he can cough', why: 'He can’t cough or speak. The blockage is severe.' },
          { t: 'Shout for help and stand to his side, leaning him forward', why: 'Leaning forward lets the object come out rather than go down.' },
          { t: 'Give up to 5 back blows between the shoulder blades', why: 'With the heel of your hand. Check after each one.' },
          { t: 'Give up to 5 abdominal thrusts', why: 'Fist above the navel, pull inwards and upwards.' },
          { t: 'He breathes again. Sit him down and have a doctor check him', why: 'Thrusts can injure, and pieces may remain.' },
        ],
      },
      check: [
        { q: 'A choking person is coughing loudly. You:', o: ['Encourage them to keep coughing', 'Give abdominal thrusts at once', 'Give them water', 'Lay them down'], why: 'A strong cough works better than any manoeuvre.' },
        { q: 'How long do you cool a burn under running water?', o: ['20 minutes', '1 minute', '2 to 3 minutes', 'Until it is numb with ice'], why: 'Twenty minutes limits the depth of the burn. Ice damages the tissue.' },
        { q: 'What is the first treatment for heavy bleeding?', o: ['Firm, direct pressure on the wound', 'Rinsing for ten minutes', 'Applying cotton wool loosely', 'Giving aspirin'], why: 'Pressure stops most bleeding. Aspirin makes it worse.' },
        { q: 'For a nosebleed, the person should:', o: ['Lean forward and pinch the soft part of the nose', 'Tilt the head back', 'Lie flat', 'Blow the nose hard'], why: 'Leaning back sends blood down the throat.' },
      ],
    },
    {
      id: 'stroke-seizure-sugar',
      title: 'Stroke, seizures and low sugar',
      minutes: 14,
      summary: 'Three conditions that can look like tiredness or confusion, and the recovery position that protects the airway.',
      sections: [
        {
          h: 'Stroke: think FAST',
          table: {
            head: ['Letter', 'Check'],
            rows: [
              ['Face', 'Ask for a smile. Does one side droop?'],
              ['Arms', 'Ask them to raise both. Does one drift down?'],
              ['Speech', 'Is it slurred or strange?'],
              ['Time', 'Any one of these: call 112 and note when it began'],
            ],
          },
          p: ['Treatments depend on the time since the first sign. “It started at 10:20” is one of the most useful things you can say. Give nothing to eat or drink.'],
        },
        {
          h: 'Seizures',
          list: ['Time it', 'Move hard objects away and put something soft under the head', 'Do not hold the person down, and put nothing in the mouth', 'When the jerking stops, use the recovery position', 'Call 112 if it lasts more than five minutes, repeats, or is their first'],
        },
        {
          h: 'Low blood sugar',
          p: ['Sweating, trembling, paleness, irritability or confusion in a person with diabetes: suspect hypoglycaemia. If they are awake and can swallow, give 15 to 20 g of fast sugar, such as glucose tablets or a small glass of juice, and call the nurse. Check again after about 15 minutes.'],
          note: { t: 'Never by mouth if unresponsive', d: 'A person who can’t swallow may choke. Recovery position and 112.' },
        },
        {
          h: 'The recovery position',
          p: ['For anyone unresponsive who breathes normally. It lets fluid drain from the mouth and keeps the tongue off the airway. Keep checking the breathing. If it stops being normal, roll them back and start CPR.'],
        },
      ],
      terms: ['FAST', 'Seizure', 'Hypoglycaemia', 'Recovery position'],
      lab: {
        type: 'sequence',
        scene: 'recovery',
        title: 'The recovery position',
        intro: 'She does not respond, but she is breathing normally. Turn her onto her side.',
        steps: [
          { t: 'Kneel beside her and straighten her legs', why: 'Take off her glasses as well.' },
          { t: 'Place the arm nearest you out at a right angle', why: 'It will steady her when she rolls.' },
          { t: 'Bring the far hand to her near cheek and hold it there', why: 'The hand supports and tilts the head.' },
          { t: 'Pull up the far knee, foot on the floor', why: 'The knee is your lever.' },
          { t: 'Roll her towards you by the knee', why: 'Gently, keeping the hand against the cheek.' },
          { t: 'Tilt the head back and check breathing', why: 'Keep checking until help arrives.' },
        ],
      },
      check: [
        { q: 'What does the T in FAST stand for?', o: ['Time: call 112 and note when it began', 'Temperature', 'Tablets', 'Turn the person over'], why: 'Treatment depends on when the symptoms started.' },
        { q: 'During a seizure you should:', o: ['Protect the head and time it', 'Hold the arms and legs down', 'Put a spoon in the mouth', 'Give water'], why: 'Restraint and objects in the mouth cause injuries.' },
        { q: 'A resident with diabetes is sweaty, shaky and awake. You:', o: ['Give fast sugar and call the nurse', 'Give insulin', 'Let them sleep', 'Ask them to walk it off'], why: 'These are signs of low blood sugar. Insulin would lower it further.' },
        { q: 'When do you use the recovery position?', o: ['Unresponsive but breathing normally', 'Unresponsive and not breathing', 'Awake and choking', 'Whenever someone is tired'], why: 'It protects the airway of someone who still breathes.' },
      ],
    },
  ],
  extra: [
    { q: 'What is the emergency number across the European Union?', o: ['112', '911', '999', '118'], why: '112 works in every EU country, free of charge.' },
    { q: 'You are not trained to give rescue breaths. You should:', o: ['Give continuous chest compressions', 'Do nothing', 'Wait for the ambulance in silence', 'Give breaths anyway for two minutes'], why: 'Compressions alone still move oxygen that is already in the blood.' },
    { q: 'A seizure needs an ambulance when it:', o: ['Lasts more than five minutes', 'Lasts ten seconds in someone with known epilepsy', 'Is followed by tiredness', 'Happens in the afternoon'], why: 'Also when it repeats, is the first one, or causes an injury.' },
  ],
};
