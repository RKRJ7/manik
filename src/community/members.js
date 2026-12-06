// Additional fictional guild members. The roster and dated activity share stable IDs.
const roster=[
 ['Nalini Prabhu','Chennai','Sound editor','Separated ferry engine rumble from the voice track without losing the low pulse of the sea.','sounding-line'],
 ['Firoz Merchant','Bhuj','Transport captain','Scheduled two salt-flat crossings around the tide and a cooling stop for the picture car.','salt-road'],
 ['Diya Vaz','Panaji','Underwater operator','Tested a split-level housing at the waterline and marked the safe entry points on the reef sketch.','sounding-line'],
 ['Sonam Rawat','Almora','Location scout','Logged the few hairpins wide enough for both a bus and the tracking vehicle.','last-bus'],
 ['Pankaj Utekar','Pune','Kite rigger','Built a tear-away spool so the rooftop release could be repeated in a single gust.','kite-season'],
 ['Ritu Sarinath','Kolkata','Archive producer','Identified a valve receiver whose tuning dial would catch the practical light.','radio-silence'],
 ['Biren Haldar','Canning','Boat coordinator','Selected shallow-draft boats and mapped the turning circle at low water.','tidal-map'],
 ['Farha Waseem','Lucknow','Playback recordist','Recorded the ghungroo pattern separately so picture could cut on the missed beat.','bells-at-six'],
 ['Pema Wangdi','Kargil','Mountain coordinator','Built the camera warm-up schedule around the change in morning wind.','white-room'],
 ['Rehan Ali','Hyderabad','Photo archivist','Numbered the contact sheets in pencil and logged the order in which the images appear.','contact-sheet'],
 ['Alka Shetty','Udupi','Production designer','Matched the faded blue pool tiles to a surviving picture of the municipal opening.','deep-end'],
 ['Nikhil Mencheril','Thrissur','Projection consultant','Marked the changeover cue with a grease pencil and timed the booth door entrance.','last-matinee'],
 ['Nusrat Vora','Mumbai','Foley artist','Built three mechanical telephone rings with different decay for the night desk.','night-duty'],
 ['Chinmay Jadhav','Nashik','Key grip','Counterweighted a low jib on the roof to follow the kite string through the parapet.','kite-season'],
 ['Suhasini Dhar','Howrah','Costume dyer','Prepared a second work shirt with the same resin mark on the left cuff.','radio-silence'],
 ['Akhil Raina','Srinagar','Assistant editor','Grouped the weather inserts by needle position before syncing the wind track.','white-room'],
 ['Bela Parmar','Ahmedabad','Art director','Mixed salt dust that brushes off cleanly between the close-up and wide takes.','salt-road'],
 ['Nayan Gogoi','Guwahati','Colour assistant','Matched the muddy channel in the overheads to the lower-angle boat plates.','tidal-map'],
 ['Shalini George','Kochi','Camera assistant','Checked the projector gate close-up against the focus marks in the rehearsal log.','last-matinee'],
 ['Naveed Sait','Bengaluru','Re-recording mixer','Tested the empty pool impulse response beneath the coach’s whistle.','deep-end'],
 ['Gauri Bhonsle','Kolhapur','Dance supervisor','Kept heel positions consistent across the stage wide and floor inserts.','bells-at-six'],
 ['Vijay Philip','Kottayam','Finishing editor','Rebuilt a damaged edge on the archive print and preserved the frame numbering.','contact-sheet'],
 ['Lakpa Tamang','Kalimpong','Camera operator','Found a mirror angle that keeps the driver and back-row passenger in one composition.','last-bus'],
 ['Shreya Amin','Vadodara','Prop buyer','Sourced a period switchboard plug and tested its latch for the opening insert.','night-duty']
];
export const craftMembers=roster.map(([name,city,role,bio,film],i)=>({id:name.toLowerCase().replaceAll(' ','-'),name,city,role,bio,film,rank:2+i%3,credits:[{title:['West of the Jetty','Monsoon Ledger','Five Minute Interval','City of Turning Wheels','Second Bell','North Window'][i%6],year:2019+i%5,role},{title:['The Listening Room','Beyond the Toll Gate','A Line of Light','Northbound','Porch at Dusk'][i%5],year:2025,role}]}));
