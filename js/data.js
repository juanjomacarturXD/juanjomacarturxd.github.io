/* ==========================================================================
   BuffApp · Base de datos local (js/data.js)
   100% offline · Sin dependencias externas
   ========================================================================== */

(function (global) {
  "use strict";

  const EQUIPMENT_IDS = [
    "multifuerza_alta",
    "multifuerza_baja",
    "barra_puerta",
    "ab_riel_curvo",
    "caminadora"
  ];

  const EQUIPMENT_LIST = [
    { id: "multifuerza_alta", name: "Multifuerza Polea Alta" },
    { id: "multifuerza_baja", name: "Multifuerza Polea Baja" },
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
          sets: 4,
          reps: "8–12",
          rest: 90,
          note: "Escápulas abajo antes de tirar, pausa de 1 s en el pecho.",
          alternatives: [
            { name: "Dominadas asistidas o negativas en barra", eq: ["barra_puerta"], note: "Bajada controlada de 3 s para estímulo dorsal." },
            { name: "Remo sentado polea baja (agarre neutro)", eq: ["multifuerza_baja"], note: "Mantén torso firme y contrae espalda media." },
            { name: "Remo invertido bajo mesa firme", eq: [], note: "Alternativa sin equipo: cuerpo alineado y pausa arriba." }
          ]
        },
        {
          id: "d1_remo_sentado",
          name: "Remo sentado polea baja",
          eq: ["multifuerza_baja"],
          sets: 4,
          reps: "10–12",
          rest: 90,
          note: "Tira hacia el ombligo sin balancear el tronco.",
          alternatives: [
            { name: "Pullover brazos rectos en polea alta", eq: ["multifuerza_alta"], note: "Enfoca dorsal ancho manteniendo abdomen firme." },
            { name: "Dominadas supinas en barra de puerta", eq: ["barra_puerta"], note: "Rango completo y bajada lenta." },
            { name: "Retracción escapular isométrica en suelo", eq: [], note: "Mantén 3 s por repetición activando espalda." }
          ]
        },
        {
          id: "d1_press_pecho",
          name: "Press pecho en multifuerza/polea",
          eq: ["multifuerza_alta"],
          sets: 4,
          reps: "10–12",
          rest: 120,
          note: "Estabiliza el core y junta suavemente los brazos al frente.",
          alternatives: [
            { name: "Press inclinado de pecho en polea baja", eq: ["multifuerza_baja"], note: "Sube los cables al frente apretando pectoral." },
            { name: "Flexiones controladas con pausa", eq: [], note: "2 s de bajada, 1 s de pausa abajo." }
          ]
        },
        {
          id: "d1_ext_triceps",
          name: "Extensiones tríceps polea alta",
          eq: ["multifuerza_alta"],
          sets: 3,
          reps: "12–15",
          rest: 60,
          note: "Codos pegados a los costados durante todo el recorrido.",
          alternatives: [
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
          name: "Curl femoral acostado/polea baja",
          eq: ["multifuerza_baja"],
          sets: 3,
          reps: "12–15",
          rest: 90,
          note: "Usa tobillera o agarre seguro; controla la fase excéntrica.",
          alternatives: [
            { name: "Puente de glúteo unilateral (isquios)", eq: [], note: "Talón ligeramente adelantado para enfatizar femoral." }
          ]
        },
        {
          id: "d2_gluteo_polea",
          name: "Abducción/patada glúteo polea baja",
          eq: ["multifuerza_baja"],
          sets: 3,
          reps: "12–15 c/pierna",
          rest: 60,
          note: "Contrae el glúteo arriba sin arquear la zona lumbar.",
          alternatives: [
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
            { name: "Remo unilateral en polea baja", eq: ["multifuerza_baja"], note: "Gran estiramiento dorsal y estabilidad." },
            { name: "Remo invertido con pausa isométrica", eq: [], note: "Mantén 2 s arriba en cada repetición." }
          ]
        },
        {
          id: "d3_facepull",
          name: "Remo al mentón/facepull polea alta",
          eq: ["multifuerza_alta"],
          sets: 3,
          reps: "12–15",
          rest: 60,
          note: "Codos altos y rotación externa al final para salud de hombro.",
          alternatives: [
            { name: "Remo al mentón en polea baja", eq: ["multifuerza_baja"], note: "Agarre cómodo y subida controlada." },
            { name: "Elevaciones Y-T-W en suelo", eq: [], note: "Fortalece deltoide posterior sin carga." }
          ]
        },
        {
          id: "d3_curl_biceps",
          name: "Curl bíceps polea baja",
          eq: ["multifuerza_baja"],
          sets: 4,
          reps: "10–14",
          rest: 60,
          note: "Tensión constante en toda la curva; sin impulso lumbar.",
          alternatives: [
            { name: "Curl doble bíceps en polea alta", eq: ["multifuerza_alta"], note: "Codos elevados a la altura del hombro." },
            { name: "Dominadas supinas parciales (foco bíceps)", eq: ["barra_puerta"], note: "Control total al descender." },
            { name: "Curl isométrico con toalla", eq: [], note: "Mantén 6–8 s de máxima tensión." }
          ]
        },
        {
          id: "d3_elev_lat",
          name: "Elevaciones laterales polea baja",
          eq: ["multifuerza_baja"],
          sets: 4,
          reps: "12–16",
          rest: 60,
          note: "El codo lidera el movimiento; sin encoger trapecios.",
          alternatives: [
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
          sets: 3,
          reps: "10–12",
          rest: 90,
          note: "Prioriza jalón al pecho si sientes rigidez en el hombro.",
          alternatives: [
            { name: "Dominadas controladas en barra de puerta", eq: ["barra_puerta"], note: "Enfoca rango limpio sin llegar al fallo." },
            { name: "Remo sentado polea baja", eq: ["multifuerza_baja"], note: "Enfoca retracción escapular." },
            { name: "Remo invertido suave", eq: [], note: "Sin equipo: 2 s de pausa arriba." }
          ]
        },
        {
          id: "d4_press_hombro",
          name: "Press hombro polea baja",
          eq: ["multifuerza_baja"],
          sets: 3,
          reps: "10–12",
          rest: 90,
          note: "Abdomen firme, evita hiperextender la espalda baja.",
          alternatives: [
            { name: "Empuje diagonal en polea alta", eq: ["multifuerza_alta"], note: "Control escapular continuo." },
            { name: "Pike push-up controlado", eq: [], note: "Alternativa con peso corporal para deltoides." }
          ]
        },
        {
          id: "d4_pmr",
          name: "Peso muerto rumano en polea baja",
          eq: ["multifuerza_baja"],
          sets: 4,
          reps: "10–12",
          rest: 90,
          note: "Bisagra de cadera profunda, espalda neutra y empuje de glúteo.",
          alternatives: [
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
    EQUIPMENT_IDS,
    EQUIPMENT_LIST,
    ACCENT_THEMES,
    ROUTINES,
    ALLOWED_FOODS,
    SALMON_LABEL,
    MEAL_SLOTS
  };
})(window);
