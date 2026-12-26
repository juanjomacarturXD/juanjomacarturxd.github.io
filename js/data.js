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
      { id: "multifuerza_baja", label: "Polea baja fija a ras de suelo (curl bíceps de pie, elevaciones, patada glúteo, PMR)" },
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
    { id: "leaf", name: "Verde Hoja", color: "#4ade80" },
    { id: "emerald", name: "Esmeralda", color: "#34d399" },
    { id: "lime", name: "Lima", color: "#a3e635" },
    { id: "teal", name: "Turquesa", color: "#2dd4bf" },
    { id: "sky", name: "Azul Cielo", color: "#38bdf8" },
    { id: "amber", name: "Ámbar", color: "#fbbf24" }
  ];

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
          note: "Pie trasero en apoyo firme; baja en 3 s manteniendo rodilla estable.",
          alternatives: []
        },
        {
          id: "d2_curl_femoral",
          name: "Curl femoral de pie / Extensión cuádriceps (300M)",
          eq: ["multifuerza_pierna"],
          isMultifuerza: true,
          isIsolation: true,
          sets: 3,
          reps: "12–15",
          rest: 90,
          note: "Módulo inferior 300M: alterna curl femoral de pie y extensión de cuádriceps sentado.",
          alternatives: [
            { name: "Curl femoral en polea baja (tobillera)", eq: ["multifuerza_baja"], note: "Controla la fase excéntrica en 3 s." },
            { name: "Puente de glúteo unilateral (isquios)", eq: [], note: "Talón ligeramente adelantado para enfatizar femoral." }
          ]
        },
        {
          id: "d2_gluteo_polea",
          name: "Abducción/patada glúteo polea baja",
          eq: ["multifuerza_baja"],
          isMultifuerza: true,
          isIsolation: true,
          sets: 3,
          reps: "12–15 c/pierna",
          rest: 60,
          note: "Contrae el glúteo arriba sin arquear la zona lumbar.",
          alternatives: [
            { name: "Puente de glúteo con disco o barra Z", eq: ["barra_z"], note: "Pausa de 2 s arriba en máxima contracción." },
            { name: "Patada de glúteo y abducción lateral en suelo", eq: [], note: "Pausa de 2 s en máxima contracción." }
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
          name: "Curl bíceps (Polea baja / Banco Scott 300M)",
          eq: ["multifuerza_baja"],
          isMultifuerza: true,
          isIsolation: true,
          sets: 4,
          reps: "10–14",
          rest: 60,
          note: "Puedes montar el predicador (banco Scott) 300M o usar Barra Z curva para aislar bíceps.",
          alternatives: [
            { name: "Curl predicador con Barra Z (curva)", eq: ["barra_z", "multifuerza_pierna"], note: "Excelente ángulo para muñecas y pico de bíceps." },
            { name: "Curl alterno con mancuernas ajustables", eq: ["mancuernas_ajustables"], note: "Controla la bajada en 3 s sin balancear." },
            { name: "Curl doble bíceps en polea alta", eq: ["multifuerza_alta"], note: "Codos elevados a la altura del hombro." },
            { name: "Curl isométrico con toalla", eq: [], note: "Mantén 6–8 s de máxima tensión." }
          ]
        },
        {
          id: "d3_elev_lat",
          name: "Elevaciones laterales polea baja",
          eq: ["multifuerza_baja"],
          isMultifuerza: true,
          isIsolation: true,
          sets: 4,
          reps: "12–16",
          rest: 60,
          note: "El codo lidera el movimiento; sin encoger trapecios.",
          alternatives: [
            { name: "Elevaciones laterales con mancuernas ajustables", eq: ["mancuernas_ajustables"], note: "Microcargas cómodas usando discos de 1.5 / 2.5 kg." },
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
      title: "Full Body · Hipertrofia Ligera",
      focus: "Estímulo global de baja fatiga para cerrar la semana creciendo",
      exercises: [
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
          name: "Jalón trasnuca/pecho polea alta",
          eq: ["multifuerza_alta"],
          isMultifuerza: true,
          sets: 3,
          reps: "10–12",
          rest: 90,
          note: "Prioriza jalón al pecho si sientes rigidez en el hombro.",
          alternatives: [
            { name: "Dominadas controladas en barra de puerta", eq: ["barra_puerta"], note: "Enfoca rango limpio sin llegar al fallo." },
            { name: "Remo pecho apoyado (Pec-Deck al revés · 300M)", eq: ["multifuerza_pecdeck"], note: "Enfoca retracción escapular con pecho apoyado." },
            { name: "Remo invertido suave", eq: [], note: "Sin equipo: 2 s de pausa arriba." }
          ]
        },
        {
          id: "d4_press_hombro",
          name: "Press hombro polea baja",
          eq: ["multifuerza_baja"],
          isMultifuerza: true,
          sets: 3,
          reps: "10–12",
          rest: 90,
          note: "Abdomen firme, evita hiperextender la espalda baja.",
          alternatives: [
            { name: "Press militar sentado con mancuernas ajustables", eq: ["mancuernas_ajustables"], note: "Subida controlada y pausa de 1 s abajo." },
            { name: "Empuje diagonal en polea alta", eq: ["multifuerza_alta"], note: "Control escapular continuo." },
            { name: "Pike push-up controlado", eq: [], note: "Alternativa con peso corporal para deltoides." }
          ]
        },
        {
          id: "d4_pmr",
          name: "Peso muerto rumano en polea baja",
          eq: ["multifuerza_baja"],
          isMultifuerza: true,
          sets: 4,
          reps: "10–12",
          rest: 90,
          note: "Bisagra de cadera profunda, espalda neutra y empuje de glúteo.",
          alternatives: [
            { name: "Peso muerto rumano con Barra Z o mancuernas", eq: ["barra_z"], note: "Mantén la barra pegada a las piernas." },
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
    { name: "Pollo a la plancha", highlight: false },
    { name: "Carne de res magra a la plancha", highlight: false },
    { name: "Salmón a la plancha (máx 2-3x/sem)", highlight: true },
    { name: "Arroz blanco", highlight: false },
    { name: "Papa cocida", highlight: false },
    { name: "Avena", highlight: false },
    { name: "Claras de huevo", highlight: false },
    { name: "Banano", highlight: false },
    { name: "Batido de proteína", highlight: false }
  ];

  const SALMON_LABEL = "Porción controlada: máx 2-3x/sem por densidad grasa";

  /* Plan nutricional fraccionado: 5 tomas diarias, 3 opciones intercambiables c/u */
  const MEAL_SLOTS = [
    {
      id: "desayuno",
      time: "07:00",
      title: "Desayuno Pre-Entreno",
      options: [
        {
          id: "des_1",
          name: "Avena tibia + claras de huevo + banano",
          ingredients: ["Avena 80 g", "Claras de huevo (5 uds)", "Banano (1 mediano)"],
          kcal: 510,
          prot: 30
        },
        {
          id: "des_2",
          name: "Avena proteica con batido y banano",
          ingredients: ["Avena 70 g", "Batido de proteína (1 scoop)", "Banano (1 mediano)"],
          kcal: 495,
          prot: 35
        },
        {
          id: "des_3",
          name: "Claras con papa cocida y banano",
          ingredients: ["Claras de huevo (6 uds)", "Papa cocida 220 g", "Banano (1 mediano)"],
          kcal: 480,
          prot: 28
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
          name: "Batido de proteína + avena + banano",
          ingredients: ["Batido de proteína (1 scoop)", "Avena 60 g", "Banano (1 mediano)"],
          kcal: 465,
          prot: 33
        },
        {
          id: "mm_2",
          name: "Pollo a la plancha + arroz blanco",
          ingredients: ["Pollo a la plancha 110 g", "Arroz blanco cocido 220 g"],
          kcal: 470,
          prot: 39
        },
        {
          id: "mm_3",
          name: "Claras de huevo + avena con banano",
          ingredients: ["Claras de huevo (6 uds)", "Avena 70 g", "Banano (1 mediano)"],
          kcal: 480,
          prot: 31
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
          name: "Pollo a la plancha + arroz blanco",
          ingredients: ["Pollo a la plancha 160 g", "Arroz blanco cocido 280 g"],
          kcal: 635,
          prot: 52
        },
        {
          id: "alm_2",
          name: "Carne de res magra a la plancha + papa cocida",
          ingredients: ["Carne de res magra 160 g", "Papa cocida 400 g"],
          kcal: 640,
          prot: 47
        },
        {
          id: "alm_3",
          name: "Salmón a la plancha + arroz blanco",
          ingredients: ["Salmón a la plancha 140 g", "Arroz blanco cocido 270 g"],
          kcal: 645,
          prot: 36,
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
          name: "Batido de proteína + avena + banano",
          ingredients: ["Batido de proteína (1 scoop)", "Avena 65 g", "Banano (1 mediano)"],
          kcal: 485,
          prot: 34
        },
        {
          id: "mt_2",
          name: "Pollo a la plancha + papa cocida",
          ingredients: ["Pollo a la plancha 125 g", "Papa cocida 300 g"],
          kcal: 470,
          prot: 42
        },
        {
          id: "mt_3",
          name: "Carne de res magra a la plancha + arroz blanco",
          ingredients: ["Carne de res magra 120 g", "Arroz blanco cocido 215 g"],
          kcal: 505,
          prot: 36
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
          name: "Pollo a la plancha + papa cocida",
          ingredients: ["Pollo a la plancha 150 g", "Papa cocida 330 g"],
          kcal: 540,
          prot: 48
        },
        {
          id: "cen_2",
          name: "Carne de res magra a la plancha + arroz blanco",
          ingredients: ["Carne de res magra 140 g", "Arroz blanco cocido 230 g"],
          kcal: 555,
          prot: 41
        },
        {
          id: "cen_3",
          name: "Salmón a la plancha + papa cocida",
          ingredients: ["Salmón a la plancha 130 g", "Papa cocida 300 g"],
          kcal: 525,
          prot: 32,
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
    ROUTINES,
    ALLOWED_FOODS,
    SALMON_LABEL,
    MEAL_SLOTS
  };
})(window);
