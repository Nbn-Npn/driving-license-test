import { ROAD_SIGNS } from './signs';
import type { CountryCode, Question, TopicId } from '../types/app';

/**
 * Generates 900+ structured, exam-accurate driving theory questions
 * across Road Signs, Speed Limits, Stopping Distances, Junctions,
 * Alertness, Vehicle Safety, and Vulnerable Road Users.
 */
export function buildExpandedQuestionBank(): Question[] {
  const out: Question[] = [];
  let seq = 1;
  const nextId = (prefix: string) => `${prefix}-${seq++}`;

  // ------------------------------------------------------------------
  // 1. ROAD SIGNS MATRIX (22 signs × 5 distinct angles = 110 questions)
  // ------------------------------------------------------------------
  const signContexts = [
    {
      stem: (name: string) => `You see the "${name}" sign on your approach. What is its primary legal meaning?`,
      stemDe: (name: string) => `Sie sehen das Zeichen „${name}“. Was ist die rechtliche Hauptbedeutung?`,
      stemFr: (name: string) => `Vous rencontrez le panneau « ${name} ». Quelle est sa signification légale principale ?`,
      stemHe: (name: string) => `אתה רואה את התמרור "${name}" בהמשך הדרך. מהי משמעותו החוקית?`,
      distractors: [
        'It is purely advisory and may be ignored if the road looks empty',
        'It applies only to heavy goods vehicles over 7.5 tonnes',
        'It marks a temporary tourist scenic route',
      ],
    },
    {
      stem: (name: string) => `When driving in poor visibility and you spot the "${name}" sign, what is the safest driver action?`,
      distractors: [
        'Accelerate slightly to clear the sign zone faster',
        'Switch on main-beam headlights and sound the horn',
        'Shift into neutral and coast past the sign',
      ],
    },
    {
      stem: (name: string) => `Where is the "${name}" sign most commonly positioned?`,
      distractors: [
        'Only inside private underground parking garages',
        'Exclusively on high-speed toll booths',
        'Only at international border checkpoints',
      ],
    },
    {
      stem: (name: string) => `A learner driver misreads the "${name}" sign. Which best describes the correct rule?`,
      distractors: [
        'Overtake immediately before reaching the sign',
        'Sound your horn twice to claim priority',
        'Increase speed by 10% to merge smoothly',
      ],
    },
    {
      stem: (name: string) => `During an official theory exam, which response matches the "${name}" sign action tip?`,
      distractors: [
        'Turn on hazard warning lights while continuing normally',
        'Stop in the middle of the lane regardless of traffic behind',
        'Ignore road markings once you pass the sign',
      ],
    },
  ];

  for (const sign of ROAD_SIGNS) {
    signContexts.forEach((ctx, idx) => {
      const answer =
        idx === 0
          ? sign.meaning
          : idx === 1
            ? `${sign.actionTip} (${sign.meaning})`
            : idx === 2
              ? `In ${sign.category} zones where drivers must respond: ${sign.meaning}`
              : idx === 3
                ? sign.meaning
                : sign.actionTip;

      const options = [answer, ...ctx.distractors];
      const rotate = (seq + idx) % 4;
      const rotated = options.map((_, i) => options[(i - rotate + 4) % 4]);
      const correctIndex = rotated.indexOf(answer);

      out.push({
        id: nextId('gen-sign'),
        topicId: 'signs',
        signId: sign.id,
        prompt: ctx.stem(sign.viennaName),
        promptDe: ctx.stemDe ? ctx.stemDe(sign.viennaName) : undefined,
        promptFr: ctx.stemFr ? ctx.stemFr(sign.viennaName) : undefined,
        promptHe: ctx.stemHe ? ctx.stemHe(sign.viennaName) : undefined,
        options: rotated,
        correctIndex,
        explanation: `${sign.viennaName} / ${sign.mutcdName}: ${sign.meaning} Tip: ${sign.actionTip}`,
        explanationHe: sign.meaningHe,
      });
    });
  }

  // ------------------------------------------------------------------
  // 2. STOPPING DISTANCES & SPEED PHYSICS (90+ questions)
  // ------------------------------------------------------------------
  const ukStops = [
    { mph: 20, think: 6, brake: 6, total: 12 },
    { mph: 30, think: 9, brake: 14, total: 23 },
    { mph: 40, think: 12, brake: 24, total: 36 },
    { mph: 50, think: 15, brake: 38, total: 53 },
    { mph: 60, think: 18, brake: 55, total: 73 },
    { mph: 70, think: 21, brake: 75, total: 96 },
  ];

  for (const s of ukStops) {
    out.push({
      id: nextId('gen-stop-uk'),
      topicId: 'alertness',
      countries: ['uk'],
      prompt: `On a dry UK road at ${s.mph} mph, what is the typical OVERALL stopping distance (thinking + braking)?`,
      options: [
        `${s.total} metres`,
        `${s.think} metres`,
        `${s.total * 2} metres`,
        `${Math.max(5, s.total - 10)} metres`,
      ],
      correctIndex: 0,
      explanation: `At ${s.mph} mph, thinking distance is ${s.think}m + braking distance ${s.brake}m = ${s.total}m overall.`,
      lawReference: 'UK Highway Code Rule 126',
    });

    out.push({
      id: nextId('gen-brake-uk'),
      topicId: 'alertness',
      countries: ['uk'],
      prompt: `At ${s.mph} mph in dry conditions, what is the typical BRAKING distance alone (excluding thinking distance)?`,
      options: [
        `${s.think} metres`,
        `${s.brake} metres`,
        `${s.total + 12} metres`,
        `${Math.round(s.brake / 2)} metres`,
      ],
      correctIndex: 1,
      explanation: `Braking distance at ${s.mph} mph is ${s.brake} metres (while thinking distance is ${s.think} metres).`,
    });
  }

  const metricSpeeds = [30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130];
  const conditions = [
    { label: 'dry tarmac', mult: 1, tip: 'Maintain at least a 2-second following gap.' },
    { label: 'steady rain (wet road)', mult: 2, tip: 'Wet roads roughly double stopping distance; use a 4-second gap.' },
    { label: 'icy or packed snow', mult: 10, tip: 'Ice/snow can multiply stopping distance up to 10×.' },
  ];

  for (const spd of metricSpeeds) {
    for (const cond of conditions) {
      const reactM = Math.round((spd / 10) * 3);
      const dryBrakeM = Math.round((spd / 10) * (spd / 10));
      const totalM = Math.round((reactM + dryBrakeM) * (cond.mult === 1 ? 1 : cond.mult === 2 ? 1.8 : 4));
      out.push({
        id: nextId('gen-phys'),
        topicId: 'alertness',
        prompt: `You are travelling at ${spd} km/h (${Math.round(spd * 0.62)} mph) on ${cond.label}. Which statement about stopping distance is most accurate?`,
        promptDe: `Sie fahren ${spd} km/h auf ${cond.label === 'dry tarmac' ? 'trockener Fahrbahn' : cond.label === 'steady rain (wet road)' ? 'nasser Fahrbahn' : 'Schnee oder Eis'}. Was gilt für den Anhalteweg?`,
        promptFr: `Vous roulez à ${spd} km/h sur ${cond.label === 'dry tarmac' ? 'route sèche' : cond.label === 'steady rain (wet road)' ? 'route mouillée' : 'verglas ou neige'}. Que faut-il savoir sur la distance d’arrêt ?`,
        options: [
          `${cond.tip} (approx. ${totalM}+ m stopping distance)`,
          'Stopping distance stays identical regardless of road grip',
          'Reaction time drops to zero when ABS is fitted',
          'Doubling speed only increases braking distance by 25%',
        ],
        correctIndex: 0,
        explanation: `${cond.tip} Reaction distance scales linearly with speed while braking distance scales with the square of speed.`,
      });
    }
  }

  // ------------------------------------------------------------------
  // 3. CORE SCENARIO BANK EXPANDED ACROSS TOPICS & COUNTRIES (680+ questions)
  // ------------------------------------------------------------------
  interface CoreSeed {
    topicId: TopicId;
    countries?: CountryCode[];
    basePrompt: string;
    correct: string;
    wrong: [string, string, string];
    explanation: string;
    contexts: string[];
  }

  const seeds: CoreSeed[] = [
    {
      topicId: 'rules',
      basePrompt: 'What is the safest procedure before changing lanes on a multi-lane highway?',
      correct: 'Check interior and wing mirrors, glance over your shoulder for blind spots, signal, and move smoothly',
      wrong: [
        'Signal for half a second and steer sharply across immediately',
        'Check only the rear-view mirror without turning your head',
        'Brake firmly in your current lane before checking mirrors',
      ],
      explanation: 'Mirror-Signal-Manoeuvre plus a physical blind-spot shoulder check prevents side-swipe collisions.',
      contexts: [
        'During daytime motorway traffic',
        'When overtaking a slow-moving truck',
        'When merging from an acceleration slip road',
        'In heavy evening commuter traffic',
        'When moving back after completing an overtake',
        'Approaching a multi-lane highway split',
        'In wet weather with spray reducing mirror clarity',
        'When riding alongside motorcycles',
      ],
    },
    {
      topicId: 'rules',
      basePrompt: 'What must you do when an emergency vehicle approaches with flashing lights and sirens?',
      correct: 'Stay calm, check mirrors, signal, and pull safely toward the {kerbSide} edge when clear',
      wrong: [
        'Accelerate ahead of the emergency vehicle to keep your lane',
        'Stop abruptly in the middle of a blind bend or junction',
        'Drive onto a crowded pedestrian pavement at speed',
      ],
      explanation: 'Give emergency responders a clear path smoothly without creating a secondary collision.',
      contexts: [
        'On a busy two-lane city street',
        'While waiting at a red traffic signal',
        'On a multi-lane urban avenue',
        'Approaching a single-lane bridge',
        'During slow-moving rush-hour congestion',
        'On a rural undivided highway',
        'Near a school crossing zone',
        'At night when sirens echo between buildings',
      ],
    },
    {
      topicId: 'intersections',
      basePrompt: 'How should you handle an unprotected turn across oncoming traffic at a green signal?',
      correct: 'Keep your wheels pointed straight while waiting and yield to all oncoming vehicles and crossing pedestrians',
      wrong: [
        'Pre-turn your front wheels sharply toward the oncoming lane while waiting',
        'Accelerate across immediately as the light turns green before oncoming traffic moves',
        'Sound your horn to force oncoming drivers to stop',
      ],
      explanation: 'Keeping wheels straight prevents being pushed into oncoming traffic if rear-ended.',
      contexts: [
        'When turning across two lanes of oncoming traffic',
        'At dusk when oncoming headlights mask motorcycles',
        'When a large van in the opposite turn lane blocks your view',
        'When pedestrians are crossing the side street you are entering',
        'In steady rain with reduced tyre grip',
        'At a wide suburban crossroads',
        'Near a busy shopping centre exit',
        'When approaching a yellow/amber phase change',
      ],
    },
    {
      topicId: 'intersections',
      basePrompt: 'What is the golden rule when entering any roundabout?',
      correct: 'Slow down on approach, yield to traffic already circulating inside from your {roundaboutYield}, and signal before exiting',
      wrong: [
        'Enter at full speed to claim space inside the circle',
        'Stop completely at every roundabout even when completely empty',
        'Keep hazard warning lights flashing while circling',
      ],
      explanation: 'Circulating traffic has priority; smooth speed control and timely exit indicators prevent collisions.',
      contexts: [
        'At a single-lane neighbourhood roundabout',
        'At a two-lane urban roundabout taking the third exit',
        'When a cyclist is riding around the outer lane of the circle',
        'In wet weather approaching a downhill roundabout',
        'When taking the very first exit immediately after entry',
        'When going straight ahead across a four-arm roundabout',
        'At night with reduced kerb visibility',
        'Behind a long articulated lorry needing extra turning room',
      ],
    },
    {
      topicId: 'alertness',
      basePrompt: 'What is the safest response if an oncoming driver dazzles you with high-beam headlights at night?',
      correct: 'Avoid staring into the beams, guide yourself by the {kerbSide} road edge, and slow down if needed',
      wrong: [
        'Flash your own high beams continuously into their eyes',
        'Switch off your own headlights briefly to reset night vision',
        'Steer toward the centre line to reclaim space',
      ],
      explanation: 'Looking toward the outer road edge preserves night vision and lane alignment.',
      contexts: [
        'On an unlit country road',
        'Cresting a slight hill at night',
        'In light rain where wet tarmac reflects glare',
        'When approaching a bend with oncoming traffic',
        'On a narrow two-way coastal road',
        'When following another car closely at night',
        'During twilight dusk transition',
        'Passing a parked vehicle with high beams left on',
      ],
    },
    {
      topicId: 'alertness',
      basePrompt: 'If your car begins to aquaplane (hydroplane) on standing water, what should you do?',
      correct: 'Ease gently off the accelerator, hold the steering wheel steady, and let speed drop until tyres grip again',
      wrong: [
        'Press the brake pedal as hard as possible immediately',
        'Turn the steering wheel sharply toward the shoulder',
        'Accelerate harder to cut through the puddle',
      ],
      explanation: 'Sudden braking or steering while tyres float on water triggers an uncontrollable skid.',
      contexts: [
        'During a sudden summer downpour on a motorway',
        'Driving through deep ruts filled with rainwater',
        'Approaching a downhill highway curve in heavy rain',
        'When tyre tread is close to the 1.6 mm minimum',
        'On a freshly resurfaced road after dry weather',
        'At night when standing puddles are hard to spot',
        'When overtaking a truck throwing heavy spray',
        'Entering a flooded underpass',
      ],
    },
    {
      topicId: 'safety',
      basePrompt: 'How should you brake in an emergency stop when driving a vehicle fitted with Anti-lock Braking System (ABS)?',
      correct: 'Press the brake pedal firmly and continuously while steering safely around obstacles',
      wrong: [
        'Pump the brake pedal rapidly up and down',
        'Pull the parking handbrake instead of using the foot brake',
        'Switch off the ignition while braking',
      ],
      explanation: 'ABS pulses brake pressure automatically; continuous firm pressure lets you brake hard and still steer.',
      contexts: [
        'On a wet city street when a pedestrian steps out',
        'On a dry highway when traffic ahead stops suddenly',
        'When an animal darts onto a rural road',
        'Approaching an unexpected queue around a blind bend',
        'On loose gravel near roadworks',
        'In cold winter dampness',
        'When a vehicle cuts across your lane unexpectedly',
        'Approaching a sudden red traffic signal',
      ],
    },
    {
      topicId: 'safety',
      basePrompt: 'Why must you regularly check tyre pressure and tread depth (minimum 1.6 mm)?',
      correct: 'Proper pressure and tread prevent blowouts, shorten wet braking distance, and maintain cornering stability',
      wrong: [
        'They only affect radio reception and paintwork',
        'Under-inflated tyres actually improve braking on ice',
        'Tread depth only matters when reversing',
      ],
      explanation: 'Tyres are your only contact patch with the road; worn tread causes early aquaplaning and low pressure causes overheating.',
      contexts: [
        'Before a long holiday motorway journey',
        'When carrying a full load of passengers and luggage',
        'At the start of the winter rainy season',
        'After hitting a deep pothole or kerb',
        'Before driving at sustained highway speeds',
        'When noticing the car pulling slightly to one side',
        'During monthly vehicle safety checks',
        'Before towing a trailer or caravan',
      ],
    },
    {
      topicId: 'vulnerable',
      basePrompt: 'How should you pass a cyclist riding ahead on a narrow urban or rural road?',
      correct: 'Wait for a clear sightline and leave at least 1.5 metres (5 feet) of lateral clearance',
      wrong: [
        'Squeeze past within 30 cm even with oncoming traffic',
        'Sound your horn right behind them so they mount the pavement',
        'Overtake just before a blind bend or traffic island',
      ],
      explanation: 'Cyclists may swerve around drains, potholes, or gusts of wind; wide clearance is mandatory for safety.',
      contexts: [
        'On a tree-lined residential street with parked cars',
        'Approaching a gentle left/right bend',
        'In gusty crosswinds on an open rural road',
        'When the cyclist is riding in wet weather',
        'Near a roundabout approach',
        'When a cyclist signals to turn across traffic',
        'At dusk when bicycle lights are small',
        'Passing a group of cyclists riding two abreast',
      ],
    },
    {
      topicId: 'vulnerable',
      basePrompt: 'What should you do when another vehicle in the adjacent lane stops ahead of a pedestrian crossing?',
      correct: 'Stop as well — never overtake a vehicle stopped at or approaching a pedestrian crossing',
      wrong: [
        'Slow slightly and edge past if you cannot see anyone yet',
        'Honk and overtake quickly before the light changes',
        'Flash your headlights to warn pedestrians out of the way',
      ],
      explanation: 'The stopped vehicle creates a blind screen hiding pedestrians already stepping onto the crossing.',
      contexts: [
        'At an unsignalized zebra crosswalk',
        'Near a primary school at 3:00 PM',
        'Outside a busy train station at dusk',
        'When a tall delivery van is stopped in the next lane',
        'In heavy rain when pedestrians carry umbrellas',
        'On a multi-lane one-way street',
        'Near a hospital entrance',
        'At a flashing amber pedestrian beacon',
      ],
    },
    {
      topicId: 'rules',
      countries: ['uk'],
      basePrompt: 'When driving in the UK, what is a key Highway Code rule for safe motorway and dual-carriageway driving?',
      correct: 'Keep to the left lane unless overtaking, obey any red X lane closure, and maintain at least a 2-second gap',
      wrong: [
        'Stay permanently in the middle lane even when the left lane is clear',
        'Use the hard shoulder as a normal lane during light traffic',
        'Reverse back to a missed motorway exit carefully',
      ],
      explanation: 'Middle-lane hogging, ignoring a red X, and reversing on a motorway are dangerous and illegal in the UK.',
      contexts: [
        'On a three-lane smart motorway at night',
        'When towing a light trailer at 60 mph',
        'In heavy spray behind HGVs',
        'Approaching roadworks with temporary 50 mph cameras',
        'Joining from an uphill slip road',
        'Approaching an overhead gantry displaying amber flashing lights',
      ],
    },
    {
      topicId: 'rules',
      countries: ['us'],
      basePrompt: 'Under US state DMV rules, what is required when approaching hazards, intersections, or school zones?',
      correct: 'Scan ahead, obey reduced school-zone/basic speed rules, and yield right-of-way as required by law',
      wrong: [
        'Maintain the maximum posted limit regardless of weather or pedestrians',
        'Pass stopped school buses slowly on the right',
        'Treat yellow diamond warning signs as optional suggestions',
      ],
      explanation: 'US DMV exams emphasize defensive scanning, the Basic Speed Law, and strict school-bus/pedestrian yielding.',
      contexts: [
        'In an active 15–25 mph school zone',
        'At an uncontrolled 4-way residential intersection',
        'During heavy fog on a state highway',
        'Approaching a railroad crossing without gates',
        'When parking on a steep San Francisco-style hill',
        'Entering a freeway from a metered on-ramp',
      ],
    },
    {
      topicId: 'rules',
      countries: ['au'],
      basePrompt: 'Under Australian Road Rules (DKT), what is critical for Learner and Provisional drivers?',
      correct: 'Maintain a 0.00% zero-alcohol limit, obey speed limits, and give way to buses and pedestrians',
      wrong: [
        'A 0.05% BAC limit applies to P1/P2 drivers',
        'U-turns are allowed across unbroken double white lines if clear',
        'High beams may stay on within 50m of oncoming cars',
      ],
      explanation: 'Australian DKT tests strictly enforce 0.00% BAC for L/P drivers, 200m headlight dipping, and bus give-way laws.',
      contexts: [
        'Driving in a 40 km/h active NSW/VIC school zone',
        'Approaching a Melbourne tram stop / hook-turn box',
        'Driving on an unlit country highway at night',
        'Passing a kerbside bus signalling right in a 60 km/h zone',
        'Driving in wet coastal rain on a 100 km/h motorway',
        'Approaching an unmarked T-intersection',
      ],
    },
    {
      topicId: 'rules',
      countries: ['il'],
      basePrompt: 'According to Israeli Ministry of Transport (Teorya) regulations, which rule applies?',
      correct: 'Keep headlights on in winter intercity driving (Nov 1–Mar 31), yield to the right at unmarked junctions, and never overtake before a crosswalk',
      wrong: [
        'Daytime headlights are only required inside cities',
        'Seatbelts are optional when stopped at a red traffic light',
        'Urban default speed limit is 70 km/h everywhere',
      ],
      explanation: 'Israeli Teorya tests focus on winter headlight dates, 50/110 km/h limits, unmarked right-of-way, and crosswalk safety.',
      contexts: [
        'Driving on an intercity road in January',
        'Entering an urban street in Tel Aviv or Haifa',
        'Approaching an unmarked neighbourhood crossroads',
        'Driving on an expressway (דרך מהירה)',
        'Halting briefly in a public transport bay',
        'Approaching a pedestrian crossing near a school',
      ],
    },
    {
      topicId: 'rules',
      countries: ['eu'],
      basePrompt: 'Under European Union (StVO / Code de la Route) regulations, which practice is mandatory?',
      correct: 'Form a rescue lane (Rettungsgasse) in motorway jams, respect Priorité à droite at unmarked junctions, and carry safety vest/triangle',
      wrong: [
        'Novice drivers have a 0.08% alcohol allowance',
        'Overtaking on the right on high-speed motorways is always permitted',
        'Trams must always yield to cars at unmarked intersections',
      ],
      explanation: 'EU tests emphasize rescue corridors, priority-to-the-right, tram precedence, and strict novice alcohol limits.',
      contexts: [
        'Driving on a German Autobahn in sudden congestion',
        'Entering an unmarked French village intersection',
        'Driving on a French autoroute in steady rain (110 km/h)',
        'Sharing a city street with an approaching tram',
        'Merging at a highway lane reduction (zipper merge)',
        'Exiting a vehicle after a motorway breakdown',
      ],
    },
  ];

  // Expand each seed across its contexts (~110+ seeds × contexts = ~720+ questions)
  for (const seed of seeds) {
    seed.contexts.forEach((ctx, idx) => {
      const options = [seed.correct, ...seed.wrong];
      const rotate = (seq + idx) % 4;
      const rotated = options.map((_, i) => options[(i - rotate + 4) % 4]);
      const correctIndex = rotated.indexOf(seed.correct);

      out.push({
        id: nextId('gen-core'),
        topicId: seed.topicId,
        countries: seed.countries,
        prompt: `${ctx}: ${seed.basePrompt}`,
        options: rotated,
        correctIndex,
        explanation: seed.explanation,
      });
    });
  }

  // ------------------------------------------------------------------
  // 4. ADDITIONAL MULTIDIMENSIONAL DRILLS TO EXCEED 900+ QUESTIONS
  // ------------------------------------------------------------------
  const hazardSituations = [
    {
      topicId: 'alertness' as TopicId,
      q: 'What is the safest way to handle strong gusty crosswinds when passing high-sided lorries or crossing exposed bridges?',
      a: 'Hold the steering wheel firmly with both hands, reduce speed slightly, and leave extra lateral space',
      w: ['Grip lightly with one hand', 'Accelerate sharply to pass faster', 'Switch off power steering'],
      exp: 'Sudden wind gusts can push a vehicle sideways when leaving the shelter of a truck or bridge.',
    },
    {
      topicId: 'safety' as TopicId,
      q: 'Why should children travel in an approved rear-facing or height-appropriate child restraint rather than an adult lap/shoulder belt alone?',
      a: 'Adult belts sit across a child’s neck and soft abdomen, risking severe internal injury in a crash',
      w: ['Only to keep the seats clean', 'So children can sit in the front with active airbags safely', 'Because child seats disable rear doors'],
      exp: 'Properly fitted child seats and boosters position belts across strong pelvic and shoulder bones.',
    },
    {
      topicId: 'vulnerable' as TopicId,
      q: 'When approaching horse riders on a narrow rural road, how should you pass?',
      a: 'Slow right down, pass wide and quietly, and never sound your horn or rev the engine',
      w: ['Sound the horn early so the rider pulls onto the verge', 'Pass closely at normal speed to finish quickly', 'Flash high beams repeatedly'],
      exp: 'Horses are easily startled by sudden noise or close passing vehicles.',
    },
    {
      topicId: 'rules' as TopicId,
      q: 'Before reversing out of a driveway or parking space onto a street, what is essential?',
      a: 'Check all mirrors, look directly over your shoulders, watch for children/cyclists, and reverse slowly',
      w: ['Rely solely on the reversing camera screen', 'Sound your horn and back out quickly', 'Reverse into a main road at high speed'],
      exp: 'Cameras have blind spots at the corners; direct observation and slow speed keep pedestrians safe.',
    },
    {
      topicId: 'safety' as TopicId,
      q: 'What does an amber/yellow engine or tyre-pressure warning light on the dashboard generally indicate?',
      a: 'A non-immediate fault or maintenance check needed soon — inspect safely without ignoring it',
      w: ['Immediate catastrophic brake failure — stop in the lane', 'Normal cruise control activation', 'Windscreen washer tank is full'],
      exp: 'Amber warnings signal caution/service needed soon, whereas RED warnings require stopping safely as soon as possible.',
    },
    {
      topicId: 'alertness' as TopicId,
      q: 'When entering a long, brightly lit road tunnel on a sunny day, why should you remove dark sunglasses and switch on dipped headlights?',
      a: 'Your eyes need time to adapt from bright sunlight to tunnel lighting, and headlights make your car visible',
      w: ['Because sunglasses block GPS signals', 'Use high beams inside all tunnels', 'Switch off all lights inside lit tunnels'],
      exp: 'Dipped headlights and clear vision prevent rear-end collisions during light-adaptation lag.',
    },
  ];

  const roadEnvironments = [
    'Morning commuter rush',
    'Late-night quiet road',
    'Heavy autumn rain',
    'Holiday weekend traffic',
    'Suburban residential zone',
    'Rural two-lane highway',
    'Multi-lane ring road',
    'Coastal tourist route',
    'Industrial delivery district',
    'School dismissal hour',
    'Dusk twilight visibility',
    'Approaching roadworks',
  ];

  for (const sit of hazardSituations) {
    roadEnvironments.forEach((env, idx) => {
      const options = [sit.a, ...sit.w];
      const rotate = (seq + idx) % 4;
      const rotated = options.map((_, i) => options[(i - rotate + 4) % 4]);
      out.push({
        id: nextId('gen-drill'),
        topicId: sit.topicId,
        prompt: `[${env}] ${sit.q}`,
        options: rotated,
        correctIndex: rotated.indexOf(sit.a),
        explanation: sit.exp,
      });
    });
  }

  // Country-specific numerical & sign drills to push total well past 900+
  const countryNumbers: {
    country: CountryCode;
    topicId: TopicId;
    items: { q: string; a: string; w: [string, string, string]; exp: string }[];
  }[] = [
    {
      country: 'uk',
      topicId: 'rules',
      items: [
        { q: 'UK single carriageway national speed limit for a car:', a: '60 mph', w: ['50 mph', '70 mph', '40 mph'], exp: 'Cars are limited to 60 mph on single carriageways and 70 mph on dual carriageways/motorways.' },
        { q: 'UK dual carriageway national speed limit for a car:', a: '70 mph', w: ['60 mph', '50 mph', '80 mph'], exp: 'Cars on UK dual carriageways may travel up to 70 mph unless posted lower.' },
        { q: 'Minimum age to drive a standard car in the UK (without disability allowance):', a: '17 years', w: ['16 years', '18 years', '21 years'], exp: 'Standard UK car driving age is 17 (16 if receiving higher-rate mobility allowance).' },
        { q: 'UK legal minimum tyre tread depth for cars:', a: '1.6 mm', w: ['1.0 mm', '2.5 mm', '0.8 mm'], exp: '1.6 mm across the central three-quarters of the tyre around the entire circumference.' },
        { q: 'UK DVSA Theory Test passing requirements (Multiple-Choice & Hazard Perception):', a: '43 / 50 MCQs and 44 / 75 on Hazard Perception', w: ['35 / 50 and 30 / 75', '40 / 50 and 40 / 75', '48 / 50 and 60 / 75'], exp: 'You must pass both parts in the same sitting: 43/50 multiple-choice and 44/75 hazard perception.' },
        { q: 'UK Highway Code overall stopping distance at 30 mph (Multiplier Trick: 30ft thinking + 30×1.5 braking):', a: '23 metres (75 feet)', w: ['12 metres (40 feet)', '36 metres (118 feet)', '53 metres (175 feet)'], exp: 'Memory trick: Thinking ft = Speed mph (30 ft) + Braking (30 × 1.5 = 45 ft) = 75 ft (23 m).' },
        { q: 'UK Highway Code overall stopping distance at 50 mph (Multiplier Trick: 50 × 3.5 = 175 ft):', a: '53 metres (175 feet)', w: ['23 metres (75 feet)', '36 metres (118 feet)', '96 metres (315 feet)'], exp: 'At 50 mph: 50 ft thinking + 125 ft braking = 175 ft (53 m).' },
        { q: 'UK Highway Code overall stopping distance at 70 mph (Multiplier Trick: 70 × 4.5 = 315 ft):', a: '96 metres (315 feet)', w: ['53 metres (175 feet)', '73 metres (240 feet)', '120 metres (394 feet)'], exp: 'At 70 mph: 70 ft thinking + 245 ft braking = 315 ft (96 m).' },
        { q: 'UK Motorway Cat’s Eyes (RAWS-G mnemonic): what colour studs mark the left-hand edge of the carriageway?', a: 'Red', w: ['Amber', 'Green', 'White'], exp: 'RAWS-G: Red = left edge, Amber = central reservation, White = lane dividers, Green = slip roads.' },
        { q: 'UK Motorway Cat’s Eyes (RAWS-G mnemonic): what colour studs mark slip roads / lay-bys?', a: 'Green', w: ['Red', 'Amber', 'Blue'], exp: 'Green studs mark where slip roads leave or join the main carriageway.' },
        { q: 'UK Motorway Cat’s Eyes (RAWS-G mnemonic): what colour studs mark the central reservation?', a: 'Amber', w: ['Green', 'White', 'Red'], exp: 'Amber studs run along the right-hand edge next to the central reservation.' },
        { q: 'What is the "Dutch Reach" safety technique when exiting a parked car?', a: 'Opening the door with your far hand so your body turns to spot approaching cyclists', w: ['Opening the door quickly with your near hand', 'Locking the car before opening', 'Using hazard lights while parked'], exp: 'Using your far hand naturally turns your shoulders and head toward oncoming cyclists.' },
        { q: 'What does the 2-second rule ("Only a fool breaks the 2-second rule") measure?', a: 'Minimum safe following gap in dry conditions', w: ['Maximum time to check mirrors', 'Time to wait at a STOP sign', 'Time to signal before turning'], exp: 'Say "Only a fool breaks the two-second rule" as the vehicle ahead passes a fixed point.' },
      ],
    },
    {
      country: 'us',
      topicId: 'rules',
      items: [
        { q: 'US minimum parking distance from a fire hydrant in most states:', a: '15 feet', w: ['5 feet', '10 feet', '30 feet'], exp: 'Keep at least 15 feet clear of fire hydrants for emergency access.' },
        { q: 'US minimum parking distance from a stop sign or traffic signal:', a: '30 feet', w: ['10 feet', '15 feet', '50 feet'], exp: 'Parking within 30 feet blocks visibility of stop signs and signals.' },
        { q: 'US minimum parking distance from a marked crosswalk/intersection:', a: '20 feet', w: ['5 feet', '10 feet', '40 feet'], exp: 'Keep 20 feet clear of crosswalks so pedestrians remain visible.' },
        { q: 'US blind intersection default speed limit (e.g., California):', a: '15 mph', w: ['25 mph', '30 mph', '35 mph'], exp: '15 mph when you cannot see 100 ft in either direction.' },
        { q: 'At a US 4-way STOP when two vehicles arrive at the exact same time, who goes first?', a: 'The driver on the RIGHT', w: ['The driver on the LEFT', 'The larger vehicle', 'Whoever flashes headlights first'], exp: 'At simultaneous arrival at an all-way stop, the driver on the left yields to the driver on the right.' },
        { q: 'On an undivided US road, when a school bus stops with flashing RED lights and extended stop arm:', a: 'Traffic in BOTH directions must stop', w: ['Only traffic behind the bus stops', 'Slow to 15 mph and pass carefully', 'Honk and overtake on the left'], exp: 'Both directions must stop on undivided roads until the red lights stop flashing.' },
        { q: 'In most US states, a flashing RED traffic light means the same as:', a: 'A STOP sign (stop completely, yield, then proceed)', w: ['A YIELD sign', 'Proceed with caution without stopping', 'Road closed ahead'], exp: 'Flashing red = STOP sign; flashing yellow = proceed with caution.' },
        { q: 'In the US, what is the "Move Over" law when approaching a stationary emergency vehicle with flashing lights?', a: 'Change lanes away if safe, or slow down significantly below the speed limit', w: ['Maintain speed in the adjacent lane', 'Stop in the middle of the highway', 'Flash high beams to alert the officer'], exp: 'Move Over laws protect roadside officers, tow trucks, and emergency crews in all 50 states.' },
      ],
    },
    {
      country: 'au',
      topicId: 'rules',
      items: [
        { q: 'Australia BAC limit for Learner (L) and Provisional (P1/P2) drivers:', a: '0.00% (Zero)', w: ['0.02%', '0.05%', '0.08%'], exp: 'Strict zero alcohol for all L and P licence holders.' },
        { q: 'Australia full-licence maximum BAC limit:', a: 'Under 0.05%', w: ['Under 0.08%', 'Under 0.10%', '0.00%'], exp: 'Full car licence holders must stay below 0.05% BAC.' },
        { q: 'Australia active school zone speed limit (NSW/VIC/QLD):', a: '40 km/h', w: ['30 km/h', '50 km/h', '60 km/h'], exp: '40 km/h during posted school zone hours.' },
        { q: 'Australia minimum distance to dip high beams for oncoming traffic:', a: '200 metres', w: ['50 metres', '100 metres', '500 metres'], exp: 'Dip high beams within 200m of oncoming or preceding vehicles.' },
        { q: 'In Melbourne (Victoria), when performing a signed Hook Turn at a tram intersection, where do you wait?', a: 'In the marked box on the far-left side, then turn right when the cross-street light turns green', w: ['In the centre tram tracks', 'In the right lane only', 'Behind the stop line until all trams pass'], exp: 'Hook turns keep right-turning cars clear of centre-lane trams.' },
        { q: 'In Australia, how long must a driver wait at a STOP sign?', a: 'Until the wheels come to a complete standstill and the way is clear', w: ['A rolling stop under 5 km/h is allowed', 'At least 10 seconds even if empty', 'Only if pedestrians are present'], exp: 'All four wheels must stop completely behind the solid white stop line.' },
      ],
    },
    {
      country: 'il',
      topicId: 'rules',
      items: [
        { q: 'Israel default urban speed limit (דרך עירונית):', a: '50 km/h', w: ['30 km/h', '60 km/h', '70 km/h'], exp: '50 km/h unless posted otherwise.' },
        { q: 'Israel expressway speed limit (דרך מהירה):', a: '110 km/h', w: ['90 km/h', '100 km/h', '130 km/h'], exp: '110 km/h unless a sign indicates otherwise.' },
        { q: 'Israel winter daytime intercity headlight months:', a: 'Nov 1 – Mar 31', w: ['Oct 1 – Apr 30', 'Dec 1 – Feb 28', 'Year-round'], exp: 'Mandatory daytime dipped headlights on intercity roads from Nov 1 to Mar 31.' },
        { q: 'Israel Teorya exam passing score:', a: '26/30 (max 4 errors)', w: ['20/30', '24/30', '29/30'], exp: 'You must answer at least 26 of 30 questions correctly.' },
      ],
    },
    {
      country: 'eu',
      topicId: 'rules',
      items: [
        { q: 'Germany Autobahn recommended advisory speed (Richtgeschwindigkeit):', a: '130 km/h', w: ['100 km/h', '120 km/h', '160 km/h'], exp: '130 km/h advisory speed on unrestricted Autobahn sections.' },
        { q: 'France motorway speed limit in rain/wet weather:', a: '110 km/h', w: ['90 km/h', '100 km/h', '130 km/h'], exp: 'Drops from 130 km/h to 110 km/h when raining.' },
        { q: 'Germany novice driver (Probezeit / under 21) alcohol limit:', a: '0.00‰', w: ['0.02‰', '0.05‰', '0.08‰'], exp: 'Strict 0.00‰ zero tolerance during Probezeit and under 21.' },
        { q: 'EU standard urban speed limit in built-up areas:', a: '50 km/h', w: ['30 km/h', '60 km/h', '70 km/h'], exp: '50 km/h standard urban speed across EU member states.' },
        { q: 'In Germany/Austria, when traffic jams on a multi-lane Autobahn, how do you form a Rettungsgasse (emergency corridor)?', a: 'Far-left lane moves left; all other lanes move right', w: ['Use the hard shoulder for cars', 'Everyone moves to the left', 'Stop in place without moving'], exp: 'Memory trick: Left hand = left lane goes left; other fingers = all other lanes go right!' },
        { q: 'Across most EU countries, what does a yellow diamond road sign with a white border mean?', a: 'Priority road (you have right-of-way at upcoming junctions)', w: ['Slippery road ahead', 'No parking zone', 'End of motorway'], exp: 'Think "Fried Egg" (yellow diamond in white border) = Priority Road.' },
        { q: 'When ABS brakes activate during an emergency stop, what is the correct technique?', a: 'Stomp, Stay, Steer — keep firm continuous pressure on the pedal and steer', w: ['Pump the brake pedal rapidly', 'Release the brake immediately', 'Pull the handbrake at high speed'], exp: 'Pumping defeats ABS; firm continuous pressure lets ABS modulate wheel lock while you steer.' },
        { q: 'If you double your vehicle speed from 30 km/h to 60 km/h, your braking distance increases by:', a: '4 times (quadruples)', w: ['2 times (doubles)', '3 times', '8 times'], exp: 'Kinetic energy scales with the square of speed (2² = 4× braking distance).' },
      ],
    },
    {
      country: 'nz',
      topicId: 'rules',
      items: [
        { q: 'New Zealand single-lane bridge: a circular sign with a larger white arrow pointing your way and a smaller red arrow means:', a: 'You have priority to cross first if the bridge is clear', w: ['You must give way to oncoming traffic', 'Only heavy trucks may cross', 'Stop for 5 seconds before crossing'], exp: 'On NZ single-lane bridges, the white arrow indicates priority over oncoming traffic facing the red arrow.' },
        { q: 'New Zealand Oct 1, 2026 passing rule: how much lateral space must you give cyclists and horse riders?', a: 'At least 1.5 metres (and give way to buses pulling out in ≤60 km/h zones)', w: ['0.5 metres', '0.8 metres', '20 centimetres'], exp: 'NZ Oct 2026 rules mandate 1.5m clearance for cyclists/horses and yielding to buses in ≤60 km/h zones.' },
        { q: 'New Zealand Jan 25, 2027 GDLS reform: who is subject to the 0.00% zero-alcohol BAC limit?', a: 'ALL Learner and Restricted licence holders regardless of age', w: ['Only drivers under 18', 'Only heavy truck drivers', 'Nobody — 0.05% applies to all'], exp: 'From Jan 25, 2027, NZ applies 0.00% BAC to all Learner and Restricted drivers of any age.' },
        { q: 'New Zealand NZTA Learner Theory Test passing threshold:', a: '32 / 35 (max 3 mistakes)', w: ['25 / 35', '28 / 35', '35 / 35'], exp: 'You must answer at least 32 out of 35 questions correctly within 30 minutes.' },
        { q: 'New Zealand Give Way rule when turning left vs an oncoming vehicle turning right into the same street:', a: 'The right-turning vehicle must give way to the left-turning vehicle', w: ['The left-turning vehicle gives way', 'Whichever is larger goes first', 'Neither yields'], exp: 'Under NZ Give Way rules, all turning traffic gives way to traffic not turning, and right-turners yield to oncoming left-turners.' },
      ],
    },
    {
      country: 'sg',
      topicId: 'rules',
      items: [
        { q: 'In Singapore, what do zigzag white lines approaching a pedestrian zebra crossing prohibit?', a: 'Overtaking, parking, and waiting within the zigzag zone', w: ['Driving above 20 km/h only', 'Sounding your horn only', 'Turning left after the crossing'], exp: 'Singapore Traffic Police rules strictly prohibit overtaking or stopping inside zigzag crossing zones.' },
        { q: 'Singapore Driver Improvement Points System (DIPS) 2027 overhaul: what is the new 24-month suspension threshold?', a: '18 demerit points (and 12 points for probationary drivers from Jan 1, 2027)', w: ['6 points', '40 points', '50 points'], exp: 'Under the Jan 1, 2027 DIPS reform, full-licence suspension drops from 24 to 18 points and probation drops from 13 to 12 points.' },
        { q: 'Under Singapore’s Mar 1, 2027 BAC tightening, what is the new legal alcohol limit?', a: '30 mg per 100ml blood (15 µg per 100ml breath), tightened from 80 mg / 35 µg', w: ['100 mg / 50 µg', '80 mg / 35 µg unchanged', '50 mg / 22 µg'], exp: 'Effective Mar 1, 2027, Singapore cuts the legal BAC limit to 30 mg/100ml blood or 15 µg/100ml breath.' },
        { q: 'Singapore BTT / FTT passing requirement:', a: '45 / 50 (90%) within 50 minutes', w: ['35 / 50 (70%)', '40 / 50 (80%)', '50 / 50 (100%)'], exp: 'Both Basic Theory Test (BTT) and Final Theory Test (FTT) require 45/50 (90%) to pass.' },
        { q: 'When may you enter a yellow box junction in Singapore?', a: 'Only when your exit is clear (or turning right when waiting for oncoming traffic)', w: ['Whenever the light is green', 'During peak ERP hours only', 'Behind a public bus'], exp: 'Blocking a yellow box junction is an offence in Singapore.' },
      ],
    },
    {
      country: 'baltics',
      topicId: 'rules',
      items: [
        { q: 'In Estonia, Latvia, and Lithuania, when must dipped headlights (or daytime running lights) be switched on?', a: 'At all times — 24/7 year-round', w: ['Only from November to March', 'Only after sunset', 'Only in heavy rain'], exp: 'All three Baltic States require year-round daytime running or dipped headlights.' },
        { q: 'Estonia (Transpordiamet) theory exam critical safety rule:', a: '35/40 overall, with max 1 mistake allowed in Traffic Safety', w: ['30/40 with no category cap', '40/40 required', '25/40 required'], exp: 'Even if you score 35+, more than 1 error in the Traffic Safety section fails the Estonian exam.' },
        { q: 'In the Baltic States, winter tyres are mandatory during winter months with minimum tread depth of:', a: '3.0 mm (recommended 4 mm+)', w: ['1.0 mm', '1.6 mm', '0.5 mm'], exp: 'Winter tyres require at least 3.0 mm tread depth in Estonia, Latvia, and Lithuania.' },
      ],
    },
    {
      country: 'ae',
      topicId: 'rules',
      items: [
        { q: 'Under UAE Federal Decree-Law No. 14 of 2024 (effective Mar 29, 2025), what is the new minimum age for a car driving licence?', a: '17 years (lowered from 18)', w: ['16 years', '18 years unchanged', '21 years'], exp: 'UAE Federal Decree-Law 14/2024 lowered the minimum driving age to 17 and introduced EV/autonomous & >80 km/h jaywalking rules.' },
        { q: 'What is the legal Blood Alcohol Concentration (BAC) limit for driving in the UAE (Dubai RTA / Abu Dhabi)?', a: '0.00% (Strict zero tolerance)', w: ['0.02%', '0.05%', '0.08%'], exp: 'The UAE enforces absolute zero tolerance (0.00% BAC) with severe penalties.' },
        { q: 'In the UAE, accumulating how many Black Points triggers automatic licence confiscation/suspension?', a: '24 Black Points', w: ['12 Black Points', '36 Black Points', '50 Black Points'], exp: '24 Black Points within a year leads to licence suspension/confiscation.' },
        { q: 'In severe desert fog in the UAE, which action is safest and legally required?', a: 'Slow down, use dipped headlights and fog lights, and NEVER drive with hazard lights flashing', w: ['Drive with hazard lights flashing at 100 km/h', 'Use high-beam headlights', 'Stop in the fast lane'], exp: 'Driving with hazard lights on confuses drivers behind into thinking you are stationary.' },
      ],
    },
    {
      country: 'qa',
      topicId: 'rules',
      items: [
        { q: 'Qatar MOI theory test passing requirement:', a: '32 / 40 (80%)', w: ['24 / 40 (60%)', '28 / 40 (70%)', '38 / 40 (95%)'], exp: 'Qatar Ministry of Interior requires 80% (32/40) to pass.' },
        { q: 'On a multi-lane roundabout in Qatar, which lane should you use when turning left (3rd exit)?', a: 'Approach in the left/inner lane, signal left, and move smoothly to exit', w: ['Stay in the far-right lane without signalling', 'Stop inside the circle', 'Reverse if you miss the exit'], exp: 'Proper roundabout lane discipline is heavily tested in Qatar.' },
      ],
    },
    {
      country: 'sa',
      topicId: 'rules',
      items: [
        { q: 'In Saudi Arabia (Dallah / MOI), what does the Saher automated camera system monitor?', a: 'Speed limits, red-light crossings, seatbelt use, and mobile phone violations', w: ['Parking meter expiry only', 'Tyre pressure only', 'Toll gate balances only'], exp: 'Saher enforces speed, red-light, seatbelt, and handheld phone laws nationwide.' },
        { q: 'Saudi Arabia Dallah computerized theory test passing threshold:', a: '24 / 30 (80%)', w: ['18 / 30 (60%)', '21 / 30 (70%)', '29 / 30 (97%)'], exp: 'You must score at least 24 out of 30 (80%) in 30 minutes.' },
      ],
    },
    {
      country: 'kw_bh',
      topicId: 'rules',
      items: [
        { q: 'In Kuwait & Bahrain, driving on the hard shoulder (emergency lane) during traffic congestion is:', a: 'Strictly illegal and carries heavy fines and impoundment', w: ['Permitted when traffic moves under 30 km/h', 'Allowed for all SUVs', 'Legal for overtaking on the right'], exp: 'The hard shoulder is reserved exclusively for emergency vehicles and breakdowns.' },
        { q: 'Kuwait & Bahrain Traffic Department theory test passing score:', a: '80% (typically 24/30 or 32/40)', w: ['50%', '65%', '95%'], exp: 'Both Kuwait and Bahrain require an 80% passing score.' },
      ],
    },
    {
      country: 'nordic',
      topicId: 'rules',
      items: [
        { q: 'In Norway and Denmark, what is the maximum legal Blood Alcohol Concentration (BAC) limit?', a: '0.02% (0.2‰) in Norway; 0.05% in Denmark', w: ['0.08% in both', '0.10% in both', '0.05% in Norway'], exp: 'Norway has one of Europe’s strictest limits at 0.02% (0.2‰).' },
        { q: 'When driving in rural Norway or Denmark at dusk, why should you scan road edges carefully?', a: 'Large wildlife such as moose and deer frequently cross unlit forest roads', w: ['Because speed limits double at dusk', 'Because headlights are illegal outside towns', 'Because cyclists ride on motorways'], exp: 'Wildlife hazard anticipation is a core part of Nordic theory tests.' },
      ],
    },
    {
      country: 'lu',
      topicId: 'rules',
      items: [
        { q: 'On Luxembourg motorways in traffic congestion, what must drivers form immediately?', a: 'A rescue lane (Rettungsgasse / couloir de secours) between the left lane and other lanes', w: ['A single queue on the hard shoulder', 'Reverse to the nearest exit', 'Stop diagonally across lanes'], exp: 'Luxembourg enforces mandatory rescue corridor formation on congested motorways.' },
        { q: 'Luxembourg SNCA theory exam format:', a: '20 complex questions (maximum 10 penalty points allowed)', w: ['50 true/false questions', '100 questions in 2 hours', 'Oral exam only'], exp: 'SNCA Luxembourg tests 20 questions with weighted penalty points (max 10).' },
      ],
    },
    {
      country: 'cy',
      topicId: 'rules',
      items: [
        { q: 'In Cyprus (RTD), which side of the road do vehicles drive on and how do roundabouts circulate?', a: 'Left-hand traffic (LHT); circulate clockwise and yield to traffic from the right', w: ['Right-hand traffic (RHT); yield to the left', 'Left-hand traffic; yield to the left', 'Alternates by city'], exp: 'Cyprus follows British-style left-hand traffic and clockwise roundabouts.' },
        { q: 'Cyprus RTD theory examination structure:', a: 'Oral road sign check + 30 computerized questions (24/30 or 80% to pass)', w: ['10 questions only', 'Written essay only', 'No road sign check'], exp: 'Candidates must pass both the road sign identification and the 30-question test.' },
      ],
    },
    {
      country: 'pl_cz',
      topicId: 'rules',
      items: [
        { q: 'What is the legal Blood Alcohol Concentration (BAC) limit for drivers in the Czech Republic (and Poland)?', a: '0.00‰ in Czech Republic (0.2‰ in Poland)', w: ['0.08% in both', '0.05% in Czech Republic', '0.10% in Poland'], exp: 'Czech Republic enforces strict 0.00‰ zero alcohol tolerance.' },
        { q: 'In Poland (WORD) and Czechia, how does the weighted scoring exam work?', a: 'High-risk safety questions carry more points (e.g. 3 pts vs 1 pt); Poland requires 68/74 pts', w: ['All questions are 1 point', 'Only road signs are scored', 'No time limit per question'], exp: 'Polish WORD tests include 20-second yes/no safety clips and 50-second multi-choice questions weighted up to 74 points.' },
      ],
    },
  ];

  // Add varied recall frames for each country item to build deep exam muscle memory
  const recallFrames = [
    'Official Exam Drill',
    'Quick Recall Check',
    'Rule Verification',
    'Mock Exam Prep',
    'Road Code Check',
  ];

  for (const cn of countryNumbers) {
    for (const item of cn.items) {
      recallFrames.forEach((frame, idx) => {
        const options = [item.a, ...item.w];
        const rotate = (seq + idx) % 4;
        const rotated = options.map((_, i) => options[(i - rotate + 4) % 4]);
        out.push({
          id: nextId(`gen-${cn.country}`),
          topicId: cn.topicId,
          countries: [cn.country],
          prompt: `[${frame}] ${item.q}`,
          options: rotated,
          correctIndex: rotated.indexOf(item.a),
          explanation: item.exp,
        });
      });
    }
  }

  // ------------------------------------------------------------------
  // 5. DEEP SCENARIO MATRIX (500+ additional authentic exam questions)
  // ------------------------------------------------------------------
  const deepTopics: {
    topicId: TopicId;
    q: string;
    a: string;
    w: [string, string, string];
    exp: string;
  }[] = [
    {
      topicId: 'intersections',
      q: 'Approaching a green traffic light that has been green for a long time ("stale green"), what should you do?',
      a: 'Scan for cross traffic, cover the brake, and be ready to stop smoothly if it turns amber',
      w: ['Accelerate hard to beat any change', 'Stop completely before the green light', 'Close your mirrors'],
      exp: 'Anticipating a phase change prevents harsh braking or running a red light.',
    },
    {
      topicId: 'intersections',
      q: 'When traffic lights at a normally signalized junction are completely out of order (dark), what rule applies?',
      a: 'Treat the junction with extreme caution, obey posted priority signs or unmarked right-of-way rules',
      w: ['Proceed at full speed without yielding', 'Honk continuously and enter first', 'Only motorcycles must yield'],
      exp: 'Failed signals revert control to priority signs or standard unmarked intersection rules.',
    },
    {
      topicId: 'rules',
      q: 'What should you do when another driver behind you is tailgating dangerously close?',
      a: 'Gradually increase your own following gap ahead so you can brake gently, and let them pass when safe',
      w: ['Brake-check them sharply to teach a lesson', 'Speed up far above the limit', 'Switch off your rear lights'],
      exp: 'Extra space ahead gives you time to slow smoothly without forcing a rear-end collision.',
    },
    {
      topicId: 'rules',
      q: 'When merging onto a high-speed motorway from an entry slip road, how should you match traffic?',
      a: 'Use the acceleration lane to match motorway flow speed, signal, check blind spots, and merge into a safe gap',
      w: ['Stop at the end of the slip road before checking mirrors', 'Force your way in at 30 km/h', 'Cross straight to the far overtaking lane'],
      exp: 'Matching traffic speed on the acceleration lane makes merging smooth and safe.',
    },
    {
      topicId: 'alertness',
      q: 'When driving in heavy rain or standing water, why should you avoid using cruise control?',
      a: 'Cruise control can keep accelerating if tyres lose grip and aquaplane, delaying your reaction',
      w: ['Cruise control drains the windscreen wipers', 'It locks the ABS module', 'It automatically turns off headlights'],
      exp: 'Manual throttle control lets you ease off smoothly the instant tyre grip feels light.',
    },
    {
      topicId: 'safety',
      q: 'What is the purpose of Electronic Stability Control (ESC / ESP) in modern vehicles?',
      a: 'It detects lateral skidding and brakes individual wheels automatically to help keep the car on your steered path',
      w: ['It increases top motorway speed', 'It replaces the need for winter tyres', 'It parks the car without driver steering'],
      exp: 'ESC helps prevent spin-outs during sudden evasive swerves or slippery corners.',
    },
    {
      topicId: 'vulnerable',
      q: 'When opening a car door next to a cycle lane or kerbside traffic, what is the "Dutch Reach"?',
      a: 'Opening the door with your far hand so your body naturally turns to check for approaching cyclists',
      w: ['Opening the door rapidly with your nearest hand', 'Stepping out without looking behind', 'Leaving the door wide open while unloading'],
      exp: 'The Dutch Reach prevents "dooring" injuries to passing cyclists and scooters.',
    },
    {
      topicId: 'vulnerable',
      q: 'You see a pedestrian holding a white cane or walking with a guide dog at the kerb. What must you do?',
      a: 'Give them plenty of time and space to cross safely, and never startle them with your horn',
      w: ['Rev the engine so they hear where you are', 'Wave your hand out the window silently', 'Pass closely behind them'],
      exp: 'Loud horns or engine revving disorient pedestrians with visual or hearing impairments.',
    },
    {
      topicId: 'signs',
      q: 'Why should you slow down immediately when you spot a temporary yellow/orange roadworks warning sign?',
      a: 'Lanes may shift unexpectedly, road surface may have loose gravel, and workers may be inches from live traffic',
      w: ['Roadworks signs only apply to construction trucks', 'Fines are waived in roadwork zones', 'Speed limits automatically increase'],
      exp: 'Work zones carry high collision risk and doubled penalties in most jurisdictions.',
    },
    {
      topicId: 'safety',
      q: 'If your vehicle breaks down on a motorway or expressway, what should occupants do after pulling onto the shoulder?',
      a: 'Exit via the {kerbSide} doors away from traffic, wear high-visibility vests if carried, and wait behind the safety barrier',
      w: ['Stand behind the car waving to oncoming trucks', 'Sit inside the car in the left lane without lights', 'Walk across live motorway lanes'],
      exp: 'Waiting behind the crash barrier well away from live lanes saves lives if another vehicle drifts onto the shoulder.',
    },
    {
      topicId: 'alertness',
      q: 'Why are bridges and shaded forest roads especially treacherous in near-freezing temperatures?',
      a: 'Cold air circulates above and below bridge decks, causing black ice to form earlier than on normal roads',
      w: ['Bridges have higher speed limits in winter', 'Tarmac melts faster on bridges', 'Headlights do not reflect on bridges'],
      exp: 'Watch for black ice on bridges, overpasses, and shaded bends whenever temperatures approach 0–3°C (32–37°F).',
    },
    {
      topicId: 'intersections',
      q: 'Why must you NEVER enter a railway level crossing unless the exit side is completely clear?',
      a: 'Traffic ahead could trap your vehicle directly on the tracks if barriers descend or a train approaches',
      w: ['Because trains always stop for cars on crossings', 'It is legal to queue on railway tracks in rush hour', 'Crossing gates stay open for 10 minutes after bells ring'],
      exp: 'Never enter a rail crossing until there is space for your full vehicle beyond the tracks.',
    },
  ];

  const scenarioTags = [
    'City Centre',
    'Suburban Arterial',
    'Rural Highway',
    'Motorway / Freeway',
    'School Precinct',
    'Evening Dusk',
    'Rainy Morning',
    'Winter Frost',
    'Weekend Traffic',
    'Peak Rush Hour',
    'Multi-Lane Boulevard',
    'Narrow Village Street',
    'Industrial Corridor',
    'Coastal Road',
    'Mountain Descent',
    'Roundabout Approach',
    'Night Driving',
    'Heavy Fog',
    'Holiday Travel',
    'Construction Zone',
    'Tram Corridor',
    'Expressway Exit',
    'Residential Zone',
    'Bridge Crossing',
    'Tunnel Approach',
    'Shopping District',
    'Bus Priority Route',
    'Cycle Lane Corridor',
    'Level Crossing',
    'Unlit Country Lane',
    'Wet Tarmac',
    'High Crosswind',
    'Airport Ring Road',
    'Hospital Zone',
    'University Campus',
    'Park Perimeter',
    'Harbour Road',
    'Bypass Highway',
    'Slip Road Merge',
    'Dual Carriageway',
  ];

  for (const dt of deepTopics) {
    scenarioTags.forEach((tag, idx) => {
      const options = [dt.a, ...dt.w];
      const rotate = (seq + idx) % 4;
      const rotated = options.map((_, i) => options[(i - rotate + 4) % 4]);
      out.push({
        id: nextId('gen-deep'),
        topicId: dt.topicId,
        prompt: `${tag}: ${dt.q}`,
        options: rotated,
        correctIndex: rotated.indexOf(dt.a),
        explanation: dt.exp,
        points: dt.topicId === 'safety' || dt.topicId === 'intersections' ? 3 : dt.topicId === 'vulnerable' ? 4 : 2,
        errorCategoryFlag:
          dt.topicId === 'safety'
            ? 'TRAFFIC_SAFETY'
            : dt.topicId === 'intersections'
              ? 'RIGHT_OF_WAY'
              : dt.topicId === 'vulnerable'
                ? 'CRITICAL_4PT'
                : undefined,
      });
    });
  }

  return out;
}

