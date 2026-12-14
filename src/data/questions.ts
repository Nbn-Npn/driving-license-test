import type { AppLanguage, CountryConfig, Question, TopicId } from '../types/app';
import { buildExpandedQuestionBank } from './generatedQuestions';
import { applyLanguagePack } from './languagePacks';

export const CORE_QUESTIONS: Question[] = [
  // ========================
  // 1. ROAD & TRAFFIC SIGNS (signs)
  // ========================
  {
    id: 'q-sign-stop',
    topicId: 'signs',
    signId: 'stop',
    prompt: 'What does an octagonal red STOP sign require you to do?',
    promptHe: 'מה מחייב תמרור "עצור" מתומן אדום?',
    options: [
      'Slow down and roll through if the junction looks clear',
      'Come to a complete stop behind the line and yield to cross traffic',
      'Stop only if another vehicle is already inside the junction',
      'Sound your horn before entering the intersection',
    ],
    optionsHe: [
      'להאט ולהמשיך בנסיעה אם הצומת נראה פנוי',
      'לעצור עצירה מוחלטת לפני קו העצירה ולתת זכות קדימה לתנועה החוצה',
      'לעצור רק אם יש רכב נוסף בתוך הצומת',
      'לצפור לפני הכניסה לצומת',
    ],
    correctIndex: 1,
    explanation:
      'A STOP sign is a mandatory priority control. Your wheels must come to a complete standstill at the stop line (or before entering the intersection if no line is painted), and you must give way before proceeding.',
    explanationHe:
      'תמרור עצור מחייב עצירה מוחלטת של הרכב לפני קו העצירה (או לפני הכניסה לצומת אם אין קו) ומתן זכות קדימה לכל תנועה בדרך החוצה.',
    lawReference: 'Vienna Convention B2a / MUTCD R1-1',
  },
  {
    id: 'q-sign-giveway',
    topicId: 'signs',
    signId: 'give-way',
    prompt: 'Why is the Give Way / Yield sign shaped as a downward-pointing triangle?',
    promptHe: 'מדוע לתמרור "תן זכות קדימה" יש צורה ייחודית של משולש הפוך?',
    options: [
      'To indicate a steep downhill gradient ahead',
      'So drivers can recognize it instantly from behind or in snow',
      'Because it only applies to heavy commercial vehicles',
      'To warn of a temporary construction detour',
    ],
    optionsHe: [
      'כדי לציין ירידה תלולה בהמשך הדרך',
      'כדי שנהגים יזהו אותו מיד גם מאחור או כשהוא מכוסה שלג',
      'מפני שהוא חל על רכב כבד בלבד',
      'כדי להתריע על עבודות זמניות בכביש',
    ],
    correctIndex: 1,
    explanation:
      'Like the octagonal STOP sign, the inverted triangle is a unique silhouette reserved exclusively for Give Way / Yield so approaching drivers on all legs can identify priority even if the sign face is obscured.',
    explanationHe:
      'בדומה לתמרור עצור המתומן, צורת המשולש ההפוך שמורה אך ורק לתמרור מתן זכות קדימה, כדי לאפשר זיהוי מיידי גם מן העורף או בתנאי מזג אוויר קשים.',
  },
  {
    id: 'q-sign-no-entry',
    topicId: 'signs',
    signId: 'no-entry',
    prompt: 'You see this sign at the start of a street. What does it mean?',
    promptHe: 'אתה מבחין בתמרור זה בכניסה לרחוב. מה משמעותו?',
    options: [
      'No entry for vehicular traffic from this direction',
      'No parking or waiting during daytime hours',
      'Dead-end street ahead — turn around later',
      'Entry permitted for motorcycles and taxis only',
    ],
    optionsHe: [
      'אין כניסה לכל רכב מכיוון זה',
      'אסורה החניה בשעות היום בלבד',
      'רחוב ללא מוצא לפניך',
      'הכניסה מותרת לאופנועים ולמוניות בלבד',
    ],
    correctIndex: 0,
    explanation:
      'A No Entry sign strictly prohibits all vehicles from entering from that direction, typically protecting the exit end of a one-way street.',
    explanationHe:
      'תמרור אין כניסה אוסר על כניסת כל רכב מכיוון זה, ובדרך כלל מוצב בקצהו של רחוב חד-סטרי.',
  },
  {
    id: 'q-sign-slippery',
    topicId: 'signs',
    signId: 'slippery-road',
    prompt: 'When approaching this warning sign, what should your immediate response be?',
    promptHe: 'בהתקרבות לתמרור אזהרה זה, כיצד עליך לפעול?',
    options: [
      'Apply firm braking to test the road surface grip',
      'Ease off the accelerator, increase following distance, and avoid sudden steering',
      'Switch on hazard warning lights while driving at normal speed',
      'Shift to a higher gear to reduce engine torque completely',
    ],
    optionsHe: [
      'לבלום בחוזקה כדי לבדוק את אחיזת הצמיגים',
      'להרפות מדוושת ההאצה, להגדיל מרחק שמירה ולהימנע מתנועות הגה חדות',
      'להפעיל אורות מצוקה ולהמשיך במהירות הרגילה',
      'להעביר להילוך הגבוה ביותר מיידית',
    ],
    correctIndex: 1,
    explanation:
      'The slippery road warning alerts you to reduced friction ahead (wet tarmac, oil, mud, or frost). Smooth inputs and extra following distance prevent skids.',
    explanationHe:
      'התמרור מתריע על סכנת החלקה. האטה הדרגתית, הגדלת מרחק והימנעות מהיגוי או בלימה חדה מונעים איבוד שליטה.',
  },
  {
    id: 'q-sign-no-overtaking',
    topicId: 'signs',
    signId: 'no-overtaking',
    prompt: 'What restriction does this regulatory sign enforce?',
    promptHe: 'איזו הגבלה מטיל תמרור זה?',
    options: [
      'Minimum speed limit for the left lane',
      'Overtaking motor vehicles is prohibited',
      'Two-way traffic has ended',
      'Heavy trucks must use the hard shoulder',
    ],
    optionsHe: [
      'מהירות מינימלית בנתיב השמאלי',
      'אסורה עקיפת רכב מנועי',
      'סיום קטע דרך דו-סטרי',
      'משאיות חייבות לנסוע בשוליים',
    ],
    correctIndex: 1,
    explanation:
      'This sign prohibits overtaking motor vehicles on the marked stretch of road until an end-of-restriction sign or junction cancels it.',
    explanationHe:
      'התמרור אוסר על עקיפת רכב מנועי בקטע הדרך המסומן עד לתמרור סיום האיסור או הצומת הקרוב.',
  },
  {
    id: 'q-sign-rail',
    topicId: 'signs',
    signId: 'rail-crossing',
    prompt: 'When approaching a railway level crossing with no barriers, when may you cross?',
    promptHe: 'בהתקרבות למפגש מסילת ברזל ללא מחסום, מתי מותר לחצות?',
    options: [
      'As soon as you have slowed to {citySpeed}',
      'Only after looking and listening both ways and ensuring the exit side is clear',
      'Whenever the vehicle ahead of you has already crossed',
      'At any time during daylight hours if no whistle is heard',
    ],
    optionsHe: [
      'מיד לאחר האטה למהירות עירונית',
      'רק לאחר שהבטת והקשבת לשני הכיוונים ווידאת שהיציאה פנויה לחלוטין',
      'בכל פעם שהרכב שלפניך כבר עבר',
      'בכל שעות היום אם לא נשמעה צפירת רכבת',
    ],
    correctIndex: 1,
    explanation:
      'Never rely on another driver or sound alone. Always confirm tracks are clear in both directions and never enter if traffic could trap you on the rails.',
    explanationHe:
      'אין להסתמך על הרכב שלפניך או על שמיעה בלבד. ודא ראייה פנויה לשני הצדדים ואל תיכנס למסילה אם אין מקום פנוי מעברה השני.',
  },
  {
    id: 'q-sign-keep-side',
    topicId: 'signs',
    signId: 'keep-left-right',
    prompt: 'What does a blue circular sign (or keep-side regulatory sign) with a downward angled arrow instruct you to do?',
    promptHe: 'מה מורה תמרור חובה עגול כחול עם חץ המופנה מטה באלכסון?',
    options: [
      'Pass on the side of the traffic island or obstruction shown by the arrow',
      'Mandatory turn at the next intersection',
      'Merge onto an exit slip road immediately',
      'Parking permitted alongside the island',
    ],
    optionsHe: [
      'לעבור מצדו של אי התנועה או המכשול לפי כיוון החץ',
      'חובת פנייה בצומת הקרוב',
      'חובת יציאה מידית לירידה מהכביש המהיר',
      'החניה מותרת בצד אי התנועה',
    ],
    correctIndex: 0,
    explanation:
      'Downward-angled arrow signs on islands or bollards indicate the mandatory side on which traffic must pass the obstruction.',
    explanationHe:
      'חץ המופנה מטה באלכסון מורה לנהגים לעבור מימין או משמאל לאי התנועה או המכשול.',
  },
  {
    id: 'q-sign-school',
    topicId: 'signs',
    signId: 'school-zone',
    prompt: 'You enter a zone marked by this School / Children sign during school hours. What is most critical?',
    promptHe: 'נכנסת לאזור המסומן בתמרור ילדים / בית ספר בשעות הלימודים. מהו הדגש המרכזי?',
    options: [
      'Maintain the standard rural speed limit to clear the zone quickly',
      'Reduce speed, scan parked vehicles for sudden movement, and expect sudden stops',
      'Use main-beam headlights to alert pedestrians',
      'Overtake slower traffic before reaching the crossing guard',
    ],
    optionsHe: [
      'לשמור על המהירות המרבית כדי לפנות את האזור במהירות',
      'להאט, לסרוק בין כלי רכב חונים ולהיערך לעצירה פתאומית',
      'להפעיל אורות גבוהים כדי להזהיר הולכי רגל',
      'לעקוף רכבים איטיים לפני שומר החצייה',
    ],
    correctIndex: 1,
    explanation:
      'Children judge vehicle speed and distance poorly and may dart between parked cars without warning. Slow down and cover the brake.',
    explanationHe:
      'ילדים מתקשים להעריך מרחק ומהירות של רכב מתקרב ועלולים להתפרץ לכביש מבין מכוניות חונות.',
  },

  // ========================
  // 2. RULES OF THE ROAD (rules)
  // ========================
  {
    id: 'q-rules-uk-motorway',
    topicId: 'rules',
    countries: ['uk'],
    prompt: 'On a UK smart motorway, what does a flashing red "X" above your lane mean?',
    options: [
      'Reduce speed to 50 mph and merge when convenient',
      'The lane is closed — you must not drive in that lane',
      'Hard shoulder is open for overtaking only',
      'Roadworks ahead in 2 miles',
    ],
    correctIndex: 1,
    explanation:
      'Under UK Highway Code Rule 258, a red X on an overhead gantry means the lane is strictly closed (for a breakdown, incident, or worker). Driving past a red X is an offence.',
    lawReference: 'UK Highway Code Rule 258',
  },
  {
    id: 'q-rules-uk-speed',
    topicId: 'rules',
    countries: ['uk'],
    prompt: 'Unless signs indicate otherwise, what is the national speed limit for a car on a UK street with street lights?',
    options: ['20 mph', '30 mph', '40 mph', '50 mph'],
    correctIndex: 1,
    explanation:
      'Street lights spaced no more than 200 yards apart indicate a restricted road with a default 30 mph limit for cars (unless 20 mph or other signs are posted).',
    lawReference: 'UK Highway Code Rule 124',
  },
  {
    id: 'q-rules-us-schoolbus',
    topicId: 'rules',
    countries: ['us'],
    scenarioId: 'school-bus',
    prompt: 'On a two-lane undivided road in the US, a school bus stops ahead with flashing red lights and its STOP arm extended. What must you do?',
    options: [
      'Slow to 15 mph and pass carefully if no children are visible',
      'Stop regardless of your direction of travel until the red lights stop flashing',
      'Only stop if you are directly behind the bus',
      'Honk gently and pass on the left',
    ],
    correctIndex: 1,
    explanation:
      'On an undivided road without a physical median barrier, traffic in BOTH directions must stop and remain stopped until the school bus retracts its stop arm and turns off flashing red lights.',
    lawReference: 'US State DMV Uniform Vehicle Code',
  },
  {
    id: 'q-rules-us-rightturn-red',
    topicId: 'rules',
    countries: ['us'],
    prompt: 'When may you turn right on a steady red traffic light at most US intersections?',
    options: [
      'At any speed if the lane looks open',
      'After coming to a complete stop, yielding to pedestrians and cross traffic, unless a "No Turn on Red" sign is posted',
      'Only when a green arrow is illuminated',
      'Never — right turn on red is illegal in all US states',
    ],
    correctIndex: 1,
    explanation:
      'Unless prohibited by a "NO TURN ON RED" sign (or NYC citywide rules unless signed), you may turn right on red ONLY after coming to a full stop and yielding to all pedestrians and cross traffic.',
  },
  {
    id: 'q-rules-au-pplate',
    topicId: 'rules',
    countries: ['au'],
    prompt: 'In Australia, what blood alcohol concentration (BAC) limit applies to Learner (L) and Provisional (P1/P2) drivers?',
    options: ['0.05%', '0.02%', '0.00% (Zero alcohol)', '0.08%'],
    correctIndex: 2,
    explanation:
      'All Australian states and territories enforce a strict 0.00% zero-alcohol limit for Learner and Provisional licence holders.',
    lawReference: 'Australian Road Rules — Licensing',
  },
  {
    id: 'q-rules-au-schoolzone',
    topicId: 'rules',
    countries: ['au'],
    prompt: 'In New South Wales and most Australian states, what is the standard active school zone speed limit?',
    options: ['30 km/h', '40 km/h', '50 km/h', '60 km/h'],
    correctIndex: 1,
    explanation:
      'Active Australian school zones are almost universally 40 km/h during posted morning and afternoon school hours (and 25 km/h in South Australia when children are present).',
  },
  {
    id: 'q-rules-il-urban',
    topicId: 'rules',
    countries: ['il'],
    prompt: 'In Israel, what is the default maximum speed limit on an urban road (דרך עירונית) unless a sign states otherwise?',
    promptHe: 'בישראל, מהי המהירות המרבית המותרת בדרך עירונית כאשר אין תמרור המורה אחרת?',
    options: ['30 km/h (30 קמ״ש)', '50 km/h (50 קמ״ש)', '60 km/h (60 קמ״ש)', '70 km/h (70 קמ״ש)'],
    optionsHe: ['30 קמ״ש', '50 קמ״ש', '60 קמ״ש', '70 קמ״ש'],
    correctIndex: 1,
    explanation:
      'Under Israeli traffic regulations, the default urban speed limit for private cars is 50 km/h unless posted otherwise (e.g., 30 km/h in residential calming zones).',
    explanationHe:
      'על פי תקנות התעבורה בישראל, המהירות המרבית בדרך עירונית היא 50 קמ״ש אלא אם הוצב תמרור הקובע אחרת.',
    lawReference: 'תקנה 54 לתקנות התעבורה',
  },
  {
    id: 'q-rules-il-lights',
    topicId: 'rules',
    countries: ['il'],
    prompt: 'During which months in Israel must private vehicles keep headlights switched on even during daylight on intercity roads?',
    promptHe: 'באילו חודשים חובה בישראל להדליק אורות דרך ברכב פרטי גם בשעות היום בדרך בינעירונית?',
    options: [
      'June 1 to September 30',
      'November 1 to March 31',
      'Only when rain is actively falling',
      'December 15 to February 15 only',
    ],
    optionsHe: [
      '1 ביוני עד 30 בספטמבר',
      '1 בנובמבר עד 31 במרץ',
      'רק בזמן שיורד גשם בפועל',
      '15 בדצמבר עד 15 בפברואר בלבד',
    ],
    correctIndex: 1,
    explanation:
      'Israeli winter headlight law requires dipped headlights on all intercity highways during daytime from November 1 through March 31.',
    explanationHe:
      'חובת הדלקת אורות ביום בדרך שאינה עירונית לרכב פרטי חלה בישראל מ-1 בנובמבר ועד 31 במרץ.',
    lawReference: 'תקנה 97(ד) לתקנות התעבורה',
  },
  {
    id: 'q-rules-eu-zipper',
    topicId: 'rules',
    countries: ['eu'],
    prompt: 'When two lanes merge into one on an EU highway (e.g., Germany StVO / France), how does the "zipper merge" (Reißverschlussverfahren) work?',
    options: [
      'Vehicles in the ending lane must stop 200m early and wait',
      'Drivers continue to the merge point and alternate taking turns one by one',
      'The continuing lane always accelerates to block merging traffic',
      'Heavy trucks have absolute priority to cut across early',
    ],
    correctIndex: 1,
    explanation:
      'European road codes mandate the zipper merge right at the lane closure point: vehicles use both lanes up to the bottleneck and merge alternately.',
  },
  {
    id: 'q-rules-universal-emergency',
    topicId: 'rules',
    prompt: 'An emergency vehicle approaches from behind with flashing lights and sirens. What should you do?',
    promptHe: 'רכב ביטחון מתקרב מאחור עם אורות מהבהבים וסירנה. כיצד עליך לפעול?',
    options: [
      'Speed up ahead of it so you stay out of its way',
      'Brake sharply in the middle of the lane immediately',
      'Check mirrors, signal, and pull safely toward the {kerbSide} edge when clear',
      'Drive onto a busy pedestrian crosswalk',
    ],
    optionsHe: [
      'להאיץ לפניו כדי להישאר מחוץ לטווח שלו',
      'לבלום בלימת חירום באמצע הנתיב מיד',
      'להביט במראות, לאותת ולפנות בבטחה את הדרך לכיוון שפת הכביש',
      'לעלות על מעבר חצייה הומה אדם',
    ],
    correctIndex: 2,
    explanation:
      'Remain calm, check mirrors, signal clearly, and pull smoothly aside without endangering pedestrians or blocking intersections.',
    explanationHe:
      'יש לשמור על קור רוח, לבדוק מראות, לאותת ולפנות את הנתיב בבטחה לשול מבלי לסכן הולכי רגל.',
  },
  {
    id: 'q-rules-universal-overtake',
    topicId: 'rules',
    prompt: 'Before overtaking another vehicle on a two-way road, which check is essential?',
    promptHe: 'לפני עקיפת רכב אחר בכביש דו-סטרי, איזו בדיקה היא חיונית ביותר?',
    options: [
      'Confirm clear road ahead, check mirrors and blind spot, and verify no oncoming traffic',
      'Flash high beams continuously to force the lead car onto the shoulder',
      'Follow within 1 metre of the bumper ahead before pulling out',
      'Overtake near the crest of a hill for better momentum',
    ],
    optionsHe: [
      'וידוא ראות פנויה קדימה, בדיקת מראות ושטח מת ושאין תנועה נגדית',
      'הבהוב באורות גבוהים כדי להוריד את הרכב שלפניך לשוליים',
      'היצמדות למרחק מטר מהפגוש לפני היציאה לעקיפה',
      'עקיפה לקראת פסגת עלייה לניצול תנופה',
    ],
    correctIndex: 0,
    explanation:
      'Safe overtaking requires ample clear sight distance, mirror + shoulder blind-spot checks, and certainty that you can return to your lane cleanly.',
    explanationHe:
      'עקיפה בטוחה מחייבת שדה ראייה פנוי למרחק מספיק, בדיקת מראות ושטח מת ויכולת חזרה בטוחה לנתיב.',
  },

  // ========================
  // 3. CROSSROADS & JUNCTIONS (intersections)
  // ========================
  {
    id: 'q-int-uk-box',
    topicId: 'intersections',
    countries: ['uk'],
    scenarioId: 'box-junction',
    prompt: 'When may you enter a yellow criss-cross "box junction" in the UK?',
    options: [
      'Whenever the traffic light ahead is green, even if exit traffic is stationary',
      'Only when your exit is clear — or when waiting to turn right and stopped only by oncoming traffic',
      'Only during off-peak hours',
      'Whenever you are following a bus',
    ],
    correctIndex: 1,
    explanation:
      'UK Highway Code Rule 174 states you must NOT enter a box junction until your exit road or lane is clear, with one exception: turning right when stopped only by oncoming traffic.',
    lawReference: 'UK Highway Code Rule 174',
  },
  {
    id: 'q-int-us-4way',
    topicId: 'intersections',
    countries: ['us'],
    scenarioId: 'four-way-stop',
    prompt: 'Two vehicles arrive at a US 4-way stop at the exact same moment. Who has the right of way?',
    options: [
      'The vehicle on the left',
      'The vehicle on the right',
      'The larger vehicle',
      'Whoever flashes their headlights first',
    ],
    correctIndex: 1,
    explanation:
      'At an all-way stop, the first vehicle to arrive goes first. If two vehicles arrive simultaneously, the driver on the LEFT yields to the driver on the RIGHT.',
    lawReference: 'US Uniform Vehicle Code §11-401',
  },
  {
    id: 'q-int-au-hook',
    topicId: 'intersections',
    countries: ['au'],
    scenarioId: 'hook-turn',
    prompt: 'In Victoria (Melbourne), how must a driver perform a signed "Hook Turn" to turn right at a tram intersection?',
    options: [
      'Turn right directly from the centre tram lane on amber',
      'Pull into the far-left kerb lane, move forward to the marked waiting box, and complete the right turn when the cross-street light turns green',
      'Perform a U-turn before the intersection',
      'Wait behind the stop line until all trams have passed for the day',
    ],
    correctIndex: 1,
    explanation:
      'Hook turns keep central tram tracks clear. Indicate right, enter from the far-left lane into the intersection box, wait for the intersecting road signal to turn green, then complete the turn.',
    lawReference: 'Victoria Road Safety Road Rules 34',
  },
  {
    id: 'q-int-eu-priorite',
    topicId: 'intersections',
    countries: ['eu'],
    scenarioId: 'priorite-droite',
    prompt: 'At an unmarked European intersection with no stop or yield signs ("Priorité à droite" / "Rechts vor links"), who has priority?',
    options: [
      'Traffic on the wider road',
      'Traffic approaching from your right',
      'Traffic approaching from your left',
      'Traffic travelling straight ahead only',
    ],
    correctIndex: 1,
    explanation:
      'Across France, Germany, Belgium, and much of continental Europe, unmarked intersections follow "priority to the right" — you must yield to vehicles emerging from the right.',
  },
  {
    id: 'q-int-il-rightofway',
    topicId: 'intersections',
    countries: ['il'],
    scenarioId: 'priorite-droite',
    prompt: 'At an unmarked crossroads in Israel without traffic signs, who must you yield to?',
    promptHe: 'בצומת דרכים שאינו מתומרר בישראל, למי עליך לתת זכות קדימה?',
    options: [
      'To vehicles approaching from the left',
      'To vehicles approaching from the right (and to oncoming traffic when turning left)',
      'Only to public buses',
      'Nobody — proceed carefully at 30 km/h',
    ],
    optionsHe: [
      'לרכב המתקרב משמאל',
      'לרכב המתקרב מימין (ולרכב ממול בעת פנייה שמאלה)',
      'לאוטובוסים ציבוריים בלבד',
      'לאף אחד — המשך בנסיעה בזהירות',
    ],
    correctIndex: 1,
    explanation:
      'Under Israeli Traffic Regulation 64, at an unmarked intersection you must give way to any vehicle approaching from your right, and when turning left, give way to oncoming vehicles.',
    explanationHe:
      'לפי תקנה 64, בצומת ללא תמרורים יש לתת זכות קדימה לרכב הבא מימין, ובפנייה שמאלה גם לרכב הבא ממול.',
  },
  {
    id: 'q-int-roundabout-universal',
    topicId: 'intersections',
    scenarioId: 'roundabout-priority',
    prompt: 'When entering a roundabout, who normally has priority?',
    promptHe: 'בכניסה למעגל תנועה, למי נתונה זכות הקדימה בדרך כלל?',
    options: [
      'Vehicles already circulating inside the roundabout approaching from your {roundaboutYield}',
      'Vehicles entering the roundabout at higher speed',
      'Vehicles exiting onto a dual carriageway',
      'Heavy goods vehicles approaching from behind',
    ],
    optionsHe: [
      'לרכב שכבר נמצא בתוך מעגל התנועה ומתקרב מכיוון {roundaboutYieldHe}',
      'לרכב הנכנס למעגל במהירות גבוהה יותר',
      'לרכב היוצא מהמעגל לכביש מהיר',
      'למשאיות כבדות בלבד',
    ],
    correctIndex: 0,
    explanation:
      'Always yield to traffic already inside the roundabout approaching from your {roundaboutYield}, and signal clearly before exiting.',
    explanationHe:
      'יש לתת זכות קדימה לתנועה שכבר נעה בתוך מעגל התנועה, ולאותת ימינה לקראת היציאה מהמעגל.',
  },
  {
    id: 'q-int-unprotected-left',
    topicId: 'intersections',
    prompt: 'You intend to turn across oncoming traffic at a green signal (with no protected arrow). What should you do?',
    promptHe: 'ברצונך לפנות ולחצות נתיב תנועה נגדית באור ירוק רגיל (ללא חץ מוגן). כיצד תפעל?',
    options: [
      'Turn immediately before oncoming cars accelerate',
      'Keep your wheels straight while waiting and yield to oncoming vehicles and pedestrians',
      'Stop diagonally across the oncoming lane',
      'Sound your horn to claim right of way',
    ],
    optionsHe: [
      'לפנות מיד לפני שהרכבים ממול מאיצים',
      'להמתין עם גלגלים ישרים ולתת זכות קדימה לתנועה ממול ולהולכי רגל',
      'לעצור באלכסון בתוך הנתיב הנגדי',
      'לצפור כדי לדרוש זכות קדימה',
    ],
    correctIndex: 1,
    explanation:
      'Keeping front wheels pointed straight while waiting prevents your vehicle from being pushed into oncoming traffic if rear-ended.',
    explanationHe:
      'השארת הגלגלים ישרים בעת ההמתנה מונעת הדיפת הרכב לתנועה הנגדית במקרה של פגיעה מאחור.',
  },

  // ========================
  // 4. ALERTNESS & OBSERVATION (alertness)
  // ========================
  {
    id: 'q-alert-following',
    topicId: 'alertness',
    scenarioId: 'following-distance',
    prompt: 'In normal dry daylight conditions, what is the minimum safe following gap behind the vehicle ahead?',
    promptHe: 'בתנאי דרך יבשים ובאור יום, מהו מרווח הזמן המינימלי הבטוח לשמירת מרחק מהרכב שלפניך?',
    options: [
      '1-second gap',
      'At least a 2-second (or 3-second) gap',
      'Half a car length',
      '5 metres at all highway speeds',
    ],
    optionsHe: [
      'מרווח של שנייה אחת',
      'לפחות מרווח של 2 עד 3 שניות',
      'חצי אורך רכב',
      '5 מטרים בכל מהירות',
    ],
    correctIndex: 1,
    explanation:
      'The 2-second rule (3 seconds in many US/AU handbooks) adjusts automatically to your speed. Double it in rain and multiply further on ice or behind heavy trucks.',
    explanationHe:
      'כלל 2–3 השניות מתאים את מרחק הבלימה למהירות הנסיעה. בגשם או בתנאי ראות ירודים יש להכפיל מרווח זה.',
  },
  {
    id: 'q-alert-hydroplane',
    topicId: 'alertness',
    scenarioId: 'hydroplaning',
    prompt: 'Your steering suddenly feels very light in heavy rain — your tyres are aquaplaning (hydroplaning). What should you do?',
    promptHe: 'בגשם כבד ההגה מרגיש לפתע קל מאוד (ציפה / החלקה על מים). מה עליך לעשות?',
    options: [
      'Slam on the brakes firmly to bite into the tarmac',
      'Ease gently off the accelerator, hold the steering wheel steady, and let speed drop smoothly',
      'Turn the steering wheel sharply toward the kerb',
      'Accelerate briefly to push water out of the treads',
    ],
    optionsHe: [
      'לבלום בחוזקה כדי שהצמיגים יאחזו באספלט',
      'להרפות בעדינות מדוושת הגז, להחזיק את ההגה ישר ולהמתין לירידת המהירות',
      'לסובב את ההגה בחדות לכיוון השול',
      'להאיץ לרגע כדי לנקז מים מהחריצים',
    ],
    correctIndex: 1,
    explanation:
      'Braking or steering sharply during aquaplaning triggers an uncontrollable spin. Gently easing off the gas allows water to clear and tyre contact to return.',
    explanationHe:
      'בלימה או פנייה חדה בזמן ציפה יגרמו לסחרור. הרפיה מתונה מהגז ושמירת הגה ישר משיבות את האחיזה.',
  },
  {
    id: 'q-alert-blindspot',
    topicId: 'alertness',
    prompt: 'Before changing lanes or moving off from the kerb, why are mirrors alone NOT enough?',
    promptHe: 'לפני מעבר נתיב או יציאה מחניה, מדוע הסתכלות במראות בלבד אינה מספיקה?',
    options: [
      'Mirrors only function during daylight',
      'Every vehicle has blind spots beside the rear quarters that mirrors cannot show',
      'Mirrors reverse left and right directions',
      'Side mirrors are only for reversing',
    ],
    optionsHe: [
      'מראות יעילות באור יום בלבד',
      'לכל רכב קיימים שטחים מתים בצדדים שאותם המראות אינן מכסות',
      'מראות הופכות את כיוון ימין ושמאל',
      'מראות הצד מיועדות לנסיעה לאחור בלבד',
    ],
    correctIndex: 1,
    explanation:
      'A quick shoulder glance ("lifesaver check") verifies no motorcycle, cyclist, or car is riding alongside in your mirror blind spot.',
    explanationHe:
      'הפניית מבט מהירה מעבר לכתף בודקת את השטח המת שבו עלול להימצא אופנוע, רוכב אופניים או רכב.',
  },
  {
    id: 'q-alert-dazzle',
    topicId: 'alertness',
    prompt: 'An oncoming vehicle fails to dip its high-beam headlights at night and dazzles you. What should you do?',
    promptHe: 'רכב ממול מסנוור אותך בלילה באורות גבוהים. מה עליך לעשות?',
    options: [
      'Look directly at the oncoming headlights and flash continuously',
      'Look slightly toward the {kerbSide} edge of the road and slow down if visibility drops',
      'Switch off your own headlights briefly',
      'Steer toward the centre line to reclaim space',
    ],
    optionsHe: [
      'להביט ישירות בפנסי הרכב ממול ולהבהב ברצף',
      'להסיט מעט את המבט לשול הדרך ולהאט עד שהראות משתפרת',
      'לכבות את פנסי הרכב שלך לרגע',
      'לסטות למרכז הכביש',
    ],
    correctIndex: 1,
    explanation:
      'Fixing your gaze on bright beams temporarily blinds your night vision. Tracking the outer road edge line keeps your lane position steady while slowing safely.',
    explanationHe:
      'מבט ישיר לאור חזק פוגע בראיית הלילה. מיקוד מבט בקו השול ושמירת מהירות מתונה שומרים על הנתיב.',
  },
  {
    id: 'q-alert-fatigue',
    topicId: 'alertness',
    prompt: 'You feel drowsy and miss a road exit during a long highway journey. What is the only reliable remedy?',
    promptHe: 'חשת עייפות ופספסת יציאה בכביש מהיר במהלך נסיעה ארוכה. מהו הפתרון הבטוח היחיד?',
    options: [
      'Open the window and turn the radio up loud',
      'Pull into a safe service area or rest stop and take a break or nap',
      'Drive slightly faster to reach your destination sooner',
      'Drink cold water while keeping both hands off the wheel',
    ],
    optionsHe: [
      'לפתוח חלון ולהגביר את המוזיקה',
      'לעצור במפרץ מנוחה בטוח או תחנת שירות ולנוח',
      'להגביר מהירות כדי להגיע ליעד מוקדם יותר',
      'לשתות מים קרים תוך כדי המשך נהיגה מהירה',
    ],
    correctIndex: 1,
    explanation:
      'Fresh air and loud music mask fatigue for only a couple of minutes. Stopping in a designated rest area for rest or a 15–20 minute power nap is the only safe fix.',
    explanationHe:
      'רוח מהחלון ומוזיקה אינן פותרות עייפות. עצירה יזומה במקום בטוח למנוחה היא הדרך היחידה למנוע הירדמות.',
  },
  {
    id: 'q-alert-fog',
    topicId: 'alertness',
    prompt: 'In dense fog with visibility under 100 {distanceUnit}, which lights should you use?',
    promptHe: 'בערפל כבד שבו הראות מוגבלת מאוד, באילו אורות יש להשתמש?',
    options: [
      'High-beam (main beam) headlights',
      'Dipped (low-beam) headlights and fog lights if fitted',
      'Parking sidelights only',
      'Hazard warning lights while driving at motorway speed',
    ],
    optionsHe: [
      'אורות גבוהים (אור דרך)',
      'אורות מעבר (נמוכים) ופנסי ערפל',
      'אורות חניה בלבד',
      'אורות מצוקה בלבד במהירות גבוהה',
    ],
    correctIndex: 1,
    explanation:
      'High beams reflect directly off fog droplets back into your eyes, creating a white wall. Always use dipped/low beams and fog lamps in thick fog.',
    explanationHe:
      'אורות גבוהים משתקפים בטיפות הערפל ומסנוורים את הנהג. יש להשתמש באורות מעבר ובפנסי ערפל.',
  },

  // ========================
  // 5. SAFETY & YOUR VEHICLE (safety)
  // ========================
  {
    id: 'q-safety-abs',
    topicId: 'safety',
    prompt: 'You have to make an emergency stop in a vehicle equipped with Anti-lock Braking System (ABS). What should you do?',
    promptHe: 'נדרשת בלימת חירום ברכב המצויד במערכת ABS למניעת נעילת גלגלים. כיצד תבלום?',
    options: [
      'Pump the brake pedal rapidly up and down',
      'Press the brake pedal firmly and continuously while keeping steering control',
      'Pull the handbrake firmly instead of using the foot brake',
      'Switch the engine off while braking',
    ],
    optionsHe: [
      'לפמפם את דוושת הבלם במהירות מעלה ומטה',
      'ללחוץ בחוזקה וברציפות על דוושת הבלם תוך שמירה על היגוי',
      'למשוך את בלם היד במקום הבלם הרגיל',
      'לכבות את המנוע בזמן הבלימה',
    ],
    correctIndex: 1,
    explanation:
      'ABS rapidly modulates brake pressure automatically (you will feel pulsing in the pedal) so wheels do not lock and you can still steer around obstacles.',
    explanationHe:
      'מערכת ה-ABS מונעת נעילת גלגלים אוטומטית (ותורגש רעידה בדוושה). לחיצה רצופה וחזקה מאפשרת בלימה מרבית תוך שמירה על יכולת היגוי.',
  },
  {
    id: 'q-safety-tyres',
    topicId: 'safety',
    prompt: 'Why is driving with significantly under-inflated tyres dangerous?',
    promptHe: 'מדוע נהיגה עם לחץ אוויר נמוך משמעותית בצמיגים מסוכנת?',
    options: [
      'It increases stopping distance, impairs cornering stability, and risks tyre overheating/blowout',
      'It only affects fuel economy with zero safety impact',
      'It permanently disables ABS sensors',
      'It makes the headlights point higher than normal',
    ],
    optionsHe: [
      'הדבר מאריך את מרחק העצירה, פוגע ביציבות ועלול לגרום להתחממות והתפוצצות צמיג',
      'הדבר משפיע רק על צריכת הדלק ללא השפעה בטיחותית',
      'הדבר מנתק את מערכת ה-ABS',
      'הדבר משנה את כיוון הפנסים',
    ],
    correctIndex: 0,
    explanation:
      'Under-inflated tyres flex excessively, generating heat that causes blowouts at highway speeds and degrading wet grip and braking performance.',
    explanationHe:
      'לחץ אוויר נמוך גורם להתחממות יתר של דפנות הצמיג, פוגע באחיזה ומגביר סיכון להתפוצצות צמיג במהירות גבוהה.',
  },
  {
    id: 'q-safety-seatbelt',
    topicId: 'safety',
    prompt: 'Why are rear passengers legally required to wear seatbelts in modern vehicles?',
    promptHe: 'מדוע נוסעים במושב האחורי חייבים בחגירת חגורת בטיחות?',
    options: [
      'Only to prevent fines during police checks',
      'In a collision, an unrestrained rear passenger is thrown forward with lethal force into front occupants',
      'Because rear airbags cannot deploy unless buckled',
      'To improve rear suspension balance',
    ],
    optionsHe: [
      'רק כדי להימנע מקנסות בבדיקת משטרה',
      'בתאונה, נוסע לא חגור מאחור מוטח קדימה בעוצמה קטלנית לעבר היושבים מלפנים',
      'משום שכריות האוויר האחוריות נפתחות רק עם חגורה',
      'כדי לשמור על איזון המתלים',
    ],
    correctIndex: 1,
    explanation:
      'Even at urban speeds, an unrestrained rear passenger carries huge kinetic energy forward into the front seats and windscreen.',
    explanationHe:
      'גם במהירות עירונית, נוסע לא חגור מאחור מוטח קדימה בעוצמה עצומה המסכנת את חייו ואת חיי היושבים מלפנים.',
  },
  {
    id: 'q-safety-blowout',
    topicId: 'safety',
    prompt: 'A front tyre suddenly bursts (blowout) while driving at highway speed. What is the safest response?',
    promptHe: 'צמיג קדמי התפוצץ לפתע במהלך נסיעה מהירה. מהי התגובה הבטוחה ביותר?',
    options: [
      'Brake hard immediately to stop in the shortest distance',
      'Grip the steering wheel firmly, ease off the accelerator, steer straight, and brake gently once slowed',
      'Turn sharply onto the shoulder at full speed',
      'Shift directly into reverse',
    ],
    optionsHe: [
      'לבלום בכל הכוח מיד',
      'לאחוז בהגה בחוזקה בשתי ידיים, להרפות מהגז, לשמור על נתיב ישר ולהאט בהדרגה לשול',
      'לחתוך בחדות לשוליים במהירות מלאה',
      'להעביר להילוך אחורי',
    ],
    correctIndex: 1,
    explanation:
      'Slamming the brakes during a blowout violently pulls the car toward the deflated side. Hold the wheel steady, let speed drop off naturally, and coast safely off the road.',
    explanationHe:
      'בלימה פתאומית בזמן התפוצצות צמיג תמשוך את הרכב בחוזקה הצדה. אחוז בהגה יציב, הרפה מהגז והאט במתינות.',
  },
  {
    id: 'q-safety-dash-red',
    topicId: 'safety',
    prompt: 'While driving, a RED oil pressure or brake system warning symbol illuminates on the instrument cluster. What must you do?',
    promptHe: 'בזמן נהיגה נדלקת נורת אזהרה אדומה של לחץ שמן או מערכת בלמים. כיצד עליך לפעול?',
    options: [
      'Continue driving until your next scheduled service',
      'Pull over safely as soon as possible and switch off the engine / check before continuing',
      'Ignore it unless the car makes a noise',
      'Top up windscreen washer fluid',
    ],
    optionsHe: [
      'להמשיך לנסוע עד לטיפול התקופתי הבא',
      'לעצור במקום בטוח בהקדם האפשרי ולכבות מנוע או לטפל בתקלה לפני המשך נסיעה',
      'להתעלם כל עוד לא נשמע רעש חריג',
      'להוסיף נוזל שמשות',
    ],
    correctIndex: 1,
    explanation:
      'Red dashboard warnings signal an immediate safety or catastrophic mechanical hazard. Stop safely at the first opportunity.',
    explanationHe:
      'נורה אדומה בלוח המחוונים מעידה על תקלה בטיחותית או מכנית חמורה המחייבת עצירה בטוחה בהקדם.',
  },

  // ========================
  // 6. VULNERABLE ROAD USERS (vulnerable)
  // ========================
  {
    id: 'q-vuln-cyclist',
    topicId: 'vulnerable',
    signId: 'cyclists',
    prompt: 'When overtaking a cyclist on a road with a speed limit up to 30 mph / 50 km/h, how much lateral clearance should you leave?',
    promptHe: 'בעקיפת רוכב אופניים בכביש עירוני, איזה מרחק צד בטיחותי יש לשמור?',
    options: [
      'At least 0.5 metres (20 inches)',
      'At least 1.5 metres (about 5 feet)',
      'As close as needed to stay inside your lane lines',
      '15 centimetres if the cyclist is near the kerb',
    ],
    optionsHe: [
      'לפחות חצי מטר',
      'לפחות 1.5 מטרים (או מעבר לנתיב סמוך במידת האפשר)',
      'צמוד ככל האפשר כל עוד נשארים בנתיב',
      '15 ס״מ אם הרוכב צמוד למדרכה',
    ],
    correctIndex: 1,
    explanation:
      'Cyclists may swerve unexpectedly to avoid potholes, drain grates, or opening car doors. Leave at least 1.5m (5 ft) clearance—and more at higher speeds.',
    explanationHe:
      'רוכבי אופניים עלולים לסטות בפתאומיות בגלל בורות או פתיחת דלתות. שמור מרווח של לפחות 1.5 מטר בעקיפה.',
  },
  {
    id: 'q-vuln-crosswalk-stopped',
    topicId: 'vulnerable',
    signId: 'pedestrian-crossing',
    prompt: 'A vehicle in the lane next to you has stopped at a pedestrian crossing. What must you do?',
    promptHe: 'רכב בנתיב הסמוך אליך עצר לפני מעבר חצייה. כיצד עליך לפעול?',
    options: [
      'Pass carefully at reduced speed',
      'Stop as well — never overtake a vehicle stopped at a pedestrian crossing',
      'Sound your horn to warn pedestrians before passing',
      'Flash your headlights and accelerate past',
    ],
    optionsHe: [
      'לעקוף בזהירות ובמהירות איטית',
      'לעצור גם כן — חל איסור מוחלט לעקוף רכב שעצר לפני מעבר חצייה',
      'לצפור כדי להזהיר את הולכי הרגל ולעבור',
      'להבהב באורות ולעבור במהירות',
    ],
    correctIndex: 1,
    explanation:
      'The stopped vehicle blocks your view of pedestrians already stepping into the crossing. Overtaking at a crosswalk is one of the deadliest traffic errors and strictly illegal.',
    explanationHe:
      'הרכב העצור מסתיר הולכי רגל שכבר חוצים. עקיפה לפני מעבר חצייה היא עבירה חמורה ומסוכנת ביותר.',
  },
  {
    id: 'q-vuln-dooring',
    topicId: 'vulnerable',
    prompt: 'What is the "Dutch Reach" technique when exiting a parked car?',
    promptHe: 'מהי שיטת הפתיחה הבטוחה ("אחיזה הולנדית") ביציאה מרכב חונה?',
    options: [
      'Opening the door quickly with the hand closest to the door',
      'Opening the door with your far hand, naturally turning your torso to check mirrors and oncoming cyclists',
      'Waiting with hazard lights on for 60 seconds before opening',
      'Always exiting from the passenger boot/trunk',
    ],
    optionsHe: [
      'פתיחת הדלת במהירות ביד הקרובה לדלת',
      'פתיחת הדלת ביד הרחוקה מהדלת, מה שמסובב את הגוף ומאפשר בדיקת רוכבי אופניים ותנועה מאחור',
      'המתנה של דקה עם אורות מצוקה',
      'יציאה מדלת תא המטען',
    ],
    correctIndex: 1,
    explanation:
      'Using your far hand rotates your shoulders toward the rear window, forcing a clear check for approaching cyclists or scooters before swinging the door open.',
    explanationHe:
      'שימוש ביד הרחוקה מסובב את פלג הגוף העליון לאחור ומכריח הצצה לאחור לפני פתיחת הדלת, וכך מונע פגיעה ברוכבים.',
  },
  {
    id: 'q-vuln-blind-pedestrian',
    topicId: 'vulnerable',
    prompt: 'You see a pedestrian waiting at the kerb holding a white cane or accompanied by a guide dog. What does this signify?',
    promptHe: 'אתה רואה הולך רגל הממתין בשפת המדרכה עם מקל נחייה לבן או כלב נחייה. מה משמעות הדבר?',
    options: [
      'They are crossing guard personnel',
      'The pedestrian has visual impairment; give extra time, space, and do not startle them with your horn',
      'They only cross at signalized intersections',
      'Rev your engine lightly so they can hear your location',
    ],
    optionsHe: [
      'מדובר במכוון תנועה',
      'מדובר בהולך רגל לקוי ראייה; המתן בסבלנות, פנה דרך ואל תצפור כדי לא להבהילו',
      'הם חוצים רק בצמתים מרומזרים',
      'יש ללחוץ על הגז בניוטרל כדי שישמעו אותך',
    ],
    correctIndex: 1,
    explanation:
      'Never honk or rev your engine near a blind or deaf-blind pedestrian, as sudden loud sounds disorient orientation cues. Stop calmly and wait.',
    explanationHe:
      'אסור לצפור או להרעיש ליד הולך רגל עיוור או לקוי ראייה, שכן רעש פתאומי מבלבל את ההתמצאות שלו.',
  },
  {
    id: 'q-vuln-motorcycle',
    topicId: 'vulnerable',
    prompt: 'Why are motorcycles more easily missed at junctions than cars?',
    promptHe: 'מדוע נהגים נוטים להחמיץ אופנועים בצמתים יותר מאשר מכוניות?',
    options: [
      'Because motorcycles are not allowed to use headlights in daytime',
      'Their narrow silhouette can hide behind vehicle A-pillars and makes speed harder to judge',
      'Because motorcycles always ride on pavements',
      'Because motorcycles have shorter braking distances than trucks only',
    ],
    optionsHe: [
      'מפני שאופנועים אינם מורשים להדליק פנסים ביום',
      'צלליתם הצרה עלולה להסתתר מאחורי קורות הרכב ומקשה על הערכת מהירותם',
      'מפני שאופנועים נוסעים על מדרכות',
      'מפני שמרחק הבלימה שלהם ארוך יותר',
    ],
    correctIndex: 1,
    explanation:
      'Always "look twice" for motorcycles before pulling out at junctions or changing lanes — their slim profile makes approach speed deceptive.',
    explanationHe:
      'הבט פעמיים לפני כניסה לצומת או מעבר נתיב — צללית צרה של דו-גלגלי מסתתרת בקלות ומטעה בהערכת מהירות.',
  },
  {
    id: 'q-sign-ped-crossing',
    topicId: 'signs',
    signId: 'pedestrian-crossing',
    prompt: 'What does this Pedestrian Crossing warning sign alert you to prepare for?',
    promptHe: 'למה מתריע תמרור אזהרה זה של מעבר חצייה?',
    options: [
      'A marked pedestrian crosswalk ahead — scan both edges and prepare to yield',
      'Pedestrians are prohibited from entering this roadway',
      'A shopping mall parking lot exit',
      'A school bus parking bay only',
    ],
    optionsHe: [
      'מעבר חצייה מסומן לפניך — סרוק את שני צדי הדרך והיה מוכן לעצירה',
      'הולכי רגל אסורים בכניסה לכביש זה',
      'יציאה מחניון קניון',
      'תחנת איסוף לתלמידים בלבד',
    ],
    correctIndex: 0,
    explanation:
      'Scan both sides of the road ahead of the crossing and smoothly reduce speed so you can stop cleanly without startling pedestrians.',
    explanationHe:
      'יש לסרוק את שתי המדרכות מראש ולהאט בהדרגה כדי לאפשר חצייה בטוחה.',
  },
  {
    id: 'q-sign-roundabout-ahead',
    topicId: 'signs',
    signId: 'roundabout',
    prompt: 'You spot this Roundabout warning sign ahead. Which action is safest?',
    promptHe: 'הבחנת בתמרור אזהרה זה של מעגל תנועה לפניך. מהי הפעולה הבטוחה ביותר?',
    options: [
      'Accelerate to enter before circulating traffic arrives',
      'Reduce speed early, check lane markings, and prepare to yield on entry',
      'Stop completely even when the roundabout is empty',
      'Switch on hazard lights while circling',
    ],
    optionsHe: [
      'להאיץ כדי להיכנס לפני הרכבים שבמעגל',
      'להאט מראש, לבחור נתיב מתאים ולהיערך למתן זכות קדימה בכניסה',
      'לעצור עצירה מוחלטת גם כשהמעגל ריק לחלוטין',
      'להדליק אורות מצוקה לאורך המעגל',
    ],
    correctIndex: 1,
    explanation:
      'Adjust speed before reaching the yield line, position in the lane matching your intended exit, and observe circulating traffic.',
    explanationHe:
      'יש להאט מבעוד מועד, להתמקם בנתיב הנכון לפי היציאה המתוכננת ולתת זכות קדימה לרכבים במעגל.',
  },
  {
    id: 'q-rules-alcoholdrive',
    topicId: 'safety',
    prompt: 'Even a small amount of alcohol below a legal limit can impair driving. Which ability declines FIRST?',
    promptHe: 'אפילו כמות קטנה של אלכוהול מתחת לסף החוקי פוגעת בנהיגה. איזו יכולת נפגעת ראשונה?',
    options: [
      'Physical leg strength on the clutch',
      'Judgement, risk assessment, and reaction time',
      'Ability to read road sign colours',
      'Hearing sirens at close range',
    ],
    optionsHe: [
      'כוח פיזי ברגליים ללחיצה על הדוושות',
      'שיקול הדעת, הערכת סיכונים וזמן התגובה',
      'היכולת לזהות צבעי תמרורים',
      'שמיעת סירנות מטווח קרוב',
    ],
    correctIndex: 1,
    explanation:
      'Alcohol impairs judgement and induces false confidence long before slurred speech or motor clumsiness appears. The safest BAC when driving is zero.',
    explanationHe:
      'אלכוהול פוגע בשיקול הדעת ויוצר תחושת ביטחון מופרזת עוד לפני שמופיעים סימנים פיזיים. הדרך הבטוחה היחידה היא אפס אלכוהול.',
  },

  // ========================
  // EXPANDED UK (DVSA) QUESTIONS
  // ========================
  {
    id: 'q-uk-stopping-30',
    topicId: 'alertness',
    countries: ['uk'],
    prompt: 'In dry weather, what is the typical overall stopping distance (thinking + braking) at 30 mph?',
    options: ['12 metres (40 feet)', '23 metres (75 feet)', '36 metres (118 feet)', '53 metres (175 feet)'],
    correctIndex: 1,
    explanation:
      'The Highway Code stopping distance at 30 mph is 23 metres (9m thinking distance + 14m braking distance) — about six car lengths.',
    lawReference: 'UK Highway Code Rule 126',
  },
  {
    id: 'q-uk-stopping-70-icy',
    topicId: 'alertness',
    countries: ['uk'],
    prompt: 'On icy or snowy roads in the UK, how much longer can your overall stopping distance be compared to dry roads?',
    options: ['Double (2 times)', 'Triple (3 times)', 'Five times', 'Up to 10 times longer'],
    correctIndex: 3,
    explanation:
      'Wet roads double stopping distances, while icy or snowy roads can increase stopping distances by up to 10 times. Leave huge gaps and drive smoothly.',
    lawReference: 'UK Highway Code Rule 231',
  },
  {
    id: 'q-uk-motorway-studs',
    topicId: 'signs',
    countries: ['uk'],
    prompt: 'On a UK motorway at night, what colour are the reflective road studs (cat’s eyes) between the carriageway and the hard shoulder?',
    options: ['White', 'Amber', 'Red', 'Green'],
    correctIndex: 2,
    explanation:
      'Red studs mark the left edge / hard shoulder; amber studs mark the central reservation; white studs separate lanes; green studs mark slip road exits and entries.',
    lawReference: 'UK Highway Code Rule 132',
  },
  {
    id: 'q-uk-towing-limit',
    topicId: 'rules',
    countries: ['uk'],
    prompt: 'What is the maximum speed limit for a car towing a caravan or trailer on a UK motorway?',
    options: ['50 mph', '60 mph', '65 mph', '70 mph'],
    correctIndex: 1,
    explanation:
      'Vehicles towing a trailer or caravan are limited to 60 mph on motorways and dual carriageways (50 mph on single carriageways) and may not use the right-hand lane of a 3+ lane motorway.',
    lawReference: 'UK Highway Code Rule 124',
  },
  {
    id: 'q-uk-emergency-refuge',
    topicId: 'rules',
    countries: ['uk'],
    prompt: 'You break down and pull into an Emergency Area on a UK smart motorway. What should you do before trying to rejoin traffic?',
    options: [
      'Flash your headlights and pull straight back into lane 1',
      'Use the emergency roadside telephone to contact National Highways first',
      'Reverse along the hard shoulder to the previous exit',
      'Wait until rush hour ends without calling anyone',
    ],
    correctIndex: 1,
    explanation:
      'Before leaving an Emergency Area on a smart motorway, you must use the free emergency telephone so control can temporarily close lane 1 with a red X for safe re-entry.',
    lawReference: 'UK Highway Code Rule 275',
  },

  // ========================
  // EXPANDED US (DMV) QUESTIONS
  // ========================
  {
    id: 'q-us-hill-parking',
    topicId: 'rules',
    countries: ['us'],
    prompt: 'You are parking your car facing UPHILL on a street WITH a curb in the US. Which way should you turn your front wheels?',
    options: [
      'Toward the curb (right)',
      'Away from the curb (left)',
      'Keep them straight ahead',
      'Turn them toward the curb only if using an automatic',
    ],
    correctIndex: 1,
    explanation:
      'Remember "Up, Up, and Away": when parking uphill WITH a curb, turn your front wheels AWAY from the curb so if brakes fail, the rear of the front tire catches the curb. In all other hill scenarios, turn toward the road edge.',
    lawReference: 'US State DMV Driver Handbook',
  },
  {
    id: 'q-us-hydrant-distance',
    topicId: 'rules',
    countries: ['us'],
    prompt: 'In most US states, what is the minimum distance you must park away from a fire hydrant?',
    options: ['5 feet', '10 feet', '15 feet', '25 feet'],
    correctIndex: 2,
    explanation:
      'Most US DMV codes prohibit parking within 15 feet of a fire hydrant (and within 20 feet of a crosswalk or 30 feet of a stop sign or traffic signal).',
  },
  {
    id: 'q-us-basic-speed',
    topicId: 'rules',
    countries: ['us'],
    prompt: 'What does the US "Basic Speed Law" state?',
    options: [
      'You may always drive at the posted limit regardless of weather',
      'You must never drive faster than is safe for current road, weather, and traffic conditions',
      'Minimum highway speed is always 45 mph',
      'Speed limits only apply during daylight hours',
    ],
    correctIndex: 1,
    explanation:
      'Under the Basic Speed Law, you can still be cited for driving too fast for conditions (such as heavy rain, fog, or icy roads) even if your speed is below the posted limit.',
  },
  {
    id: 'q-us-blind-intersection',
    topicId: 'intersections',
    countries: ['us'],
    prompt: 'In California and many US states, what is the speed limit when approaching an uncontrolled "blind intersection" where you cannot see 100 feet in either direction?',
    options: ['10 mph', '15 mph', '25 mph', '30 mph'],
    correctIndex: 1,
    explanation:
      'A blind intersection (visibility under 100 feet in the last 100 feet of approach) carries a prima facie 15 mph speed limit so you can stop for unseen cross traffic.',
  },

  // ========================
  // EXPANDED AUSTRALIA (DKT) QUESTIONS
  // ========================
  {
    id: 'q-au-double-speed',
    topicId: 'alertness',
    countries: ['au'],
    prompt: 'If you double your driving speed (for example, from 50 km/h to 100 km/h), how much does your braking distance increase?',
    options: ['2 times (doubles)', '3 times (triples)', '4 times (quadruples)', '6 times'],
    correctIndex: 2,
    explanation:
      'Kinetic energy increases with the square of speed (v²). Doubling your speed quadruples (4×) your braking distance.',
    lawReference: 'Australian DKT Road Safety',
  },
  {
    id: 'q-au-giveway-bus',
    topicId: 'intersections',
    countries: ['au'],
    prompt: 'In a 60 km/h (or lower) speed zone in Australia, a bus at a bus stop displays a "Give Way to Buses" sign and signals right to pull out. What must you do?',
    options: [
      'Speed up to pass before the bus enters the lane',
      'Give way and allow the bus to pull out into your lane',
      'Only give way if you are driving a heavy vehicle',
      'Sound your horn so the bus waits',
    ],
    correctIndex: 1,
    explanation:
      'Under Australian Road Rule 77, in speed zones of 70 km/h or less (60 km/h in most states), you must give way to a public bus displaying the Give Way sign when it signals to pull out from a kerbside stop.',
  },
  {
    id: 'q-au-dip-headlights',
    topicId: 'alertness',
    countries: ['au'],
    prompt: 'At night in Australia, within what distance of an oncoming vehicle (or a vehicle you are following) must you dip your high-beam headlights?',
    options: ['50 metres', '100 metres', '200 metres', '400 metres'],
    correctIndex: 2,
    explanation:
      'Australian Road Rule 218 requires drivers to dip high-beam headlights within 200 metres of an oncoming vehicle or when driving less than 200 metres behind another vehicle.',
  },

  // ========================
  // EXPANDED ISRAEL (TEORYA) QUESTIONS
  // ========================
  {
    id: 'q-il-stop-vs-park',
    topicId: 'rules',
    countries: ['il'],
    prompt: 'In Israeli traffic law, a public vehicle pausing briefly solely to let passengers board or alight is legally classified as:',
    promptHe: 'לפי תקנות התעבורה בישראל, רכב ציבורי העוצר לזמן קצר אך ורק להעלאת או הורדת נוסעים נחשב:',
    options: [
      'Parking (חנייה)',
      'Stopping (עצירה)',
      'Standing / Waiting (העמדה)',
      'Emergency breakdown',
    ],
    optionsHe: ['חנייה', 'עצירה', 'העמדה', 'תקלה מכנית'],
    correctIndex: 1,
    explanation:
      'Under Israeli regulations, halting briefly to drop off or pick up passengers without leaving the vehicle is legally "Stopping" (עצירה), distinct from "Parking" (חנייה).',
    explanationHe:
      'עצירה קצרה להעלאת או הורדת נוסעים בלבד מוגדרת כ"עצירה" ולא כ"חנייה" או "העמדה".',
  },
  {
    id: 'q-il-seatbelt-reverse',
    topicId: 'safety',
    countries: ['il'],
    prompt: 'When is a private car driver in Israel legally exempt from wearing a seatbelt while the vehicle is moving?',
    promptHe: 'מתי נהג ברכב פרטי בישראל פטור מחגירת חגורת בטיחות בזמן שהרכב בתנועה?',
    options: [
      'When driving under 20 km/h in a residential street',
      'Only while actively driving in reverse (נסיעה לאחור)',
      'When stuck in slow motorway congestion',
      'Never — not even in reverse',
    ],
    optionsHe: [
      'בנסיעה איטית מתחת ל-20 קמ״ש ברחוב מגורים',
      'רק בזמן נסיעה לאחור בפועל',
      'בפקק תנועה בכביש מהיר',
      'אף פעם — אין שום פטור',
    ],
    correctIndex: 1,
    explanation:
      'Israeli Traffic Regulation 83C exempts the driver from wearing a seatbelt only while actively reversing so they can turn their torso to look behind.',
    explanationHe:
      'תקנה 83ג פוטרת את הנהג מחובת חגירה רק בעת נהיגה לאחור, כדי לאפשר הפניית גוף ומבט לאחור.',
  },
  {
    id: 'q-il-expressway-limit',
    topicId: 'rules',
    countries: ['il'],
    prompt: 'Unless a traffic sign specifies otherwise, what is the maximum speed limit for a private car on an Israeli expressway (דרך מהירה)?',
    promptHe: 'אם אין תמרור המורה אחרת, מהי המהירות המרבית המותרת לרכב פרטי בדרך מהירה בישראל?',
    options: ['90 km/h (90 קמ״ש)', '100 km/h (100 קמ״ש)', '110 km/h (110 קמ״ש)', '130 km/h (130 קמ״ש)'],
    optionsHe: ['90 קמ״ש', '100 קמ״ש', '110 קמ״ש', '130 קמ״ש'],
    correctIndex: 2,
    explanation:
      'On an Israeli expressway (blue motorway sign), the default speed limit for private cars is 110 km/h unless posted higher (e.g., 120 km/h) or lower.',
    explanationHe:
      'בדרך מהירה בישראל המהירות המרבית המותרת לרכב פרטי היא 110 קמ״ש, אלא אם הוצב תמרור הקובע אחרת.',
  },

  // ========================
  // EXPANDED EU QUESTIONS
  // ========================
  {
    id: 'q-eu-tram-priority',
    topicId: 'intersections',
    countries: ['eu'],
    prompt: 'At an unmarked European urban intersection, a tram approaches from your LEFT while you approach from its right. Who normally has priority?',
    options: [
      'You have priority because you are on the right',
      'The tram has priority over road vehicles unless traffic signs or signals state otherwise',
      'Whichever vehicle is travelling faster',
      'Road vehicles always have priority over rail vehicles',
    ],
    correctIndex: 1,
    explanation:
      'Across EU road codes (Germany, France, Netherlands, etc.), trams generally have priority over road vehicles at unmarked junctions (except when exiting a depot or controlled by signals).',
  },
  {
    id: 'q-eu-central-median',
    topicId: 'intersections',
    countries: ['eu'],
    prompt: 'When crossing or turning across a dual carriageway with a central reservation NARROWER than the length of your car, how must you proceed?',
    options: [
      'Cross the first half and stop with your rear protruding into the lane',
      'Treat the dual carriageway as one single crossing and wait until BOTH carriageways are clear',
      'Sound your horn and wait diagonally',
      'Only cross when followed by a heavy truck',
    ],
    correctIndex: 1,
    explanation:
      'If the central median cannot shelter your entire vehicle without overhanging, you must wait until there is a safe gap across both carriageways in one go.',
  },
  {
    id: 'q-eu-kickdown',
    topicId: 'safety',
    countries: ['eu'],
    prompt: 'In an automatic-transmission car, what is the purpose of pressing the accelerator past the resistance point ("kick-down")?',
    options: [
      'To engage the parking brake automatically',
      'To force the gearbox to shift down for rapid acceleration (e.g., overtaking)',
      'To switch the engine into neutral coasting mode',
      'To reduce fuel consumption on downhill grades',
    ],
    correctIndex: 1,
    explanation:
      'Kick-down signals the automatic transmission to downshift immediately into a lower gear for maximum acceleration during a safe overtake.',
  },

  // ========================
  // EXPANDED UNIVERSAL QUESTIONS
  // ========================
  {
    id: 'q-safety-tyre-tread',
    topicId: 'safety',
    prompt: 'What is the minimum legal tyre tread depth across the central three-quarters of a car tyre in the UK, EU, Australia, and Israel (and widely recommended minimum in the US)?',
    promptHe: 'מהו עומק החריצים המינימלי הבטיחותי והחוקי בצמיגי רכב פרטי?',
    options: ['0.5 mm', '1.0 mm', '1.6 mm (2/32 inch)', '4.0 mm'],
    optionsHe: ['0.5 מ״מ', '1.0 מ״מ', '1.6 מ״מ', '4.0 מ״מ'],
    correctIndex: 2,
    explanation:
      '1.6 mm (2/32" in the US) is the legal minimum tread depth, though experts recommend replacing tyres at 3 mm for optimal wet-weather drainage.',
    explanationHe:
      '1.6 מ״מ הוא עומק החריצים המינימלי החוקי, ומומלץ להחליף צמיג כבר ב-3 מ״מ לאחיזה מיטבית בגשם.',
  },
  {
    id: 'q-alert-phone-handsfree',
    topicId: 'alertness',
    prompt: 'Why is even a hands-free phone conversation risky while driving?',
    promptHe: 'מדוע אפילו שיחת טלפון בדיבורית עלולה לסכן את הנהיגה?',
    options: [
      'Hands-free Bluetooth interferes with ABS sensors',
      'Cognitive distraction narrows visual scanning and slows hazard reaction time',
      'Because the speaker drains the car battery',
      'It is only risky on rural roads',
    ],
    optionsHe: [
      'דיבורית משבשת את חיישני ה-ABS',
      'העומס הקוגניטיבי מצמצם את סריקת השדה ומאט את זמן התגובה לסכנות',
      'הרמקול מרוקן את מצבר הרכב',
      'הדבר מסוכן בדרכים בין-עירוניות בלבד',
    ],
    correctIndex: 1,
    explanation:
      'Research shows hands-free calls cause "inattention blindness" — your eyes look at hazards without your brain processing them quickly.',
    explanationHe:
      'מחקרים מראים ששיחה בדיבורית גורמת ל"עיוורון קשב" — העין מביטה בכביש אך המוח מעבד סכנות באיטיות.',
  },
  {
    id: 'q-safety-downhill-gear',
    topicId: 'safety',
    prompt: 'When descending a long, steep mountain hill, how should you control your speed safely?',
    promptHe: 'בירידה ארוכה ותלולה, כיצד יש לשלוט במהירות הרכב בצורה הבטוחה ביותר?',
    options: [
      'Ride the foot brake continuously from top to bottom',
      'Select a lower gear to use engine braking and apply the foot brake intermittently',
      'Shift into neutral to save fuel',
      'Switch off cruise control and accelerate gently',
    ],
    optionsHe: [
      'ללחוץ ברציפות על דוושת הבלם לכל אורך הירידה',
      'לשלב להילוך נמוך לשימוש בבלימת מנוע ולבלום לסירוגין לפי הצורך',
      'לשלב לניוטרל כדי לחסוך בדלק',
      'להאיץ בעדינות כדי לעבור מהר יותר',
    ],
    correctIndex: 1,
    explanation:
      'Continuous braking overheats brake pads and fluid ("brake fade"), causing total brake loss. Engine braking in a lower gear keeps speed controlled safely.',
    explanationHe:
      'לחיצה רצופה על הבלמים גורמת להתחממות יתר ואובדן יכולת הבלימה. הילוך נמוך מנצל את בלימת המנוע ושומר על הבלמים.',
  },
  {
    id: 'q-sign-two-way',
    topicId: 'signs',
    signId: 'two-way-traffic',
    prompt: 'You pass this Two-Way Traffic warning sign after leaving a one-way street. What must you expect?',
    promptHe: 'עברת על פני תמרור אזהרה זה של דרך דו-סטרית. למה עליך להיערך?',
    options: [
      'Oncoming traffic will share the road ahead in the adjacent lane',
      'All vehicles must travel in one direction only',
      'A motorway toll plaza is 500 metres ahead',
      'Overtaking is mandatory on the right',
    ],
    optionsHe: [
      'תנועה נגדית תחלוק עמך את הדרך בנתיב הסמוך',
      'כל הרכבים נוסעים בכיוון אחד בלבד',
      'תחנת אגרה לפניך',
      'חובת עקיפה מימין',
    ],
    correctIndex: 0,
    explanation:
      'A one-way section is ending; position cleanly in your proper lane and watch for oncoming vehicles.',
    explanationHe:
      'קטע הדרך החד-סטרי מסתיים; התמקם היטב בנתיב שלך והיערך לתנועה נגדית.',
  },
  {
    id: 'q-sign-traffic-signals',
    topicId: 'signs',
    signId: 'traffic-signals',
    prompt: 'What does this Traffic Signals Ahead warning sign alert you to?',
    promptHe: 'למה מתריע תמרור אזהרה זה של רמזור לפניך?',
    options: [
      'Traffic lights control the junction ahead — often after a bend or crest — be ready to stop',
      'Traffic lights ahead are permanently out of service',
      'Emergency fire station exit only',
      'Street lighting ends ahead',
    ],
    optionsHe: [
      'צומת מרומזר לפניך — היה מוכן להאטה ולעצירה בהתאם לאור ברמזור',
      'הרמזורים בהמשך מושבתים',
      'יציאת רכבי כיבוי אש בלבד',
      'תאורת הרחוב מסתיימת',
    ],
    correctIndex: 0,
    explanation:
      'This warning is placed where signalized junctions may be unexpected or partially hidden by a bend, hill, or high-speed approach.',
    explanationHe:
      'התמרור מוצב לפני צמתים מרומזרים שאינם נראים מרחוק, כדי שתאט ותיערך לעצירה בזמן.',
  },

  // ========================
  // GERMAN / FRENCH / EU + ADDITIONAL SIGNS & SCENARIOS
  // ========================
  {
    id: 'q-eu-rettungsgasse',
    topicId: 'rules',
    countries: ['eu'],
    prompt: 'Traffic comes to a standstill on a three-lane German/European motorway. How must you form an emergency rescue lane (Rettungsgasse)?',
    promptDe: 'Auf einer dreispurigen Autobahn bildet sich ein Stau. Wie müssen Sie die Rettungsgasse bilden?',
    promptFr: 'Sur une autoroute à trois voies bloquée par un bouchon, comment former le couloir de secours ?',
    options: [
      'Left lane pulls left; middle and right lanes pull to the right',
      'Only the middle lane moves onto the hard shoulder',
      'All vehicles pull to the left edge',
      'Wait until you hear a siren before moving',
    ],
    optionsDe: [
      'Linker Fahrstreifen nach links, mittlerer und rechter Fahrstreifen nach rechts',
      'Nur der mittlere Fahrstreifen fährt auf den Seitenstreifen',
      'Alle Fahrzeuge fahren ganz nach links',
      'Erst ausweichen, wenn ein Martinshorn zu hören ist',
    ],
    optionsFr: [
      'La voie de gauche serre à gauche ; les voies du milieu et de droite serrent à droite',
      'Seule la voie du milieu se déporte sur la bande d’arrêt d’urgence',
      'Tous les véhicules se serrent à gauche',
      'Attendre d’entendre une sirène avant de bouger',
    ],
    correctIndex: 0,
    explanation:
      'Under German StVO §11 and EU rescue-lane laws, the rescue corridor MUST be formed immediately as traffic slows between the far-left lane and all other lanes.',
    explanationDe:
      'Nach § 11 StVO muss die Rettungsgasse schon bei Schrittgeschwindigkeit zwischen dem äußersten linken und allen übrigen Fahrstreifen gebildet werden.',
    explanationFr:
      'Le couloir de secours se forme dès le ralentissement entre la voie la plus à gauche et toutes les autres voies.',
  },
  {
    id: 'q-eu-autobahn-advice',
    topicId: 'rules',
    countries: ['eu'],
    prompt: 'On sections of the German Autobahn with no posted speed limit, what is the recommended advisory speed (Richtgeschwindigkeit) for cars?',
    promptDe: 'Welche Richtgeschwindigkeit gilt für Pkw auf Autobahnabschnitten ohne Tempolimit?',
    promptFr: 'Quelle est la vitesse conseillée sur les portions d’autoroute allemande sans limitation ?',
    options: ['100 km/h', '120 km/h', '130 km/h', '150 km/h'],
    optionsDe: ['100 km/h', '120 km/h', '130 km/h', '150 km/h'],
    optionsFr: ['100 km/h', '120 km/h', '130 km/h', '150 km/h'],
    correctIndex: 2,
    explanation:
      '130 km/h is the official Richtgeschwindigkeit. Exceeding it is not illegal where unlimited, but increases liability if an accident occurs.',
    explanationDe:
      '130 km/h ist die empfohlene Richtgeschwindigkeit. Bei höherer Geschwindigkeit droht im Unfallfall eine Mithaftung.',
    explanationFr:
      '130 km/h est la vitesse conseillée. La dépasser augmente la responsabilité civile en cas d’accident.',
  },
  {
    id: 'q-eu-france-rain',
    topicId: 'rules',
    countries: ['eu'],
    prompt: 'In France (Code de la Route), when rain falls on a motorway normally limited to 130 km/h, what is the mandatory reduced limit?',
    promptDe: 'Auf französischen Autobahnen gilt bei Regen statt 130 km/h welches Tempolimit?',
    promptFr: 'En France, par temps de pluie sur une autoroute normalement limitée à 130 km/h, quelle est la limite maximale ?',
    options: ['90 km/h', '100 km/h', '110 km/h', '120 km/h'],
    optionsDe: ['90 km/h', '100 km/h', '110 km/h', '120 km/h'],
    optionsFr: ['90 km/h', '100 km/h', '110 km/h', '120 km/h'],
    correctIndex: 2,
    explanation:
      'In France, motorway limits drop from 130 km/h to 110 km/h in rain/wet weather (and 100 km/h on 110 km/h dual carriageways).',
    explanationDe:
      'Bei Regen sinkt das Tempolimit auf französischen Autobahnen von 130 km/h auf 110 km/h.',
    explanationFr:
      'Par temps de pluie, la vitesse maximale sur autoroute passe de 130 km/h à 110 km/h.',
  },
  {
    id: 'q-eu-alcohol-novice',
    topicId: 'safety',
    countries: ['eu'],
    prompt: 'What is the legal blood alcohol limit in Germany during the 2-year probationary period (Probezeit) or for drivers under 21?',
    promptDe: 'Welche Promillegrenze gilt in Deutschland in der Probezeit und für Fahrer unter 21 Jahren?',
    promptFr: 'Quelle est la limite d’alcoolémie en Allemagne pour les jeunes conducteurs (Probezeit / moins de 21 ans) ?',
    options: ['0.00‰ (Zero tolerance)', '0.02‰', '0.05‰', '0.08‰'],
    optionsDe: ['0,00 ‰ (absolutes Alkoholverbot)', '0,2 ‰', '0,5 ‰', '0,8 ‰'],
    optionsFr: ['0,00 g/L (tolérance zéro)', '0,2 g/L', '0,5 g/L', '0,8 g/L'],
    correctIndex: 0,
    explanation:
      'Germany enforces a strict 0.00‰ absolute zero-alcohol rule for novice drivers in Probezeit and anyone under 21.',
    explanationDe:
      'Für Fahranfänger in der Probezeit und Personen unter 21 Jahren gilt in Deutschland die 0,0-Promille-Grenze.',
    explanationFr:
      'L’Allemagne applique une tolérance zéro (0,00 g/L) pendant la période probatoire et avant 21 ans.',
  },
  {
    id: 'q-sign-priority-road',
    topicId: 'signs',
    signId: 'priority-road',
    prompt: 'What does this yellow-and-white diamond Priority Road sign indicate?',
    promptDe: 'Was zeigt dieses gelb-weiße rautenförmige Verkehrszeichen (Vorfahrtstraße) an?',
    promptFr: 'Qu’indique ce panneau losange jaune à bordure blanche (route prioritaire) ?',
    promptHe: 'מה מורה תמרור מעוין צהוב-לבן זה?',
    options: [
      'You have right-of-way over cross traffic at upcoming junctions until cancelled',
      'All vehicles must stop at the next intersection',
      'Pedestrian-only zone ahead',
      'Slippery surface ahead',
    ],
    optionsDe: [
      'Sie haben an den folgenden Kreuzungen und Einmündungen Vorfahrt bis zur Aufhebung',
      'An der nächsten Kreuzung müssen alle Fahrzeuge anhalten',
      'Fußgängerzone voraus',
      'Schleudergefahr voraus',
    ],
    optionsFr: [
      'Vous êtes prioritaire aux prochaines intersections jusqu’au panneau de fin de priorité',
      'Tous les véhicules doivent marquer l’arrêt',
      'Zone piétonne devant vous',
      'Chaussée glissante',
    ],
    optionsHe: [
      'זכות הקדימה בצמתים הקרובים נתונה לך עד לתמרור ביטול',
      'חובה לעצור בכל צומת קרוב',
      'מדרחוב להולכי רגל בלבד',
      'סכנת החלקה',
    ],
    correctIndex: 0,
    explanation:
      'The Priority Road diamond grants priority at subsequent intersections until an End of Priority Road sign appears.',
    explanationDe:
      'Zeichen 306 (Vorfahrtstraße) gewährt Ihnen an folgenden Kreuzungen Vorfahrt, bis es durch Zeichen 307 aufgehoben wird.',
    explanationFr:
      'Le panneau AB6 indique une route à caractère prioritaire jusqu’au panneau de fin de priorité.',
  },
  {
    id: 'q-sign-roadworks',
    topicId: 'signs',
    signId: 'roadworks',
    prompt: 'When you see this Roadworks warning sign, what should you expect ahead?',
    promptDe: 'Womit müssen Sie bei diesem Gefahrzeichen „Arbeitsstelle“ rechnen?',
    promptFr: 'À quoi devez-vous vous attendre après ce panneau de travaux ?',
    options: [
      'Workers, narrowed lanes, loose gravel, and temporary lower speed limits',
      'Automatic motorway toll gates',
      'End of all speed restrictions',
      'Priority over oncoming traffic in single-lane zones',
    ],
    optionsDe: [
      'Bauarbeiter, verengte Fahrstreifen, Rollsplitt und vorübergehende Tempolimits',
      'Automatische Mautstation',
      'Aufhebung aller Geschwindigkeitsbegrenzungen',
      'Automatische Vorfahrt in Engstellen',
    ],
    optionsFr: [
      'Des ouvriers, des voies rétrécies, des gravillons et des limitations temporaires',
      'Un péage autoroutier',
      'La fin de toute limitation de vitesse',
      'Une priorité absolue en sens unique alterné',
    ],
    correctIndex: 0,
    explanation:
      'Reduce speed early, maintain extra following distance, and watch for workers and narrowed lanes.',
  },
  {
    id: 'q-sign-steep-hill',
    topicId: 'safety',
    signId: 'steep-hill',
    prompt: 'You approach a Steep Hill Downwards (10%) sign. What is the safest driving technique?',
    promptDe: 'Sie nähern sich einem starken Gefälle (10 %). Was ist die sicherste Fahrweise?',
    promptFr: 'Vous abordez une forte descente (10 %). Quelle est la conduite la plus sûre ?',
    options: [
      'Select a lower gear early to use engine braking and avoid overheating the brakes',
      'Shift into neutral to let the vehicle roll smoothly',
      'Hold the clutch pedal down continuously',
      'Use cruise control at maximum speed',
    ],
    optionsDe: [
      'Rechtzeitig herunterschalten, um die Motorbremse zu nutzen und Bremsüberhitzung zu vermeiden',
      'In den Leerlauf schalten',
      'Kupplung dauerhaft durchtreten',
      'Tempomat auf Höchstgeschwindigkeit stellen',
    ],
    optionsFr: [
      'Rétrograder tôt pour utiliser le frein moteur et éviter la surchauffe des freins',
      'Passer au point mort',
      'Maintenir l’embrayage enfoncé',
      'Activer le régulateur de vitesse',
    ],
    correctIndex: 0,
    explanation:
      'Engine braking in a lower gear controls descent speed safely without causing brake fade.',
  },
  {
    id: 'q-int-roundabout-exit',
    topicId: 'intersections',
    signId: 'roundabout-mandatory',
    prompt: 'When leaving a multi-lane roundabout, when should you activate your exit indicator?',
    promptDe: 'Wann müssen Sie beim Verlassen eines Kreisverkehrs blinken?',
    promptFr: 'Quand devez-vous mettre votre clignotant pour sortir d’un rond-point ?',
    options: [
      'Never — indicators are not used in roundabouts',
      'Just after passing the exit immediately before your intended exit',
      'Only before entering the roundabout',
      'Hazard lights throughout the entire circle',
    ],
    optionsDe: [
      'Gar nicht — im Kreisverkehr wird nicht geblinkt',
      'Unmittelbar nach dem Passieren der Ausfahrt vor Ihrer gewünschten Ausfahrt',
      'Nur vor der Einfahrt in den Kreisverkehr',
      'Warnblinkanlage während der gesamten Fahrt',
    ],
    optionsFr: [
      'Jamais dans un giratoire',
      'Juste après avoir dépassé la sortie précédant celle que vous empruntez',
      'Uniquement avant d’entrer',
      'Feux de détresse en permanence',
    ],
    correctIndex: 1,
    explanation:
      'Signalling as you pass the preceding exit tells waiting drivers clearly that you are leaving, improving traffic flow and safety.',
  },
  {
    id: 'q-vuln-school-bus-universal',
    topicId: 'vulnerable',
    prompt: 'Why must you exercise extreme caution when passing a stopped public or school bus?',
    promptDe: 'Warum ist beim Vorbeifahren an einem haltenden Linien- oder Schulbus besondere Vorsicht geboten?',
    promptFr: 'Pourquoi faut-il redoubler de prudence en passant près d’un bus arrêté ?',
    options: [
      'Passengers or children may step out unexpectedly from in front of or behind the bus',
      'Buses never use mirrors',
      'Buses always reverse after stopping',
      'Only at night',
    ],
    optionsDe: [
      'Fahrgäste oder Kinder könnten plötzlich vor oder hinter dem Bus auf die Fahrbahn treten',
      'Busse haben keine Spiegel',
      'Busse setzen nach jedem Halt zurück',
      'Nur nachts',
    ],
    optionsFr: [
      'Des passagers ou des enfants peuvent traverser soudainement devant ou derrière le bus',
      'Les bus n’ont pas de rétroviseurs',
      'Les bus reculent toujours après un arrêt',
      'Uniquement la nuit',
    ],
    correctIndex: 0,
    explanation:
      'A stopped bus blocks both your view and the pedestrians’ view of oncoming traffic. Slow down and prepare to stop.',
  },
];

