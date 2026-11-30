// 21-Day Smile Ritual, English nightly copy (30 Nov 2026).
// Source: ChatGPT text docs/05-content/chatgpt/twenty-one-days-v1-29nov.md (her yes to its presentation),
// Night 9 body = her approved NHS/SDCEP sentence; Nights 6, 15, 18, 20 = docs/05-content/21day-nights-6-15-18-20-v1-30nov.md (her yes).
// *word* = the italic key word (also one per decision, her yes 30 Nov to see it built). In body: blank line = new paragraph, lines starting '· ' = list, **x** = bold.
export type Night = { headline: string; subtitle: string; body: string; decision: string; button: string };
export const nightsEn: Record<number, Night> = {
  "1": {
    "headline": "Watch where your bristles *land*.",
    "subtitle": "Look for the fine edge where each tooth meets your gum.",
    "body": "With a manual brush, tilt the tips towards that edge at about 45 degrees. Make small, gentle strokes, then sweep towards the biting edge. With an electric brush, guide the moving head slowly along the teeth.",
    "decision": "Watch the tips meet the *gum* beside one front tooth. Keep that gentle contact as you work your way around.",
    "button": "Check in after brushing"
  },
  "2": {
    "headline": "Does mint make you feel *finished*?",
    "subtitle": "Give the teeth you can see and the ones you can’t the same care.",
    "body": "Set a two-minute timer. Think of your mouth in four quarters. Spend about 30 seconds in each, covering the outside, inside and chewing surfaces.",
    "decision": "Let the timer run while you brush tonight. Notice which quarter you usually *rush*.",
    "button": "Check in after two minutes"
  },
  "3": {
    "headline": "Your hand is already reaching for the *glass*.",
    "subtitle": "Tonight, leave it on the shelf.",
    "body": "Fluoride is the ingredient in your toothpaste that helps protect teeth from decay. Rinsing straight away washes much of it off.",
    "decision": "After brushing, spit out the foam. Leave the *fluoride* on your teeth as you move on to cleaning between them.",
    "button": "Check in after spitting"
  },
  "4": {
    "headline": "Turn your toothpaste *over*.",
    "subtitle": "The detail worth reading is in small print.",
    "body": "Look for fluoride and a number followed by ‘ppm’. It means parts per million and tells you the concentration. For most adults, the usual range is 1,350 to 1,500 ppm fluoride.",
    "decision": "Find the *number* on your tube or its box. If your dental team prescribed a different strength, follow their advice.",
    "button": "Check in after the label check"
  },
  "5": {
    "headline": "When is your *last* cup of tea?",
    "subtitle": "Give your night brush a place after it.",
    "body": "Brush with fluoride toothpaste twice a day, including before bed. An evening cue can be as simple as carrying your empty cup back to the kitchen.",
    "decision": "Choose your *cue* for tonight, after your last food or drink apart from water. Brush when you reach it.",
    "button": "Check in after your night brush"
  },
  "6": {
    "headline": "Does your hand get *heavier* when you hurry?",
    "subtitle": "Pressure feels like cleaning. Notice it on the handle tonight.",
    "body": "Choose a small brush head with soft or medium bristles, never hard. Hard bristles have been linked to more small injuries to the gum. Plaque, the soft film of bacteria on your teeth, lifts with small, gentle movements, so a light hand is enough. If your electric brush has a pressure light, it means lighter, not faster.",
    "decision": "Read the label on your brush. If it says *hard*, it is time for a new one. Then, on the side you tend to scrub, slow your hand and lighten your touch.",
    "button": "Check in after a lighter brush"
  },
  "7": {
    "headline": "What felt *easier* at the sink this week?",
    "subtitle": "Think back to the brushing on night one.",
    "body": "Maybe you now find the gum line without looking. Maybe you still reach for the glass. Either answer gives you something specific to practise.",
    "decision": "Pick one *detail* from this week and repeat it tonight. If you missed a night, start with the detail you remember.",
    "button": "Finish my week-one check-in"
  },
  "8": {
    "headline": "One gap. Can you feel *both* teeth?",
    "subtitle": "The teeth on either side of a space each have a surface to clean.",
    "body": "Plaque is the soft film of bacteria that builds up on teeth. Brush bristles can miss it where two teeth face each other. Floss slips through a tight contact. A small brush made for between the teeth, called an interdental brush, suits a gap it can enter gently.",
    "decision": "After brushing and spitting, use the tool that fits each space. Give *both* facing surfaces a turn, morning and evening.",
    "button": "Check in after cleaning between"
  },
  "9": {
    "headline": "A different gap, a different *fit*.",
    "subtitle": "Your little brush should slide through with gentle resistance.",
    "body": "The bristles should fit snugly, touching both teeth, without the wire rubbing them. If it feels too tight or you have to push, try a smaller size. Where even the smallest brush won't pass, use floss.",
    "decision": "Try your brush in a space it enters *easily*. If you’re unsure of the fit, take it to your next dental visit for a sizing check.",
    "button": "Check in after checking the fit"
  },
  "10": {
    "headline": "Let the floss *hug* your tooth.",
    "subtitle": "Give it the curve of the tooth.",
    "body": "Ease the floss through the contact. Wrap it into a C around one tooth and slide it gently up and down along the side, just below the gum edge. Curve it around the neighbouring tooth and repeat.",
    "decision": "In each tight space tonight, finish one *curve*, then turn your floss towards the other tooth.",
    "button": "Check in after the C-shaped sweep"
  },
  "11": {
    "headline": "Teeth feel clean. How does your *tongue* feel?",
    "subtitle": "A coating can affect how fresh your mouth feels.",
    "body": "After cleaning between your teeth, place a tongue scraper as far back as feels comfortable. Draw it forward lightly two or three times, rinsing the tool between passes. A clean, soft toothbrush also works for this step.",
    "decision": "Choose the *tool* you have. If it’s a toothbrush, use a few gentle back-to-front strokes without extra toothpaste, then rinse the brush.",
    "button": "Check in after the tongue step"
  },
  "12": {
    "headline": "Feel your way around the last *tooth*.",
    "subtitle": "Find the back surface of your last tooth.",
    "body": "On the chewing surface, the brush lies flat. At the end of the row, angle the head around the last tooth so the bristles touch its far side. Then follow the inside surfaces back towards the front.",
    "decision": "Start at the *back* tonight. Feel the bristles reach the far side of the last tooth in each row.",
    "button": "Check in after reaching the back"
  },
  "13": {
    "headline": "Is that coffee cup making you rethink your *shade*?",
    "subtitle": "Think about what you want a whitening paste to change.",
    "body": "Coffee can stain the surface of teeth. A whitening toothpaste can help lift surface stain, but the natural colour underneath stays the same. You can keep the same light pressure.",
    "decision": "If coffee stains bother you, check for *fluoride* on the whitening paste you’re considering. Otherwise, keep the fluoride paste you like.",
    "button": "Check in after the stain check"
  },
  "14": {
    "headline": "Pink on the floss. Is it the *same* spot?",
    "subtitle": "Think about where you saw it and whether it keeps happening.",
    "body": "Gums that bleed with gentle cleaning deserve a dental check. Keep cleaning gently with a tool that fits. If your gums are very sore and swollen, or an adult tooth feels loose, seek urgent dental care today.",
    "decision": "Record whether your gums bled today. If they did, mention the *spot* when you book your visit.",
    "button": "Finish my week-two check-in"
  },
  "15": {
    "headline": "Why is that *bottle* beside your brush?",
    "subtitle": "Your mouthwash deserves its own hour, not the last seconds of your night.",
    "body": "Rinsing straight after brushing, even with a fluoride mouthwash, washes away the fluoride your toothpaste just left on your teeth. Fluoride is the mineral that helps protect teeth from decay. So the rinse moves to another moment of your day, after lunch or in the afternoon.\nIn the Orarito ritual, we give that hour to a hyaluronic acid mouthwash. Hyaluronic acid is the water-holding molecule you know from your serum. In your mouth it is the care step: it leaves your mouth feeling soft, hydrated and fresh. Our dentist recommends it as the mouthwash to choose. Choose one without alcohol.\nIf your dental team gave you a fluoride rinse because you get decay often, it also goes at a time away from brushing. Afterwards, nothing to eat or drink for 30 minutes.",
    "decision": "Tonight, move the bottle from beside your brush to where you are at *midday*: your desk, your bag, the kitchen. Then brush, spit, and leave the glass down.",
    "button": "Check in after choosing my hour"
  },
  "16": {
    "headline": "Do you wait for the *sting*?",
    "subtitle": "A burning feeling tells you little about how clean your mouth is.",
    "body": "Your mouth has its own community of bacteria. A strong antiseptic rinse called chlorhexidine can change that mix and can stain teeth. Your dental team may recommend it for a specific reason and a set course.",
    "decision": "If chlorhexidine is on your shelf, check the instructions from your dental team before using it. For *everyday* cleaning, reach for your brush and between-teeth tool.",
    "button": "Check in after the label review"
  },
  "17": {
    "headline": "Do you wake up reaching for *water*?",
    "subtitle": "A dry mouth can feel sticky even when your teeth feel clean.",
    "body": "Small sips of plain water can make a dry mouth more comfortable. If dryness makes eating or talking difficult, or lasts a few weeks despite self-care, speak with your doctor.",
    "decision": "If dryness wakes you, leave plain *water* within reach tonight so you can take a sip.",
    "button": "Check in after the dry-mouth step"
  },
  "18": {
    "headline": "You did everything. So why doesn't it feel *fresh*?",
    "subtitle": "The answer has a name you already know from your serum.",
    "body": "Brushed. Cleaned between. Spat, no rinse. And still, by the afternoon, after the coffee and the hours of talking, your mouth feels dry and not quite fresh.\nThat is not you. That is the bacteria. Your mouth is home to them, and they keep coming back: a soft film on your teeth called plaque, a light coating on your tongue. Cleaning clears them away. Caring for your mouth afterwards is the step most routines never had.\nWe were taught that a mouth step should sting. The sting was never the active ingredient.\nMeet hyaluronic acid. It is a natural molecule your body makes, and it holds water. About half of it lives in your skin, where it is the key molecule for moisture. That is what your serum gives your face. In a mouthwash, it gives the same care to your mouth.\nWhat it has shown in the mouth:\n· **A mouth that feels less dry.** In a clinical trial in people whose mouths were very dry after radiotherapy (radiation treatment) to the head and neck, a hyaluronic acid mouthwash eased dryness more than a comparison rinse.\n· **Less pain after wisdom tooth surgery.** A review of 22 clinical studies found less pain a week after the surgery.\n· **Gums that bleed less after a deep clean.** Added by a dentist after deep cleaning for gum disease, it came with less bleeding and shallower gum pockets (the small gaps that form between the gum and the tooth).\n· **Mouth ulcers that hurt less and heal faster**, across clinical trials.\n· **Gentle by nature.** No side effects were reported in the trials.\nFresh, hydrated, cared for. You will feel a difference. It is the step our dentist recommends.",
    "decision": "Tomorrow, at your midday hour, use your hyaluronic acid mouthwash as its label directs. By late afternoon, notice how your mouth *feels*. Tonight stays the same: brush, spit, no rinse.",
    "button": "Check in after my care step"
  },
  "19": {
    "headline": "How long has that brush head been *yours*?",
    "subtitle": "Look at the shape of the bristles.",
    "body": "Replace your toothbrush or electric brush head about every three to four months, or sooner if the bristles are frayed. Look at the outer rows as well as the middle.",
    "decision": "Change the brush or head if it’s *frayed* or due for replacement. If yours is new, put a reminder in your calendar.",
    "button": "Check in after inspecting my brush"
  },
  "20": {
    "headline": "Could you do tonight's ritual from *memory*?",
    "subtitle": "Set out your brush, fluoride paste, between-teeth tool and tongue scraper by the sink.",
    "body": "Brush for about two minutes, bristles tilted to the gum line, every surface. Spit out the foam and leave the water glass down, so the fluoride stays on your teeth. Clean between your teeth with the tool that fits each space: floss where teeth sit tight, a small interdental brush (a tiny brush made for the gaps) where it slides in gently. Then the tongue scraper, a thin curved strip you draw over your tongue: place it as far back as feels comfortable and draw it forward, back to front, two or three times, rinsing the scraper between passes.\nYour hyaluronic acid mouthwash is not on this list, on purpose. It has its own hour in your day.",
    "decision": "Do the four steps tonight without checking your screen. When you put your tools away, notice which step you remembered on your *own*.",
    "button": "Check in after my evening ritual"
  },
  "21": {
    "headline": "Back at the mirror, what do *you* notice?",
    "subtitle": "Use the same four questions you answered on night one.",
    "body": "Recall this morning’s breath. Look at your tongue, think about gum bleeding and notice how clean your mouth feels. Give the answers that fit today, including anything that feels the same.",
    "decision": "Save tonight’s check-in, then complete your final self-check. Choose one detail from the ritual to carry into *tomorrow*.",
    "button": "Open my final self-check"
  }
};
