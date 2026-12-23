export default {
  id: 'm3',
  code: 'M3',
  room: 'The clinic',
  title: 'Social and Health Care Support',
  short: 'Health care support',
  tagline: 'Positions, numbers, medicines and clean instruments.',
  summary:
    'You support the nursing team every day. Learn the standard positions and what each is for, how to take and report vital signs, how to help with medicines within your role, and how cleaning, disinfection and sterilisation differ.',
  outcomes: [
    'Place someone in the main clinical positions and say what each is for',
    'Measure vital signs and know when to call the nurse',
    'Apply the five rights when you help with medicines',
    'Choose the right level of cleaning and separate waste safely',
  ],
  lessons: [
    {
      id: 'positions',
      title: 'Anatomical positions',
      minutes: 13,
      summary: 'Supine, lateral, prone and the Fowler family, and what each one is good for.',
      sections: [
        {
          h: 'A position has a purpose',
          p: ['Positions are chosen for an examination, a treatment, a meal, breathing or rest. Before you start, explain it, ensure privacy and check the care plan. Afterwards, check for comfort and pressure points.'],
        },
        {
          h: 'The main positions',
          table: {
            head: ['Position', 'How', 'Often used for'],
            rows: [
              ['Supine', 'Flat on the back', 'Rest, examining the chest and abdomen'],
              ['Prone', 'Flat on the front, head to one side', 'Access to the back, only if tolerated'],
              ['Lateral', 'On one side, pillow between the knees', 'Rest, relieving the back, washing'],
              ['Semi-Fowler', 'Backrest at 30° to 45°', 'Easier breathing, rest after a meal'],
              ['Fowler', 'Backrest at 45° to 60°', 'Breathing, conversation, care of the face'],
              ['High Fowler', 'Backrest at 60° to 90°', 'Eating, drinking, severe breathlessness'],
              ['Lithotomy', 'On the back, legs raised and apart', 'Gynaecological examination, catheterisation'],
            ],
          },
        },
        {
          h: 'Leave them comfortable',
          list: ['Align head, trunk and hips', 'Support curves with pillows, without hanging feet or hands', 'Keep heels off the mattress', 'In a side position, a tilt of about 30° loads the hip less than a full 90°', 'Record the position and the time'],
          note: { t: 'Beware of sliding', d: 'A raised backrest makes people slide down, which drags the skin over the sacrum. Raise the knee section first.' },
        },
        {
          h: 'Helping with a catheter',
          p: ['Inserting a urinary catheter is a sterile technique for the nurse. You prepare the material, position and reassure the person, protect their privacy, and afterwards keep the bag below the bladder and off the floor.'],
        },
      ],
      terms: ['Supine', 'Prone', 'Lateral', 'Fowler', 'Lithotomy'],
      lab: {
        type: 'bed',
        title: 'Find the angle',
        intro: 'The nurse gives you three requests. Move the backrest until it matches.',
        tasks: [
          { say: '“Mr Reyes needs to lie supine for his examination.”', back: [0, 8], ok: 'Flat on his back: supine.', low: '', high: 'Supine means flat. Lower the backrest completely.' },
          { say: '“Now put him in semi-Fowler, please.”', back: [30, 45], ok: 'Semi-Fowler, between 30° and 45°.', low: 'A little higher. Semi-Fowler starts at 30°.', high: 'Too upright. Stay below 45°.' },
          { say: '“He is short of breath. High Fowler, quickly.”', back: [60, 90], ok: 'High Fowler. His chest can expand, and the nurse is on the way.', low: 'Higher. High Fowler runs from 60° to 90°.', high: '' },
        ],
      },
      check: [
        { q: 'In semi-Fowler, the backrest sits at about:', o: ['30° to 45°', '0°', '10° to 15°', '80° to 90°'], why: 'Semi-Fowler lies between low and full Fowler.' },
        { q: 'Someone becomes breathless in bed. While you call the nurse, you:', o: ['Raise the backrest to high Fowler', 'Lay them flat', 'Turn them face down', 'Lower the head below the feet'], why: 'Sitting upright gives the lungs room to expand.' },
        { q: 'Where does the urine bag of a catheter hang?', o: ['Below the bladder and off the floor', 'On the pillow', 'Above the bladder', 'On the floor under the bed'], why: 'Below the bladder stops backflow. Off the floor keeps germs away.' },
        { q: 'Which position means lying on one side?', o: ['Lateral', 'Supine', 'Prone', 'Lithotomy'], why: 'Lateral means side. Supine is on the back and prone on the front.' },
      ],
    },
    {
      id: 'vital-signs',
      title: 'Vital signs',
      minutes: 14,
      summary: 'Five numbers, their usual range in a resting adult, and when to call the nurse.',
      sections: [
        {
          h: 'Usual ranges at rest',
          p: ['These are general adult ranges. The number that matters most is what is normal for this person, which you will find in the care plan.'],
          table: {
            head: ['Sign', 'Usual adult range at rest'],
            rows: [
              ['Pulse', '60 to 100 beats per minute'],
              ['Breathing', '12 to 20 breaths per minute'],
              ['Temperature', 'About 36 to 37.5 °C'],
              ['Blood pressure', 'Around 120/80 mmHg. Many older adults have a personal target'],
              ['Oxygen saturation', '95 to 100 %. Some lung diseases have a lower target'],
            ],
          },
        },
        {
          h: 'Measuring well',
          list: ['Let the person rest for five minutes, seated, feet on the floor', 'Rest the arm at heart height for blood pressure', 'Use a cuff of the right size, on a bare arm', 'Count breaths without announcing it, because people change their breathing when watched', 'Remove nail varnish and warm cold fingers before using an oximeter'],
        },
        {
          h: 'A strange number',
          p: ['Look at the person first. If they seem fine, check the device and repeat the measurement. If they look unwell, or the second reading agrees with the first, call the nurse and write both down.'],
          note: { t: 'Call right away', d: 'New confusion, blue lips, chest pain, severe breathlessness or a person who is hard to wake: call for help before you finish measuring.' },
        },
        {
          h: 'Record it',
          p: ['Write the value, the unit, the time and the circumstances: “16:20, pulse 104, just back from a walk”. The same number means something else at rest.'],
        },
      ],
      terms: ['Pulse', 'Oxygen saturation', 'Hypothermia', 'Fever'],
      lab: {
        type: 'vitals',
        title: 'The morning round',
        intro: 'Read the monitor for each resident and decide: record it, or call the nurse now.',
        cases: [
          { name: 'Pilar, 79', note: 'Resting in her chair, chatting.', v: { hr: 72, bp: '128/76', rr: 15, t: 36.5, spo2: 97 }, call: false, why: 'Everything is within the usual range and she feels well. Record it with the time.' },
          { name: 'Andrés, 84', note: 'Quiet this morning, skin hot and dry.', v: { hr: 108, bp: '118/70', rr: 24, t: 38.9, spo2: 93 }, call: true, why: 'Fever, a fast pulse, fast breathing and low oxygen together. Call the nurse now.' },
          { name: 'Teresa, 88', note: 'Suddenly doesn’t know where she is.', v: { hr: 88, bp: '122/74', rr: 18, t: 36.8, spo2: 96 }, call: true, why: 'The numbers look fine, but new confusion is a warning sign by itself. Look at the person first.' },
          { name: 'Julián, 76', note: 'Has a lung disease. His plan sets a target of 88 to 92 %.', v: { hr: 80, bp: '134/80', rr: 18, t: 36.4, spo2: 91 }, call: false, why: 'His saturation is inside his own target. The care plan matters more than the general range.' },
        ],
      },
      check: [
        { q: 'What is the usual resting pulse of an adult?', o: ['60 to 100 per minute', '20 to 40 per minute', '120 to 150 per minute', '100 to 140 per minute'], why: 'Outside 60 to 100 at rest, check the care plan and report.' },
        { q: 'You get an unexpected reading and the person looks well. First you:', o: ['Check the device and measure again', 'Write a normal number instead', 'Ignore it', 'Send everyone to hospital'], why: 'Devices slip and cuffs loosen. A second reading confirms or corrects it. Never invent a value.' },
        { q: 'Where should the arm be when you take blood pressure?', o: ['Supported at heart height', 'Hanging down', 'Above the head', 'Bent behind the back'], why: 'A hanging arm reads falsely high and a raised one falsely low.' },
        { q: 'A resident’s numbers are normal but they are suddenly confused. You:', o: ['Call the nurse now', 'Record the numbers and move on', 'Wait for the afternoon round', 'Ask the family next Sunday'], why: 'Sudden confusion can signal infection, stroke or low blood sugar.' },
      ],
    },
    {
      id: 'medication',
      title: 'Helping with medicines',
      minutes: 13,
      summary: 'The five rights, what your role allows, and why “stop and ask” is always a correct answer.',
      sections: [
        {
          h: 'Know your role',
          p: ['Doctors prescribe, nurses manage and supervise. You help with medicines that have already been prescribed and prepared, following the centre’s protocol. You do not change a dose, crush a tablet or replace one brand with another on your own.'],
        },
        {
          h: 'The five rights',
          list: ['The right person: ask the name and check the photo or wristband', 'The right medicine: compare the label with the sheet', 'The right dose', 'The right route: by mouth, on the skin, in the eye', 'The right time'],
          note: { t: 'One mismatch is enough', d: 'If any of the five does not match, stop and ask. Nobody has ever been harmed by a question.' },
        },
        {
          h: 'Before you crush anything',
          p: ['Many tablets have a coating that releases the medicine slowly or protects the stomach. Crushing one can deliver a whole day’s dose at once. If someone can’t swallow tablets, ask the nurse for another form.'],
        },
        {
          h: 'Afterwards',
          p: ['Stay until it has been swallowed. Record it straight away. Watch for anything new, such as sleepiness, a rash, dizziness or nausea, and report it. If someone refuses, respect it, do not hide it in food, and tell the nurse.'],
        },
      ],
      terms: ['Five rights', 'Route', 'Adverse effect'],
      lab: {
        type: 'sort',
        title: 'Give, or stop and ask?',
        intro: 'Six prepared doses for Mrs Alba, 9:00 round. Check each label against her sheet.',
        sheet: ['Mrs Alba Romero', 'Paracetamol 500 mg, by mouth, 9:00', 'Omeprazole 20 mg, by mouth, 9:00', 'Moisturising cream, on the skin, 9:00'],
        bins: [
          { id: 'give', label: 'Matches: help her take it', color: '#1F7F62' },
          { id: 'ask', label: 'Stop and ask', color: '#C42D35' },
        ],
        items: [
          { id: 'a', model: 'pills', label: 'Alba Romero. Paracetamol 500 mg, 9:00', bin: 'give', why: 'Person, medicine, dose, route and time all match.' },
          { id: 'b', model: 'pills', label: 'Alba Romero. Paracetamol 1 g, 9:00', bin: 'ask', why: 'The dose is double what the sheet says.' },
          { id: 'c', model: 'pills', label: 'Alba Moreno. Omeprazole 20 mg, 9:00', bin: 'ask', why: 'A similar name is not the same person.' },
          { id: 'd', model: 'cream', label: 'Alba Romero. Moisturising cream, skin, 9:00', bin: 'give', why: 'Everything matches. Apply it to the skin.' },
          { id: 'e', model: 'pills', label: 'Alba Romero. Omeprazole 20 mg, 21:00', bin: 'ask', why: 'Wrong time. It may already have been given.' },
          { id: 'f', model: 'bottle', label: 'Eye drops, no name on the bottle', bin: 'ask', why: 'No name and not on her sheet. Never guess.' },
        ],
      },
      check: [
        { q: 'Which list gives the five rights?', o: ['Person, medicine, dose, route, time', 'Person, room, bed, meal, time', 'Doctor, nurse, brand, colour, price', 'Name, age, weight, height, dose'], why: 'All five are checked every single time.' },
        { q: 'A resident can’t swallow a tablet. You:', o: ['Ask the nurse for another form', 'Crush it into yoghurt', 'Give half', 'Leave it on the table for later'], why: 'Crushing can change how a medicine works, sometimes dangerously.' },
        { q: 'A resident refuses a medicine. You:', o: ['Respect it, record it and tell the nurse', 'Hide it in the soup', 'Insist until they give in', 'Throw it away and record it as taken'], why: 'People may refuse. The nurse decides what happens next.' },
        { q: 'When do you record a medicine?', o: ['Right after it has been taken', 'Before you hand it over', 'At the end of the week', 'Only if there is a problem'], why: 'Recording earlier or much later leads to missed or double doses.' },
      ],
    },
    {
      id: 'cleaning-sterilising',
      title: 'Cleaning, disinfection and waste',
      minutes: 13,
      summary: 'Three levels of clean, which objects need which, and what goes in which container.',
      sections: [
        {
          h: 'Three levels',
          table: {
            head: ['Level', 'What it does'],
            rows: [
              ['Cleaning', 'Removes dirt and organic matter with detergent. Always the first step'],
              ['Disinfection', 'Destroys most microorganisms, but not necessarily spores'],
              ['Sterilisation', 'Destroys all microorganisms, spores included'],
            ],
          },
          p: ['Disinfectant on a dirty surface fails, because the dirt shields the germs. Clean first, every time.'],
        },
        {
          h: 'Which object needs what',
          table: {
            head: ['Object', 'Touches', 'Needs'],
            rows: [
              ['Critical', 'Sterile tissue, such as surgical instruments', 'Sterilisation'],
              ['Semi-critical', 'Mucous membranes, such as endoscopes', 'High-level disinfection at least'],
              ['Non-critical', 'Intact skin, such as blood pressure cuffs', 'Cleaning and low-level disinfection'],
            ],
          },
        },
        {
          h: 'Steam under pressure',
          p: ['An autoclave sterilises with saturated steam under pressure, commonly at 121 °C or 134 °C, for a time that depends on the cycle and the load. Instruments go in clean, dry and wrapped, with space between packets. An indicator strip shows that the cycle ran.'],
          note: { t: 'Never mix products', d: 'Bleach with ammonia or with acid cleaners releases toxic gas. Use one product at a time, diluted as the label says.' },
        },
        {
          h: 'Waste',
          p: ['Health care waste is separated where it is produced, into groups from household-type waste to special waste. Sharps go into a rigid container straight after use. Never put the cap back on a needle, and never fill the container above its line. Colours vary by region, so learn your centre’s code.'],
        },
      ],
      terms: ['Asepsis', 'Disinfection', 'Sterilisation', 'Autoclave', 'Sharps'],
      lab: {
        type: 'sort',
        title: 'Separate the waste',
        intro: 'The treatment room needs clearing. Send each item to the right container.',
        bins: [
          { id: 'general', label: 'General waste', color: '#46566B' },
          { id: 'sharps', label: 'Sharps container', color: '#D9A400' },
          { id: 'bio', label: 'Special clinical waste', color: '#C42D35' },
        ],
        items: [
          { id: 'needle', model: 'syringe', label: 'Used needle and syringe', bin: 'sharps', why: 'Straight into the rigid container, without recapping.' },
          { id: 'cup', model: 'cup', label: 'Paper cup', bin: 'general', why: 'Ordinary household-type waste.' },
          { id: 'infected', model: 'gauze', label: 'Dressing from an infected wound, isolation room', bin: 'bio', why: 'Waste from certain infections is handled as special clinical waste.' },
          { id: 'lancet', model: 'lancet', label: 'Finger-prick lancet', bin: 'sharps', why: 'Small, but it still cuts and carries blood.' },
          { id: 'wrap', model: 'box', label: 'Empty dressing packet', bin: 'general', why: 'Clean packaging is general waste, or recycling where available.' },
        ],
      },
      check: [
        { q: 'What always comes before disinfection?', o: ['Cleaning', 'Sterilisation', 'Drying with a used cloth', 'Labelling'], why: 'Dirt protects microorganisms from the disinfectant.' },
        { q: 'Which method destroys spores?', o: ['Sterilisation', 'Cleaning with detergent', 'Rinsing with hot water', 'Dusting'], why: 'Sterilisation is the only level that removes all microorganisms, spores included.' },
        { q: 'Where does a used needle go?', o: ['Straight into the sharps container, uncapped', 'Capped, into general waste', 'Into your pocket until the end of the round', 'Into the laundry bag'], why: 'Recapping is one of the main causes of needle injuries.' },
        { q: 'A blood pressure cuff touches intact skin. It is:', o: ['Non-critical: clean it and use low-level disinfection', 'Critical: sterilise it', 'Semi-critical: high-level disinfection', 'Exempt from cleaning'], why: 'The risk level depends on what the object touches.' },
      ],
    },
  ],
  extra: [
    { q: 'An autoclave sterilises using:', o: ['Saturated steam under pressure', 'Ultraviolet light', 'Cold water', 'Alcohol vapour'], why: 'Pressure lets steam reach temperatures that destroy spores.' },
    { q: 'Which products must never be mixed?', o: ['Bleach and ammonia', 'Water and detergent', 'Water and bleach', 'Soap and water'], why: 'The mix gives off toxic gas.' },
    { q: 'Lying flat on the back is called:', o: ['Supine', 'Prone', 'Lateral', 'Fowler'], why: 'Supine is on the back, prone on the front.' },
  ],
};