export const QUESTIONS: Question[] = [...CORE_QUESTIONS, ...buildExpandedQuestionBank()];

function interpolateText(text: string, country: CountryConfig): string {
  const isLeft = country.drivingSide === 'left';
  const citySpeed = country.speedUnit === 'mph' ? '30 mph' : '50 km/h';
  const kerbSide = isLeft ? 'left' : 'right';
  const roundaboutYield = isLeft ? 'right' : 'left';
  const roundaboutYieldHe = isLeft ? 'מימין' : 'משמאל';

  return text
    .replaceAll('{citySpeed}', citySpeed)
    .replaceAll('{kerbSide}', kerbSide)
    .replaceAll('{distanceUnit}', country.distanceUnit)
    .replaceAll('{roundaboutYield}', roundaboutYield)
    .replaceAll('{roundaboutYieldHe}', roundaboutYieldHe);
}

export function getQuestionsForCountry(country: CountryConfig, topicFilter?: TopicId | 'all'): Question[] {
  return QUESTIONS.filter((q) => {
    const matchesCountry = !q.countries || q.countries.includes(country.code);
    const matchesTopic = !topicFilter || topicFilter === 'all' || q.topicId === topicFilter;
    return matchesCountry && matchesTopic;
  });
}

export function formatQuestion(q: Question, country: CountryConfig, language: AppLanguage) {
  const useHe = language === 'he' && country.supportsHebrew && q.promptHe;
  const useDe = language === 'de' && q.promptDe;
  const useFr = language === 'fr' && q.promptFr;

  const hasExactTranslation = Boolean(useHe || useDe || useFr);

  const rawPrompt = useHe
    ? q.promptHe!
    : useDe
      ? q.promptDe!
      : useFr
        ? q.promptFr!
        : applyLanguagePack(q.prompt, language, true);
  const rawOptions =
    useHe && q.optionsHe
      ? q.optionsHe
      : useDe && q.optionsDe
        ? q.optionsDe
        : useFr && q.optionsFr
          ? q.optionsFr
          : q.options.map((o) => applyLanguagePack(o, language, false));
  const rawExplanation =
    useHe && q.explanationHe
      ? q.explanationHe
      : useDe && q.explanationDe
        ? q.explanationDe
        : useFr && q.explanationFr
          ? q.explanationFr
          : applyLanguagePack(q.explanation, language, false);

  return {
    ...q,
    prompt: interpolateText(rawPrompt, country),
    options: rawOptions.map((opt) => interpolateText(opt, country)),
    explanation: interpolateText(rawExplanation, country),
    isRtl: language === 'he' || language === 'ar' || language === 'ur',
    hasExactTranslation,
  };
}
