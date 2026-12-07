export const tracks=[
 {id:'exposure',title:'Expose for the moment',art:'kite-season',brief:'Keep a fast-moving kite readable against a bright sky. Work through motion, aperture and focus before committing the camera settings.'},
 {id:'blocking',title:'Block a two-hander',art:'night-duty',brief:'Stage a conversation in a cramped exchange. Choose a camera position and focal length before you move the performers.'},
 {id:'finishing',title:'Shape the final frame',art:'contact-sheet',brief:'Carry a motivated light source through coverage, match adjacent shots and build a limited palette.'}
];
// Bundled labs and Manik practicals share the same assessment and completion IDs.
const rows=[
 ['exposure','Meter the platform','Learn Photography','chhedadhruv/learn-photography','Start with an evenly lit subject. Hold shutter and ISO steady and open from f/8 to f/5.6. Compare the results.','At fixed shutter and ISO, opening one stop gives the sensor…',['Half the light','Twice the light','The same light'],1],
 ['exposure','Hold a moving subject','Interactive Camera Simulator','Amin-HP/camera-simulator','Compare the moving car at 1/60 and 1/500. Pause the preview and observe how much the wheels smear.','Which setting reduces motion smear?',['A faster shutter','A warmer white balance','A smaller sensor'],0],
 ['exposure','Separate two planes','Depth of Field Simulator','jherr/depth-of-field','Place the point of focus on the near subject. Keep camera position fixed. Compare a wide aperture with a stopped-down lens.','How can you keep more of both planes sharp?',['Raise ISO alone','Change white balance','Stop down the aperture'],2],
 ['blocking','Match a lens to the room','Optical Explorer','maninka123/Interactive-Camera-FOV-Simulator','Lock sensor size. Compare a 24 mm and a 50 mm lens from the doorway and identify what drops out of the frame.','At the same camera position, a longer focal length gives…',['Wider coverage','Narrower coverage','A new vanishing point'],1],
 ['blocking','Hold the eyeline','3D Director Desk','amwyygyuge/3d-director-desk','Compare reverse camera positions on both sides of the actors’ axis. Watch each actor’s screen direction.','What usually preserves screen direction across the reverse?',['Cross the axis on each cut','Match every focal length','Stay on one side of the action axis'],2],
 ['blocking','Change the point of view','Real Face','uhrichsam4/real-face','Use a sample portrait or an image you control. Compare near and far viewpoints, then match face size in both views.','Which change alters facial perspective?',['Moving the camera relative to the face','Cropping the same image','Rotating the image'],0],
 ['finishing','Motivate the key','Shadow Lamp Lab','Google987/shadow-lamp-lab','Move the lamp from left to right. Compare the angle of the shadow and sketch both positions.','Moving a small key light to camera right generally casts the shadow…',['Toward the key','Away from the key','Straight upward'],1],
 ['finishing','Match two close-ups','OpenRV Web','lifeart/openrv-web','Compare frames A and B. Adjust the shadow lift and watch the black levels and highlights on the waveform.','Which instrument is most direct for comparing luminance distribution horizontally?',['Vectorscope','Audio meter','Waveform monitor'],2],
 ['finishing','Reduce the palette','Pixless','davidnoronha1/pixless','Choose three colours for a night interior. Assign the darkest to the set, a midtone to wardrobe and a highlight to the practical. Predict which shapes will merge.','Which difference helps adjacent shapes read in a restricted palette?',['Distinct luminance values','Identical RGB values','A larger file size'],0]
];
const bundled = new Set(['learn-photography','depth-of-field','Interactive-Camera-FOV-Simulator','real-face','pixless']);
export const labs=rows.map(([track,title,tool,repo,brief,question,answers,correct])=>{
  const [faculty,id]=repo.split('/');
  return {track,title,tool,faculty,brief,question,answers,correct,id,bundled:bundled.has(id)};
});
