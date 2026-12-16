import type {
  AppLanguage,
  CountryConfig,
  FlashcardSrsState,
  ScenarioVisualId,
  SignVisualId,
  TopicId,
} from '../types/app';
import { getUiStrings } from './i18n';
import { applyLanguagePack } from './languagePacks';
import { REGIONAL_STATUTORY_PACKS } from './regionalTheoryPacks';

export interface LessonQuickCheck {
  q: string;
  options: string[];
  answerIndex: number;
}

export interface LessonCard {
  heading: string;
  body: string;
  keyFact?: string;
  memoryTrick?: string;
  recallPrompt?: string;
  quickCheck?: LessonQuickCheck;
  signId?: SignVisualId;
  scenarioId?: ScenarioVisualId;
}

export interface InterleavedCard {
  cardKey: string;
  topicId: TopicId;
  topicTitle: string;
  card: LessonCard;
}

const ALL_TOPIC_IDS: TopicId[] = [
  'signs',
  'rules',
  'intersections',
  'alertness',
  'safety',
  'vulnerable',
];

export interface TopicLesson {
  topicId: TopicId;
  title: string;
  summary: string;
  readTimeMin: number;
  cards: LessonCard[];
}

export function getTopicLesson(
  topicId: TopicId,
  country: CountryConfig,
  lang: AppLanguage,
): TopicLesson {
  const isLeft = country.drivingSide === 'left';
  const unit = country.speedUnit;
  const urbanLimit = unit === 'mph' ? '30 mph (or 20 mph zones)' : '50 km/h';
  const motorwayLimit =
    country.code === 'uk'
      ? '70 mph'
      : country.code === 'us'
        ? '65–75 mph (by state)'
        : country.code === 'au'
          ? '100–110 km/h'
          : country.code === 'il'
            ? '110 km/h'
            : '130 km/h (France) / 130 km/h advisory (German Autobahn)';

  const lessons: Record<TopicId, TopicLesson> = {
    signs: {
      topicId: 'signs',
      title:
        lang === 'de'
          ? 'Verkehrszeichen & Markierungen'
          : lang === 'fr'
            ? 'Panneaux & Signalisation'
            : lang === 'he'
              ? 'תמרורים וסימוני דרך'
              : 'Road & Traffic Signs',
      summary:
        lang === 'de'
          ? 'Formen, Farben und Bedeutung von Gebots-, Verbots- und Gefahrzeichen sicher erkennen.'
          : lang === 'fr'
            ? 'Maîtrisez les formes, couleurs et règles des panneaux de danger, d’interdiction et de priorité.'
            : lang === 'he'
              ? 'הכר את צורות התמרורים, צבעיהם ומשמעותם החוקית כדי לזהות סכנות וזכויות קדימה מיד.'
              : `Master ${country.signStandard === 'mutcd' ? 'MUTCD' : 'Vienna Convention'} sign shapes, colours, and road markings.`,
      readTimeMin: 6,
      cards: [
        {
          heading: '1. Shapes Tell You the Rule Before You Read',
          body:
            country.signStandard === 'mutcd'
              ? 'Yellow diamonds warn of hazards ahead; red octagons (STOP) and inverted triangles (YIELD) govern priority; white rectangles state enforceable speed or parking laws.'
              : 'Triangles warn of hazards ahead; red-bordered circles prohibit actions (speed limits, no overtaking); blue circles mandate an action (keep left/right, minimum speed).',
          keyFact: 'Octagon = STOP • Inverted Triangle = Yield / Give Way',
          memoryTrick: '8 sides = S-T-O-P (4×2). Upside-down triangle points DOWN to tell you: slow down & yield!',
          quickCheck: {
            q: 'Which shape is ALWAYS a Give Way / Yield sign even if covered in snow?',
            options: ['Octagon', 'Inverted triangle', 'Blue circle'],
            answerIndex: 1,
          },
          signId: 'stop',
        },
        {
          heading: '2. Priority & Give Way Controls',
          body: 'At a Give Way / Yield sign, slow down early and be ready to stop for traffic on the major road. A yellow diamond Priority Road sign grants right-of-way across upcoming junctions.',
          keyFact: 'Yield = Be ready to stop • Yellow Diamond = Priority Road',
          memoryTrick: 'Think "Fried Egg" (yellow diamond with white border) = You are the Priority Road!',
          signId: 'give-way',
        },
        {
          heading: '3. Speed & Overtaking Restrictions',
          body: `Never exceed the posted ${unit} limit under ideal conditions—and slow further in rain, fog, or heavy traffic. No-overtaking zones remain active until an end-of-restriction sign or junction.`,
          keyFact: 'Red Circle = Prohibition • Blue Circle = Mandatory Order',
          memoryTrick: 'Red circle = "NO!" (prohibition). Blue circle = "DO!" (mandatory direction or minimum speed).',
          quickCheck: {
            q: 'A blue circular sign with a white arrow pointing right means:',
            options: ['Optional right turn', 'Mandatory: you MUST turn/keep right', 'No right turn'],
            answerIndex: 1,
          },
          signId: 'speed-limit',
        },
        {
          heading: '4. No Entry vs One-Way Streets',
          body: 'A red circle with a horizontal white bar means NO ENTRY—never drive past it. A rectangular arrow sign indicates a One-Way street where all traffic flows in one direction.',
          keyFact: 'Red Circle + White Bar = Do Not Enter',
          memoryTrick: 'Picture the white bar as a closed barrier gate blocking the road!',
          signId: 'no-entry',
        },
        {
          heading: '5. Warning Triangles & Diamonds',
          body: 'Warning signs give advance notice of permanent hazards like sharp bends, steep hills, slippery surfaces, or animal crossings so you can reduce speed BEFORE reaching the hazard.',
          keyFact: 'Pointy shape = "Watch out!" hazard ahead',
          memoryTrick: 'Triangles have sharp points — they poke you to pay attention to danger ahead!',
          signId: 'slippery-road',
        },
        {
          heading: '6. Railway Level Crossings',
          body: 'Approach railway crossings slowly, look both ways, and NEVER enter unless your exit on the far side is completely clear. Never stop or reverse on the tracks.',
          keyFact: 'Crossbar / X sign = Level Crossing • Never stop on tracks',
          memoryTrick: 'Trains need up to 1 km to stop — if lights flash or bells ring, STOP every time.',
          quickCheck: {
            q: 'When may you drive onto a railway level crossing in slow traffic?',
            options: ['Whenever the car ahead moves', 'Only when the exit on the far side is clear', 'Whenever the barrier is rising'],
            answerIndex: 1,
          },
          signId: 'rail-crossing',
        },
        {
          heading: '7. School Zones & Pedestrian Crossings',
          body: 'School-zone signs warn of children who may dart into the road unexpectedly. Slow down well before the crossing and be ready to stop for pedestrians waiting at the kerb.',
          keyFact: 'School Zones = Lower speed & extra scanning',
          memoryTrick: 'Children are shorter than car bonnets — scan under and between parked cars!',
          signId: 'school-zone',
        },
        {
          heading: '8. Mandatory Keep Left / Right & Roundabouts',
          body: 'Blue circular signs with white arrows are legal orders, not suggestions. Follow the arrows around traffic islands and circulate in the direction shown at roundabouts.',
          keyFact: 'Blue Circle = Legal Obligation',
          memoryTrick: 'Blue = "You MUST do!" — never treat a blue arrow as optional.',
          signId: 'keep-left-right',
        },
        {
          heading: '9. Roadworks & Temporary Signs',
          body: 'Orange or yellow temporary signs override permanent signs during roadworks. Expect narrowed lanes, loose chippings, workers on foot, and sudden queues.',
          keyFact: 'Temporary roadworks signs legally override normal limits',
          memoryTrick: 'High-vis orange/yellow = Workers nearby — slow down early and leave extra space.',
          signId: 'roadworks',
        },
        {
          heading: '10. No Parking vs No Stopping',
          body: 'A single diagonal red slash means No Parking (brief loading/dropping off may be allowed). A red X (double cross) means No Stopping at all — not even for 5 seconds.',
          keyFact: '1 Slash = No Parking • Red X = No Stopping (Clearway)',
          memoryTrick: 'Count the lines: 1 line = don\'t Park; 2 lines (X) = don\'t even Pause!',
          quickCheck: {
            q: 'What does a blue circle with a red border and a red "X" cross mean?',
            options: ['No parking, brief drop-off allowed', 'No stopping at any time', 'End of speed limit'],
            answerIndex: 1,
          },
          signId: 'no-parking',
        },
        {
          heading: '11. Two-Way Traffic & No Overtaking',
          body: 'The two-way traffic warning sign alerts you that a one-way road or dual carriageway is ending and oncoming vehicles will share your carriageway ahead.',
          keyFact: 'Two opposing arrows = Oncoming traffic ahead',
          memoryTrick: 'Red car vs black car inside a red circle = No overtaking (red means STOP passing!).',
          signId: 'no-overtaking',
        },
        {
          heading: '12. Road Markings & Cat’s Eyes Studs',
          body: 'Solid longitudinal lines must NOT be crossed to overtake. Broken lines may be crossed when safe. Zigzag lines near crossings prohibit both overtaking and parking.',
          keyFact: 'Solid line = Wall (do not cross) • Zigzag = No passing or parking',
          memoryTrick: 'UK Motorway RAWS-G studs: Red = left edge, Amber = central reservation, White = lanes, Green = slip roads!',
          signId: 'traffic-signals',
        },
        {
          heading: '13. Narrow Roads: Who Gives Way?',
          body: 'When a Priority Over Oncoming sign appears, the RED arrow shows which stream must wait, and the white/black arrow has priority. Never force your way into a tight pinch point.',
          keyFact: 'Red Arrow = Yields • White Arrow = Has Priority',
          memoryTrick: 'Red always means WAIT — even as an arrow on a pinch-point sign!',
          signId: 'priority-oncoming',
        },
        {
          heading: '14. Weight, Height & Width Restrictions',
          body: 'Circular red-bordered signs showing tonnage (e.g. 5.5t), height (3.8m), or width (2.1m) prohibit ANY vehicle exceeding those actual dimensions including wing mirrors and roof cargo.',
          keyFact: 'Check height with roof boxes & bikes BEFORE entering arches/tunnels',
          memoryTrick: 'Side triangles = Width; top/bottom triangles = Height!',
          quickCheck: {
            q: 'Which drivers must obey a 3.8m Height Limit sign?',
            options: ['Heavy lorries only', 'Any vehicle whose actual height including roof load exceeds 3.8m', 'Buses only'],
            answerIndex: 1,
          },
          signId: 'height-limit',
        },
        {
          heading: '15. Living Streets (Home Zones) & Motorway Starts',
          body: 'Inside a Home Zone / Living Street, pedestrians have full road priority and cars must crawl at walking pace. By contrast, a Motorway Start sign bars learners, pedestrians, bicycles, and slow mopeds.',
          keyFact: 'Home Zone = Walking pace (park in marked bays only) • Motorway = High-speed only',
          memoryTrick: 'Blue house + playing child = Crawling speed; Green bridge over lanes = Motorway rules active!',
          signId: 'living-street',
        },
      ],
    },

    rules: {
      topicId: 'rules',
      title:
        lang === 'de'
          ? 'Verkehrsregeln & Tempolimits'
          : lang === 'fr'
            ? 'Règles de circulation & Vitesses'
            : lang === 'he'
              ? 'חוקי התנועה והדרך'
              : 'Rules of the Road',
      summary:
        lang === 'de'
          ? 'Zulässige Höchstgeschwindigkeiten, Autobahnregeln, Rettungsgasse und Überholvorgänge.'
          : lang === 'fr'
            ? 'Limitations de vitesse, autoroute, dépassements et règles essentielles de conduite.'
            : lang === 'he'
              ? 'מהירויות מותרות, חוקי כביש מהיר, עקיפה בטוחה ומתן דרך לרכב ביטחון.'
              : `Essential speed limits, overtaking laws, and highway rules from ${country.handbookName}.`,
      readTimeMin: 6,
      cards: [
        {
          heading: '1. Core Speed Limits',
          body: `Urban / built-up roads default to ${urbanLimit}. Expressways and motorways allow up to ${motorwayLimit}. Always obey lower temporary or school-zone limits.`,
          keyFact: `Urban: ${urbanLimit} • Motorway: ${motorwayLimit}`,
          memoryTrick: 'Streetlights close together = Urban limit! If there is no sign, look up for streetlights.',
        },
        {
          heading: '2. Lane Discipline & Overtaking',
          body: `Keep to the ${isLeft ? 'left' : 'right'} lane unless overtaking. Before overtaking, verify clear sightlines, check mirrors + blind spot, and never pass near hills, bends, or crosswalks.`,
          keyFact: isLeft ? 'Keep Left • Overtake Right' : 'Keep Right • Overtake Left',
          memoryTrick: 'MSM routine: Mirror → Signal → Manoeuvre. Never let a blind spot surprise you.',
          quickCheck: {
            q: 'When stuck in motorway traffic in Germany/Austria, where do you form the Rettungsgasse?',
            options: ['On the hard shoulder only', 'Between the far-left lane and the lanes to its right', 'In the rightmost lane'],
            answerIndex: 1,
          },
        },
        {
          heading: '3. Emergency Vehicles & Sirens',
          body:
            country.code === 'us'
              ? 'On undivided roads, BOTH directions must stop for a school bus with flashing red lights. Pull right and stop for emergency sirens without blocking junctions.'
              : 'When emergency sirens approach, check mirrors, signal, and pull safely toward the kerb without blocking junctions or pedestrian crossings.',
          keyFact: 'Never run a red light or mount a footpath recklessly for sirens',
          memoryTrick: 'Rettungsgasse hand trick: Thumb (left lane) goes LEFT; other fingers (all other lanes) go RIGHT!',
          scenarioId: country.code === 'us' ? 'school-bus' : undefined,
          recallPrompt: country.code === 'us' ? 'Recall who must stop for a school bus with flashing red lights on an undivided road.' : undefined,
        },
        {
          heading: '4. Traffic Light Sequences',
          body: 'Green means proceed ONLY if the junction is clear. Amber means STOP unless you are already so close that stopping sharply would cause a collision. Red means STOP behind the line.',
          keyFact: 'Amber = Stop if safe • Flashing Red = STOP sign',
          memoryTrick: 'Treat Amber as "Prepare to Stop", NOT "Floor the gas to beat the red!"',
          quickCheck: {
            q: 'What does a steady amber (yellow) traffic light require you to do?',
            options: ['Accelerate to clear the junction', 'Stop behind the line unless unsafe to do so', 'Honk and turn left'],
            answerIndex: 1,
          },
        },
        {
          heading: '5. Speed Limits Are Maximums, Not Targets',
          body: 'The posted speed limit applies only in ideal dry daylight conditions. In rain, fog, night glare, or heavy pedestrian activity, you are legally required to drive slower.',
          keyFact: 'Limit = Legal Ceiling, NOT a minimum target',
          memoryTrick: 'Always drive at a speed where you can stop safely within the distance you can SEE to be clear.',
        },
        {
          heading: '6. Joining & Leaving Motorways',
          body: 'On a motorway slip road (on-ramp), match the speed of main-carriageway traffic, check mirrors and blind spot, and merge smoothly without forcing vehicles to brake.',
          keyFact: 'Match motorway speed on the slip road • Never reverse on a motorway',
          memoryTrick: 'Missed your exit? NEVER stop or reverse — carry on to the next junction!',
        },
        {
          heading: '7. Breakdowns on High-Speed Roads',
          body: 'If your car breaks down on a motorway, pull onto the hard shoulder, turn on hazard lights, exit via the non-traffic side, wear a hi-vis vest, and wait behind the safety barrier.',
          keyFact: 'Exit away from traffic • Wait behind the barrier',
          memoryTrick: 'Safe side out, behind the barrier — never stand inside or behind a broken-down car on a motorway.',
          quickCheck: {
            q: 'Where should passengers wait if your car breaks down on a motorway hard shoulder?',
            options: ['Inside the car with seatbelts on', 'Behind the roadside safety barrier away from traffic', 'Standing directly behind the boot'],
            answerIndex: 1,
          },
        },
        {
          heading: '8. Parking Distance Rules',
          body: 'Never park opposite or within 10 m (30 ft) of a junction, near a fire hydrant (15 ft in US), on a brow of a hill, on zigzag crossing lines, or blocking dropped kerbs.',
          keyFact: 'Never park near junctions, hydrants, bends, or crossings',
          memoryTrick: 'US 15-20-30 rule: 15 ft Hydrant • 20 ft Crosswalk • 30 ft Stop Sign/Signal!',
        },
        {
          heading: '9. Using the Horn & Headlight Flashing',
          body: 'Use your horn ONLY to warn other road users of your presence when danger exists—never out of anger or in built-up areas at night unless an immediate hazard occurs.',
          keyFact: 'Horn & Flashing lights = Warning ONLY ("I am here")',
          memoryTrick: 'Never flash headlights to "wave someone out" — it only legally means "I am here!"',
        },
        {
          heading: '10. Mobile Phones & Distracted Driving',
          body: 'Holding or touching a handheld mobile phone while driving (even stopped at red lights or in traffic jams) is strictly illegal and carries heavy fines and penalty points.',
          keyFact: 'Even at red lights = Handheld phone use is illegal',
          memoryTrick: 'Pull over, park safely, and switch the engine OFF before touching your phone.',
        },
        {
          heading: '11. Towing, Trailers & Roof Loads',
          body: 'Heavy roof loads raise your centre of gravity and increase fuel consumption. Towing a trailer lowers your legal motorway speed limit and widens your turning circle.',
          keyFact: 'Trailers = Lower speed limit + longer stopping distance',
          memoryTrick: 'If a trailer starts to snake (sway), ease off the accelerator gently — NEVER slam the brakes!',
        },
        {
          heading: '12. Eco-Driving & Smooth Control',
          body: 'Anticipating traffic flow, shifting up early, removing unused roof racks, and keeping tyres at recommended pressure cuts fuel use and emissions by up to 15%.',
          keyFact: 'Smooth acceleration + correct tyre pressure = Best economy',
          memoryTrick: 'Look far ahead so you coast to red lights instead of racing and slamming the brakes.',
        },
        {
          heading: '13. Smart Motorways, Red X & Gantries',
          body: 'A flashing or steady Red "X" over a motorway lane means that lane is STRICTLY CLOSED (breakdown, crash, or worker ahead). Never drive in a Red-X lane even when moving to an exit.',
          keyFact: 'Overhead Red X = Lane Closed (Automatic fine + penalty points)',
          memoryTrick: 'Amber flashing lights on gantry warnings mean slow down early; Red X means STAY OUT!',
        },
        {
          heading: '14. Driving Safely Through Road Tunnels',
          body: 'Remove sunglasses BEFORE entering a tunnel, switch on dipped headlights, obey variable limits, keep double following distance, and in traffic jams NEVER stop bumper-to-bumper. If fire erupts, switch engine off, leave keys in ignition, and evacuate via lit green exits.',
          keyFact: 'Dipped beams ON • Never reverse in a tunnel • Leave keys in car if evacuating fire',
          memoryTrick: 'Tunnel fire? Turn engine off, leave keys so crews can move it, and walk AWAY from smoke toward green exit signs!',
          quickCheck: {
            q: 'If you must abandon your car due to a tunnel fire, what should you do with the keys?',
            options: ['Take them and lock the doors', 'Leave the keys in the ignition and walk toward emergency exits', 'Hide them under the tyre'],
            answerIndex: 1,
          },
        },
        {
          heading: '15. Mandatory Documents, Roadworthiness & Insurance',
          body: 'To drive legally on public roads you need a valid driving licence for that category, at least third-party motor insurance, valid vehicle registration/tax, and an up-to-date roadworthiness certificate (MOT / TÜV / CT / Rego).',
          keyFact: 'Never drive uninsured or without an in-date roadworthiness inspection',
          memoryTrick: 'L-I-R check: Licence + Insurance + Roadworthiness test (MOT/TÜV/CT)!',
        },
      ],
    },

    intersections: {
      topicId: 'intersections',
      title:
        lang === 'de'
          ? 'Kreuzungen & Kreisverkehre'
          : lang === 'fr'
            ? 'Intersections & Priorités'
            : lang === 'he'
              ? 'צמתים ומעגלי תנועה'
              : 'Crossroads & Junctions',
      summary:
        lang === 'de'
          ? 'Rechts vor Links, Straßenbahn-Vorrang und sicheres Einordnen im Kreisverkehr.'
          : lang === 'fr'
            ? 'Priorité à droite, giratoires multi-voies et franchissement des carrefours.'
            : lang === 'he'
              ? 'זכות קדימה בצמתים לא מתומררים, מעגלי תנועה ופניות מרובות נתיבים.'
              : 'Master roundabouts, unmarked intersections, and multi-lane turning priorities.',
      readTimeMin: 6,
      cards: [
        {
          heading: '1. Unmarked Intersections',
          body:
            country.code === 'uk'
              ? 'In the UK, nobody has automatic priority at an unmarked junction — approach slowly and be prepared to give way. Never enter a yellow box junction unless your exit is clear.'
              : country.code === 'us'
                ? 'At a 4-way stop, the first to arrive goes first. If two arrive simultaneously, the driver on the LEFT yields to the driver on the RIGHT.'
                : 'At unmarked intersections in Israel and continental Europe (Priorité à droite / Rechts vor links), traffic approaching from your RIGHT has priority.',
          keyFact:
            country.code === 'uk'
              ? 'Box Junctions: Exit must be clear'
              : 'Simultaneous arrival: Yield to the RIGHT',
          memoryTrick: 'Yellow Box rule: "Don\'t enter the box unless your exit is clear—or you\'re turning across oncoming traffic."',
          scenarioId: country.code === 'uk' ? 'box-junction' : country.code === 'us' ? 'four-way-stop' : 'priorite-droite',
          recallPrompt: 'Who has priority here? Recall the rule before flipping the card.',
        },
        {
          heading: '2. Roundabouts',
          body: `Yield to vehicles already circulating inside the roundabout approaching from your ${isLeft ? 'right' : 'left'}. Signal clearly as you pass the exit before the one you intend to take.`,
          keyFact: `Give way to traffic from your ${isLeft ? 'RIGHT' : 'LEFT'}`,
          memoryTrick: '12 o\'clock rule: Taking the 1st exit = signal early. Straight ahead = no entry signal, signal AFTER passing the previous exit!',
          scenarioId: 'roundabout-priority',
          recallPrompt: 'Which traffic inside this roundabout do you yield to, and when do you signal exit?',
          quickCheck: {
            q: 'Who has priority at a standard roundabout?',
            options: ['Traffic already circulating inside', 'Traffic entering from the side road', 'The fastest vehicle'],
            answerIndex: 0,
          },
          signId: 'roundabout-mandatory',
        },
        {
          heading: '3. Waiting to Turn Across Oncoming Traffic',
          body:
            country.code === 'au'
              ? 'In Melbourne tram corridors, signed Hook Turns require entering from the far-left lane into the waiting box and turning right when the cross-street light turns green.'
              : 'Keep front wheels pointed straight while waiting to turn across oncoming traffic so a rear-end impact will not push you into oncoming lanes.',
          keyFact: 'Wheels straight while waiting to turn',
          memoryTrick: 'Straight wheels = safe shield! Turning wheels early aims your car straight into oncoming traffic if bumped.',
          scenarioId: country.code === 'au' ? 'hook-turn' : undefined,
        },
        {
          heading: '4. Multi-Lane Roundabouts',
          body: `Choose your lane BEFORE entering: outer (${isLeft ? 'left' : 'right'}) lane for the first exit or straight ahead unless road markings show otherwise, and inner lane for exits past 12 o'clock.`,
          keyFact: 'Never cut across lanes inside a roundabout without checking blind spots',
          memoryTrick: 'Look at painted lane arrows on the road 50 m before the roundabout — they tell you exactly where to be!',
        },
        {
          heading: '5. Mini-Roundabouts',
          body: 'Treat painted mini-roundabouts the same as normal roundabouts: give way to circulating traffic, avoid making U-turns, and do not drive over the painted centre circle unless your vehicle is too large.',
          keyFact: 'Same priority rules as full roundabouts • Avoid U-turns',
          memoryTrick: 'Mini circle, BIG rule: go around the white dot, not straight over it!',
        },
        {
          heading: '6. Yellow Box Junctions',
          body: 'You must NOT enter a yellow criss-cross box junction until your exit road is clear — the ONLY exception is when turning across traffic and your exit is clear except for oncoming vehicles.',
          keyFact: 'Exit blocked = Stay outside the yellow box',
          memoryTrick: 'Never get trapped in the yellow waffle — wait at the line until a car-length opens on the far side!',
          scenarioId: 'box-junction',
          quickCheck: {
            q: 'When are you allowed to stop inside a yellow box junction?',
            options: ['When traffic ahead stops suddenly', 'Only when waiting to turn across oncoming traffic and your exit is clear', 'Whenever the light is green'],
            answerIndex: 1,
          },
        },
        {
          heading: '7. T-Junctions & Emerging Safely',
          body: 'When emerging from a minor road onto a major road, stop at the line if visibility is restricted ("peep and creep") and watch especially for narrow silhouettes like motorcycles and cyclists.',
          keyFact: 'Minor road ALWAYS yields to Major road',
          memoryTrick: 'Look left-right-left (or right-left-right) TWICE — once for cars, once for bikes!',
        },
        {
          heading: '8. Filter Arrows & Green Lights',
          body: 'A solid green circle means you may turn, but you MUST yield to oncoming traffic and pedestrians crossing the side road. A green arrow gives you a protected turn.',
          keyFact: 'Green Arrow = Protected • Green Circle = Yield when turning across',
          memoryTrick: 'Arrow = Your turn is protected; Circle = Still watch for oncoming cars & pedestrians!',
        },
        {
          heading: '9. Trams & Light Rail Priority',
          body: 'Trams run on rails and cannot swerve, and they take much longer to stop than cars. Never overtake a tram on the side where passengers are boarding or alighting.',
          keyFact: 'Trams almost always have priority • Watch for boarding passengers',
          memoryTrick: 'Steel wheels on steel rails = long stopping distance — never race a tram!',
        },
        {
          heading: '10. Dual Carriageway Central Reservations',
          body: 'When crossing a dual carriageway, check whether the central gap is wide enough for your entire vehicle. If it is too narrow, wait until BOTH carriageways are clear before crossing.',
          keyFact: 'Narrow central gap = Wait until BOTH sides are clear',
          memoryTrick: 'Never leave your tail sticking out into a fast lane!',
        },
        {
          heading: '11. Merging Lanes & Zipper Merge',
          body: 'When two lanes merge into one in slow traffic, use both lanes up to the merge point and merge alternately like a zipper — one vehicle from the left, one from the right.',
          keyFact: 'Zipper merge = Alternate one-by-one at the merge point',
          memoryTrick: 'Picture a jacket zipper: left-right-left-right keeps both queues moving smoothly.',
        },
        {
          heading: '12. Pedestrians Already Crossing at Junctions',
          body: 'Whenever you turn into a side road, pedestrians who have already started crossing (or in the UK Highway Code, waiting to cross) have priority over turning vehicles.',
          keyFact: 'Turning vehicles MUST give way to pedestrians crossing the side road',
          memoryTrick: 'Before you turn the wheel, scan the crosswalk on the street you are turning INTO!',
          quickCheck: {
            q: 'As you turn into a side road, a pedestrian is already crossing it. Who has priority?',
            options: ['You do, because you have a green light', 'The pedestrian', 'Whoever moves faster'],
            answerIndex: 1,
          },
        },
        {
          heading: '13. Pedestrian Crossings: Zebra, Pelican, Puffin & Toucan',
          body: 'Zebra crossings have black-and-white stripes (yield to pedestrians). Pelican crossings have flashing amber (yield if crossing). Puffin crossings use sensors without flashing amber. Toucan crossings allow "Two Can Cross" — pedestrians AND cyclists.',
          keyFact: 'Toucan = "Two Can Cross" (Pedestrians + Cyclists) • Pegasus = Horse riders',
          memoryTrick: 'PEliCan = Pedestrian light control; PufFIN = Infra-red sensors; TOUcan = TWO can cross; PEGasus = Winged horse!',
          quickCheck: {
            q: 'What does a flashing amber light at a Pelican crossing mean?',
            options: ['Proceed at high speed', 'Give way to any pedestrians still on the crossing, then move if clear', 'Red light coming in 10 seconds'],
            answerIndex: 1,
          },
        },
        {
          heading: '14. Railway Crossings: Twin Red Lights & Second Trains',
          body: 'At level crossings with twin flashing red lights, STOP immediately behind the white line — even if a train has just cleared, wait until BOTH lights stop flashing because a SECOND train may approach on another track.',
          keyFact: 'Never cross while twin red lights continue flashing',
          memoryTrick: 'Two tracks = Wait for ALL lights OFF! One train often hides a fast train coming the opposite way.',
          signId: 'rail-crossing-barrier',
        },
        {
          heading: '15. Turning on Red & One-Way Street Turns',
          body: 'In North America where signed/allowed, a Right Turn on Red requires coming to a COMPLETE STOP behind the line and yielding to all cross traffic and pedestrians first. In Europe, UK, Australia, and Israel, red means STOP unconditionally unless a green filter arrow is lit.',
          keyFact: 'Outside North America (unless green arrow lit), RED always prohibits turning',
          memoryTrick: 'Never assume North American right-on-red works in UK, EU, AU, SG, or Israel — check local filter arrows!',
        },
      ],
    },

    alertness: {
      topicId: 'alertness',
      title:
        lang === 'de'
          ? 'Aufmerksamkeit & Bremswege'
          : lang === 'fr'
            ? 'Vigilance & Distances d’arrêt'
            : lang === 'he'
              ? 'ערנות, מרחק עצירה ומזג אוויר'
              : 'Alertness & Observation',
      summary:
        lang === 'de'
          ? 'Anhalteweg-Formel, toter Winkel, Aquaplaning und Fahren bei Nebel oder Müdigkeit.'
          : lang === 'fr'
            ? 'Distances de sécurité, angles morts, aquaplanage et conduite de nuit ou par brouillard.'
            : lang === 'he'
              ? 'כלל 2-3 השניות, שטחים מתים, נהיגה בגשם, בערפל ומניעת עייפות.'
              : 'Stopping distances, mirror + blind-spot checks, wet weather, fog, and fatigue.',
      readTimeMin: 6,
      cards: [
        {
          heading: '1. Following & Stopping Distances',
          body:
            country.code === 'uk'
              ? 'Overall Stopping Distance = Thinking + Braking. Memorize key benchmarks: 30 mph = 23m, 50 mph = 53m, 70 mph = 96m. Wet roads double it; ice multiplies it up to 10×.'
              : 'Keep at least a 2–3 second following gap in dry conditions. Because kinetic energy grows with speed squared, doubling your speed quadruples (4×) your braking distance.',
          keyFact: 'Double Speed = 4× Braking Distance • Ice = up to 10×',
          memoryTrick: 'UK Multiplier Trick: Thinking ft = Speed mph! Braking multiplier rises +0.5 every 10 mph (20×2=40ft, 30×2.5=75ft, 50×3.5=175ft, 70×4.5=315ft). Gap rule: "Only a fool breaks the 2-second rule."',
          scenarioId: 'following-distance',
          recallPrompt: 'Explain the 2-second rule and what happens to braking distance when speed doubles.',
          quickCheck: {
            q: 'If you double your speed from 30 to 60, what happens to your braking distance?',
            options: ['It doubles (2×)', 'It quadruples (4×)', 'It stays the same'],
            answerIndex: 1,
          },
        },
        {
          heading: '2. Aquaplaning & Standing Water',
          body: 'If your steering suddenly feels light in heavy rain, your tyres are riding on a film of water (aquaplaning). Ease gently off the accelerator and hold the wheel straight—never slam the brakes.',
          keyFact: 'Aquaplaning = Ease off gas + steer straight (NO hard braking)',
          memoryTrick: 'Light steering in rain = "Lift & Hold!" Let speed drop naturally until tyres grip again.',
          scenarioId: 'hydroplaning',
          recallPrompt: 'If steering goes light in standing water, what should your feet and hands do?',
          signId: 'slippery-road',
        },
        {
          heading: '3. Dense Fog & Headlight Glare',
          body: 'In dense fog (visibility under 100 m), switch on dipped/low-beam headlights and fog lights—NEVER high beams, because high beams bounce off fog droplets right back into your eyes.',
          keyFact: 'Fog = Dipped beams + Fog lights (Switch fog lights OFF when clear!)',
          memoryTrick: 'High beams in fog = Driving into a white wall! Always dip low.',
        },
        {
          heading: '4. Blind Spots & Shoulder Checks',
          body: 'Mirrors cannot show vehicles tucked beside your rear quarter-panels. Always make a quick glance over your shoulder (lifesaver check) before moving off, changing lanes, or merging.',
          keyFact: 'Mirrors + Shoulder Glance before EVERY lane change',
          memoryTrick: 'Bikers call the shoulder check the "Lifesaver" — one 0.5-second glance prevents side-swipes!',
          quickCheck: {
            q: 'When is a shoulder (blind-spot) check essential?',
            options: ['Only when reversing', 'Before moving off, changing lanes, or merging', 'Only on motorways'],
            answerIndex: 1,
          },
        },
        {
          heading: '5. Fatigue & Highway Hypnosis',
          body: 'Take at least a 15-minute break every 2 hours of continuous driving. Opening windows or turning up music does NOT cure drowsiness—the only safe remedy is stopping to rest or nap.',
          keyFact: '15-min break every 2 hours • Only rest cures fatigue',
          memoryTrick: 'Heavy eyelids or drifting lanes? Pull over safely — caffeine + a 15-min power nap beats pushing through.',
        },
        {
          heading: '6. Night Driving & Dazzling Headlights',
          body: 'Dip your high beams as soon as you see oncoming headlights or catch up to a vehicle ahead. If an oncoming car dazzles you, slow down and look slightly toward the kerb edge of your lane.',
          keyFact: 'Dazzled at night? Look toward the near kerb & slow down',
          memoryTrick: 'Never stare into oncoming brights or flash back in retaliation — keep your eyes on the kerb line!',
        },
        {
          heading: '7. Wet Roads & Black Ice',
          body: 'Roads are most slippery in the FIRST 10–15 minutes of light rain after a dry spell, when oil and rubber dust mix with water. On ice, stopping distance increases up to 10 times.',
          keyFact: 'Wet = 2× stopping distance • Ice = up to 10×',
          memoryTrick: 'Dry 2 sec → Wet 4 sec → Ice 10×! Smooth steering, smooth braking, higher gear on snow.',
        },
        {
          heading: '8. Crosswinds & High-Sided Vehicles',
          body: 'Exposed bridges, hill crests, and gaps between trees or large trucks can hit your car with sudden side gusts. Grip the steering wheel firmly with both hands and give cyclists extra room.',
          keyFact: 'Watch for sudden gusts when passing trucks or crossing bridges',
          memoryTrick: 'Passing a tall lorry acts like a wind shield — expect a sideways push the moment you clear its cab!',
        },
        {
          heading: '9. Tailgaters Behind You',
          body: 'If a driver follows dangerously close behind you, NEVER brake-check them. Instead, gradually increase your gap to the vehicle ahead so you can brake gently and smoothly if needed.',
          keyFact: 'Tailgated? Increase YOUR front gap — never brake-check',
          memoryTrick: 'Leave space for TWO cars in front so you never have to slam the brakes!',
          quickCheck: {
            q: 'What is the safest response when another driver is tailgating you closely?',
            options: ['Tap your brakes sharply to warn them', 'Gradually increase the gap between you and the vehicle ahead', 'Speed up above the limit'],
            answerIndex: 1,
          },
        },
        {
          heading: '10. Scanning Far Ahead (12-Second Rule)',
          body: 'Do not stare at the bumper directly in front of you. Scan 12–15 seconds down the road so you spot brake lights, pedestrians, and lane closures early enough to react calmly.',
          keyFact: 'Aim high in steering — scan 12–15 seconds ahead',
          memoryTrick: 'Check your interior mirror every 5–8 seconds so you always know what is behind you too.',
        },
        {
          heading: '11. Hands-Free Calls & Cognitive Distraction',
          body: 'Even hands-free phone calls significantly slow reaction time and narrow your visual scanning ("inattention blindness"). Set sat-nav routes before driving and keep conversations brief.',
          keyFact: 'Hands-free still causes cognitive distraction',
          memoryTrick: 'Your eyes may be on the road, but a heated call pulls your brain away from hazards!',
        },
        {
          heading: '12. Sun Glare & Tunnel Transitions',
          body: 'Low sun at dawn and dusk can blind you or hide brake lights. Keep your windscreen spotless inside and out, use sun visors, and remove sunglasses BEFORE entering a tunnel.',
          keyFact: 'Dirty glass multiplies sun glare • Remove sunglasses before tunnels',
          memoryTrick: 'If the low sun is directly behind you, remember oncoming drivers are blinded — expect them not to see you!',
        },
        {
          heading: '13. Winter Driving, Snow Chains & Mountain Passes',
          body: 'In snow and slush, drive in a HIGHER gear than usual to keep wheelspin low, leave up to 10× braking space, clear ALL snow off your roof and windows (roof snow can slide onto your windscreen when braking), and fit snow chains on the driven axle when signed.',
          keyFact: 'Clear roof snow before driving • Gentle throttle in higher gear on snow',
          memoryTrick: 'Clear ALL glass, lights, mirrors, plates, AND the roof before setting off in winter!',
        },
        {
          heading: '14. Hazard Perception: The VCP Method',
          body: 'Scan with Visual Clues → Clues → Point: spot parked vans, balls near kerbs, brake lights ahead, or indicators early. In hazard tests, respond once when a clue starts DEVELOPING into a hazard forcing you to change speed or direction—never spam-click randomly.',
          keyFact: 'Respond as soon as a potential clue starts developing into an active hazard',
          memoryTrick: 'See clue (child near kerb) → Watch (turns toward road) → CLICK early when action starts!',
          quickCheck: {
            q: 'In an official Hazard Perception test, when scores the highest points (5/5)?',
            options: ['Clicking rhythmically every second', 'Clicking as soon as a developing hazard starts requiring speed/course change', 'Waiting until you nearly collide'],
            answerIndex: 1,
          },
        },
        {
          heading: '15. Flooded Roads & Testing Wet Brakes',
          body: 'Avoid driving through deep floodwater if depth is uncertain. If you must drive slowly through shallow standing water in low gear (high revs, slipping clutch if manual), ALWAYS lightly test your foot brakes on a clear stretch right afterwards to dry the pads.',
          keyFact: 'Drive slow in low gear through shallow water → Lightly dry brakes right after',
          memoryTrick: 'After puddles, wet brake discs lose bite — a gentle light tap dries them before you hit a junction!',
        },
      ],
    },

    safety: {
      topicId: 'safety',
      title:
        lang === 'de'
          ? 'Fahrzeugsicherheit & Technik'
          : lang === 'fr'
            ? 'Sécurité & État du véhicule'
            : lang === 'he'
              ? 'בטיחות והכרת הרכב'
              : 'Safety & Your Vehicle',
      summary:
        lang === 'de'
          ? 'ABS, Reifenprofiltiefe (1,6 mm), Promillegrenzen und Verhalten bei Reifenplatzer.'
          : lang === 'fr'
            ? 'Freinage ABS, pneus (1,6 mm), alcoolémie et réflexes en cas de crevaison.'
            : lang === 'he'
              ? 'מערכת ABS, צמיגים (1.6 מ״מ), חגורות בטיחות, אלכוהול ובלימת מנוע.'
              : 'ABS braking, tyre tread & pressure, alcohol limits, seatbelts, and emergency handling.',
      readTimeMin: 6,
      cards: [
        {
          heading: '1. ABS & Emergency Braking',
          body: 'With Anti-Lock Braking System (ABS), press the brake pedal firmly and continuously while steering around hazards—do not pump it. Pedal vibration is completely normal.',
          keyFact: 'ABS: Stomp, Stay, Steer — NEVER pump the pedal',
          memoryTrick: 'Think "Stomp, Stay, Steer!" ABS pumps the brakes 15 times a second for you so you can still steer.',
          quickCheck: {
            q: 'When ABS activates on a slippery road, what should you do?',
            options: ['Pump the brake pedal rapidly', 'Keep firm continuous pressure and steer', 'Pull the handbrake'],
            answerIndex: 1,
          },
        },
        {
          heading: '2. Tyre Tread Depth & Pressure',
          body: 'Legal minimum car tyre tread depth is 1.6 mm (2/32") across the central three-quarters of the tyre. Under-inflated tyres overheat, risk blowouts, and lengthen braking distances.',
          keyFact: 'Min Tyre Tread: 1.6 mm • Check pressure when tyres are COLD',
          memoryTrick: 'Always check tyre pressures COLD before a long trip — warm tyres give falsely high readings!',
        },
        {
          heading: '3. Steep Hills & Engine Braking',
          body: 'Select a lower gear BEFORE descending a steep hill so engine braking controls your speed and prevents your foot brakes from overheating and fading.',
          keyFact: 'Downhill = Lower gear for engine braking',
          memoryTrick: 'Going down? Shift down! Resting your foot on the brake all the way down cooks the brake pads.',
          signId: 'steep-hill',
        },
        {
          heading: '4. High-Speed Tyre Blowout',
          body: 'If a tyre bursts at speed, grip the steering wheel firmly with both hands, keep the car straight, ease gently off the accelerator, and brake lightly ONLY after the car has slowed.',
          keyFact: 'Blowout = Grip straight, ease off gas, NO sudden braking',
          memoryTrick: 'Slamming the brakes during a blowout spins the car — let momentum slow you down straight first!',
        },
        {
          heading: '5. Alcohol, Drugs & Medications',
          body: 'Alcohol impairs judgement, coordination, and reaction time first. Novice/L/P drivers face strict 0.00%–0.02% limits in AU, DE, FR, NZ, and US under-21 laws. Prescription drowsiness meds can also impair driving.',
          keyFact: 'Only TIME removes alcohol from your body (never coffee)',
          memoryTrick: 'Coffee only makes a drunk driver an AWAKE drunk driver — check medicine labels for drowsiness warnings!',
          quickCheck: {
            q: 'What is the ONLY thing that lowers Blood Alcohol Concentration (BAC)?',
            options: ['Strong black coffee', 'A cold shower', 'Time'],
            answerIndex: 2,
          },
        },
        {
          heading: '6. Red vs Amber Dashboard Warning Lights',
          body: 'RED warning lights (oil pressure, brake system, engine temperature) mean serious danger — pull over safely and switch off immediately. AMBER lights warn you to check or service soon.',
          keyFact: 'Red = Stop Safely Now • Amber = Check / Service Soon',
          memoryTrick: 'Dashboard lights follow traffic-light colours: Red = STOP, Amber = Caution, Green/Blue = Info!',
        },
        {
          heading: '7. Seatbelts, Head Restraints & Airbags',
          body: 'Everyone in the vehicle must wear a seatbelt. Adjust head restraints so the top is level with the top of your ears/eyes to prevent whiplash. NEVER place a rear-facing baby seat in front of an active airbag.',
          keyFact: 'Head restraint = Protects against whiplash • Deactivate front airbag for rear-facing child seat',
          memoryTrick: 'Airbags are SUPPLEMENTAL — they only protect you properly when you wear your seatbelt!',
        },
        {
          heading: '8. Catalytic Converters & Exhaust Fumes',
          body: 'A catalytic converter reduces toxic exhaust emissions. Never run an engine in an enclosed garage — odourless carbon monoxide gas can be fatal within minutes.',
          keyFact: 'Catalytic converter = Reduces toxic emissions',
          memoryTrick: 'Carbon monoxide is invisible and odourless — always open garage doors before starting the engine.',
        },
        {
          heading: '9. Skid Control (Understeer & Oversteer)',
          body: 'If your rear wheels skid sideways, ease off the accelerator/brake and steer smoothly in the direction of the skid ("steer into the skid") until grip returns.',
          keyFact: 'Rear-wheel skid = Ease off pedals + Steer into the skid',
          memoryTrick: 'Rear slides RIGHT → steer RIGHT gently to align the wheels with the direction of travel!',
        },
        {
          heading: '10. Brake Failure Emergency',
          body: 'If your foot brake pedal goes soft or fails, pump the pedal rapidly to build pressure, shift into lower gears for engine braking, and apply the handbrake gradually while keeping the release button pressed.',
          keyFact: 'Brake failure: Pump pedal + Downshift + Gradual handbrake',
          memoryTrick: 'Hold the handbrake button in so you can modulate it without locking the rear wheels!',
          quickCheck: {
            q: 'If your foot brakes fail completely while driving, how should you use the handbrake?',
            options: ['Yank it up hard immediately', 'Apply it gradually while holding the release button', 'Never touch it'],
            answerIndex: 1,
          },
        },
        {
          heading: '11. Electric & Hybrid Vehicle Safety',
          body: 'Electric vehicles accelerate silently and instantaneously. Be extra alert in car parks and urban streets where pedestrians cannot hear your car approaching, and understand regenerative braking.',
          keyFact: 'EVs are silent at low speeds — watch closely for pedestrians',
          memoryTrick: 'No engine roar means pedestrians step out without looking — treat every car park as a pedestrian zone!',
        },
        {
          heading: '12. Pre-Drive Checks (POWDERY)',
          body: 'Before long journeys, inspect Petrol/charge, Oil, Water/coolant, Damage, Electrics/lights, Rubber (tyres & wipers), and Yourself (fitness to drive).',
          keyFact: 'P-O-W-D-E-R-Y covers every essential safety check',
          memoryTrick: 'POWDERY: Petrol, Oil, Water, Damage, Electrics, Rubber, Yourself!',
        },
        {
          heading: '13. Modern ADAS Assist Systems & Limits',
          body: 'Autonomous Emergency Braking (AEB), Lane Keep Assist, and Adaptive Cruise Control reduce fatigue, but sensors fail in heavy rain, snow, mud, or faded road lines. The HUMAN driver always stays 100% legally responsible for speed and safety.',
          keyFact: 'ADAS assists you — sensors can fail in rain/mud, NEVER rely blindly on automation',
          memoryTrick: 'Keep radar bumpers and windscreen cameras clean; keep hands on the wheel even with cruise/lane assist!',
          quickCheck: {
            q: 'Who holds legal responsibility if Adaptive Cruise Control fails to brake in heavy spray?',
            options: ['The car manufacturer', 'The human driver at all times', 'The highway authority'],
            answerIndex: 1,
          },
        },
        {
          heading: '14. Child Restraints, ISOFIX & Seatbelts',
          body: 'Children up to 135–150 cm tall (around age 12 depending on country) must use an approved height/weight-matched booster or ISOFIX child seat. Never place a rear-facing baby seat in front of an active passenger airbag.',
          keyFact: 'Match child seat to height/weight • Disable front airbag for rear-facing infant seat',
          memoryTrick: 'Adult belts cut across a child’s neck without a booster — fit the right seat until belt sits cleanly over shoulder & hips!',
        },
        {
          heading: '15. Securing Loads & Overhanging Cargo',
          body: 'Heavy cargo belongs low and braced tightly against the rear seatback inside the boot — unsecured objects become lethal projectiles in a crash. Overhanging rear loads must display warning markers or red flags/lights at night and never obscure number plates or lights.',
          keyFact: 'Secure heavy luggage low • Mark overhanging loads clearly',
          memoryTrick: 'An unsecured laptop or tool box weighs 20× its normal weight in a 30 mph crash!',
        },
      ],
    },

    vulnerable: {
      topicId: 'vulnerable',
      title:
        lang === 'de'
          ? 'Schwächere Verkehrsteilnehmer'
          : lang === 'fr'
            ? 'Usagers vulnérables'
            : lang === 'he'
              ? 'משתמשי דרך פגיעים'
              : 'Vulnerable Road Users',
      summary:
        lang === 'de'
          ? 'Seitenabstand zu Radfahrern (1,5 m), Zebrastreifen, Schulzonen und Motorräder.'
          : lang === 'fr'
            ? 'Distance latérale avec les cyclistes, passages piétons, écoles et deux-roues.'
            : lang === 'he'
              ? 'שמירת מרחק מרוכבי אופניים, מעברי חצייה, ילדים, לקויי ראייה ואופנועים.'
              : 'Protecting pedestrians, cyclists, children, visually impaired people, and motorcyclists.',
      readTimeMin: 6,
      cards: [
        {
          heading: '1. Pedestrian Crossings & School Zones',
          body: 'Never overtake any vehicle stopped at or approaching a pedestrian crossing — it may be hiding someone stepping across. Slow down in school zones and scan between parked cars.',
          keyFact: 'Never overtake at a crosswalk',
          memoryTrick: 'A stopped car at a crossing is a giant red flag: someone invisible is probably crossing in front of it!',
          signId: 'pedestrian-crossing',
        },
        {
          heading: '2. Cyclists & The Dutch Reach',
          body: 'Leave at least 1.5 metres (5 ft) clearance when passing cyclists (more at higher speeds). Open your car door with your FAR hand (Dutch Reach) so you naturally turn and spot bikes.',
          keyFact: 'Min 1.5 m (5 ft) passing space • Use the Dutch Reach',
          memoryTrick: 'Dutch Reach = Far-hand opens the door → your torso turns automatically → you spot approaching bikes before "dooring" anyone!',
          quickCheck: {
            q: 'Why do driving instructors teach the "Dutch Reach" when exiting a parked car?',
            options: ['To lock the car faster', 'It forces your body to turn and spot cyclists behind you', 'To save door hinges'],
            answerIndex: 1,
          },
          signId: 'cyclists',
        },
        {
          heading: '3. Visually Impaired & Deaf Pedestrians',
          body: 'Never honk or rev your engine near a pedestrian with a white cane or guide dog. A white cane with RED bands indicates a person who is both visually and hearing impaired — give them extra patience.',
          keyFact: 'White cane + Red bands = Deaf & Blind • Never honk',
          memoryTrick: 'Red bands on a white cane = Can\'t see AND can\'t hear — wait patiently without revving or honking!',
        },
        {
          heading: '4. Motorcycles at Junctions',
          body: 'Look twice for motorcycles at junctions and roundabouts — their slim silhouette hides easily behind windscreen A-pillars, and their approach speed is easy to underestimate.',
          keyFact: 'Look TWICE for motorcycles — move your head around the A-pillar',
          memoryTrick: 'Think "Car, Car, BIKE!" — actively look for a single headlight before pulling out.',
        },
        {
          heading: '5. Horses & Riders on Country Roads',
          body: 'When passing horses, slow down to a crawl (under 10–15 mph / 20 km/h), leave at least 2 metres of space, avoid revving or honking, and pass wide and slowly so the horse is not startled.',
          keyFact: 'Pass horses WIDE & SLOW — never sound your horn',
          memoryTrick: 'Horses are flight animals — a loud rev or horn can spook them straight into traffic!',
          quickCheck: {
            q: 'How should you pass a horse and rider on a narrow country lane?',
            options: ['Honk gently so they know you are there', 'Slow right down, pass wide and slowly without revving', 'Pass quickly to get past sooner'],
            answerIndex: 1,
          },
        },
        {
          heading: '6. Elderly Pedestrians & Mobility Scooters',
          body: 'Older pedestrians and wheelchair/mobility scooter users may take longer to cross and may misjudge vehicle speed. Wait patiently without waving them across (other drivers might not stop).',
          keyFact: 'Wait patiently — NEVER wave pedestrians across the road',
          memoryTrick: 'Waving someone across can lure them into the path of another car overtaking you!',
        },
        {
          heading: '7. Reversing & Children Near Driveways',
          body: 'Before reversing out of a driveway or parking bay, walk around or check all mirrors and cameras carefully — small children are completely invisible below rear-window height.',
          keyFact: 'Reverse INTO bays when possible so you drive OUT forwards',
          memoryTrick: 'Reverse in, drive out! Your forward view when leaving is 10× safer than backing blindly.',
        },
        {
          heading: '8. Buses Pulling Out & School Buses',
          body: 'Give way to buses signalling to pull out from a bus stop whenever safe. Watch closely around stopped buses for passengers stepping out from behind or in front of the bus.',
          keyFact: 'Expect pedestrians to step out from behind stopped buses',
          memoryTrick: 'See a stopped bus? Look UNDER the front bumper for feet about to step into your lane!',
        },
        {
          heading: '9. Cyclists Turning & Roundabouts',
          body: 'Cyclists may ride in the centre of a lane (primary position) on narrow roads or approaching junctions for visibility and safety. Never squeeze past a cyclist inside a roundabout.',
          keyFact: 'Give cyclists as much room as a small car',
          memoryTrick: 'If you wouldn\'t overtake a car there, don\'t squeeze past a cyclist there!',
        },
        {
          heading: '10. Large Vehicles (HGVs / Lorries) & Blind Spots',
          body: 'Trucks have massive blind spots right in front, directly behind, and along both sides. If you cannot see the truck driver\'s side mirrors, they CANNOT see you. Never cut in front of a braking truck.',
          keyFact: 'Can\'t see their mirrors = They can\'t see you',
          memoryTrick: 'Long trucks swing WIDE before turning — NEVER sneak up the inside of a turning lorry!',
          quickCheck: {
            q: 'A large lorry ahead signals to turn right/left and swings slightly the opposite way first. What should you do?',
            options: ['Overtake quickly on the inside gap', 'Hold back and let the lorry complete its wide turn', 'Flash your headlights'],
            answerIndex: 1,
          },
        },
        {
          heading: '11. Animals on Rural Roads',
          body: 'At dawn and dusk on country roads, watch for deer or livestock near hedgerows. If one deer crosses, expect more to follow immediately behind. Dip headlights so animals don\'t freeze.',
          keyFact: '1 deer crossing = Expect a herd right behind it',
          memoryTrick: 'Never swerve violently into oncoming traffic or a tree to avoid a small animal — brake firmly in a straight line.',
        },
        {
          heading: '12. Hierarchy of Road Users',
          body: 'Modern traffic codes place the greatest responsibility on drivers of larger vehicles to protect those at highest risk: pedestrians first, then cyclists, horse riders, and motorcyclists.',
          keyFact: 'Bigger vehicle = Greater duty of care',
          memoryTrick: 'Pyramid of protection: Pedestrians at the top, then bikes/horses/motos, then cars, then trucks!',
        },
        {
          heading: '13. E-Scooters, Mobility Aids & Quiet Urban Streets',
          body: 'Rental and private e-scooters accelerate briskly, have tiny wheels vulnerable to potholes, and make zero engine noise. Give e-scooter riders the same passing clearance as cyclists and expect sudden wobbles near tram tracks or kerbs.',
          keyFact: 'Give e-scooters 1.5m (5 ft) passing room — expect wobbles over bumps',
          memoryTrick: 'Tiny wheels + zero noise = Leave extra buffer and always check mirrors before turning left/right!',
        },
        {
          heading: '14. Motorcycle Filtering & Lifesaver Glances',
          body: 'Motorcyclists frequently filter cautiously between slow or stationary lanes of traffic, and ride slightly left/right of lane centres for visibility. Check BOTH wing mirrors AND make a shoulder lifesaver glance before opening doors or switching lanes in jams.',
          keyFact: 'Always check mirrors & blind spot before moving lanes in stationary queues',
          memoryTrick: 'Traffic jam ≠ safe to drift lanes without checking — watch for filtering motorcycles between lanes!',
        },
        {
          heading: '15. Roadside Workers, Recovery Crews & Breakdown Cones',
          body: 'When passing recovery vehicles, breakdown vans with amber beacons, or emergency crews on the hard shoulder, slow down and move into an adjacent lane when safe ("Slow Down, Move Over"). Give roadside workers maximum safety buffer.',
          keyFact: 'Amber flashing beacons = Workers/breakdowns ahead — slow down & move over',
          memoryTrick: 'See amber beacons on the shoulder? Move over one lane early if clear so recovery crews stay safe!',
          quickCheck: {
            q: 'You approach a recovery lorry with flashing amber beacons assisting a car on the shoulder. Best action?',
            options: ['Maintain maximum speed close to the shoulder', 'Slow down and move to the adjacent lane early if safe', 'Sound your horn to warn them'],
            answerIndex: 1,
          },
        },
      ],
    },
  };

  const base = lessons[topicId];
  const uiTopic = getUiStrings(lang).topics[topicId];
  if (lang === 'en') return base;

  return {
    ...base,
    title: uiTopic.title,
    summary:
      lang === 'de' || lang === 'fr' || lang === 'he'
        ? base.summary
        : `${uiTopic.subtitle} — ${applyLanguagePack(base.summary, lang, false)}`,
    cards: base.cards.map((c) => ({
      ...c,
      heading: applyLanguagePack(c.heading, lang, false),
      body: applyLanguagePack(c.body, lang, false),
      keyFact: c.keyFact ? applyLanguagePack(c.keyFact, lang, false) : undefined,
      memoryTrick: c.memoryTrick ? applyLanguagePack(c.memoryTrick, lang, false) : undefined,
      recallPrompt: c.recallPrompt ? applyLanguagePack(c.recallPrompt, lang, false) : undefined,
      quickCheck: c.quickCheck
        ? {
            ...c.quickCheck,
            q: applyLanguagePack(c.quickCheck.q, lang, false),
            options: c.quickCheck.options.map((o) => applyLanguagePack(o, lang, false)),
          }
        : undefined,
    })),
  };
}

