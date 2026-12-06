// Visual milestones inspected in the COMPLETE supplied edit.
// Seconds document the observed source. Normalize to measured VIDEO duration;
// runtime seeking multiplies by loaded metadata, never an assumed clip length.
export const measuredDuration=1784/24;
const source=seconds=>seconds/measuredDuration;
export const cues={
 theatreOpening:source(0),enteringScreen:source(4),insideMovie:source(12),
 setReveal:source(16),fullSoundstage:source(28),writerFocus:source(36),
 initialLevitation:source(43),fullOrbit:source(49),acrossSet:source(55),
 directorFocus:source(63),posterCarousel:source(65),posterSelection:source(68),finalFrame:1,
 timeline:[[0,0],[.17,source(12)],[.30,source(28)],[.37,source(36)],
 [.62,source(53)],[.70,source(62)],[.90,source(68)],[1,1]],
 overlays:{enter:[.055,.16],reveal:[.265,.335],writer:[.38,.615],
 transition:[.645,.705],director:[.735,.905],final:[.925,1.03]},
 writerFeatures:[.395,.445,.495,.545],directorFeatures:[.74,.78,.82,.86],
};
export const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
export function sourceProgress(p){const k=cues.timeline;for(let i=1;i<k.length;i++){if(p<=k[i][0]){const [a,x]=k[i-1],[b,y]=k[i];return x+(y-x)*clamp((p-a)/(b-a));}}return 1;}
export function envelope(p,start,end,fade=.015){return Math.min(clamp((p-start)/fade),clamp((end-p)/fade));}
