import type { CountryConfig, Question, TopicId } from '../types/app';

export const QUESTIONS: Question[] = [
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
];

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

export function formatQuestion(q: Question, country: CountryConfig, language: 'en' | 'he') {
  const useHebrew = language === 'he' && country.supportsHebrew && q.promptHe;
  const rawPrompt = useHebrew ? q.promptHe! : q.prompt;
  const rawOptions = useHebrew && q.optionsHe ? q.optionsHe : q.options;
  const rawExplanation = useHebrew && q.explanationHe ? q.explanationHe : q.explanation;

  return {
    ...q,
    prompt: interpolateText(rawPrompt, country),
    options: rawOptions.map((opt) => interpolateText(opt, country)),
    explanation: interpolateText(rawExplanation, country),
    isRtl: Boolean(useHebrew),
  };
}