export function getTopicFlashcardCount(topicId: TopicId, country: CountryConfig): number {
  const lesson = getTopicLesson(topicId, country, 'en');
  const hasStatutory = Boolean(REGIONAL_STATUTORY_PACKS[country.code]);
  return lesson.cards.length + (hasStatutory ? 1 : 0);
}

export function getInterleavedReviewDeck(
  country: CountryConfig,
  lang: AppLanguage,
  srs: Record<string, FlashcardSrsState>,
  limit = 15,
): InterleavedCard[] {
  const now = Date.now();
  const hasStatutory = Boolean(REGIONAL_STATUTORY_PACKS[country.code]);
  const offset = hasStatutory ? 1 : 0;

  // Build per-topic prioritized queues (due -> box 1 / lapsed -> unseen -> earliest nextReview)
  const queues: InterleavedCard[][] = ALL_TOPIC_IDS.map((tId) => {
    const lesson = getTopicLesson(tId, country, lang);
    const entries = lesson.cards.map((card, i) => {
      const cardKey = `${tId}:${i + offset}`;
      const st = srs[cardKey];
      const priorityScore = !st
        ? 1 // unseen
        : st.nextReviewAt <= now
          ? st.box === 1
            ? -2 // due & struggled
            : 0 // due
          : 10 + st.box; // scheduled later
      return {
        item: { cardKey, topicId: tId, topicTitle: lesson.title, card },
        priorityScore,
        nextAt: st?.nextReviewAt ?? 0,
      };
    });
    entries.sort((a, b) => a.priorityScore - b.priorityScore || a.nextAt - b.nextAt);
    return entries.map((e) => e.item);
  });

  // Round-robin interleave across topics so no two consecutive cards share the same topic
  const result: InterleavedCard[] = [];
  let round = 0;
  while (result.length < limit) {
    let addedInRound = false;
    for (const q of queues) {
      if (round < q.length && result.length < limit) {
        result.push(q[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }
  return result;
}

export function getDueFlashcardCount(
  country: CountryConfig,
  srs: Record<string, FlashcardSrsState>,
): number {
  const now = Date.now();
  const ratedKeys = Object.keys(srs);
  if (ratedKeys.length === 0) return 15;
  const dueRated = ratedKeys.filter((k) => srs[k].nextReviewAt <= now).length;
  const hasStatutory = Boolean(REGIONAL_STATUTORY_PACKS[country.code]);
  const offset = hasStatutory ? 1 : 0;
  let unseenCount = 0;
  for (const tId of ALL_TOPIC_IDS) {
    const lesson = getTopicLesson(tId, country, 'en');
    for (let i = 0; i < lesson.cards.length; i++) {
      if (!srs[`${tId}:${i + offset}`]) unseenCount += 1;
    }
  }
  return dueRated > 0 ? dueRated : Math.min(15, unseenCount);
}
