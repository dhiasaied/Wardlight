import { q } from './make.js';

export default {
  id: 'm6', code: 'M6', room: 'The bathroom', title: 'Personal Care, Skin and Falls', short: 'Bathroom and skin',
  tagline: 'The most private room of the house asks for the most careful hands.',
  summary: 'Help with washing in a way that protects privacy, spot the first signs of a pressure ulcer, and make falls less likely without taking freedom away.',
  outcomes: ['Help someone wash while protecting warmth, privacy and choice', 'Recognise skin at risk and reposition a resident correctly', 'Reduce the risk of falls and know what to do after one'],
  lessons: [
    { id: 'washing-privacy', title: 'Washing with privacy', minutes: 12, summary: 'Prepare, cover, explain and let the person do what they can.',
      sections: [
        { h: 'Before the water runs', p: ['Being washed by someone else is hard to accept. Most refusals come from cold, fear or embarrassment, and all three can be prevented before you start.'], list: ['Read the care plan and ask how the person likes things done', 'Close the door and the curtains, and hang a sign outside', 'Warm the room and lay out everything within reach', 'Clean your hands, then put on the protection the task needs'] },
        { h: 'Uncover only what you wash', p: ['Keep a towel over the rest of the body. Say what you are about to do before you touch. Hand over the washcloth whenever the person can use it: washing one’s own face keeps ability and dignity.'], note: { t: 'Test the water', d: 'Aim for about 37 °C. Check with a thermometer or your forearm, then let the person feel it. Older skin burns faster and may not feel heat in time.' } },
        { h: 'Order and drying', table: { head: ['Step', 'Why'], rows: [['Face first, genital area last', 'You move from clean to less clean'], ['Front to back for intimate care', 'It avoids carrying bacteria to the urinary tract'], ['Change water and washcloth when needed', 'Dirty water puts dirt back'], ['Pat dry, especially in skin folds', 'Damp folds become sore']] } },
        { h: 'If the answer is no', p: ['Stop. Ask what is wrong, offer another time, or suggest washing only the face and hands. A missed shower is rarely urgent. Write it down and tell the team if it happens again.'] },
      ],
      terms: ['Intimate care', 'Hand hygiene', 'PPE'],
      lab: { type: 'hands', title: 'Clean hands, right protection', intro: 'Cover every zone of both hands in the right order. Then choose the protection for three tasks.',
        tasks: [
          { say: 'Helping Elena with intimate care. No splashes expected.', need: ['gloves', 'apron'], why: 'Gloves because of body fluids, an apron because your uniform will touch the bed. No mask is needed here.' },
          { say: 'Serving breakfast in the dining room.', need: [], why: 'Clean hands are enough. Gloves here only carry germs from table to table.' },
          { say: 'Changing a resident who has vomiting and diarrhoea, with a risk of splashes.', need: ['gloves', 'apron', 'mask', 'goggles'], why: 'Splashes can reach your eyes and mouth. Afterwards wash with soap and water: alcohol gel does not reliably remove the germs behind many stomach infections.' },
        ] },
      check: [
        q('What do you uncover during a bed bath?', ['Only the part you are washing', 'The whole body, to work faster', 'The upper half, then the lower half', 'Nothing, you wash over the clothes'], 'A towel over the rest keeps warmth and dignity.'),
        q('In which direction do you clean the genital area?', ['From front to back', 'From back to front', 'In circles', 'It makes no difference'], 'It avoids carrying bacteria towards the urinary tract.'),
        q('A resident refuses the shower this morning. You:', ['Ask why and offer another time or a smaller wash', 'Insist, because it is on the schedule', 'Undress them quickly', 'Leave without telling anyone'], 'Refusal has a reason. Look for it, offer options and record it.'),
        q('After caring for someone with infectious diarrhoea, you clean your hands with:', ['Soap and water', 'Alcohol gel only', 'A dry towel', 'Nothing, if you wore gloves'], 'Alcohol gel does not reliably remove some of the germs that cause diarrhoea.'),
      ] },
    { id: 'pressure-care', title: 'Preventing pressure ulcers', minutes: 12, summary: 'Where skin is at risk, what to look for and how to change position.',
      sections: [
        { h: 'What happens', p: ['When skin is squeezed between a bone and a surface, blood stops reaching it. Damage can begin within hours. Rubbing, dragging, moisture and poor nutrition make it worse.'] },
        { h: 'Where to look', table: { head: ['Position', 'Points at risk'], rows: [['On the back', 'Back of the head, shoulder blades, elbows, tailbone, heels'], ['On the side', 'Ear, shoulder, hip, knees, ankles'], ['Sitting', 'Sitting bones, tailbone, back of the knees, heels']] }, note: { t: 'The press test', d: 'Press a red area gently for a few seconds. If it does not turn pale, treat it as damage and tell the nurse the same day. On dark skin, look for a change in colour, warmth, firmness or pain. Never massage it.' } },
        { h: 'Changing position', p: ['The care plan sets how often each person turns. Two hours in bed is common, but some need it sooner. Use a slide sheet: lift or slide, never drag.'], list: ['Tilt about 30 degrees rather than lying flat on the hip', 'Put a pillow under the calves so the heels float', 'Put a pillow between the knees and ankles', 'Smooth the sheets and remove crumbs, tubes and buttons'] },
        { h: 'The rest of the day', p: ['Offer drinks, report meals left untouched, change wet clothing at once and help the person shift weight in the chair. Small movements count.'] },
      ],
      terms: ['Pressure ulcer', 'Slide sheet', 'Repositioning'],
      lab: { type: 'pressure', title: 'Read the pressure', intro: 'Mr Sosa can’t turn over alone. Find the skin at risk in each position, then settle him safely.',
        rounds: [
          { pose: 'back', say: 'He is lying on his back. Mark the four points at risk.', points: [['head', 'Back of the head', true], ['blades', 'Shoulder blades', true], ['sacrum', 'Tailbone', true], ['heels', 'Heels', true], ['knees', 'Front of the knees', false], ['chest', 'Chest', false]] },
          { pose: 'side', say: 'He is now turned onto his side. Mark the four points at risk.', points: [['ear', 'Ear', true], ['shoulder', 'Lower shoulder', true], ['hip', 'Hip', true], ['ankle', 'Ankles', true], ['belly', 'Belly', false], ['sacrum', 'Tailbone', false]] },
        ],
        aids: { say: 'Choose the three things that protect his skin until the next turn.', o: [['tilt', 'Tilt him 30 degrees with a pillow behind his back', true, 'His weight now rests on muscle and not on the hip bone.'], ['knees', 'Pillow between knees and ankles', true, 'Bone no longer presses on bone.'], ['heels', 'Pillow under the calves so the heels float', true, 'Nothing touches the heels.'], ['ring', 'Ring cushion under the hip', false, 'Rings press on the skin around them and cut its blood supply. Do not use them.'], ['rub', 'Massage the red skin', false, 'Rubbing damaged skin makes the injury worse.']] } },
      check: [
        q('A red patch on the heel does not turn pale when pressed. You:', ['Take the pressure off and tell the nurse today', 'Massage it well', 'Wait until next week', 'Apply a hot cloth'], 'Redness that stays is already damage.'),
        q('Which side position protects the hip best?', ['Tilted about 30 degrees', 'Flat on the hip at 90 degrees', 'Lying on the stomach', 'Any, if it lasts all night'], 'A slight tilt keeps weight off the hip bone.'),
        q('How do you move someone up the bed?', ['With a slide sheet and a colleague', 'By pulling under the arms', 'By dragging the pyjamas', 'By pulling the legs'], 'Dragging tears fragile skin. A slide sheet removes the friction.'),
        q('Who decides how often a resident is turned?', ['The care plan, reviewed by the nurse', 'Whoever is on shift', 'The family', 'It is always four hours'], 'Risk differs from person to person, so the interval does too.'),
      ] },
    { id: 'fall-prevention', title: 'Fewer falls, not less freedom', minutes: 11, summary: 'What makes people fall, what helps, and the first minutes afterwards.',
      sections: [
        { h: 'Falls have reasons', p: ['A fall is rarely just bad luck. Usually several things meet: weak legs, a new medicine, poor light, an urgent need for the toilet and slippers without a heel.'], list: ['Glasses clean and on, hearing aid in', 'Closed shoes that fit', 'Walking aid within reach, on the usual side', 'Bed low, brakes on, call bell in hand', 'Light on the way to the toilet'] },
        { h: 'Stand up in three steps', p: ['Sit for a minute, stand for a minute, then walk. Blood pressure can drop on standing. If the person feels dizzy, help them sit down again and tell the nurse.'] },
        { h: 'Freedom matters', p: ['Keeping someone in a chair makes legs weaker and falls more likely. Belts, raised rails and tables that trap a person are restraints. They need a clinical decision, consent and a time limit, and are never a convenience.'] },
        { h: 'After a fall', list: ['Do not lift the person straight away. Stay and look', 'Check: awake, breathing, bleeding, pain, able to move', 'Call the nurse. Call 112 for a head injury, severe pain, a deformed limb or loss of consciousness', 'Keep them warm and talk to them', 'Record the time, the place and what the person says happened'], note: { t: 'Blood thinners', d: 'After a knock on the head, someone who takes blood thinners needs a medical assessment even if they feel fine.' } },
      ],
      terms: ['Orthostatic hypotension', 'Restraint'],
      lab: { type: 'dialogue', title: 'Afraid to walk again', intro: 'Pilar, 84, fell last month. Since then she stays in her chair and won’t walk to the bathroom.',
        person: { name: 'Pilar', role: 'Resident, 84', hair: '#E1E4E6', skin: '#E3B08C', tunic: '#1F7F62', style: 'bob', glasses: true },
        steps: [
          { say: 'I’m staying here. If I stand up, I’ll fall.', o: [{ t: 'That fall frightened you. What worries you most about standing up?', s: 2, r: 'My legs shook. And nobody heard me call.' }, { t: 'You won’t fall, I promise.', s: 0, r: 'You can’t promise that.' }, { t: 'All right, stay in the chair then.', s: 1, r: 'Yes. It’s safer.' }] },
          { say: 'I lay there for a long time.', o: [{ t: 'That sounds awful. Let’s keep the call bell on your wrist, and I’ll walk beside you.', s: 2, r: 'On my wrist? Then I’d feel better.' }, { t: 'Next time shout louder.', s: 0, r: 'I did shout.' }, { t: 'I’ll write that down.', s: 1, r: 'Fine.' }] },
          { say: 'And if I get dizzy again?', o: [{ t: 'We sit first, then stand, then walk. If you’re dizzy, we sit down again.', s: 2, r: 'Slowly, then. Give me your arm.' }, { t: 'Just hold on to me and go quickly.', s: 0, r: 'Quickly? No, thank you.' }, { t: 'Let’s hope it doesn’t happen.', s: 1, r: 'Hope is not much help.' }] },
        ] },
      check: [
        q('What do you do first when you find someone on the floor?', ['Stay, look and check them before moving anything', 'Lift them quickly into a chair', 'Give them water', 'Go home and report it tomorrow'], 'Lifting too soon can worsen an injury.'),
        q('Why should someone sit for a minute before standing?', ['Blood pressure can drop on standing', 'The chair needs to warm up', 'It is polite', 'To save time later'], 'The drop causes dizziness, a frequent reason for falls.'),
        q('Keeping a resident in a chair all day to avoid falls:', ['Weakens the legs and raises the risk', 'Is the safest option', 'Replaces exercise', 'Needs no discussion'], 'Strength and balance disappear quickly without use.'),
        q('A resident on blood thinners hit her head but feels well. You:', ['Get a medical assessment without delay', 'Let her sleep it off', 'Give her aspirin', 'Wait for a headache'], 'Bleeding inside the head can start slowly.'),
      ] },
  ],
  extra: [
    q('Which cushion should you avoid under a bony point?', ['A ring cushion', 'A foam cushion', 'An ordinary pillow under the calves', 'An air cushion chosen by the nurse'], 'The ring cuts the blood supply to the skin inside it.'),
    q('What is the safest water temperature for washing?', ['About 37 °C, tested first', 'About 48 °C', 'Cold, to wake the person', 'As hot as you like it yourself'], 'Older skin burns easily and may not feel the heat.'),
    q('A table locked in front of a wheelchair to stop someone from standing is:', ['A restraint', 'A comfort aid', 'A normal precaution for everybody', 'Furniture, so it needs no decision'], 'Anything that stops free movement and can’t be removed by the person is a restraint.'),
    q('What do gloves replace?', ['Nothing: you still clean your hands before and after', 'Hand washing', 'The apron', 'The care plan'], 'Gloves can have tiny holes, and hands get dirty when you take them off.'),
  ],
};
