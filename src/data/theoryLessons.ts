import type { AppLanguage, CountryConfig, SignVisualId, TopicId } from '../types/app';
import { getUiStrings } from './i18n';
import { applyLanguagePack } from './languagePacks';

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
  quickCheck?: LessonQuickCheck;
  signId?: SignVisualId;
}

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
      readTimeMin: 4,
      cards: [
        {
          heading:
            lang === 'de'
              ? '1. Formen verraten die Bedeutung'
              : lang === 'fr'
                ? '1. La forme donne le sens'
                : lang === 'he'
                  ? '1. צורת התמרור קובעת את תפקידו'
                  : '1. Shapes Tell You the Rule Before You Read',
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
          heading:
            lang === 'de'
              ? '2. Vorfahrt & Kreisverkehr'
              : lang === 'fr'
                ? '2. Priorité et giratoires'
                : lang === 'he'
                  ? '2. תמרורי זכות קדימה'
                  : '2. Priority & Give Way Controls',
          body:
            lang === 'de'
              ? 'Das umgedrehte Dreieck bedeutet „Vorfahrt gewähren“. Die gelbe Raute kennzeichnet eine Vorfahrtstraße.'
              : lang === 'fr'
                ? 'Le triangle inversé impose de céder le passage. Le losange jaune indique une route prioritaire.'
                : 'At a Give Way / Yield sign, slow down early and be ready to stop for traffic on the major road. A yellow diamond Priority Road sign grants right-of-way across upcoming junctions.',
          memoryTrick: 'Think "Fried Egg" (yellow diamond with white border) = You are the Priority Road!',
          signId: 'give-way',
        },
        {
          heading:
            lang === 'de'
              ? '3. Geschwindigkeits- & Überholverbote'
              : lang === 'fr'
                ? '3. Limitations et interdictions'
                : lang === 'he'
                  ? '3. תמרורי איסור והגבלה'
                  : '3. Speed & Overtaking Restrictions',
          body: `Never exceed the posted ${unit} limit under ideal conditions—and slow further in rain, fog, or heavy traffic. No-overtaking zones remain active until an end-of-restriction sign or junction.`,
          memoryTrick: 'Red circle = "NO!" (prohibition). Blue circle = "DO!" (mandatory direction or minimum speed).',
          quickCheck: {
            q: 'A blue circular sign with a white arrow pointing right means:',
            options: ['Optional right turn', 'Mandatory: you MUST turn/keep right', 'No right turn'],
            answerIndex: 1,
          },
          signId: 'speed-limit',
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
      readTimeMin: 5,
      cards: [
        {
          heading:
            lang === 'de'
              ? '1. Standard-Tempolimits'
              : lang === 'fr'
                ? '1. Limitations générales'
                : lang === 'he'
                  ? '1. מהירויות מרביות מותרות'
                  : '1. Core Speed Limits',
          body: `Urban / built-up roads default to ${urbanLimit}. Expressways and motorways allow up to ${motorwayLimit}. Always obey lower temporary or school-zone limits.`,
          keyFact: `Urban: ${urbanLimit} • Motorway: ${motorwayLimit}`,
          memoryTrick: 'Streetlights close together = Urban limit! If there is no sign, look up for streetlights.',
        },
        {
          heading:
            lang === 'de'
              ? '2. Rechtsfahrgebot & Rettungsgasse'
              : lang === 'fr'
                ? '2. Couloir de secours & dépassement'
                : lang === 'he'
                  ? '2. נסיעה בימין ועקיפה בטוחה'
                  : '2. Lane Discipline & Overtaking',
          body:
            lang === 'de'
              ? 'Auf Autobahnen gilt das Rechtsfahrgebot. Bei Stau muss sofort eine Rettungsgasse zwischen dem äußersten linken und den übrigen Fahrstreifen gebildet werden.'
              : `Keep to the ${isLeft ? 'left' : 'right'} lane unless overtaking. Before overtaking, verify clear sightlines, check mirrors + blind spot, and never pass near hills, bends, or crosswalks.`,
          keyFact: isLeft ? 'Keep Left • Overtake Right' : 'Keep Right • Overtake Left',
          memoryTrick: 'MSM routine: Mirror → Signal → Manoeuvre. Never let a blind spot surprise you.',
          quickCheck: {
            q: 'When stuck in motorway traffic in Germany/Austria, where do you form the Rettungsgasse?',
            options: ['On the hard shoulder only', 'Between the far-left lane and the lanes to its right', 'In the rightmost lane'],
            answerIndex: 1,
          },
        },
        {
          heading:
            lang === 'de'
              ? '3. Einsatzfahrzeuge & Parkregeln'
              : lang === 'fr'
                ? '3. Véhicules d’urgence & stationnement'
                : lang === 'he'
                  ? '3. רכב ביטחון ועצירה מול חנייה'
                  : '3. Emergency Vehicles & Parking',
          body:
            country.code === 'us'
              ? 'On undivided roads, BOTH directions must stop for a school bus with flashing red lights. Park at least 15 ft from hydrants, 20 ft from crosswalks, and 30 ft from stop signs.'
              : 'When emergency sirens approach, check mirrors, signal, and pull safely toward the kerb without blocking junctions or pedestrian crossings.',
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
      readTimeMin: 4,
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
          memoryTrick: 'Yellow Box rule: "Don\'t enter the box unless your exit is clear—or you\'re turning right and waiting for oncoming traffic."',
        },
        {
          heading: '2. Roundabouts',
          body: `Yield to vehicles already circulating inside the roundabout approaching from your ${isLeft ? 'right' : 'left'}. Signal clearly as you pass the exit before the one you intend to take.`,
          memoryTrick: '12 o\'clock rule: Taking the 1st exit = signal early. Straight ahead = no entry signal, signal AFTER passing the previous exit!',
          quickCheck: {
            q: 'Who has priority at a standard roundabout?',
            options: ['Traffic already circulating inside', 'Traffic entering from the side road', 'The fastest vehicle'],
            answerIndex: 0,
          },
          signId: 'roundabout-mandatory',
        },
        {
          heading: '3. Trams & Protected Turns',
          body:
            country.code === 'au'
              ? 'In Melbourne tram corridors, signed Hook Turns require entering from the far-left lane into the waiting box and turning right when the cross-street light turns green.'
              : 'Keep front wheels pointed straight while waiting to turn across oncoming traffic so a rear-end impact will not push you into oncoming lanes.',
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
      readTimeMin: 4,
      cards: [
        {
          heading: '1. Following & Stopping Distances',
          body:
            country.code === 'uk'
              ? 'Overall Stopping Distance = Thinking + Braking. Memorize key benchmarks: 30 mph = 23m, 50 mph = 53m, 70 mph = 96m. Wet roads double it; ice multiplies it up to 10×.'
              : 'Keep at least a 2–3 second following gap in dry conditions. Because kinetic energy grows with speed squared, doubling your speed quadruples (4×) your braking distance.',
          keyFact: 'Double Speed = 4× Braking Distance • Ice = up to 10×',
          memoryTrick: 'UK Multiplier Trick: Thinking ft = Speed mph! Braking multiplier rises by +0.5 every 10 mph (20×2=40ft, 30×2.5=75ft, 50×3.5=175ft, 70×4.5=315ft). Gap rule: "Only a fool breaks the 2-second rule."',
          quickCheck: {
            q: 'If you double your speed from 30 to 60, what happens to your braking distance?',
            options: ['It doubles (2×)', 'It quadruples (4×)', 'It stays the same'],
            answerIndex: 1,
          },
        },
        {
          heading: '2. Aquaplaning & Dense Fog',
          body: 'If steering goes light in heavy rain (aquaplaning), ease gently off the accelerator and hold the wheel straight—never slam the brakes. In dense fog, use dipped/low beams and fog lights, never high beams.',
          memoryTrick: 'RAWS-G motorway cat\'s eyes: Red = left edge, Amber = central reservation, White = lane lines, Green = slip roads!',
          signId: 'slippery-road',
        },
        {
          heading: '3. Blind Spots & Fatigue',
          body: 'Always perform a quick shoulder check before changing lanes or moving off. Hands-free calls still cause cognitive distraction; the only cure for drowsiness is stopping for rest.',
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
      readTimeMin: 4,
      cards: [
        {
          heading: '1. ABS & Tyre Health',
          body: 'With ABS, press the brake pedal firmly and continuously while steering around hazards—do not pump it. Legal minimum tyre tread depth is 1.6 mm (2/32"), and under-inflated tyres risk blowouts.',
          keyFact: 'Min Tyre Tread: 1.6 mm • ABS: Press & Hold',
          memoryTrick: 'Tread depth = 1.6 mm across the central ¾ of the tyre. With ABS, think "Stomp, Stay, Steer!"',
          quickCheck: {
            q: 'When ABS activates on a slippery road, what should you do?',
            options: ['Pump the brake pedal rapidly', 'Keep firm continuous pressure and steer', 'Pull the handbrake'],
            answerIndex: 1,
          },
        },
        {
          heading: '2. Steep Hills & Blowouts',
          body: 'Use a lower gear on steep descents for engine braking so foot brakes do not overheat. If a tyre bursts at speed, grip the wheel firmly, ease off the gas, and brake gently once slowed.',
          signId: 'steep-hill',
        },
        {
          heading: '3. Alcohol & Red Dashboard Warnings',
          body: 'Alcohol impairs judgement and reaction time first. Novice/L/P drivers face 0.00%–0.02% limits in AU, DE, FR, and US under-21 laws. Red oil or brake lights require pulling over immediately.',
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
      readTimeMin: 3,
      cards: [
        {
          heading: '1. Pedestrian Crossings & School Zones',
          body: 'Never overtake any vehicle stopped at or approaching a pedestrian crossing. Slow down in school zones and watch between parked cars for children.',
          signId: 'pedestrian-crossing',
          keyFact: 'Never overtake at a crosswalk',
        },
        {
          heading: '2. Cyclists & The Dutch Reach',
          body: 'Leave at least 1.5 metres (5 ft) clearance when passing cyclists. When exiting a parked car, open the door with your far hand (Dutch Reach) so you naturally check behind for cyclists.',
          memoryTrick: 'Dutch Reach = Far-hand opens the door → your torso turns automatically → you spot approaching bikes before "dooring" anyone!',
          quickCheck: {
            q: 'Why do driving instructors teach the "Dutch Reach" when exiting a parked car?',
            options: ['To lock the car faster', 'It forces your body to turn and spot cyclists behind you', 'To save door hinges'],
            answerIndex: 1,
          },
          signId: 'cyclists',
        },
        {
          heading: '3. Blind Pedestrians & Motorcycles',
          body: 'Never honk or rev your engine near a pedestrian with a white cane or guide dog. Look twice for motorcycles at junctions—their slim silhouette hides easily behind A-pillars.',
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
