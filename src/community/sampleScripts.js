// Original short sample drafts for the fictional rights catalogue.
const drafts = {
  'last-matinee': [
    ['INT. PROJECTION BOOTH - NIGHT', 'Ravi threads the unmarked reel. His daughter LEELA stands in the doorway holding the key to the shutter.', 'LEELA', 'You can close the doors after I see the end.'],
    ['INT. CINEMA - LATER', 'On the screen, a child counts the empty seats. Leela mouths the numbers. Ravi leaves the booth and takes the seat beside her.', 'RAVI', 'You always skipped thirteen.'],
    ['EXT. CINEMA - DAWN', 'Leela turns the key. Ravi puts the reel in her bicycle basket. She waits while he pulls the last showtime from the letterboard.'],
  ],
  'salt-road': [
    ['EXT. SALT ROAD - AFTERNOON', 'The tide has reached a marker painted yellow. The mechanic JAY checks the next marker through a pair of scratched binoculars.', 'JAY', 'We get one try at this turn.'],
    ['INT. AMBASSADOR - MOVING', 'RUPA puts her wedding shoes on the dashboard. Salt water breaks against the passenger door.', 'RUPA', 'Then let me steer while you listen to the engine.'],
    ['EXT. PUMP HOUSE - DUSK', 'A worker waves them up the ramp. Rupa puts one shoe beneath the back tire to stop the car rolling and carries the other inside.'],
  ],
  'night-duty': [
    ['INT. TELEPHONE EXCHANGE - NIGHT', 'Asha closes the relay with a pencil. A breath crosses the headphones before a voice asks her the time.', 'ASHA', 'Who told you this line was still open?'],
    ['INT. TELEPHONE EXCHANGE - BEFORE DAWN', 'Her supervisor sets the operation log beside the board. Asha writes the disconnected number on a scrap and slides it beneath her cup.', 'SUPERVISOR', 'The morning shift will clear every line.'],
    ['EXT. EXCHANGE - DAWN', 'Asha walks past the bus stop to a payphone. She unfolds the scrap and waits through a full ring before anyone lifts the receiver.'],
  ],
  'sounding-line': [
    ['EXT. PEARL BOAT - FIRST LIGHT', 'Meena holds her ear to the hull. Three taps rise from below. She marks the bearing with a wet thumb.', 'MEENA', 'Start counting when I let go.'],
    ['EXT. REEF - UNDERWATER', 'A rusted bell hangs beneath the buoy. Meena finds a fresh piece of cord threaded through its handle. She follows the cord toward a ledge.'],
    ['EXT. PEARL BOAT - MORNING', 'She sets a second float on the water. On the radio, the harbour asks for coordinates. Meena reads out the bearing where the old map shows open sea.', 'MEENA', 'Send somebody who can go down.'],
  ],
  'last-bus': [
    ['INT. MOUNTAIN BUS - EVENING', 'The conductor counts eleven children and ten coins. The driver lifts his hand from the handbrake.', 'CONDUCTOR', 'Who has the school register?'],
    ['EXT. WASHED-OUT BEND - DUSK', 'A child puts the book on a dry milestone. The conductor tears eleven tickets and slips them inside the cover.', 'CONDUCTOR', 'I’ll read your names at the next stop.'],
    ['EXT. BARSU BUS STOP - NIGHT', 'Eleven coats cross under the lone streetlight. The conductor adds his own coin to the cash tray and shuts it.'],
  ],
  'kite-season': [
    ['EXT. ROOFTOP WORKSHOP - MORNING', 'Tara holds a kite frame against the shadow of the new building plans. Her cousin NIKHIL sets a jar over the loose corners.', 'TARA', 'They drew the stairs and left out the door.'],
    ['INT. SOCIETY OFFICE - EVENING', 'The residents pass the sale papers around. Nikhil opens the workshop ledger and reads the names written beside unfinished orders.', 'NIKHIL', 'You’ve already paid us for Saturday.'],
    ['EXT. ROOFTOP WORKSHOP - SATURDAY', 'Tara cuts a second length of string. One child runs toward the parapet, and three older neighbours reach for the line.'],
  ],
  'radio-silence': [
    ['INT. RADIO SHOP - NIGHT', 'The same laugh returns across two frequencies. The repairman, BIJOY, unplugs every radio except the one with a cracked dial.', 'BIJOY', 'Leave it where it is.'],
    ['EXT. RAILWAY FOOTBRIDGE - NIGHT', 'Bijoy carries the radio along the handrail. The sound sharpens at a disused signal cabinet. Somebody inside knocks back.', 'BIJOY', 'Twice if you can hear me.'],
    ['INT. RADIO SHOP - DAWN', 'Bijoy sets two cups on the bench. From the street a man knocks twice. Bijoy switches off the radio before he opens the door.'],
  ],
  'tidal-map': [
    ['INT. MALA’S KITCHEN - DAWN', 'As the tide hits the back step, Mala marks the reach on a ruler. The village survey moves a few inches every hour.', 'MALA', 'Bring me the page with the old line.'],
    ['EXT. VILLAGE LANDING - AFTERNOON', 'The families lash their boats to a common chain. Mala walks the landing and takes down the number painted on each hull.', 'MALA', 'Tell me where you tie up in a storm.'],
    ['INT. SURVEY OFFICE - DAY', 'The clerk asks for a single boundary. Mala lays down a tide chart, the hull register, and a drawing of the village at three water levels.'],
  ],
  'bells-at-six': [
    ['INT. REHEARSAL ROOM - EVENING', 'The dancer ADITI completes a turn in silence. A hand through the partition plays one note on the harmonium.', 'ADITI', 'That was the end of my count.'],
    ['INT. REHEARSAL ROOM - NEXT EVENING', 'The accompanist sits on her side of the partition. Aditi taps her heel and waits for him to answer.', 'ACCOMPANIST', 'Start where you ran out of breath yesterday.'],
    ['INT. REHEARSAL ROOM - SIX O’CLOCK', 'Aditi props the partition open. Parents crowd into the doorway just as the first note reaches the hall.'],
  ],
  'white-room': [
    ['INT. WEATHER STATION - NIGHT', 'Dolma lifts the log with both hands. On the entry for midnight she has already written CLEAR.', 'DOLMA', 'How many vehicles passed the lower marker?'],
    ['EXT. MOUNTAIN PASS - NIGHT', 'Headlights turn in the whiteout. Dolma lays her lit flare across the centre of the road and pulls the barrier shut.', 'DOLMA', 'Kill the engines. Listen up the slope.'],
    ['INT. WEATHER STATION - MORNING', 'She crosses out CLEAR and writes the hour she closed the road. The first convoy driver adds his initials beside hers.'],
  ],
  'contact-sheet': [
    ['INT. DARKROOM - NIGHT', 'A picture of the empty chair comes up in the developer. NIDA checks the date on the old envelope. The next Friday is missing.', 'NIDA', 'There’s one gap in the sequence.'],
    ['INT. PORTRAIT STUDIO - DAY', 'Nida lifts the chair to move it. The guard sets a parcel on the seat, then takes off his cap.', 'GUARD', 'Your mother left that one for you.'],
    ['INT. DARKROOM - NIGHT', 'Nida opens the parcel and prints the last negative. An arm enters the frame at the edge. Her mother is setting the self-timer.'],
  ],
  'deep-end': [
    ['EXT. MUNICIPAL POOL - MORNING', 'The coach measures twenty-five metres along the dry tiles. The relay team watches her tape four crosses to the deck.', 'COACH', 'You still have to get there together.'],
    ['EXT. PUBLIC STEPS - EVENING', 'The fourth swimmer misses her teammate’s hand in the drill. The coach puts the stopwatch on the ground.', 'COACH', 'Again. Look for her shoulder this time.'],
    ['INT. DISTRICT POOL - RACE DAY', 'The fourth swimmer waits on the block. A shoulder breaks the surface. She dives before she hears the crowd.'],
  ],
};

export function sampleScript(film) {
  const draft = drafts[film.id];
  if (!draft || film.reference || film.cloud) return null;
  return {
    id: film.id,
    title: film.title,
    author: film.writer,
    scenes: draft.map(([heading, action, character, dialogue], index) => ({
      id: film.id+'-'+index,
      heading,
      blocks: [
        {type:'Action', text:action},
        ...(character ? [{type:'Character', text:character}, {type:'Dialogue', text:dialogue}] : []),
      ],
    })),
  };
}
