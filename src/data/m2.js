// Course 2. Built around the learning outcomes listed on the original course-view-2 page.
export default {
  id: 'm2',
  code: 'M2',
  room: 'The kitchen',
  title: 'Hygiene and Nutrition Care',
  short: 'Hygiene and nutrition',
  tagline: 'Clean hands, healthy skin and a meal worth sitting down for.',
  summary:
    'Washing and eating fill most of a caregiver’s morning. This course covers skin care and bathing with dignity, hand hygiene and protective equipment, safe swallowing, and keeping stores and linen in order.',
  outcomes: [
    'Carry out personal hygiene while protecting skin and privacy',
    'Put on protective equipment in the right order and clean your hands when it counts',
    'Position and support someone who has trouble swallowing',
    'Manage linen, stores and stock without mixing clean and dirty',
  ],
  lessons: [
    {
      id: 'skin-hygiene',
      title: 'Skin and personal hygiene',
      minutes: 14,
      summary: 'A wash is also a skin check, a conversation and a matter of trust.',
      sections: [
        {
          h: 'Privacy is part of the technique',
          p: ['Close the door, warm the room, and uncover only the part you are washing. Ask how the person likes things done. Offer the cloth first.'],
        },
        {
          h: 'From cleanest to least clean',
          p: ['In a bed bath, start with the face and work down, and leave the intimate area until last. Wash that area from front to back. Change the water and the cloth when they are dirty, and always before moving to a clean area.'],
          list: ['Test the water on your inner wrist or with a thermometer: about 37 °C', 'Use a mild soap and rinse it off', 'Pat dry, do not rub, and mind the skin folds', 'Moisturise dry skin, but not between the toes'],
        },
        {
          h: 'Pressure injuries',
          p: ['Skin over bone suffers when weight presses on it for hours: the sacrum, heels, hips, elbows and the back of the head. The first sign is a red area that does not turn pale when you press it. On darker skin, look for a change in colour, warmth or firmness.'],
          note: { t: 'Do not massage red skin', d: 'Rubbing a red area over bone can damage it further. Take the pressure off, record it and tell the nurse.' },
        },
        {
          h: 'Changing position',
          p: ['A person who can’t move alone is repositioned on a schedule the nurse sets in the care plan, often every two to three hours. Heels are kept off the mattress and the sheets free of creases.'],
        },
      ],
      terms: ['Pressure injury', 'Sacrum', 'Repositioning'],
      lab: {
        type: 'hazard',
        scene: 'bathroom',
        title: 'Check the bathroom',
        intro: 'You are about to help Elena shower. Find four problems before you bring her in.',
        items: [
          { id: 'water', label: 'Water at 48 °C', bad: true, why: 'Far too hot for older skin. Bring it to about 37 °C and test it before it touches her.' },
          { id: 'puddle', label: 'Wet floor', bad: true, why: 'Dry it first. Bare feet and wet tiles are a bad pair.' },
          { id: 'dryer', label: 'Hairdryer beside the basin', bad: true, why: 'Mains electricity and water must stay apart. Unplug it and put it away.' },
          { id: 'towelfar', label: 'Towel on the floor', bad: true, why: 'It is dirty and out of reach. Lay out a clean one before you start, so she is never left wet and alone.' },
          { id: 'rail', label: 'Grab rail', bad: false, why: 'Firmly fixed at the right height. Good.' },
          { id: 'stool', label: 'Shower chair', bad: false, why: 'Stable, with rubber feet. Good.' },
        ],
      },
      check: [
        { q: 'In which order do you wash someone in bed?', o: ['Face first, intimate area last', 'Feet first, face last', 'Intimate area first, then the face', 'Any order, if the water is hot'], why: 'Working from cleaner to less clean areas avoids carrying germs to the face.' },
        { q: 'You see a red patch on the sacrum that stays red when pressed. You:', o: ['Take the pressure off, record it and tell the nurse', 'Massage it firmly', 'Cover it with talcum powder', 'Wait until next week to see if it opens'], why: 'Redness that does not fade can be a first-stage pressure injury. Rubbing makes it worse.' },
        { q: 'What is a suitable water temperature for a wash?', o: ['About 37 °C', 'About 25 °C', 'About 45 °C', 'About 50 °C'], why: 'Close to body temperature. Older skin burns faster and may not feel it in time.' },
        { q: 'How do you dry fragile skin?', o: ['Pat it gently, folds included', 'Rub briskly to improve circulation', 'Leave it to dry in the air', 'Use a hot hairdryer'], why: 'Rubbing tears fragile skin and moisture in folds causes damage.' },
      ],
    },
    {
      id: 'hand-hygiene-ppe',
      title: 'Hand hygiene and protective equipment',
      minutes: 13,
      summary: 'The five moments, the two methods and the order in which protective equipment goes on.',
      sections: [
        {
          h: 'Your hands carry most of it',
          p: ['Most infections picked up in care travel on hands. The WHO names five moments when cleaning them matters most.'],
          list: ['Before touching a person', 'Before a clean or aseptic procedure', 'After exposure to body fluids', 'After touching a person', 'After touching their surroundings'],
        },
        {
          h: 'Rub or wash?',
          table: {
            head: ['Method', 'When', 'How long'],
            rows: [
              ['Alcohol hand rub', 'Hands look clean', '20 to 30 seconds'],
              ['Soap and water', 'Hands are visibly dirty, or someone has diarrhoea such as C. difficile', '40 to 60 seconds'],
            ],
          },
          p: ['Cover palms, backs, between the fingers, thumbs and fingertips. Thumbs and fingertips are the parts people miss.'],
        },
        {
          h: 'Putting it on, taking it off',
          p: ['A common order for putting equipment on is gown, mask, eye protection, gloves. Gloves go last, over the cuffs. Taking it off is where people contaminate themselves, so gloves, the dirtiest item, come off first, and you clean your hands afterwards.'],
          note: { t: 'Gloves do not replace clean hands', d: 'Clean your hands before and after wearing them, and change gloves between people and between tasks.' },
        },
        {
          h: 'Standard precautions',
          p: ['Treat all blood and body fluids as if they could infect you, whoever the person is. Your centre’s own protocol decides which equipment a given task needs.'],
        },
      ],
      terms: ['Five moments', 'PPE', 'Standard precautions'],
      lab: {
        type: 'sequence',
        scene: 'ppe',
        title: 'Dress for the task',
        intro: 'You are going to help with a task that may splash. Put the equipment on in order.',
        steps: [
          { t: 'Clean your hands', why: 'Always first, whatever comes next.' },
          { t: 'Put on the gown and tie it', why: 'It covers the largest area, so it goes on first.' },
          { t: 'Put on the mask and fit it to your nose', why: 'Cover nose, mouth and chin.' },
          { t: 'Put on the eye protection', why: 'Over the mask, so it sits well.' },
          { t: 'Put on the gloves, over the cuffs', why: 'Last on, so they stay clean and close the sleeve.' },
        ],
      },
      check: [
        { q: 'Your hands look clean and you are about to help someone sit up. You:', o: ['Use alcohol hand rub for 20 to 30 seconds', 'Do nothing, they look clean', 'Put on two pairs of gloves', 'Rinse them quickly with cold water'], why: 'Before touching a person is the first of the five moments, and rub is enough when hands look clean.' },
        { q: 'When must you choose soap and water over hand rub?', o: ['When hands are visibly dirty', 'Only at the start of the shift', 'When the rub smells strong', 'Never'], why: 'Alcohol rub does not work well through dirt.' },
        { q: 'Which item goes on last?', o: ['Gloves', 'Gown', 'Mask', 'Eye protection'], why: 'Gloves close over the cuffs and stay as clean as possible.' },
        { q: 'You move from one resident to the next. Your gloves should be:', o: ['Removed, hands cleaned, and a new pair used if needed', 'Rubbed with alcohol and kept on', 'Kept on if they look clean', 'Turned inside out'], why: 'Gloves are for one person and one task.' },
      ],
    },
    {
      id: 'eating-swallowing',
      title: 'Eating, drinking and swallowing safely',
      minutes: 15,
      summary: 'How to spot swallowing trouble, set the right posture and keep mealtimes pleasant.',
      sections: [
        {
          h: 'A meal is company',
          p: ['Sit down at eye level. Say what is on the plate. Offer choices, follow the person’s pace and let them hold the spoon if they can. Adapted cutlery often returns a meal to someone who had stopped eating alone.'],
        },
        {
          h: 'Signs of dysphagia',
          p: ['Dysphagia means difficulty swallowing. Food or liquid can enter the airway and cause pneumonia, sometimes without a cough.'],
          list: ['Coughing or throat clearing during or after meals', 'A wet, gurgly voice', 'Food left in the cheeks', 'Meals that take very long, or weight loss'],
          note: { t: 'Stop and report', d: 'If you see these signs, stop feeding and tell the nurse. Never thicken or change a texture on your own decision.' },
        },
        {
          h: 'Posture',
          list: ['Sitting as upright as possible, as close to 90° as comfort allows', 'Chin slightly down unless a specialist says otherwise', 'Small mouthfuls, with the mouth empty before the next', 'Upright for about 30 minutes afterwards'],
        },
        {
          h: 'Textures and thickness',
          p: ['The IDDSI framework numbers drinks and foods from 0 to 7, from thin liquids to regular food. The level is prescribed. Check the tray card against the name each time.'],
          table: {
            head: ['Level', 'Name'],
            rows: [['0', 'Thin drink'], ['3', 'Moderately thick drink, or liquidised food'], ['4', 'Extremely thick drink, or puréed food'], ['5', 'Minced and moist'], ['6', 'Soft and bite-sized'], ['7', 'Regular']],
          },
        },
        {
          h: 'Drinking enough',
          p: ['Many older people feel little thirst. Offer drinks often and in small amounts. A dry mouth, dark urine or new confusion can point to dehydration.'],
        },
      ],
      terms: ['Dysphagia', 'Aspiration', 'IDDSI', 'Dehydration'],
      lab: {
        type: 'bed',
        title: 'Lunch in bed',
        intro: 'Luisa has mild dysphagia and is eating in bed today. Set the bed for each moment of the meal.',
        tasks: [
          { say: 'The tray has arrived. Set the backrest for eating.', back: [70, 90], ok: 'Upright. Gravity is on her side now.', low: 'Too flat to swallow safely. Raise the backrest close to 90°.', high: '' },
          { say: 'She has finished. Which position for the next 30 minutes?', back: [60, 90], ok: 'Still upright. That lowers the risk of food coming back up.', low: 'Too early to lie down. Keep her upright for about 30 minutes.', high: '' },
          { say: 'An hour later she wants to rest and watch the garden. A semi-Fowler position will do.', back: [30, 45], ok: 'Comfortable, and easy to breathe in.', low: 'Semi-Fowler starts at about 30°.', high: 'That is still a sitting position. Lower it to between 30° and 45°.' },
        ],
      },
      check: [
        { q: 'Which sign suggests a swallowing problem?', o: ['A wet, gurgly voice after drinking', 'Asking for more salt', 'Eating dessert first', 'Preferring cold water'], why: 'A wet voice can mean that liquid is sitting near the airway.' },
        { q: 'How long should a person with dysphagia stay upright after eating?', o: ['About 30 minutes', 'They can lie down at once', 'About 5 minutes', 'Until the next meal'], why: 'Staying upright lowers the risk of reflux and aspiration.' },
        { q: 'A resident coughs with thin water. You:', o: ['Stop, and tell the nurse so swallowing can be assessed', 'Add thickener until it looks right', 'Tilt their head back to help', 'Give the water faster'], why: 'Texture changes are prescribed after an assessment. Tilting the head back opens the airway to liquid.' },
        { q: 'In the IDDSI framework, level 7 is:', o: ['Regular food', 'Thin drink', 'Puréed food', 'Minced and moist food'], why: 'The scale runs from 0, thin, to 7, regular.' },
      ],
    },
    {
      id: 'stores-linen',
      title: 'Stores, linen and menus',
      minutes: 11,
      summary: 'Keep clean and dirty apart, spot what is running out and catch food that should not be served.',
      sections: [
        {
          h: 'Two routes that never cross',
          p: ['Clean linen goes one way through the building and used linen goes another. Hold used linen away from your tunic, do not shake it, and put it straight in the bag in the room. It never touches the floor or the clean trolley.'],
        },
        {
          h: 'Stock that does not run out',
          list: ['Store new deliveries behind older ones: first to expire, first out', 'Check expiry dates and intact packaging', 'Report low stock before the last box is opened', 'Give each person their own hygiene products, never shared'],
        },
        {
          h: 'Food on the ward',
          p: ['Cold food stays cold and hot food stays hot. Between roughly 5 °C and 65 °C, bacteria multiply. Label opened products with the date, and throw away what has been left out.'],
          note: { t: 'Allergies are not preferences', d: 'Check the name, the diet and the allergies on every tray. If something does not match, the tray waits.' },
        },
        {
          h: 'Menus people want to eat',
          p: ['Collect what residents say about their meals and pass it on to the person responsible for menus. Culture, religion, memories and teeth all shape what someone will eat.'],
        },
      ],
      terms: ['FEFO', 'Cross-contamination', 'Danger zone'],
      lab: {
        type: 'sort',
        title: 'Put it where it belongs',
        intro: 'The trolley came back full. Send each item to the clean store, the laundry bag or the discard bin.',
        bins: [
          { id: 'store', label: 'Clean store', color: '#1F7F62' },
          { id: 'laundry', label: 'Laundry bag', color: '#2F69B8' },
          { id: 'discard', label: 'Discard', color: '#C42D35' },
        ],
        items: [
          { id: 'towels', model: 'towels', label: 'Folded clean towels', bin: 'store', why: 'Clean and unused. Back to the clean store.' },
          { id: 'sheet', model: 'sheet', label: 'Used sheet', bin: 'laundry', why: 'Straight in the bag, without shaking it.' },
          { id: 'milk', model: 'milk', label: 'Milk left out since breakfast', bin: 'discard', why: 'Hours in the danger zone. It can’t go back in the fridge.' },
          { id: 'dressing', model: 'box', label: 'Sterile dressing, torn packet', bin: 'discard', why: 'A torn packet is no longer sterile.' },
          { id: 'soap', model: 'bottle', label: 'Sealed bottle of soap', bin: 'store', why: 'Sealed and in date. Place it behind the older bottles.' },
          { id: 'gown', model: 'gown', label: 'Worn nightgown', bin: 'laundry', why: 'It goes in the laundry bag, marked with its owner’s name.' },
        ],
      },
      check: [
        { q: 'How do you carry used linen?', o: ['Away from your tunic and straight into the bag', 'Under your arm to keep a hand free', 'On top of the clean trolley', 'Shaken first, to remove crumbs'], why: 'Contact and shaking both spread germs.' },
        { q: 'New boxes of dressings arrive. Where do they go?', o: ['Behind the ones that expire sooner', 'In front, because they are newer', 'On the floor until needed', 'In any free space'], why: 'First to expire, first out. That way nothing is forgotten at the back.' },
        { q: 'A tray card says “no nuts” and the dessert has almonds. You:', o: ['Hold the tray and check with the kitchen', 'Pick out the almonds', 'Serve it and watch closely', 'Swap it with a neighbour’s tray'], why: 'Traces are enough to cause a reaction. The tray waits.' },
        { q: 'Between which temperatures do bacteria multiply fastest in food?', o: ['About 5 °C to 65 °C', 'Below 0 °C', 'Above 80 °C', 'Only above 100 °C'], why: 'That range is called the danger zone. Keep cold food below it and hot food above it.' },
      ],
    },
  ],
  extra: [
    { q: 'During a wash, how much of the body do you uncover?', o: ['Only the area you are washing', 'All of it, to finish sooner', 'The upper half', 'None of it'], why: 'It keeps the person warm and protects their dignity.' },
    { q: 'Which places are most at risk of pressure injuries in someone lying on their back?', o: ['Sacrum and heels', 'Knees and shins', 'Cheeks and nose', 'Palms'], why: 'These are where bone presses the skin against the mattress.' },
    { q: 'Dark urine, a dry mouth and new confusion may point to:', o: ['Dehydration', 'Too much exercise', 'Good hydration', 'A hearing problem'], why: 'Offer fluids as the plan allows and tell the nurse.' },
  ],
};
