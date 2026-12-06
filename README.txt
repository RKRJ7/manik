manik — filmmaking workspace

Run: npm run dev  (http://127.0.0.1:4174)
Build: npm run build
Production preview: npm run preview


Production planning
-------------------
Open /studio/production or choose Production plan inside any working screenplay.
Select a source scene, create shots from presets, and link storyboard frames and
takes to those shots. Cast, crew and locations are project registers. Shoot days
can publish versioned call sheets. Post-production tracks review and delivery.
Plans use browser-local IndexedDB and detect conflicting saves. Changed scene
text is reviewed explicitly. Published call sheets preserve their issue-time data.
A shared authenticated backend and backups are still required for a hosted team.

Stage 1 design review
---------------------
The original landing experience is at /. Choose Open workspace or Enter the Studio.
Use the moon or sun in the workspace header to switch themes. The first visit
opens in dark mode. An explicit choice is stored on this device.

  /studio                         Project desk and scene registry
  /studio/scenes/platform         Read a scene, review shots or inspect its board
  /marketplace                     Search example public rights listings
  /marketplace/night-duty          Poster, excerpt and copyright asking price
  /academy                         Course outlines and certificate issuers
  /profile                         Sample film credit, credential and rank ladder

All people, credentials, prices and project records in these pages are fixtures.
The example institute pathway does not identify or imply a confirmed partner.
Studio records, public listings and learning records have separate data sets.
Current interactions are for review. Screens make no server writes. The landing
page has its own cinematic treatment. Workspace routes load their own styles
and imagery without loading the landing film.

Delivery plan
-------------
1. Visual approval. Review the project desk, screenplay reading view, scene-linked
   camera and set notes, storyboard, poster catalogue, academy and profile.
   Confirm the navigation, type, colour, mobile layouts and rank names.
2. Writing and private project foundation. Use the forthcoming editor brief.
   Build accounts, project-scoped permissions, the writing interface, revision
   history, source upload/handoff and a human-reviewed scene registry. Choose the
   database and media storage, configure staging, backups and deployment here.
3. Production planning. Start with editable shot presets, linked shots and boards,
   files, comments and activity. Follow with breakdowns, cast, crew, locations,
   schedules and versioned call sheets. Then add shoot-day/take tracking, continuity,
   post-production reviews and deliverables as increments within this stage.
4. Marketplace, academy and portfolio. Add explicit public listing publication,
   rights terms and purchase/assignment records, partner-issued and platform-issued
   certificates, and work-based advancement. Confirm certificate criteria and
   partner agreements before enabling real credentials or transactions.
5. Set design. Add AI-assisted concept design and the 3D set visualiser once the
   scene, shot and artwork interfaces are stable and the visualiser brief is ready.

Requirements interpretation
---------------------------
The attached v1.0 draft describes the production studio. The broader manik brief
adds the authoring product, script rights marketplace, education, public profiles
and AI/3D design. The scene links in this preview model the handoff between them.
The script sample is a reading view pending the separate writing brief.

A production scene needs a durable identity independent of its display number.
A shot, panel or schedule entry needs an explicit source revision. A revised
screenplay should flag affected records for human review. Keep project access
private and publish only a deliberately selected listing package or film credit.
The current fixture model illustrates these workflows. Future services must
enforce permissions, persist revisions and record rights or credential events.

The seven proposed ranks run from Newcomer to Grandmaster. Practitioner is the
proposed ceiling for certificate contributions. Higher tiers require experience
and completed work. Promotion thresholds await product review.

For a hosted UI preview, build the project, serve dist/ at the site root, and
configure the static host to serve index.html for application routes. The Vite
preview server is for local review. Confirm clearance for the supplied opening
film and other landing media before a public launch.

Stage 1 artwork
---------------
The built-in image generator produced the following art in public/assets/studio/.
The design prompts are recorded below for future visual iterations.

waiting-room.jpg — Wide 2:1 cinematic location photograph for an Indian film. Empty waiting room in Old Delhi railway station during a rainy night, faded green painted walls, row of long wooden slatted benches, old ceiling fan, an amber practical and a teal fluorescent glow, wet windows, a forgotten folded timetable on a bench. A tactile still frame with strong graphic shapes, intimate 35mm film grain and beautiful shadows. No typography.

footbridge.jpg — Wide 2:1 cinematic location photograph for an Indian film. A blue steel pedestrian footbridge over Old Delhi railway station at dawn, crossing diagonals of riveted iron framing a pale peach sunrise and distant railway lines. Soft light shimmers in rain puddles on the steps, mist hangs over the station roofs. Quiet empty symmetrical composition shot on textured 35mm film. No lettering or text.

last-monsoon.jpg — A cinematic ultrawide landscape photograph, the hero still and key art for an original Indian short film called The Last Monsoon. No text or lettering. Night at Old Delhi railway station in heavy monsoon rain. A solitary young Indian woman in a deep marigold sari stands on the RIGHT third of the frame, in profile holding a small suitcase, opposite the indigo silhouette of an old passenger train. Warm tungsten platform lamps, arched iron canopy, turquoise shadows, luminous ribbons of steam, muddy reflections. A beautiful naturally dark and atmospheric empty left half for white type to be applied later. 35mm film grain and rich period colour, real photographic cinematic production still, not illustrated. Compose a dramatic and legible silhouette. Wide horizontal frame.

last-matinee.jpg — A textless portrait movie poster photograph for an original Indian drama, The Last Matinee. Viewed over the shoulder of an elderly South Indian projectionist in a cream linen shirt threading 35mm film on an old projector. Intimate amber red light, smoky beam, deep oxblood shadows, tactile analog film grain, bold geometric framing. Elegant independent cinema key art. Vertical 2:3 frame, no typography, no letters or logos.

salt-road.jpg — A textless vertical cinematic photograph for an independent Indian road film called Salt Road. A tiny faded blue Ambassador car cuts a single track across a chalk white salt flat in Kutch, bird's eye oblique view at sunrise, a dusty peach sky on the far horizon, pale reflected blue, spare composition, beautiful quiet natural photographic light and 35mm film grain. Tiny car anchored just below centre. Portrait 2:3 art cinema poster, no letters, logos or lettering.

night-duty.jpg — Textless original portrait movie poster photograph for an Indian mystery film 'Night Duty'. A lone female night receptionist inside a small seafoam-green telephone exchange seen through a window from the street in Mumbai in 1982. Hard diagonal bar of cyan fluorescent light on the wall, black rotary phone in front of her. Stark high-contrast neo-noir colour, deep teal midtones, film grain, elegant considered composition. Portrait 2:3. No text, no logos or typography.

platform-board.jpg — A single wide hand-drawn film storyboard strip, three EQUALLY wide rectangular landscape panels side-by-side exactly filling the image from edge to edge with NO MARGINS, NO GUTTERS, NO LETTERING. Graphite pencil, charcoal with cream aged paper, economical confident linework. Shot 1 left third: wide establishing shot of railway platform in India under an arched roof, waiting train left, sari-clad young woman with suitcase at right. Shot 2 middle third: medium profile of the same woman looking toward the train carriage windows. Shot 3 right third: tight insert shot of the woman's hand holding an antique pocket watch. Strong distinct compositions, restrained pencil shading, practical storyboard artist's drawing, 3:1 horizontal sheet.

Landing media
-------------
The cinematic sequence uses the supplied film:
/Users/rkrj7/Movies/manik landing page vid.mp4
1784 frames at 24fps = 74.333333 seconds of video. Container duration includes
slightly longer audio. The website uses the loaded video metadata duration.

Rebuilt cinematic engine: src/useScrollFilm.js
Visual milestones and text windows: src/cues.js
One persistent scroll-controlled video plus the original cinema film projected
inside the theatre screen before scrolling. The opening film autoplays muted
and loops. It pauses immediately on scroll, fading out over the first 0.8% of
the timeline; returning to the top resumes it. The full compiled film provides
all subsequent camera movement. Reduced-motion mode keeps the static opening.
Native scroll maps smoothly and deterministically to video currentTime.
One seek runs at a time. Scroll up reverses; stop scrolling holds the frame.

Observed visual cues (seconds):
0 theatre; 4 screen approach; 12 detective scene; 16 filmmaking reveal;
28 full soundstage; 36 writer on right; 43 levitation; 49 full orbit;
55 crossing soundstage; 63 director; 65 carousel; 68 selection; 74.333 final.
Scroll allocation is editable separately from the observed source times.

Optimized variants preserve all video frames in order, with no edit changes:
1280px desktop H.264 and 960px mobile, keyframe interval 8.
Matching opening poster and static writer/director frames come from this film.
Mobile shows the full composition above the text instead of cropping characters.
Reduced-motion and save-data use a static presentation; a motion toggle and
skip link remain available. The pinned section releases into normal sections.

Product mockups remain concept illustrations. Account, project and contact
services are preview placeholders, not a connected production backend.
Prior media and contact sheets are retained under review/ only, not deployed.

Stage 4 community workflows
---------------------------
The marketplace, academy, profile, and production archive use fictional
participants and locally persisted records. A writer can publish a copy of a
working draft with a poster. A simulated buyer reviews the price and terms.
Confirming creates a unique acquisition record and freezes the package. The
12 editorial listings provide excerpts; drafts published from the editor also
deliver a downloadable FDX snapshot. No funds move or legal rights transfer.

Three manik workshops award device-local completion credentials after three
knowledge checks and field notes each. A separate sample school review can
return a submission for revision or issue an example institute credential.
Review roles and identities are simulated. Account-backed payment settlement,
signed contracts, approved school issuers, and independently verifiable
credentials are deployment work.

External lab audit (2026-12-06)
-------------------------------
GitHub metadata / hosted HTTP checks:
MIT, 200: chhedadhruv/learn-photography, jherr/depth-of-field,
amwyygyuge/3d-director-desk, maninka123/Interactive-Camera-FOV-Simulator,
lifeart/openrv-web (docs), uhrichsam4/real-face.
No declared license, 200: Amin-HP/camera-simulator, Google987/shadow-lamp-lab.
MIT, hosted 403 from the checker: davidnoronha1/pixless (repository resource).
Repository and hosted site 404: congduan/camera-sim (excluded).
The original demos are linked or loaded on demand from their publishers.
External source code and bundled assets have not been redistributed. An HTTP
response and repository license do not establish rights to third-party assets.
Exercises, assessment text and simplified local controls are original to manik.

Nine sample-film artwork tiles in public/assets/studio were created with the
built-in image generator as a three-by-three film-festival contact sheet.
Subjects in reading order: pearl diver and red buoy, misty hill bus, rooftop
kite flyer, radio repair bench, boat in mangroves, Kathak rehearsal, mountain
weather station, photograph conservator and an empty municipal pool.

Marketplace and academy update
- Twelve original screenplay listings are retained; nine released films are added with real writer credits and externally hosted posters. Released-film entries have no purchase/assignment workflow. Screenplays link to external sources where available; no screenplay text is redistributed.
- Screening notebook removed.
- Full MIT applications are served under public/labs: Learn Photography, Depth of Field, Optical Explorer, Real Face, Pixless. Original license notices are retained. Buildable sources and deployment adaptations are in vendor/labs. See public/labs/NOTICE.txt.
- Director Desk, Camera Simulator, Shadow Lamp Lab and OpenRV use the original hosted applications. Hosted applications require internet and may restrict embedding; Open separately is available.
- Academy supports an expanded workspace, reload, Escape to exit, and existing assessment/certificate flow. Third-party tools do not automatically report completion; completion is based on the Manik field note and knowledge check.
- Lens Sim repository remains unavailable (404); it is not included.

Stage 5: virtual art department
==============================
Open /studio/sets from the Studio tools or a scene's 3D set tab.
- 16 editable templates: station, living room, cafe, office, bedroom, classroom,
  hospital, warehouse, street, rooftop, forest, stage, interview room, cinema,
  courtyard and empty stage. 38 original procedural assets; dimensions in metres.
- Orbit/top/camera views, drag transform gizmos, numeric transforms, snapping,
  colours, visibility, locks, duplicate/delete, 50-step undo/redo.
- Room dimensions, ambient/daylight controls, editable practical point lights.
- 36mm-wide sensor camera with 12–200mm lens and aspect ratios; save camera setups.
- Device-local revision-checked saves, independent copies and JSON import/export.
- PNG camera stills, GLB model export and direct storyboard/shot-plan transfer.
- Scene-linked design briefs, offline rule-based proposals and optional OpenAI
  proposals. Both are reviewable; applying a proposal is undoable.

AI setup
1. Copy .env.example to .env.local and set OPENAI_API_KEY locally. Never put a
   key in a VITE_ variable or client-side code. OPENAI_MODEL is configurable.
2. Restart npm run dev or npm run preview after changing environment variables.
3. Choose OpenAI in Set designer > assistant. The brief is sent only on request.
The server uses the Responses API with structured JSON, store:false, bounded
input/output, timeout, validation, same-origin checks and a per-IP rate limit.
No live paid API request has been made during development. The provider flow is
covered with a mocked response; missing-key handling is browser-tested.

Deployment boundary
The endpoint is implemented as Vite dev/preview middleware for local use.
Before internet deployment, host this handler behind the application's real
login/session authorization and shared rate limiting. Vite preview is not a
production server. The rest of this app still uses device-local IndexedDB;
cloud persistence/authentication remain an application-wide deployment phase.

The visualizer is a procedural previs/blockout tool, not photoreal rendering,
CAD or a calibrated lighting simulator. It does not yet import external models,
simulate depth of field or animate camera moves. Exported GLB contains geometry
and materials; editor metadata is preserved by the .manik.json export.
Save explicitly before leaving. Failed/conflicting writes keep the current
copy in memory; export a JSON backup before resolving a cross-tab conflict.

Checks: node --test tests/setdesign.test.js; npm run build.
Browser checks cover creation, transforms, duplicate/undo, save/reload,
offline suggestion application/undo, PNG/GLB export, screenplay selection,
storyboard transfer, responsive layout and light mode.
