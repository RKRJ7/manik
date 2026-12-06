import {realFilms} from '../community/realFilms';
import {extraListings} from '../community/catalog';
export const art = name => '/assets/studio/' + name + '.jpg';

export const scenes = [
  {
    id: 'platform', art: 'last-monsoon', number: '01', title: 'Old Delhi railway station', slug: 'EXT.', time: 'Night',
    lines: ['Steam rolls across the platform. LEELA stands still as the last passengers climb aboard.', 'A brass watch ticks in her palm. Through a carriage window, an empty seat.', 'The whistle sounds. She closes her hand.'],
    set: 'Wet stone, an iron canopy and amber platform lamps. Keep the far platform in silhouette.',
    shots: [
      { id: '1A', title: 'Across the platform', frame: 'Establishing wide', lens: '28 mm', move: 'Slow push-in', action: 'Hold Leela at the right edge as steam clears the platform.' },
      { id: '1B', title: 'At the carriage window', frame: 'Medium profile', lens: '50 mm', move: 'Locked off', action: 'Frame her face against the empty seat behind the glass.' },
      { id: '1C', title: 'The pocket watch', frame: 'Insert', lens: '85 mm', move: 'Static', action: 'Cut to the watch as the whistle interrupts its ticking.' }
    ]
  },
  {
    id: 'waiting-room', art: 'waiting-room', number: '02', title: 'Waiting room', slug: 'INT.', time: 'Night',
    lines: ['A ceiling fan turns over a row of wooden benches. Leela sets down her case.', 'On the bench is a folded timetable. Someone has circled the morning train.'],
    set: 'Faded green walls, slatted benches and a single fluorescent tube.',
    shots: [{ id: '2A', title: 'The empty bench', frame: 'Medium wide', lens: '35 mm', move: 'Pan right', action: 'Follow the suitcase down to reveal the timetable.' }]
  },
  {
    id: 'footbridge', art: 'footbridge', number: '03', title: 'Station footbridge', slug: 'EXT.', time: 'Dawn',
    lines: ['From the footbridge, the rails dissolve into pale mist. Leela unfolds the timetable.', 'A horn sounds in the distance. This time, she starts down the steps.'],
    set: 'Iron railings, peeling blue paint and diffuse morning light.',
    shots: [{ id: '3A', title: 'First light', frame: 'Long shot', lens: '40 mm', move: 'Tilt down', action: 'Let the lines of the footbridge lead the eye towards the steps.' }]
  }
];
export const sceneUrl = (scene,view='screenplay') => view==='screenplay'
  ? '/studio/scenes/'+scene.id
  : '/studio/production?'+new URLSearchParams({scene:scene.id,view:view==='board'?'panels':'shots'});

export const listings = [
  { id: 'last-matinee', title: 'The Last Matinee', writer: 'Meera Nair', genre: 'Drama', format: 'Feature', language: 'Malayalam', pages: 94, price: '₹2,40,000', alt: 'A projectionist threading film in a red-lit cinema booth', logline: 'On the final night of his single-screen cinema, a projectionist finds an unlabelled reel that brings an estranged daughter back to the booth.', excerpt: 'The seats are empty. Upstairs, a circle of light trembles on the wall. Ravi threads the reel by touch.' },
  { id: 'salt-road', title: 'Salt Road', writer: 'Dev Shah', genre: 'Road film', format: 'Short', language: 'Gujarati', pages: 19, price: '₹55,000', alt: 'A solitary blue car crossing the salt flats of Kutch', logline: 'A mechanic and a runaway bride share the one working car on a salt road that will vanish with the tide.', excerpt: 'A blue Ambassador sits in the white glare. The engine ticks. Far off, a line of water moves towards the road.' },
  { id: 'night-duty', title: 'Night Duty', writer: 'Ira Desai', genre: 'Mystery', format: 'Feature', language: 'Hindi', pages: 102, price: '₹2,80,000', alt: 'A night operator at a telephone exchange under a turquoise light', logline: 'A Bombay telephone operator connects a call to a number disconnected years ago. By dawn she must decide who gets to hear the voice on the line.', excerpt: 'The switchboard lights up. Asha checks the number twice. Across the road, a window goes dark.' }
, ...extraListings, ...realFilms
];
export const courses = [
  { id: 'visual-grammar', title: 'The grammar of a shot', provider: 'manik Academy', kind: 'Platform course', format: '4 lessons', art: 'platform-board', description: 'Build a three-shot sequence that carries a viewer from a place to a face to a detail.', modules: ['Establishing geography', 'Subject and eyeline', 'Cutting to a detail', 'Sequence assignment'], credential: 'manik course certificate', assessment: 'Submit an annotated three-panel sequence for review.' },
  { id: 'light-on-set', title: 'Reading light on set', provider: 'Partner film school', kind: 'Institute pathway', format: 'Practical assessment', art: 'last-monsoon', description: 'Study the practical sources in a location and build a lighting breakdown for one scene.', modules: ['Mapping practical lights', 'Exposure and continuity', 'Lighting breakdown review'], credential: 'Institute-issued certificate', assessment: 'In this example pathway, the school assesses the lighting breakdown and issues the credential directly.' }
];
export const ranks = ['Newcomer', 'Apprentice', 'Practitioner', 'Storyteller', 'Auteur', 'Legend', 'Grandmaster'];
