/* ==========================================================================
   BuffApp · Base de datos local (js/data.js)
   100% offline · Sin dependencias externas
   ========================================================================== */

(function (global) {
  "use strict";

  /* Especificación exacta del Multigimnasio Athletic Advanced 300M */
  const ATHLETIC_300M = {
    model: "Multigimnasio Athletic Advanced 300M",
    totalKg: 55,
    plates: 11,
    stepKg: 5,
    levels: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55],
    note: "1 bloque selector superior (5 kg) + 10 placas inferiores (5 kg c/u)",
    stations: [
      { id: "multifuerza_alta", label: "Polea alta (jalones al pecho, cerrados, tríceps, face pulls)" },
      { id: "multifuerza_pecdeck", label: "Press pecho / mariposa (pec-deck) — también remo pecho apoyado sentándose al revés" },
      { id: "multifuerza_baja", label: "Polea baja fija a ras de suelo (sin sujetador de pie — solo curl de pie, remo unilateral bajo o core)" },
      { id: "multifuerza_pierna", label: "Módulo piernas (extensión cuádriceps / curl femoral) + predicador Scott" }
    ]
  };

  /* Inventario de discos compartidos (Barra Z curva y Mancuernas ajustables) */
  const FREE_WEIGHT_PLATES = {
    items: [
      { kg: 5, count: 2 },
      { kg: 2.5, count: 4 },
      { kg: 1.5, count: 4 }
    ],
    totalKg: 26,
    microLoadsKg: [1.5, 2.5]
  };

  const EQUIPMENT_IDS = [
    "multifuerza_alta",
    "multifuerza_pecdeck",
    "multifuerza_baja",
    "multifuerza_pierna",
    "mancuernas_ajustables",
    "barra_z",
    "barra_puerta",
    "ab_riel_curvo",
    "caminadora"
  ];

  const EQUIPMENT_LIST = [
    { id: "multifuerza_alta", name: "300M · Polea Alta" },
    { id: "multifuerza_pecdeck", name: "300M · Press Pecho / Pec-Deck" },
    { id: "multifuerza_baja", name: "300M · Polea Baja" },
    { id: "multifuerza_pierna", name: "300M · Piernas / Banco Scott" },
    { id: "mancuernas_ajustables", name: "Mancuernas Ajustables" },
    { id: "barra_z", name: "Barra Z (Curva) Ajustable" },
    { id: "barra_puerta", name: "Barra de Dominadas (Puerta)" },
    { id: "ab_riel_curvo", name: "Máquina Abdominal Riel Curvo" },
    { id: "caminadora", name: "Caminadora" }
  ];

  const ACCENT_THEMES = [
    { id: "leaf", name: "Verde Hoja", color: "#78B043" },
    { id: "emerald", name: "Esmeralda", color: "#34d399" },
    { id: "lime", name: "Lima", color: "#a3e635" },
    { id: "teal", name: "Turquesa", color: "#2dd4bf" },
    { id: "sky", name: "Azul Cielo", color: "#38bdf8" },
    { id: "amber", name: "Ámbar", color: "#fbbf24" }
  ];

  /* Circuito de calistenia militar clásico "Cindy" (estilo Tom Holland), escalado a hipertrofia */
  const CINDY_WOD = {
    id: "cindy",
    name: "Circuito Cindy · Calistenia Militar",
    style: "Tom Holland",
    format: "5 Dominadas · 10 Flexiones · 15 Sentadillas",
    recommendedRounds: "4–6 rondas",
    recommendedDuration: "10–15 min controlados",
    goal: "Hipertrofia y ganancia de masa (+15 kg) sin agotamiento metabólico excesivo",
    note: "Ejecuta 5 dominadas, 10 flexiones y 15 sentadillas por ronda a ritmo controlado (10–15 min máx, sin agotarte).",
    movements: [
      { id: "dominadas", reps: 5, name: "Dominadas" },
      { id: "flexiones", reps: 10, name: "Flexiones" },
      { id: "sentadillas", reps: 15, name: "Sentadillas" }
    ]
  };

  /* Rutina de 4 días: hipertrofia controlada y ganancia de masa */
  const ROUTINES = [
    {
      id: "dia_1",
      kicker: "Día 1",
      short: "Torso A",
      title: "Torso A · Empuje / Tracción",
      focus: "Hipertrofia controlada de torso superior y core frontal",
      exercises: [
        {
          id: "d1_jalon_pecho",
          name: "Jalón al pecho polea alta",
          eq: ["multifuerza_alta"],
          isMultifuerza: true,
          sets: 4,
          reps: "8–12",
          rest: 90,
          note: "Escápulas abajo antes de tirar, pausa de 1 s en el pecho.",
          alternatives: [
            { name: "Dominadas asistidas o negativas en barra", eq: ["barra_puerta"], note: "Bajada controlada de 3 s para estímulo dorsal." },
            { name: "Remo pecho apoyado (Pec-Deck al revés · 300M)", eq: ["multifuerza_pecdeck"], note: "Siéntate mirando el respaldo y tira llevando codos atrás." },
            { name: "Remo inclinado con Barra Z o mancuernas", eq: ["barra_z"], note: "Espalda neutra y pausa de 1 s arriba." },
            { name: "Remo invertido bajo mesa firme", eq: [], note: "Alternativa sin equipo: cuerpo alineado y pausa arriba." }
          ]
        },
        {
          id: "d1_remo_sentado",
          name: "Remo pecho apoyado (Pec-Deck al revés · 300M)",
          eq: ["multifuerza_pecdeck"],
          isMultifuerza: true,
          sets: 4,
          reps: "10–12",
          rest: 90,
          note: "La polea baja está a ras de suelo; siéntate al revés con el pecho en el respaldo y usa los brazos del pec-deck/press para un remo horizontal limpio.",
          alternatives: [
            { name: "Remo inclinado con mancuernas ajustables", eq: ["mancuernas_ajustables"], note: "Torso firme a 45° y codos pegados al costado." },
            { name: "Remo inclinado con Barra Z (curva)", eq: ["barra_z"], note: "Agarre curvo cómodo; tira hacia el abdomen." },
            { name: "Pullover brazos rectos en polea alta", eq: ["multifuerza_alta"], note: "Enfoca dorsal ancho manteniendo abdomen firme." },
            { name: "Retracción escapular isométrica en suelo", eq: [], note: "Mantén 3 s por repetición activando espalda." }
          ]
        },
        {
          id: "d1_press_pecho",
          name: "Press pecho sentado / Pec-Deck (300M)",
          eq: ["multifuerza_pecdeck"],
          isMultifuerza: true,
          sets: 4,
          reps: "10–12",
          rest: 120,
          note: "Usa brazos articulados frontales. Alterna entre press sentado y mariposa/pec-deck.",
          alternatives: [
            { name: "Press con mancuernas ajustables (suelo/banco)", eq: ["mancuernas_ajustables"], note: "Codos a ~45° y pausa de 1 s abajo." },
            { name: "Press inclinado de pecho en polea baja", eq: ["multifuerza_baja"], note: "Sube los cables al frente apretando pectoral." },
            { name: "Flexiones controladas con pausa", eq: [], note: "2 s de bajada, 1 s de pausa abajo." }
          ]
        },
        {
          id: "d1_ext_triceps",
          name: "Extensiones tríceps polea alta",
          eq: ["multifuerza_alta"],
          isMultifuerza: true,
          isIsolation: true,
          sets: 3,
          reps: "12–15",
          rest: 60,
          note: "Codos pegados a los costados durante todo el recorrido.",
          alternatives: [
            { name: "Press francés con Barra Z (curva)", eq: ["barra_z"], note: "Agarre neutro/curvo cómodo para muñecas." },
            { name: "Extensión tríceps sobre cabeza polea baja", eq: ["multifuerza_baja"], note: "Mayor estiramiento en la cabeza larga." },
            { name: "Flexiones diamante lentas", eq: [], note: "Mantén codos cerca del torso." }
          ]
        },
        {
          id: "d1_ab_riel",
          name: "Encogimientos en máquina abdominal riel curvo",
          eq: ["ab_riel_curvo"],
          sets: 3,
          reps: "12–16",
          rest: 60,
          note: "Exhala al subir, contracción lenta sin tirar con el cuello.",
          alternatives: [
            { name: "Crunch en polea alta (de rodillas)", eq: ["multifuerza_alta"], note: "Enrosca costillas hacia la pelvis." },
            { name: "Elevación de rodillas en barra de puerta", eq: ["barra_puerta"], note: "Eleva la pelvis al final sin balanceo." },
            { name: "Crunch lento en suelo con pausa 2 s", eq: [], note: "Tensión continua en recto abdominal." }
          ]
        }
      ]
    },
    {
      id: "dia_2",
      kicker: "Día 2",
      short: "Pierna/Core",
      title: "Pierna / Core + Caminadora",
      focus: "Tren inferior, estabilidad de core y caminata digestiva suave",
      exercises: [
        {
          id: "d2_bulgara",
          name: "Sentadilla búlgara / peso corporal asistido",
          eq: [],
          sets: 4,
          reps: "10–12 c/pierna",
          rest: 120,
          note: "Pie trasero en apoyo firme; baja en 3 s manteniendo rodilla estable. Opcional: sostén mancuernas ajustables para progresar.",
          alternatives: []
        },
        {
          id: "d2_curl_femoral",
          name: "Extensión de cuádriceps sentado (Módulo piernas 300M)",
          eq: ["multifuerza_pierna"],
          isMultifuerza: true,
          isIsolation: true,
          sets: 4,
          reps: "12–15",
          rest: 90,
          note: "Usa los rodillos acolchados frontales de la 300M sentado (sin correa ni tobillera). Extiende rodillas con pausa de 1 s arriba.",
          alternatives: [
            { name: "Sentadilla copa (Goblet) con mancuerna ajustable", eq: ["mancuernas_ajustables"], note: "Sujeta la mancuerna al pecho y baja en 3 s." },
            { name: "Curl nórdico asistido / Deslizamiento femoral en suelo", eq: [], note: "Ideal para isquiotibiales sin polea ni correa." },
            { name: "Puente de glúteo unilateral (isquios)", eq: [], note: "Talón ligeramente adelantado para enfatizar femoral." }
          ]
        },
        {
          id: "d2_gluteo_polea",
          name: "Hip Thrust / Puente de glúteo (Barra Z o mancuerna)",
          eq: ["barra_z"],
          isMultifuerza: false,
          isIsolation: false,
          sets: 4,
          reps: "10–12",
          rest: 90,
          note: "Espalda alta apoyada o en suelo, pies firmes y barra Z sobre la cadera. Pausa de 1–2 s arriba contrayendo glúteo sin arquear lumbar.",
          alternatives: [
            { name: "Puente de glúteo con mancuernas ajustables", eq: ["mancuernas_ajustables"], note: "Apoya las mancuernas sobre la cadera y controla la bajada." },
            { name: "Puente de glúteo unilateral en suelo", eq: [], note: "Pausa de 2 s en máxima contracción sin equipo." }
          ]
        },
        {
          id: "d2_elev_rodillas",
          name: "Elevación de rodillas en barra de puerta",
          eq: ["barra_puerta"],
          sets: 3,
          reps: "10–15",
          rest: 60,
          note: "Evita el balanceo; enrosca ligeramente la pelvis al subir.",
          alternatives: [
            { name: "Encogimientos en máquina abdominal riel curvo", eq: ["ab_riel_curvo"], note: "Ritmo constante sin impulso." },
            { name: "Crunch inverso en polea alta", eq: ["multifuerza_alta"], note: "Mantén tensión continua." },
            { name: "Elevación de rodillas acostado en suelo", eq: [], note: "Zona lumbar apoyada en todo momento." }
          ]
        },
        {
          id: "d2_caminata",
          name: "Caminata digestiva suave en caminadora (10 min máx)",
          eq: ["caminadora"],
          sets: 1,
          reps: "8–10 min",
          rest: 60,
          note: "Ritmo conversacional, sin cardio extenuante para proteger el superávit.",
          alternatives: [
            { name: "Caminata suave en casa o estiramiento ligero (10 min)", eq: [], note: "Sin fatiga cardiovascular; favorece la digestión." }
          ]
        }
      ]
    },
    {
      id: "dia_3",
      kicker: "Día 3",
      short: "Torso B",
      title: "Torso B · Espalda / Brazos",
      focus: "Anchura de espalda, hombro lateral y congestión de brazos",
      exercises: [
        {
          id: "d3_dominadas",
          name: "Dominadas en barra de puerta",
          eq: ["barra_puerta"],
          sets: 4,
          reps: "6–10",
          rest: 120,
          note: "Si pasas de 10 limpias, añade pausa o baja en 3 segundos.",
          alternatives: [
            { name: "Jalón agarre estrecho en polea alta", eq: ["multifuerza_alta"], note: "Sustituto directo si se desmarca la barra de puerta." },
            { name: "Remo pecho apoyado (Pec-Deck al revés · 300M)", eq: ["multifuerza_pecdeck"], note: "Tracción horizontal estable sin fatiga lumbar." },
            { name: "Remo a un brazo con mancuerna ajustable", eq: ["mancuernas_ajustables"], note: "Gran estiramiento dorsal y estabilidad." },
            { name: "Remo invertido con pausa isométrica", eq: [], note: "Mantén 2 s arriba en cada repetición." }
          ]
        },
        {
          id: "d3_facepull",
          name: "Remo al mentón/facepull polea alta",
          eq: ["multifuerza_alta"],
          isMultifuerza: true,
          isIsolation: true,
          sets: 3,
          reps: "12–15",
          rest: 60,
          note: "Codos altos y rotación externa al final para salud de hombro.",
          alternatives: [
            { name: "Remo al mentón agarre curvo con Barra Z", eq: ["barra_z"], note: "Subida controlada hasta el pecho alto." },
            { name: "Remo al mentón en polea baja", eq: ["multifuerza_baja"], note: "Agarre cómodo y subida controlada." },
            { name: "Elevaciones Y-T-W en suelo", eq: [], note: "Fortalece deltoide posterior sin carga." }
          ]
        },
        {
          id: "d3_curl_biceps",
          name: "Curl predicador con Barra Z (Banco Scott 300M)",
          eq: ["barra_z", "multifuerza_pierna"],
          isMultifuerza: false,
          isIsolation: true,
          sets: 4,
          reps: "10–14",
          rest: 60,
          note: "Apoya ambos tríceps sobre el banco Scott 300M y usa la Barra Z curva para aislar el bíceps cuidando las muñecas.",
          alternatives: [
            { name: "Curl bíceps de pie en polea baja", eq: ["multifuerza_baja"], note: "Tensión constante desde la polea a ras de suelo." },
            { name: "Curl alterno con mancuernas ajustables", eq: ["mancuernas_ajustables"], note: "Controla la bajada en 3 s sin balancear." },
            { name: "Curl doble bíceps en polea alta", eq: ["multifuerza_alta"], note: "Codos elevados a la altura del hombro." },
            { name: "Curl isométrico con toalla", eq: [], note: "Mantén 6–8 s de máxima tensión." }
          ]
        },
        {
          id: "d3_elev_lat",
          name: "Elevaciones laterales con mancuernas ajustables",
          eq: ["mancuernas_ajustables"],
          isMultifuerza: false,
          isIsolation: true,
          sets: 4,
          reps: "12–16",
          rest: 60,
          note: "Mejor biomecánica que la polea a ras de suelo; permite microcargas limpias con discos de 1.5 y 2.5 kg. El codo lidera el movimiento.",
          alternatives: [
            { name: "Elevaciones laterales en polea baja", eq: ["multifuerza_baja"], note: "Úsala solo a una mano con poco peso y sin balanceo." },
            { name: "Apertura posterior / lateral en polea alta", eq: ["multifuerza_alta"], note: "Control lento en el regreso." },
            { name: "Pike push-up suave (hombros)", eq: [], note: "Controla la bajada para estimular deltoides." }
          ]
        },
        {
          id: "d3_oblicuos_riel",
          name: "Giros oblicuos en máquina abdominal riel curvo",
          eq: ["ab_riel_curvo"],
          sets: 3,
          reps: "12–15 c/lado",
          rest: 60,
          note: "Rota suavemente las rodillas en el riel controlando la vuelta.",
          alternatives: [
            { name: "Press Pallof en polea baja", eq: ["multifuerza_baja"], note: "Excelente anti-rotación para oblicuos." },
            { name: "Press Pallof en polea alta", eq: ["multifuerza_alta"], note: "Brazos extendidos 2 s frente al pecho." },
            { name: "Plancha lateral (30–45 s c/lado)", eq: [], note: "Cadera elevada y cuerpo alineado." }
          ]
        }
      ]
    },
    {
      id: "dia_4",
      kicker: "Día 4",
      short: "Full Body",
      title: "Full Body · Calistenia Militar (Cindy)",
      focus: "Calistenia militar escalada y estímulo global de hipertrofia para cerrar la semana creciendo",
      exercises: [
        {
          id: "d4_cindy_wod",
          name: "Circuito Cindy · Calistenia Militar (Tom Holland)",
          eq: ["barra_puerta"],
          isMultifuerza: false,
          isIsolation: false,
          sets: 5,
          reps: "5 Dom · 10 Flex · 15 Sent",
          rest: 60,
          note: "Estilo Cindy escalado a hipertrofia (+15 kg): 5 dominadas, 10 flexiones y 15 sentadillas por ronda (10–15 min máx, sin agotarte).",
          alternatives: [
            { name: "Jalón cerrado polea alta + Flexiones + Sentadillas", eq: ["multifuerza_alta"], note: "Sustituye las dominadas por jalón cerrado 300M (5–8 reps) + 10 flexiones + 15 sentadillas." },
            { name: "Remo con Barra Z + Flexiones + Sentadillas", eq: ["barra_z"], note: "Sustituye las dominadas por remo con Barra Z (8 reps) + 10 flexiones + 15 sentadillas." }
          ]
        },
        {
          id: "d4_calentamiento",
          name: "Calentamiento caminadora 5 min",
          eq: ["caminadora"],
          sets: 1,
          reps: "5 min",
          rest: 60,
          note: "Paso suave para elevar temperatura articular sin gastar glucógeno.",
          alternatives: [
            { name: "Movilidad articular suave (5 min)", eq: [], note: "Círculos de hombros, cadera, rodillas y tobillos." }
          ]
        },
        {
          id: "d4_jalon_trasnuca",
          name: "Jalón al pecho agarre neutro/cerrado (300M)",
          eq: ["multifuerza_alta"],
          isMultifuerza: true,
          sets: 3,
          reps: "10–12",
          rest: 90,
          note: "Siempre al pecho (sin tirar trasnuca para proteger los hombros); desciende escápulas y pausa 1 s abajo.",
          alternatives: [
            { name: "Dominadas controladas en barra de puerta", eq: ["barra_puerta"], note: "Enfoca rango limpio sin llegar al fallo." },
            { name: "Remo pecho apoyado (Pec-Deck al revés · 300M)", eq: ["multifuerza_pecdeck"], note: "Enfoca retracción escapular con pecho apoyado." },
            { name: "Remo invertido suave", eq: [], note: "Sin equipo: 2 s de pausa arriba." }
          ]
        },
        {
          id: "d4_press_hombro",
          name: "Press militar sentado con mancuernas ajustables",
          eq: ["mancuernas_ajustables"],
          isMultifuerza: false,
          sets: 3,
          reps: "10–12",
          rest: 90,
          note: "Ejecución limpia y segura con mancuernas (sin la polea baja detrás de la espalda). Abdomen firme y sin arquear la lumbar.",
          alternatives: [
            { name: "Press militar de pie con Barra Z (curva)", eq: ["barra_z"], note: "Agarre curvo cómodo; glúteos y abdomen firmes." },
            { name: "Empuje diagonal en polea alta", eq: ["multifuerza_alta"], note: "Control escapular continuo." },
            { name: "Pike push-up controlado", eq: [], note: "Alternativa con peso corporal para deltoides." }
          ]
        },
        {
          id: "d4_pmr",
          name: "Peso muerto rumano con Barra Z (curva)",
          eq: ["barra_z"],
          isMultifuerza: false,
          sets: 4,
          reps: "10–12",
          rest: 90,
          note: "Bisagra de cadera profunda manteniendo la Barra Z pegada a los muslos, espalda neutra y empuje de glúteo.",
          alternatives: [
            { name: "Peso muerto rumano con mancuernas ajustables", eq: ["mancuernas_ajustables"], note: "Recorrido natural pegado a las piernas." },
            { name: "Buenos días tempo lento (peso corporal)", eq: [], note: "Enfoca estiramiento en isquiotibiales." }
          ]
        },
        {
          id: "d4_plancha_riel",
          name: "Plancha/Ab riel curvo",
          eq: ["ab_riel_curvo"],
          sets: 3,
          reps: "12–15 reps / 45 s",
          rest: 60,
          note: "Combina contracción controlada en riel o plancha estable.",
          alternatives: [
            { name: "Elevación de rodillas en barra de puerta", eq: ["barra_puerta"], note: "Controlado sin impulso." },
            { name: "Crunch en polea alta", eq: ["multifuerza_alta"], note: "Enfocado en recto abdominal." },
            { name: "Plancha abdominal en suelo (45–60 s)", eq: [], note: "Glúteos y abdomen apretados." }
          ]
        }
      ]
    }
  ];

  const ALLOWED_FOODS = [
    { name: "Pechuga de pollo a la plancha", highlight: false, store: "Jumbo" },
    { name: "Lomo / carne magra de res a la plancha", highlight: false, store: "Jumbo" },
    { name: "Salmón o trucha a la plancha (máx 2-3x/sem)", highlight: true, store: "Jumbo" },
    { name: "Arroz blanco casero", highlight: false, store: "D1 o Jumbo" },
    { name: "Papa sabanera / papa criolla cocida", highlight: false, store: "D1 o Jumbo" },
    { name: "Arepa de maíz blanco asada (sin mantequilla)", highlight: false, store: "D1" },
    { name: "Avena en hojuelas", highlight: false, store: "D1" },
    { name: "Claras / huevo tibio", highlight: false, store: "D1 o Jumbo" },
    { name: "Yogur griego natural sin azúcar", highlight: false, store: "D1" },
    { name: "Banano criollo", highlight: false, store: "D1 o Jumbo" },
    { name: "Batido de proteína whey", highlight: false, store: "Jumbo" }
  ];

  /* Mapeo de ingredientes a tienda (Bogotá: D1 / Jumbo) para agrupar lista de compras */
  const INGREDIENT_STORE_MAP = [
    { pattern: /salm[oó]n|trucha/i, store: "Jumbo" },
    { pattern: /pechuga|pollo/i, store: "Jumbo" },
    { pattern: /lomo|carne|res\s*magra/i, store: "Jumbo" },
    { pattern: /whey|batido\s*de\s*prote[ií]na|prote[ií]na/i, store: "Jumbo" },
    { pattern: /papa\s*sabanera|papa\s*criolla|papa\s*cocida/i, store: "Jumbo" },
    { pattern: /yogur\s*griego|yogurt\s*griego/i, store: "D1" },
    { pattern: /arepa|ma[ií]z\s*blanco/i, store: "D1" },
    { pattern: /avena/i, store: "D1" },
    { pattern: /claras|huevo/i, store: "D1" },
    { pattern: /banano/i, store: "D1" },
    { pattern: /arroz/i, store: "D1" }
  ];

  const SALMON_LABEL = "Porción controlada: máx 2-3x/sem por densidad grasa (salmón o trucha)";

  /* Plan nutricional fraccionado (Bogotá · D1 y Jumbo): 5 tomas diarias, 3 opciones c/u */
  const MEAL_SLOTS = [
    {
      id: "desayuno",
      time: "07:00",
      title: "Desayuno Pre-Entreno",
      options: [
        {
          id: "des_1",
          name: "Avena en hojuelas tibia + claras/huevo tibio + banano criollo",
          ingredients: ["Avena en hojuelas 80 g", "Claras de huevo (5 uds) o 2 huevos tibios", "Banano criollo (1 mediano)"],
          kcal: 510,
          prot: 30
        },
        {
          id: "des_2",
          name: "Arepa de maíz blanco asada + claras/huevo tibio + banano criollo",
          ingredients: ["Arepa de maíz blanco asada sin mantequilla (1 ud)", "Claras de huevo (5 uds) o 2 huevos tibios", "Banano criollo (1 mediano)"],
          kcal: 485,
          prot: 28
        },
        {
          id: "des_3",
          name: "Yogur griego natural sin azúcar + avena en hojuelas + banano criollo",
          ingredients: ["Yogur griego natural sin azúcar 180 g", "Avena en hojuelas 65 g", "Banano criollo (1 mediano)"],
          kcal: 495,
          prot: 30
        }
      ]
    },
    {
      id: "media_manana",
      time: "10:00",
      title: "Media Mañana",
      options: [
        {
          id: "mm_1",
          name: "Batido de proteína whey + avena en hojuelas + banano criollo",
          ingredients: ["Batido de proteína whey (1 scoop)", "Avena en hojuelas 60 g", "Banano criollo (1 mediano)"],
          kcal: 465,
          prot: 33
        },
        {
          id: "mm_2",
          name: "Pechuga de pollo a la plancha + arroz blanco casero",
          ingredients: ["Pechuga de pollo a la plancha 110 g", "Arroz blanco casero cocido 220 g"],
          kcal: 470,
          prot: 39
        },
        {
          id: "mm_3",
          name: "Yogur griego natural + arepa de maíz blanco asada",
          ingredients: ["Yogur griego natural sin azúcar 170 g", "Arepa de maíz blanco asada sin mantequilla (1 ud)", "Banano criollo (1 pequeño)"],
          kcal: 460,
          prot: 26
        }
      ]
    },
    {
      id: "almuerzo",
      time: "13:00",
      title: "Almuerzo",
      options: [
        {
          id: "alm_1",
          name: "Pechuga de pollo a la plancha + arroz blanco casero",
          ingredients: ["Pechuga de pollo a la plancha 160 g", "Arroz blanco casero cocido 280 g"],
          kcal: 635,
          prot: 52
        },
        {
          id: "alm_2",
          name: "Lomo/carne magra de res a la plancha + papa sabanera cocida",
          ingredients: ["Lomo/carne magra de res a la plancha 160 g", "Papa sabanera cocida 380 g"],
          kcal: 640,
          prot: 47
        },
        {
          id: "alm_3",
          name: "Salmón o trucha a la plancha + papa criolla cocida y arroz blanco",
          ingredients: ["Salmón o trucha a la plancha 140 g", "Papa criolla cocida 160 g", "Arroz blanco casero cocido 190 g"],
          kcal: 645,
          prot: 37,
          isSalmon: true
        }
      ]
    },
    {
      id: "media_tarde",
      time: "16:30",
      title: "Media Tarde",
      options: [
        {
          id: "mt_1",
          name: "Batido de proteína whey + yogur griego natural + banano criollo",
          ingredients: ["Batido de proteína whey (1 scoop)", "Yogur griego natural sin azúcar 150 g", "Banano criollo (1 mediano)"],
          kcal: 475,
          prot: 39
        },
        {
          id: "mt_2",
          name: "Pechuga de pollo a la plancha + papa sabanera cocida",
          ingredients: ["Pechuga de pollo a la plancha 125 g", "Papa sabanera cocida 300 g"],
          kcal: 470,
          prot: 42
        },
        {
          id: "mt_3",
          name: "Arepa de maíz blanco asada + claras/huevo tibio + banano criollo",
          ingredients: ["Arepa de maíz blanco asada sin mantequilla (1 ud)", "Claras de huevo (5 uds) o 2 huevos tibios", "Banano criollo (1 mediano)"],
          kcal: 480,
          prot: 28
        }
      ]
    },
    {
      id: "cena",
      time: "20:00",
      title: "Cena",
      options: [
        {
          id: "cen_1",
          name: "Pechuga de pollo a la plancha + papa criolla cocida",
          ingredients: ["Pechuga de pollo a la plancha 150 g", "Papa criolla cocida 320 g"],
          kcal: 540,
          prot: 48
        },
        {
          id: "cen_2",
          name: "Lomo/carne magra de res a la plancha + arroz blanco casero",
          ingredients: ["Lomo/carne magra de res a la plancha 140 g", "Arroz blanco casero cocido 230 g"],
          kcal: 555,
          prot: 41
        },
        {
          id: "cen_3",
          name: "Salmón o trucha a la plancha + papa sabanera cocida",
          ingredients: ["Salmón o trucha a la plancha 130 g", "Papa sabanera cocida 300 g"],
          kcal: 525,
          prot: 33,
          isSalmon: true
        }
      ]
    }
  ];

  global.BuffData = {
    ATHLETIC_300M,
    FREE_WEIGHT_PLATES,
    EQUIPMENT_IDS,
    EQUIPMENT_LIST,
    ACCENT_THEMES,
    CINDY_WOD,
    ROUTINES,
    ALLOWED_FOODS,
    INGREDIENT_STORE_MAP,
    SALMON_LABEL,
    MEAL_SLOTS
  };
})(window);
