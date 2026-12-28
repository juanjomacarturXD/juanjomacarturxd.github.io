/* ==========================================================================
   BuffApp · Previsualizaciones visuales offline de ejercicios (js/previews.js)
   100% offline · Sin dependencias externas · SVG biomecánico animado
   Gimnasio real: Multigimnasio Athletic Advanced 300M + Barra Z curva +
   Mancuernas ajustables + Banco Scott + Ab riel curvo + Barra puerta + Caminadora
   ========================================================================== */

(function (global) {
  "use strict";

  const PREVIEWS = {
    /* ---------- DÍA 1: Torso A ---------- */
    d1_jalon_pecho: {
      primary: "Dorsal ancho",
      secondary: ["Bíceps", "Romboides", "Deltoide posterior"],
      tempo: "3-1-1",
      steps: [
        "Fija muslos bajo el rodillo de la 300M y sujeta la barra más ancho que los hombros.",
        "Desciende escápulas primero y tira la barra hacia la parte alta del pecho.",
        "Haz pausa de 1 s abajo y sube controlando el estiramiento en 3 s."
      ],
      avoid: "Balancear el torso hacia atrás o tirar la barra detrás de la nuca.",
      svgType: "lat_pulldown"
    },
    d1_remo_sentado: {
      primary: "Espalda media",
      secondary: ["Dorsal ancho", "Romboides", "Deltoide posterior", "Bíceps"],
      tempo: "3-1-1",
      steps: [
        "Siéntate al revés en la 300M apoyando el pecho contra el respaldo (polea baja está a ras de suelo).",
        "Sujeta los brazos del pec-deck/press y tira llevando codos atrás juntando escápulas.",
        "Pausa de 1 s en contracción y regresa en 3 s sin despegar el pecho del respaldo."
      ],
      avoid: "Despegar el pecho del soporte o encoger los hombros hacia las orejas.",
      svgType: "seated_row"
    },
    d1_press_pecho: {
      primary: "Pectoral mayor",
      secondary: ["Deltoide anterior", "Tríceps"],
      tempo: "3-0-1",
      steps: [
        "Siéntate con espalda firme en el respaldo de la 300M y retracción escapular ligera.",
        "Empuja las palancas al frente en línea horizontal con el pecho sin bloquear codos.",
        "Controla el regreso hasta sentir un estiramiento cómodo en el pectoral."
      ],
      avoid: "Encoger los hombros hacia las orejas o despegar la espalda del respaldo.",
      svgType: "chest_press"
    },
    d1_ext_triceps: {
      primary: "Tríceps braquial",
      secondary: ["Antebrazo", "Core estabilizador"],
      tempo: "2-1-1",
      steps: [
        "Pega los codos a los costados e inclina levemente el torso al frente.",
        "Extiende los antebrazos hacia abajo apretando el tríceps 1 s.",
        "Vuelve arriba de forma lenta manteniendo los codos inmóviles."
      ],
      avoid: "Abrir los codos o mover los hombros para empujar el peso.",
      svgType: "tricep_pushdown"
    },
    d1_ab_riel: {
      primary: "Recto abdominal",
      secondary: ["Oblicuos", "Flexores de cadera"],
      tempo: "2-1-2",
      steps: [
        "Apoya rodillas en el carro y antebrazos relajando el cuello sobre el soporte.",
        "Exhala mientras enroscas la pelvis llevando rodillas hacia el pecho por el riel curvo.",
        "Baja en 2 s sin soltar la tensión abdominal al final del riel."
      ],
      avoid: "Tirar con el cuello o usar rebote rápido en el riel.",
      svgType: "ab_crunch"
    },

    /* ---------- DÍA 2: Pierna / Core ---------- */
    d2_bulgara: {
      primary: "Cuádriceps y glúteo mayor",
      secondary: ["Isquiotibiales", "Glúteo medio", "Core"],
      tempo: "3-1-1",
      steps: [
        "Apoya el empeine trasero en un banco firme y da un paso cómodo al frente.",
        "Baja en 3 s manteniendo la rodilla delantera alineada con la punta del pie.",
        "Empuja desde el talón delantero para subir con control y estabilidad."
      ],
      avoid: "Dejar colapsar la rodilla hacia adentro o apoyar el talón en el aire.",
      svgType: "bulgarian_split"
    },
    d2_curl_femoral: {
      primary: "Isquiotibiales",
      secondary: ["Glúteos", "Gemelos"],
      tempo: "3-1-1",
      steps: [
        "De pie en el módulo inferior de la 300M, apoya el muslo firme contra el rodillo.",
        "Flexiona la rodilla llevando el talón hacia atrás y arriba sin mover la cadera.",
        "Sostén 1 s en contracción y extiende la pierna lentamente en 3 s."
      ],
      avoid: "Balancear la cadera hacia adelante o acelerar la bajada perdiendo control.",
      svgType: "leg_curl"
    },
    d2_gluteo_polea: {
      primary: "Glúteo mayor",
      secondary: ["Isquiotibiales", "Core estabilizador", "Erectores espinales"],
      tempo: "2-2-1",
      steps: [
        "Túmbate boca arriba sobre colchoneta con rodillas flexionadas y pies firmes al ancho de cadera.",
        "Coloca la Barra Z curva (o una mancuerna) sobre el pliegue de la cadera y sujétala con ambas manos.",
        "Empuja desde los talones elevando la cadera hasta alinear rodillas, cadera y hombros; pausa 2 s arriba."
      ],
      avoid: "Hiperextender la zona lumbar arriba o despegar los talones del suelo.",
      svgType: "hip_thrust"
    },
    d2_elev_rodillas: {
      primary: "Abdomen inferior",
      secondary: ["Recto abdominal", "Agarre", "Flexores de cadera"],
      tempo: "2-1-2",
      steps: [
        "Cuelga de la barra de puerta con hombros activos y piernas juntas.",
        "Eleva las rodillas enroscando suavemente la pelvis hacia las costillas.",
        "Desciende despacio frenando por completo cualquier balanceo."
      ],
      avoid: "Columpiar el cuerpo o subir solo doblando la cadera sin retroversión.",
      svgType: "hanging_knee"
    },
    d2_caminata: {
      primary: "Recuperación cardiovascular",
      secondary: ["Gemelos", "Cuádriceps", "Digestión"],
      tempo: "Continuo",
      steps: [
        "Mantén un ritmo suave y conversacional sin llegar al jadeo.",
        "Camina con postura erguida, hombros relajados y brazada natural.",
        "Respira profundo por la nariz para favorecer la digestión y recuperación."
      ],
      avoid: "Convertirlo en trote intenso o inclinación extrema que consuma el superávit.",
      svgType: "treadmill"
    },

    /* ---------- DÍA 3: Torso B ---------- */
    d3_dominadas: {
      primary: "Dorsal ancho",
      secondary: ["Bíceps", "Core", "Trapecio inferior"],
      tempo: "3-0-1",
      steps: [
        "Agarra la barra de puerta firme y activa escápulas antes de iniciar el tirón.",
        "Lleva el pecho hacia la barra manteniendo el cuerpo compacto.",
        "Baja en 3 s hasta extender por completo los brazos."
      ],
      avoid: "Hacer impulso con las piernas (kipping) o acortar el rango.",
      svgType: "pullup"
    },
    d3_facepull: {
      primary: "Deltoide posterior",
      secondary: ["Trapecio medio", "Manguito rotador"],
      tempo: "2-2-1",
      steps: [
        "Sujeta el agarre alto de la 300M y da un paso atrás para tensar el cable.",
        "Tira hacia la frente con codos altos realizando rotación externa.",
        "Mantén 2 s atrás apretando escápulas y vuelve despacio."
      ],
      avoid: "Bajar los codos o hiperextender la espalda baja.",
      svgType: "facepull"
    },
    d3_curl_biceps: {
      primary: "Bíceps braquial",
      secondary: ["Braquial", "Antebrazos"],
      tempo: "3-1-1",
      steps: [
        "Ajusta el banco Scott 300M y apoya ambos tríceps firmes sobre el cojín inclinado.",
        "Sujeta la Barra Z curva en agarre cómodo y flexiona sin despegar los codos.",
        "Pausa de 1 s arriba y desciende en 3 s manteniendo tensión continua en el bíceps."
      ],
      avoid: "Dejar caer la Barra Z al final o despegar los codos del banco Scott.",
      svgType: "bicep_curl"
    },
    d3_elev_lat: {
      primary: "Deltoide lateral",
      secondary: ["Trapecio superior", "Estabilizadores de hombro"],
      tempo: "3-1-1",
      steps: [
        "Toma las mancuernas ajustables (microcargas de 1.5 / 2.5 kg) con postura erguida.",
        "Eleva ambos brazos hacia los lados guiando con el codo hasta la altura del hombro.",
        "Pausa breve arriba y desciende en 3 s sin golpear los muslos ni usar impulso."
      ],
      avoid: "Encoger los trapecios o subir más arriba de la línea del hombro.",
      svgType: "lateral_raise"
    },
    d3_oblicuos_riel: {
      primary: "Oblicuos",
      secondary: ["Recto abdominal", "Transverso"],
      tempo: "2-1-2",
      steps: [
        "Coloca las rodillas en diagonal sobre el cojín del riel manteniendo torso estable.",
        "Gira suavemente la pelvis subiendo en el riel curvo con exhalación controlada.",
        "Vuelve al punto inicial en 2 s y alterna ambos lados con igual rango."
      ],
      avoid: "Rotar violentamente los hombros o usar inercia lateral.",
      svgType: "oblique_twist"
    },

    /* ---------- DÍA 4: Full Body ---------- */
    d4_calentamiento: {
      primary: "Movilidad y temperatura",
      secondary: ["Sistema cardiovascular", "Articulaciones"],
      tempo: "Continuo",
      steps: [
        "Inicia con paso ligero y progresivo durante 5 minutos exactos.",
        "Mantén hombros sueltos, mirada al frente y respiración rítmica.",
        "Prepara caderas, rodillas y tobillos sin generar fatiga previa."
      ],
      avoid: "Subir demasiado la velocidad y gastar glucógeno antes de entrenar.",
      svgType: "treadmill"
    },
    d4_jalon_trasnuca: {
      primary: "Dorsal ancho",
      secondary: ["Romboides", "Bíceps", "Deltoide posterior"],
      tempo: "3-1-1",
      steps: [
        "Usa agarre neutro o cerrado en la polea alta 300M y fija los muslos bajo el rodillo.",
        "Desciende escápulas primero y tira el agarre directo hacia la parte alta del pecho.",
        "Pausa de 1 s abajo apretando dorsales y sube controlando el estiramiento en 3 s."
      ],
      avoid: "Tirar la barra detrás de la nuca o balancear el torso hacia atrás.",
      svgType: "lat_pulldown"
    },
    d4_press_hombro: {
      primary: "Deltoide anterior y medio",
      secondary: ["Tríceps", "Trapecio superior", "Core"],
      tempo: "3-0-1",
      steps: [
        "Siéntate con espalda firme en el respaldo y lleva las mancuernas ajustables a la altura de las orejas.",
        "Empuja verticalmente manteniendo antebrazos perpendiculares al suelo sin bloquear de golpe.",
        "Desciende en 3 s manteniendo el abdomen activo y sin arquear la lumbar."
      ],
      avoid: "Hiperextender la espalda baja o dejar caer los codos demasiado abajo.",
      svgType: "shoulder_press"
    },
    d4_pmr: {
      primary: "Isquiotibiales y glúteos",
      secondary: ["Erectores espinales", "Core", "Antebrazos"],
      tempo: "3-1-1",
      steps: [
        "Sujeta la Barra Z curva pegada a los muslos con pies al ancho de cadera.",
        "Con rodillas semiflexionadas, empuja la cadera atrás (bisagra) manteniendo espalda neutra.",
        "Deja bajar la Barra Z vertical rozando muslos y espinillas; sube contrayendo glúteos."
      ],
      avoid: "Redondear la columna lumbar o alejar la Barra Z de las piernas.",
      svgType: "rdl"
    },
    d4_plancha_riel: {
      primary: "Core profundo (transverso)",
      secondary: ["Recto abdominal", "Glúteos", "Hombros"],
      tempo: "Isométrico / 2-1-2",
      steps: [
        "Alinea cabeza, espalda y cadera formando una línea firme.",
        "Aprieta glúteos y abdomen manteniendo respiración nasal constante.",
        "Si usas el riel, haz contracciones cortas y lentas sin perder postura."
      ],
      avoid: "Dejar caer la cadera o elevar demasiado los glúteos.",
      svgType: "plank"
    },
    d4_cindy_wod: {
      primary: "Acondicionamiento Full Body",
      secondary: ["Dorsales", "Pectorales", "Tríceps", "Cuádriceps", "Glúteos", "Core"],
      tempo: "AMRAP 20 min",
      steps: [
        "5 Dominadas estrictas en barra de puerta (pecho a la barra, sin balanceo).",
        "10 Flexiones completas bajando el pecho cerca del suelo con cuerpo alineado.",
        "15 Sentadillas al aire bajando al menos a paralelo y empujando desde el talón."
      ],
      avoid: "Perder la forma por prisa; prioriza técnica limpia en cada ronda.",
      svgType: "cindy_wod"
    }
  };

  /* Fallback inteligente por palabras clave para ejercicios sustituidos */
  const KEYWORD_RULES = [
    { re: /cindy|wod|tom\s*holland|amrap/, ref: "d4_cindy_wod" },
    { re: /hip[\s-]?thrust|puente\s*de\s*gluteo|puente\s*gluteo/, ref: "d2_gluteo_polea" },
    { re: /oblicuo|giro|pallof|plancha\s*lateral/, ref: "d3_oblicuos_riel" },
    { re: /dominad|pull[\s-]?up|supin/, ref: "d3_dominadas" },
    { re: /facepull|menton|y-t-w|posterior/, ref: "d3_facepull" },
    { re: /trasnuca|jalon|pullover/, ref: "d1_jalon_pecho" },
    { re: /remo|retraccion/, ref: "d1_remo_sentado" },
    { re: /press\s*hombro|hombro|pike|empuje\s*diagonal/, ref: "d4_press_hombro" },
    { re: /press|pecho|flexion|inclinado/, ref: "d1_press_pecho" },
    { re: /tricep|diamante/, ref: "d1_ext_triceps" },
    { re: /femoral|isquio|puente/, ref: "d2_curl_femoral" },
    { re: /bicep|curl|toalla/, ref: "d3_curl_biceps" },
    { re: /lateral|apertura/, ref: "d3_elev_lat" },
    { re: /bulgar|sentadilla/, ref: "d2_bulgara" },
    { re: /gluteo|abduccion|patada/, ref: "d2_gluteo_polea" },
    { re: /peso\s*muerto|rumano|pmr|buenos\s*dias/, ref: "d4_pmr" },
    { re: /rodillas|crunch\s*inverso/, ref: "d2_elev_rodillas" },
    { re: /plancha/, ref: "d4_plancha_riel" },
    { re: /crunch|encogimiento|abdominal|riel/, ref: "d1_ab_riel" },
    { re: /caminador|caminat|movilidad|calentamiento/, ref: "d2_caminata" }
  ];

  const GENERIC_FALLBACK = {
    primary: "Grupo muscular principal",
    secondary: ["Estabilizadores", "Core"],
    tempo: "3-1-1",
    steps: [
      "Adopta una postura estable con espalda neutra y abdomen activo.",
      "Ejecuta el rango completo de forma controlada sin usar impulso.",
      "Retorna en 3 s manteniendo tensión continua en el músculo objetivo."
    ],
    avoid: "Sacrificar técnica o rango completo por mover más peso.",
    svgType: "chest_press"
  };

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function clonePreview(entry) {
    return {
      primary: entry.primary,
      secondary: Array.isArray(entry.secondary) ? entry.secondary.slice() : [],
      tempo: entry.tempo,
      steps: Array.isArray(entry.steps) ? entry.steps.slice() : [],
      avoid: entry.avoid,
      svgType: entry.svgType
    };
  }

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Personaje: Mapache Coach (Dynamicoon Notch) · #78B043 ---------- */
  const ACC = "var(--accent, #78B043)";
  const GLOW = "filter:drop-shadow(0 0 3px rgba(120,176,67,0.34))";
  const FUR = "#737d8c";
  const FUR_DARK = "#1a1f28";
  const CREAM = "#dde4ec";
  const BODY = "#8c96a6";
  const BODY_DIM = "#667080";
  const EQUIP = "#475569";
  const EQUIP_LIGHT = "#64748b";
  const EQUIP_DARK = "#1a202c";

  function raccoonHead(cx, cy, r = 11.5, facing = "front") {
    const s = r / 11.5;
    if (facing === "right" || facing === "left") {
      const dir = facing === "left" ? -1 : 1;
      return `<g transform="translate(${cx},${cy}) scale(${dir * s},${s})">
        <polygon points="-8,-6 -10,-16 -1,-9" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
        <polygon points="-7,-7 -8.5,-13 -3,-9" fill="${CREAM}"/>
        <polygon points="1,-8 4,-16 8,-6" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
        <polygon points="2.5,-8.5 4.2,-13 6.6,-7.5" fill="${CREAM}"/>
        <ellipse cx="0" cy="0" rx="11" ry="9.5" fill="${FUR}"/>
        <path d="M5,-1 Q14,0 13.5,3 Q11,6.5 4,5.5 Z" fill="${CREAM}"/>
        <path d="M-4,-3 Q3,-5 9,-1 Q8,4 2,3.5 Q-4,3 -4,-3 Z" fill="${FUR_DARK}"/>
        <circle cx="4.5" cy="-0.2" r="2.1" fill="#f8fafc"/>
        <circle cx="5.2" cy="-0.2" r="1.1" fill="#0b0d12"/>
        <circle cx="5.6" cy="-0.7" r="0.45" fill="#ffffff"/>
        <circle cx="13" cy="2.2" r="1.8" fill="${FUR_DARK}"/>
        <path d="M-10.6,-4.2 Q0,-7.8 10.6,-4.2 L10.2,-2.2 Q0,-5.4 -10.2,-2.2 Z" fill="${ACC}"/>
        <path d="M-10.5,-3.2 L-16,-1.2 M-10.5,-3.2 L-15.5,1.2" stroke="${ACC}" stroke-width="1.6" stroke-linecap="round"/>
      </g>`;
    }

    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <polygon points="-10,-4 -12,-16 -2,-9" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
      <polygon points="-9,-5.5 -10.2,-13 -4,-9" fill="${CREAM}"/>
      <polygon points="10,-4 12,-16 2,-9" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
      <polygon points="9,-5.5 10.2,-13 4,-9" fill="${CREAM}"/>
      <ellipse cx="0" cy="0" rx="12" ry="9.8" fill="${FUR}"/>
      <ellipse cx="-6.8" cy="3.6" rx="4.2" ry="3.2" fill="${CREAM}"/>
      <ellipse cx="6.8" cy="3.6" rx="4.2" ry="3.2" fill="${CREAM}"/>
      <ellipse cx="-5" cy="0" rx="4.4" ry="3.3" fill="${FUR_DARK}"/>
      <ellipse cx="5" cy="0" rx="4.4" ry="3.3" fill="${FUR_DARK}"/>
      <rect x="-3" y="-1.6" width="6" height="3.2" fill="${FUR_DARK}"/>
      <circle cx="-4.6" cy="-0.2" r="1.9" fill="#f8fafc"/>
      <circle cx="-4.6" cy="-0.2" r="1.05" fill="#0b0d12"/>
      <circle cx="-4.1" cy="-0.7" r="0.45" fill="#ffffff"/>
      <circle cx="4.6" cy="-0.2" r="1.9" fill="#f8fafc"/>
      <circle cx="4.6" cy="-0.2" r="1.05" fill="#0b0d12"/>
      <circle cx="5.1" cy="-0.7" r="0.45" fill="#ffffff"/>
      <ellipse cx="0" cy="4.2" rx="4.4" ry="3.1" fill="${CREAM}"/>
      <ellipse cx="0" cy="2.9" rx="2.1" ry="1.4" fill="${FUR_DARK}"/>
      <path d="M-11.4,-4.4 Q0,-8 11.4,-4.4 L10.9,-2.2 Q0,-5.6 -10.9,-2.2 Z" fill="${ACC}"/>
    </g>`;
  }

  function raccoonTail(x, y, rotDeg = 0, flip = 1) {
    return `<g transform="translate(${x},${y}) rotate(${rotDeg}) scale(${flip},1)">
      <path d="M0,0 C12,-4 20,-14 26,-16 C30,-17 31,-11 26,-5 C19,3 9,8 0,5 Z" fill="${FUR}"/>
      <path d="M7,-2 L10,5 M14,-7 L18,1 M21,-13 L25,-7" stroke="${FUR_DARK}" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="27" cy="-12" r="3" fill="${FUR_DARK}"/>
    </g>`;
  }

  function musclePulse(cx, cy, r = 9, dur = "3s", kt = "0;0.45;0.55;1") {
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.7}" fill="${ACC}" fill-opacity="0.16" stroke="${ACC}" stroke-width="1.2" opacity="0.2">
        <animate attributeName="r" values="${r * 0.6};${r * 1.15};${r * 1.15};${r * 0.6}" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.18;0.72;0.72;0.18" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </circle>
    </g>`;
  }

  function weightStack(x, y, w = 22, plates = 5, liftPx = 14, dur = "3s", kt = "0;0.42;0.58;1") {
    const rows = [];
    for (let i = 0; i < plates; i++) {
      rows.push(`<rect x="${x}" y="${y + i * 7}" width="${w}" height="5" rx="1.5" fill="${i === 0 ? EQUIP_LIGHT : EQUIP}" stroke="${EQUIP_DARK}" stroke-width="0.8"/>`);
    }
    return `<g>
      <rect x="${x - 3}" y="${y - 24}" width="${w + 6}" height="${plates * 7 + 30}" rx="3" fill="rgba(15,23,42,0.55)" stroke="${EQUIP}" stroke-width="1"/>
      <line x1="${x + w / 2}" y1="${y - 22}" x2="${x + w / 2}" y2="${y + plates * 7 + 4}" stroke="${EQUIP_DARK}" stroke-width="2"/>
      <g>
        ${rows.join("")}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-${liftPx};0,-${liftPx};0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
    </g>`;
  }

  function dumbbell(x, y, angle = 0) {
    return `<g transform="translate(${x},${y}) rotate(${angle})">
      <line x1="-9" y1="0" x2="9" y2="0" stroke="${CREAM}" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="-11" y="-5" width="4.5" height="10" rx="1.5" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="1.3"/>
      <rect x="6.5" y="-5" width="4.5" height="10" rx="1.5" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="1.3"/>
    </g>`;
  }

  function ezBarEnd(x, y) {
    return `<g transform="translate(${x},${y})">
      <path d="M-12,-2 L-6,2 L0,-2 L6,2 L12,-2" fill="none" stroke="${CREAM}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="8.5" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="2.1"/>
      <circle cx="0" cy="0" r="2.6" fill="${ACC}"/>
    </g>`;
  }

  function svgShell(label, inner, tempoTag) {
    const tag = tempoTag
      ? `<g transform="translate(242,12)">
           <rect width="66" height="20" rx="10" fill="rgba(120,176,67,0.14)" stroke="${ACC}" stroke-opacity="0.45" stroke-width="1"/>
           <text x="33" y="13.5" text-anchor="middle" font-size="9.5" font-weight="600" fill="${ACC}" font-family="system-ui,Segoe UI,sans-serif">${escapeHTML(tempoTag)}</text>
         </g>`
      : "";

    const mascotBadge = `<g transform="translate(12,12)">
      <rect width="84" height="19" rx="9.5" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
      <circle cx="11" cy="9.5" r="3.5" fill="${ACC}"/>
      <text x="19" y="12.8" font-size="9" font-weight="600" fill="#cbd5e1" font-family="system-ui,Segoe UI,sans-serif">Mapache Coach</text>
    </g>`;

    return `<svg class="buff-preview-svg" viewBox="0 0 320 190" width="100%" role="img" aria-label="${escapeHTML(label)}" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:12px;background:#0b0d12;border:1px solid rgba(148,163,184,0.14);">
      <rect width="320" height="190" rx="12" fill="#0b0d12"/>
      <g stroke="rgba(148,163,184,0.045)" stroke-width="1">
        <line x1="0" y1="48" x2="320" y2="48"/>
        <line x1="0" y1="96" x2="320" y2="96"/>
        <line x1="0" y1="144" x2="320" y2="144"/>
        <line x1="80" y1="0" x2="80" y2="190"/>
        <line x1="160" y1="0" x2="160" y2="190"/>
        <line x1="240" y1="0" x2="240" y2="190"/>
      </g>
      <ellipse cx="160" cy="112" rx="98" ry="52" fill="${ACC}" fill-opacity="0.042"/>
      <line x1="22" y1="166" x2="298" y2="166" stroke="rgba(148,163,184,0.22)" stroke-width="1.5" stroke-linecap="round"/>
      ${mascotBadge}
      ${tag}
      ${inner}
    </svg>`;
  }

  function arrowDown(x, y1, y2) {
    return `<g stroke="${ACC}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.78">
      <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke-dasharray="3 3"/>
      <polyline points="${x - 3.5},${y2 - 4.5} ${x},${y2} ${x + 3.5},${y2 - 4.5}" fill="none"/>
    </g>`;
  }

  function arrowUp(x, y1, y2) {
    return `<g stroke="${ACC}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.78">
      <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke-dasharray="3 3"/>
      <polyline points="${x - 3.5},${y2 + 4.5} ${x},${y2} ${x + 3.5},${y2 + 4.5}" fill="none"/>
    </g>`;
  }

  function arrowRight(x1, x2, y) {
    return `<g stroke="${ACC}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.78">
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke-dasharray="3 3"/>
      <polyline points="${x2 - 4.5},${y - 3.5} ${x2},${y} ${x2 - 4.5},${y + 3.5}" fill="none"/>
    </g>`;
  }

  function arrowLeft(x1, x2, y) {
    return `<g stroke="${ACC}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.78">
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke-dasharray="3 3"/>
      <polyline points="${x2 + 4.5},${y - 3.5} ${x2},${y} ${x2 + 4.5},${y + 3.5}" fill="none"/>
    </g>`;
  }

  /* ==========================================================================
     18 BUILDERS SVG BIOMECÁNICOS (Athletic 300M + Accesorios reales)
     ========================================================================== */
  const SVG_BUILDERS = {
    /* 1. Jalón al pecho 300M: muslos trabados bajo rodillo, pesas suben, barra al pecho */
    lat_pulldown: () => {
      const dur = "3.2s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Torre polea alta Athletic 300M + pila de pesas -->
      <rect x="64" y="20" width="8" height="146" rx="3" fill="${EQUIP}"/>
      <rect x="64" y="20" width="110" height="7" rx="3" fill="${EQUIP}"/>
      ${weightStack(46, 122, 22, 5, 18, dur, kt)}
      <circle cx="164" cy="30" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP_LIGHT}" stroke-width="1.8"/>
      <!-- Banco y rodillo bloqueador de muslos -->
      <rect x="130" y="130" width="68" height="9" rx="4" fill="${EQUIP}"/>
      <rect x="160" y="139" width="8" height="27" fill="${EQUIP}"/>
      <rect x="122" y="114" width="6" height="52" rx="2" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="1"/>
      <!-- Pulso dorsal -->
      ${musclePulse(149, 98, 9, dur, kt)}
      ${musclePulse(179, 98, 9, dur, kt)}
      <!-- Guía fantasma destino barra -->
      <line x1="120" y1="80" x2="208" y2="80" stroke="${ACC}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.28"/>
      <!-- Mapache sentado frontal -->
      ${raccoonTail(172, 126, -8, 1)}
      <path d="M148,130 L146,162 M180,130 L182,162" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
      <rect x="150" y="84" width="28" height="44" rx="10" fill="${BODY}"/>
      <!-- Rodillos de muslo por delante bloqueando las piernas -->
      <rect x="132" y="119" width="24" height="8" rx="4" fill="${EQUIP_LIGHT}"/>
      <rect x="172" y="119" width="24" height="8" rx="4" fill="${EQUIP_LIGHT}"/>
      ${raccoonHead(164, 67, 11.5, "front")}
      <!-- Cable vertical conectado al centro de la barra -->
      <line x1="164" y1="36" x2="164" y2="44" stroke="${ACC}" stroke-width="1.8" opacity="0.8">
        <animate attributeName="y2" values="44;80;80;44" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Brazos articulados (hombro -> codo -> mano en barra) -->
      <g style="${GLOW}" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M150,86 L138,68 L128,44">
          <animate attributeName="d" values="M150,86 L138,68 L128,44;M150,86 L134,106 L128,80;M150,86 L134,106 L128,80;M150,86 L138,68 L128,44" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
        <path d="M178,86 L190,68 L200,44">
          <animate attributeName="d" values="M178,86 L190,68 L200,44;M178,86 L194,106 L200,80;M178,86 L194,106 L200,80;M178,86 L190,68 L200,44" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
      </g>
      <!-- Barra jalón -->
      <line x1="120" y1="44" x2="208" y2="44" stroke="${CREAM}" stroke-width="4" stroke-linecap="round">
        <animate attributeName="y1" values="44;80;80;44" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="44;80;80;44" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <circle cx="128" cy="44" r="3" fill="${ACC}">
        <animate attributeName="cy" values="44;80;80;44" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </circle>
      <circle cx="200" cy="44" r="3" fill="${ACC}">
        <animate attributeName="cy" values="44;80;80;44" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </circle>
      ${arrowDown(224, 46, 84)}`;
    },

    /* 2. Remo pecho apoyado — Pec-Deck al revés 300M */
    seated_row: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Torre y pila de pesas 300M -->
      <rect x="58" y="28" width="9" height="138" rx="3" fill="${EQUIP}"/>
      <rect x="58" y="28" width="44" height="7" rx="3" fill="${EQUIP}"/>
      ${weightStack(34, 122, 20, 5, 16, dur, kt)}
      <!-- Respaldo vertical (apoyo de pecho) y asiento -->
      <rect x="94" y="64" width="10" height="66" rx="4" fill="${EQUIP_LIGHT}"/>
      <rect x="94" y="128" width="58" height="10" rx="4" fill="${EQUIP}"/>
      <rect x="120" y="138" width="8" height="28" fill="${EQUIP}"/>
      <!-- Guía fantasma de codo atrás -->
      <circle cx="152" cy="84" r="5" fill="none" stroke="${ACC}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.4"/>
      <!-- Pulso romboides / espalda media -->
      ${musclePulse(132, 82, 10, dur, kt)}
      <!-- Mapache sentado al revés con pecho apoyado contra el respaldo -->
      ${raccoonTail(126, 126, 12, 1)}
      <path d="M128,128 L152,130 L156,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M114,76 L126,128" stroke="${BODY}" stroke-width="10" stroke-linecap="round"/>
      ${raccoonHead(112, 56, 11.5, "left")}
      <!-- Pivote superior de palanca Pec-Deck al revés -->
      <circle cx="62" cy="36" r="5" fill="${EQUIP_DARK}" stroke="${EQUIP_LIGHT}" stroke-width="1.8"/>
      <!-- Brazo pivote rígido conectado al agarre -->
      <line x1="62" y1="36" x2="76" y2="82" stroke="${EQUIP_LIGHT}" stroke-width="4" stroke-linecap="round">
        <animate attributeName="x2" values="76;112;112;76" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="82;86;86;82" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Manija vertical -->
      <line x1="76" y1="74" x2="76" y2="90" stroke="${ACC}" stroke-width="4" stroke-linecap="round">
        <animate attributeName="x1" values="76;112;112;76" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="x2" values="76;112;112;76" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y1" values="74;78;78;74" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="90;94;94;90" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Brazo del mapache: hombro (116,78) -> codo atrás -> mano en manija -->
      <path style="${GLOW}" d="M116,78 L96,81 L76,82" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M116,78 L96,81 L76,82;M116,78 L152,84 L112,86;M116,78 L152,84 L112,86;M116,78 L96,81 L76,82" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      ${arrowRight(142, 198, 62)}`;
    },

    /* 3. Press pecho sentado / Pec-Deck 300M (reemplaza cable de pie) */
    chest_press: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Torre y pila de pesas 300M -->
      <rect x="64" y="24" width="9" height="142" rx="3" fill="${EQUIP}"/>
      <rect x="64" y="24" width="60" height="7" rx="3" fill="${EQUIP}"/>
      ${weightStack(40, 122, 20, 5, 16, dur, kt)}
      <!-- Respaldo y asiento sentado 300M -->
      <rect x="86" y="58" width="10" height="72" rx="4" fill="${EQUIP_LIGHT}"/>
      <rect x="86" y="128" width="60" height="10" rx="4" fill="${EQUIP}"/>
      <rect x="110" y="138" width="8" height="28" fill="${EQUIP}"/>
      <!-- Guía fantasma empuje horizontal -->
      <line x1="126" y1="84" x2="176" y2="84" stroke="${ACC}" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.35"/>
      <!-- Pulso pectoral -->
      ${musclePulse(118, 82, 10, dur, kt)}
      <!-- Mapache sentado mirando derecha -->
      ${raccoonTail(112, 126, 18, -1)}
      <path d="M114,128 L146,130 L152,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M106,76 L112,128" stroke="${BODY}" stroke-width="10" stroke-linecap="round"/>
      ${raccoonHead(108, 57, 11.5, "right")}
      <!-- Pivote superior palanca de press -->
      <circle cx="116" cy="32" r="5" fill="${EQUIP_DARK}" stroke="${EQUIP_LIGHT}" stroke-width="1.8"/>
      <!-- Palanca frontal vertical oscilante -->
      <line x1="116" y1="32" x2="128" y2="84" stroke="${EQUIP_LIGHT}" stroke-width="4" stroke-linecap="round">
        <animate attributeName="x2" values="128;176;176;128" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="84;82;82;84" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <line x1="128" y1="76" x2="128" y2="92" stroke="${ACC}" stroke-width="4" stroke-linecap="round">
        <animate attributeName="x1" values="128;176;176;128" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="x2" values="128;176;176;128" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y1" values="76;74;74;76" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="92;90;90;92" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Brazo empujando horizontalmente: hombro (108,78) -> codo -> mano -->
      <path style="${GLOW}" d="M108,78 L96,86 L128,84" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M108,78 L96,86 L128,84;M108,78 L142,82 L176,82;M108,78 L142,82 L176,82;M108,78 L96,86 L128,84" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      ${arrowRight(146, 206, 60)}`;
    },

    /* 4. Extensión tríceps polea alta: brazo superior fijo vertical, antebrazo baja de 90° a ~180° */
    tricep_pushdown: () => {
      const dur = "2.7s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Torre polea alta Athletic 300M + pila de pesas -->
      <rect x="86" y="20" width="9" height="146" rx="3" fill="${EQUIP}"/>
      <rect x="86" y="20" width="70" height="7" rx="3" fill="${EQUIP}"/>
      ${weightStack(60, 122, 22, 5, 16, dur, kt)}
      <circle cx="146" cy="30" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP_LIGHT}" stroke-width="1.8"/>
      <!-- Arco fantasma de extensión hacia abajo -->
      <path d="M140,86 A34,34 0 0,0 156,140" fill="none" stroke="${ACC}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.35"/>
      <!-- Pulso tríceps -->
      ${musclePulse(174, 92, 8.5, dur, kt)}
      <!-- Mapache de pie -->
      ${raccoonTail(180, 118, 10, 1)}
      <path d="M174,72 L180,118 L174,162 M180,118 L194,162" fill="none" stroke="${BODY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(173, 55, 11.5, "left")}
      <!-- Brazo superior vertical FIJO pegado al costado -->
      <line x1="174" y1="76" x2="168" y2="108" stroke="${BODY}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="168" cy="108" r="2.6" fill="${CREAM}" opacity="0.7"/>
      <!-- Cable conectado verticalmente a la mano -->
      <line x1="146" y1="36" x2="140" y2="86" stroke="${ACC}" stroke-width="1.7" opacity="0.82">
        <animate attributeName="x2" values="140;158;158;140" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="86;140;140;86" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Antebrazo + cuerda extendiendo hacia ABAJO -->
      <path style="${GLOW}" d="M168,108 L140,86" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round">
        <animate attributeName="d" values="M168,108 L140,86;M168,108 L158,140;M168,108 L158,140;M168,108 L140,86" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <circle cx="140" cy="86" r="4" fill="${ACC}">
        <animate attributeName="cx" values="140;158;158;140" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="cy" values="86;140;140;86" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </circle>
      ${arrowDown(118, 92, 138)}`;
    },

    /* 5. Ab riel curvo: el carro de rodillas recorre EXACTAMENTE la curva del riel */
    ab_crunch: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      const railPath = "M 78,150 Q 168,154 242,74";
      const motionPath = "M 117,148 Q 160,141 196,115";
      return `
      <!-- Estructura ab riel curvo -->
      <line x1="232" y1="84" x2="232" y2="166" stroke="${EQUIP}" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="108" y1="154" x2="108" y2="166" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
      <path d="${railPath}" fill="none" stroke="${EQUIP_DARK}" stroke-width="10" stroke-linecap="round"/>
      <path d="${railPath}" fill="none" stroke="${EQUIP_LIGHT}" stroke-width="5" stroke-linecap="round"/>
      <!-- Guía fantasma de recorrido sobre el riel -->
      <path d="${motionPath}" fill="none" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.48"/>
      <!-- Pulso recto abdominal -->
      ${musclePulse(168, 92, 10, dur, kt)}
      <!-- Soporte superior + manillar fijo -->
      <line x1="232" y1="74" x2="206" y2="66" stroke="${EQUIP_LIGHT}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Antebrazos/manos anclados al manillar -->
      <path d="M192,68 L206,70 L216,65" fill="none" stroke="${BODY}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(188, 53, 11, "right")}
      <!-- Carro de rodillas deslizándose sobre la curva EXACTA del riel -->
      <g>
        <rect x="-12" y="-6" width="24" height="7" rx="3.5" fill="${EQUIP_LIGHT}" stroke="${ACC}" stroke-width="1.3"/>
        <circle cx="-6" cy="3" r="2.8" fill="${ACC}"/>
        <circle cx="6" cy="3" r="2.8" fill="${ACC}"/>
        <animateMotion path="${motionPath}" keyPoints="0;1;1;0" keyTimes="${kt}" calcMode="linear" rotate="auto" dur="${dur}" repeatCount="indefinite"/>
      </g>
      <!-- Torso y piernas sincronizadas: manos fijas, rodillas sobre el carro -->
      <path style="${GLOW}" d="M192,68 Q154,84 140,108 L117,140 L94,148" fill="none" stroke="${ACC}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M192,68 Q154,84 140,108 L117,140 L94,148;M192,68 Q162,76 156,102 L156,129 L136,142;M192,68 Q174,72 178,94 L196,107 L178,128;M192,68 Q174,72 178,94 L196,107 L178,128;M192,68 Q162,76 156,102 L156,129 L136,142;M192,68 Q154,84 140,108 L117,140 L94,148" keyTimes="0;0.21;0.42;0.58;0.79;1" dur="${dur}" repeatCount="indefinite"/>
      </path>
      ${arrowUp(104, 126, 94)}`;
    },

    /* 6. Sentadilla búlgara con mancuernas ajustables */
    bulgarian_split: () => {
      const dur = "3.2s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Banco trasero firme -->
      <rect x="70" y="122" width="46" height="9" rx="4" fill="${EQUIP_LIGHT}"/>
      <rect x="78" y="131" width="6" height="35" fill="${EQUIP}"/>
      <rect x="104" y="131" width="6" height="35" fill="${EQUIP}"/>
      <!-- Guía vertical de profundidad -->
      <line x1="156" y1="96" x2="156" y2="124" stroke="${ACC}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.38"/>
      <!-- Pulso cuádriceps / glúteo -->
      ${musclePulse(174, 114, 10, dur, kt)}
      <!-- Pierna delantera (rodilla sobre tobillo) -->
      <path style="${GLOW}" d="M156,96 L188,118 L190,162" fill="none" stroke="${ACC}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M156,96 L188,118 L190,162;M156,120 L192,126 L190,162;M156,120 L192,126 L190,162;M156,96 L188,118 L190,162" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <!-- Pierna trasera apoyada en banco -->
      <path d="M156,96 L124,124 L98,118" fill="none" stroke="${BODY_DIM}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M156,96 L124,124 L98,118;M156,120 L124,140 L98,118;M156,120 L124,140 L98,118;M156,96 L124,124 L98,118" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <!-- Torso y cabeza -->
      <g>
        ${raccoonTail(156, 96, 18, -1)}
        <path d="M162,56 L156,96" stroke="${BODY}" stroke-width="7" stroke-linecap="round"/>
        <line x1="160" y1="68" x2="162" y2="102" stroke="${BODY}" stroke-width="4.5" stroke-linecap="round"/>
        ${dumbbell(162, 106, 0)}
        ${raccoonHead(162, 42, 11.5, "right")}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,24;0,24;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowDown(226, 62, 116)}`;
    },

    /* 7. Módulo inferior 300M: curl femoral de pie (muslo apoyado, pierna pivota atrás/arriba) */
    leg_curl: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Torre y pila de pesas 300M -->
      <rect x="74" y="28" width="9" height="138" rx="3" fill="${EQUIP}"/>
      ${weightStack(48, 122, 22, 5, 16, dur, kt)}
      <!-- Agarre frontal + rodillo de apoyo del muslo -->
      <line x1="83" y1="84" x2="112" y2="80" stroke="${EQUIP_LIGHT}" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="130" y="114" width="12" height="18" rx="5" fill="${EQUIP_LIGHT}"/>
      <line x1="83" y1="122" x2="130" y2="122" stroke="${EQUIP}" stroke-width="4"/>
      <!-- Polea baja -->
      <circle cx="88" cy="148" r="5" fill="${EQUIP_DARK}" stroke="${EQUIP_LIGHT}" stroke-width="1.8"/>
      <!-- Arco fantasma de recorrido del tobillo -->
      <path d="M148,162 A34,34 0 0,0 182,124" fill="none" stroke="${ACC}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.38"/>
      <!-- Pulso isquiotibiales -->
      ${musclePulse(157, 114, 9.5, dur, kt)}
      <!-- Mapache de pie mirando izquierda -->
      ${raccoonTail(146, 100, -10, 1)}
      <!-- Pierna de apoyo firme -->
      <path d="M146,100 L146,162" stroke="${BODY_DIM}" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Torso y brazos sujetos al agarre -->
      <path d="M140,66 L146,100" stroke="${BODY}" stroke-width="8.5" stroke-linecap="round"/>
      <path d="M138,74 L112,80" stroke="${BODY}" stroke-width="4.5" stroke-linecap="round"/>
      ${raccoonHead(138, 49, 11.5, "left")}
      <!-- Muslo trabajando FIJO apoyado en el rodillo -->
      <line x1="146" y1="100" x2="146" y2="128" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="146" cy="128" r="2.6" fill="${CREAM}" opacity="0.75"/>
      <!-- Cable conectado al rodillo/tobillera -->
      <line x1="88" y1="148" x2="148" y2="162" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.72">
        <animate attributeName="x2" values="148;182;182;148" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="162;124;124;162" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Pantorrilla pivotando atrás/arriba desde la rodilla (146,128) -->
      <path style="${GLOW}" d="M146,128 L148,162" fill="none" stroke="${ACC}" stroke-width="5.5" stroke-linecap="round">
        <animate attributeName="d" values="M146,128 L148,162;M146,128 L172,152;M146,128 L182,124;M146,128 L182,124;M146,128 L172,152;M146,128 L148,162" keyTimes="0;0.21;0.42;0.58;0.79;1" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <circle cx="148" cy="162" r="4.5" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="2">
        <animate attributeName="cx" values="148;172;182;182;172;148" keyTimes="0;0.21;0.42;0.58;0.79;1" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="cy" values="162;152;124;124;152;162" keyTimes="0;0.21;0.42;0.58;0.79;1" dur="${dur}" repeatCount="indefinite"/>
      </circle>
      ${arrowUp(204, 152, 114)}`;
    },

    /* 8. Hip Thrust / Puente de glúteo con Barra Z (sin sujetador de pie) */
    hip_thrust: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Colchoneta -->
      <rect x="44" y="156" width="232" height="7" rx="3.5" fill="${EQUIP}"/>
      <!-- Guía fantasma de alineación hombro-cadera-rodilla arriba -->
      <line x1="96" y1="148" x2="192" y2="100" stroke="${ACC}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.38"/>
      <!-- Pulso glúteo -->
      ${musclePulse(144, 128, 10, dur, kt)}
      <!-- Cola apoyada detrás de la cadera -->
      <g>
        ${raccoonTail(144, 148, 22, -1)}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-24;0,-24;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      <!-- Torso: hombros fijos en colchoneta (96,148), cadera empuja arriba -->
      <line style="${GLOW}" x1="96" y1="148" x2="144" y2="148" stroke="${ACC}" stroke-width="7.5" stroke-linecap="round">
        <animate attributeName="y2" values="148;124;124;148" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Piernas: cadera -> rodilla -> pie plantado en (210,154) -->
      <path style="${GLOW}" d="M144,148 L184,110 L210,154" fill="none" stroke="${ACC}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M144,148 L184,110 L210,154;M144,124 L192,100 L210,154;M144,124 L192,100 L210,154;M144,148 L184,110 L210,154" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <!-- Pie plantado firme -->
      <rect x="205" y="152" width="16" height="5" rx="2.5" fill="${BODY}"/>
      <!-- Cabeza sobre colchoneta mirando hacia la cadera/rodillas -->
      ${raccoonHead(76, 140, 11, "right")}
      <!-- Brazo sujetando la Barra Z sobre el pliegue de la cadera -->
      <line x1="96" y1="148" x2="144" y2="142" stroke="${BODY}" stroke-width="4.5" stroke-linecap="round">
        <animate attributeName="y2" values="142;118;118;142" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Barra Z descansando sobre la cadera -->
      <g style="${GLOW}">
        ${ezBarEnd(144, 140)}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-24;0,-24;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowUp(236, 144, 98)}`;
    },

    /* Alias legado para cualquier referencia previa a glute_kickback */
    glute_kickback: () => SVG_BUILDERS.hip_thrust(),

    /* 9. Elevación de rodillas en barra de puerta */
    hanging_knee: () => {
      const dur = "2.9s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Barra de puerta -->
      <rect x="74" y="20" width="172" height="7" rx="3.5" fill="${EQUIP_LIGHT}"/>
      <rect x="74" y="20" width="7" height="146" fill="${EQUIP}" opacity="0.45"/>
      <rect x="239" y="20" width="7" height="146" fill="${EQUIP}" opacity="0.45"/>
      <!-- Guía fantasma arco rodillas -->
      <path d="M160,136 A26,26 0 0,0 160,94" fill="none" stroke="${ACC}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.35"/>
      <!-- Pulso abdomen inferior -->
      ${musclePulse(160, 96, 10, dur, kt)}
      <!-- Mapache colgado con escápulas activas -->
      ${raccoonTail(162, 102, 16, 1)}
      <path d="M138,26 L142,60 L160,66 L178,60 L182,26" fill="none" stroke="${BODY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="160" y1="66" x2="160" y2="104" stroke="${BODY}" stroke-width="7.5" stroke-linecap="round"/>
      ${raccoonHead(160, 52, 11.5, "front")}
      <!-- Piernas/rodillas elevándose con retroversión pélvica -->
      <g style="${GLOW}" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M155,104 L152,132 L152,154">
          <animate attributeName="d" values="M155,104 L152,132 L152,154;M155,104 L149,90 L149,116;M155,104 L149,90 L149,116;M155,104 L152,132 L152,154" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
        <path d="M165,104 L168,132 L168,154">
          <animate attributeName="d" values="M165,104 L168,132 L168,154;M165,104 L171,90 L171,116;M165,104 L171,90 L171,116;M165,104 L168,132 L168,154" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
      </g>
      ${arrowUp(210, 134, 86)}`;
    },

    /* 10. Caminadora: paso alternado suave con ambas piernas y brazos */
    treadmill: () => {
      const dur = "1.4s";
      return `
      <!-- Caminadora -->
      <path d="M70,148 L228,148 L238,162 L60,162 Z" fill="${EQUIP_DARK}" stroke="${EQUIP_LIGHT}" stroke-width="1.8"/>
      <line x1="214" y1="148" x2="226" y2="70" stroke="${EQUIP_LIGHT}" stroke-width="6" stroke-linecap="round"/>
      <line x1="196" y1="70" x2="236" y2="65" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
      <rect x="206" y="59" width="22" height="8" rx="2" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="1.1"/>
      <!-- Cinta animada -->
      <line x1="84" y1="155" x2="214" y2="155" stroke="${ACC}" stroke-width="2" stroke-dasharray="10 12" opacity="0.82">
        <animate attributeName="stroke-dashoffset" values="0;44" dur="1.4s" repeatCount="indefinite"/>
      </line>
      <!-- Mapache caminando -->
      <g>
        ${raccoonTail(148, 102, 16, -1)}
        <path d="M150,64 L148,104" stroke="${BODY}" stroke-width="7.5" stroke-linecap="round"/>
        <!-- Pierna trasera/izquierda -->
        <path d="M148,104 L132,144" fill="none" stroke="${BODY_DIM}" stroke-width="5.2" stroke-linecap="round">
          <animate attributeName="d" values="M148,104 L130,144;M148,104 L168,144;M148,104 L130,144" dur="${dur}" repeatCount="indefinite"/>
        </path>
        <!-- Pierna delantera/derecha -->
        <path style="${GLOW}" d="M148,104 L168,144" fill="none" stroke="${ACC}" stroke-width="5.5" stroke-linecap="round">
          <animate attributeName="d" values="M148,104 L168,144;M148,104 L130,144;M148,104 L168,144" dur="${dur}" repeatCount="indefinite"/>
        </path>
        <!-- Brazada natural -->
        <path d="M150,74 L164,96" fill="none" stroke="${BODY}" stroke-width="4.5" stroke-linecap="round">
          <animate attributeName="d" values="M150,74 L166,94;M150,74 L136,94;M150,74 L166,94" dur="${dur}" repeatCount="indefinite"/>
        </path>
        ${raccoonHead(152, 49, 11.5, "right")}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-3;0,0;0,-3;0,0" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowRight(96, 146, 86)}`;
    },

    /* 11. Dominadas en barra de puerta: manos fijas en barra, cuerpo sube y baja */
    pullup: () => {
      const dur = "3.2s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Barra de puerta -->
      <rect x="74" y="22" width="172" height="7" rx="3.5" fill="${EQUIP_LIGHT}"/>
      <rect x="74" y="22" width="7" height="144" fill="${EQUIP}" opacity="0.45"/>
      <rect x="239" y="22" width="7" height="144" fill="${EQUIP}" opacity="0.45"/>
      <!-- Pulso dorsal -->
      ${musclePulse(146, 98, 9, dur, kt)}
      ${musclePulse(174, 98, 9, dur, kt)}
      <!-- Manos fijas en barra -->
      <circle cx="132" cy="26" r="3.2" fill="${ACC}"/>
      <circle cx="188" cy="26" r="3.2" fill="${ACC}"/>
      <!-- Brazos articulados (manos clavadas en barra) -->
      <g style="${GLOW}" fill="none" stroke="${ACC}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M132,26 L138,60 L146,84">
          <animate attributeName="d" values="M132,26 L138,60 L146,84;M132,26 L124,62 L146,52;M132,26 L124,62 L146,52;M132,26 L138,60 L146,84" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
        <path d="M188,26 L182,60 L174,84">
          <animate attributeName="d" values="M188,26 L182,60 L174,84;M188,26 L196,62 L174,52;M188,26 L196,62 L174,52;M188,26 L182,60 L174,84" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
      </g>
      <!-- Cuerpo subiendo -->
      <g>
        ${raccoonTail(166, 120, 18, 1)}
        <rect x="147" y="84" width="26" height="40" rx="10" fill="${BODY}"/>
        <path d="M154,124 L152,154 M166,124 L168,154" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
        ${raccoonHead(160, 68, 11.5, "front")}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-32;0,-32;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowUp(216, 104, 52)}`;
    },

    /* 12. Facepull polea alta 300M: codos altos tirando hacia la frente */
    facepull: () => {
      const dur = "2.9s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Torre y pila de pesas 300M -->
      <rect x="64" y="20" width="9" height="146" rx="3" fill="${EQUIP}"/>
      ${weightStack(38, 122, 22, 5, 16, dur, kt)}
      <circle cx="77" cy="52" r="5.5" fill="${EQUIP_DARK}" stroke="${EQUIP_LIGHT}" stroke-width="1.8"/>
      <!-- Pulso deltoide posterior -->
      ${musclePulse(178, 72, 9.5, dur, kt)}
      <!-- Mapache de pie mirando izquierda -->
      ${raccoonTail(180, 116, 10, 1)}
      <path d="M180,72 L180,118 L168,162 M180,118 L196,162" fill="none" stroke="${BODY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(180, 54, 11.5, "left")}
      <!-- Cable conectado al agarre -->
      <line x1="82" y1="52" x2="122" y2="62" stroke="${ACC}" stroke-width="1.7" opacity="0.82">
        <animate attributeName="x2" values="122;160;160;122" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="62;54;54;62" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Brazo tirando con codo alto hacia la frente -->
      <path style="${GLOW}" d="M178,74 L152,68 L122,62" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M178,74 L152,68 L122,62;M178,74 L196,60 L160,54;M178,74 L196,60 L160,54;M178,74 L152,68 L122,62" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <circle cx="122" cy="62" r="4" fill="${ACC}">
        <animate attributeName="cx" values="122;160;160;122" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="cy" values="62;54;54;62" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </circle>
      ${arrowRight(114, 158, 36)}`;
    },

    /* 13. Predicador Banco Scott 300M + Barra Z curva */
    bicep_curl: () => {
      const dur = "3.2s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Banco Scott / Predicador 300M -->
      <rect x="74" y="130" width="48" height="9" rx="4" fill="${EQUIP}"/>
      <rect x="94" y="139" width="7" height="27" fill="${EQUIP}"/>
      <!-- Estructura soporte + cojín inclinado Scott -->
      <line x1="146" y1="98" x2="146" y2="166" stroke="${EQUIP}" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="132" y1="84" x2="164" y2="112" stroke="${EQUIP_LIGHT}" stroke-width="10" stroke-linecap="round"/>
      <!-- Arco fantasma de recorrido de la Barra Z -->
      <path d="M192,122 A36,36 0 0,0 160,74" fill="none" stroke="${ACC}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.38"/>
      <!-- Pulso bíceps -->
      ${musclePulse(144, 92, 9.5, dur, kt)}
      <!-- Mapache sentado mirando derecha -->
      ${raccoonTail(104, 126, 18, -1)}
      <path d="M104,128 L130,130 L134,162" fill="none" stroke="${BODY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M124,78 L104,128" stroke="${BODY}" stroke-width="9.5" stroke-linecap="round"/>
      ${raccoonHead(124, 59, 11.5, "right")}
      <!-- Brazo superior pegado PLANO al cojín Scott (FIJO) -->
      <line x1="128" y1="80" x2="158" y2="110" stroke="${BODY}" stroke-width="5.2" stroke-linecap="round"/>
      <circle cx="158" cy="110" r="2.6" fill="${CREAM}" opacity="0.75"/>
      <!-- Antebrazo + Barra Z rotando suavemente alrededor del codo (158,110) -->
      <g style="${GLOW}">
        <line x1="158" y1="110" x2="194" y2="110" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        ${ezBarEnd(194, 110)}
        <animateTransform attributeName="transform" type="rotate" values="18 158 110;-84 158 110;-84 158 110;18 158 110" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowUp(216, 112, 62)}`;
    },

    /* 14. Elevaciones laterales con mancuernas ajustables (máx 90° altura hombro) */
    lateral_raise: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Vista frontal mapache -->
      <!-- Guía fantasma horizontal hasta 90° (altura hombro) -->
      <line x1="92" y1="74" x2="132" y2="74" stroke="${ACC}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.32"/>
      <line x1="188" y1="74" x2="228" y2="74" stroke="${ACC}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.32"/>
      <path d="M126,116 A44,44 0 0,1 96,74" fill="none" stroke="${ACC}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.3"/>
      <path d="M194,116 A44,44 0 0,0 224,74" fill="none" stroke="${ACC}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.3"/>
      <!-- Pulso deltoides laterales -->
      ${musclePulse(140, 74, 9, dur, kt)}
      ${musclePulse(180, 74, 9, dur, kt)}
      ${raccoonTail(164, 108, 18, 1)}
      <rect x="147" y="66" width="26" height="46" rx="10" fill="${BODY}"/>
      <path d="M152,112 L146,162 M168,112 L174,162" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      ${raccoonHead(160, 48, 12, "front")}
      <!-- Brazo izquierdo + mancuerna (tope 90° altura hombro) -->
      <g style="${GLOW}">
        <line x1="146" y1="74" x2="132" y2="116" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        ${dumbbell(132, 116, 0)}
        <animateTransform attributeName="transform" type="rotate" values="0 146 74;73 146 74;73 146 74;0 146 74" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      <!-- Brazo derecho + mancuerna (tope 90° altura hombro) -->
      <g style="${GLOW}">
        <line x1="174" y1="74" x2="188" y2="116" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        ${dumbbell(188, 116, 0)}
        <animateTransform attributeName="transform" type="rotate" values="0 174 74;-73 174 74;-73 174 74;0 174 74" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowUp(80, 114, 72)}
      ${arrowUp(240, 114, 72)}`;
    },

    /* 15. Oblicuos en Ab riel curvo (mismo recorrido curvo exacto) */
    oblique_twist: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      const railPath = "M 78,150 Q 168,154 242,74";
      const motionPath = "M 117,148 Q 160,141 196,115";
      return `
      <!-- Estructura ab riel curvo -->
      <line x1="232" y1="84" x2="232" y2="166" stroke="${EQUIP}" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="108" y1="154" x2="108" y2="166" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
      <path d="${railPath}" fill="none" stroke="${EQUIP_DARK}" stroke-width="10" stroke-linecap="round"/>
      <path d="${railPath}" fill="none" stroke="${EQUIP_LIGHT}" stroke-width="5" stroke-linecap="round"/>
      <path d="${motionPath}" fill="none" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.45"/>
      <!-- Indicador de rotación diagonal de oblicuos -->
      <path d="M126,100 A24,14 0 0,1 168,92" fill="none" stroke="${ACC}" stroke-width="1.7" stroke-dasharray="3 3" opacity="0.72"/>
      ${musclePulse(164, 96, 10, dur, kt)}
      <!-- Soporte superior + manillar fijo -->
      <line x1="232" y1="74" x2="206" y2="66" stroke="${EQUIP_LIGHT}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M192,68 L206,70 L216,65" fill="none" stroke="${BODY}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(188, 53, 11, "right")}
      <!-- Carro de rodillas con inclinación sobre la curva EXACTA -->
      <g>
        <ellipse cx="0" cy="-2" rx="13" ry="6" fill="${EQUIP_LIGHT}" stroke="${ACC}" stroke-width="1.4"/>
        <circle cx="-6" cy="4" r="2.6" fill="${ACC}"/>
        <circle cx="6" cy="4" r="2.6" fill="${ACC}"/>
        <animateMotion path="${motionPath}" keyPoints="0;1;1;0" keyTimes="${kt}" calcMode="linear" rotate="auto" dur="${dur}" repeatCount="indefinite"/>
      </g>
      <!-- Torso rotado en diagonal + piernas sobre el carro -->
      <path style="${GLOW}" d="M192,68 C162,82 146,106 117,140 L98,149" fill="none" stroke="${ACC}" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M192,68 C162,82 146,106 117,140 L98,149;M192,68 C168,78 160,104 156,129 L136,142;M192,68 C176,74 182,94 196,107 L176,128;M192,68 C176,74 182,94 196,107 L176,128;M192,68 C168,78 160,104 156,129 L136,142;M192,68 C162,82 146,106 117,140 L98,149" keyTimes="0;0.21;0.42;0.58;0.79;1" dur="${dur}" repeatCount="indefinite"/>
      </path>`;
    },

    /* 16. Press de hombro sentado con respaldo: antebrazos VERTICALES bajo mancuernas */
    shoulder_press: () => {
      const dur = "3.0s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Respaldo y asiento -->
      <rect x="144" y="64" width="32" height="68" rx="6" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="1.5"/>
      <rect x="130" y="130" width="60" height="9" rx="4" fill="${EQUIP_LIGHT}"/>
      <rect x="156" y="139" width="8" height="27" fill="${EQUIP}"/>
      <!-- Guía fantasma tope superior -->
      <line x1="118" y1="34" x2="202" y2="34" stroke="${ACC}" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.32"/>
      <!-- Pulso deltoide anterior/medio -->
      ${musclePulse(144, 80, 9, dur, kt)}
      ${musclePulse(176, 80, 9, dur, kt)}
      <!-- Mapache sentado -->
      ${raccoonTail(164, 122, 18, 1)}
      <rect x="147" y="78" width="26" height="50" rx="10" fill="${BODY}"/>
      <path d="M148,130 L140,162 M172,130 L180,162" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      ${raccoonHead(160, 64, 11.5, "front")}
      <!-- Brazo izquierdo: antebrazo SIEMPRE vertical (x_codo == x_muñeca) -->
      <path style="${GLOW}" d="M147,80 L126,90 L126,64" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M147,80 L126,90 L126,64;M147,80 L134,58 L134,34;M147,80 L134,58 L134,34;M147,80 L126,90 L126,64" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <!-- Brazo derecho: antebrazo SIEMPRE vertical -->
      <path style="${GLOW}" d="M173,80 L194,90 L194,64" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M173,80 L194,90 L194,64;M173,80 L186,58 L186,34;M173,80 L186,58 L186,34;M173,80 L194,90 L194,64" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <!-- Mancuernas ajustables alineadas sobre los antebrazos -->
      <g>
        ${dumbbell(126, 64, 0)}
        <animateTransform attributeName="transform" type="translate" values="0,0;8,-30;8,-30;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      <g>
        ${dumbbell(194, 64, 0)}
        <animateTransform attributeName="transform" type="translate" values="0,0;-8,-30;-8,-30;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowUp(224, 84, 34)}`;
    },

    /* 17. Peso muerto rumano (PMR) con Barra Z: cadera atrás, columna neutra, barra VERTICAL */
    rdl: () => {
      const dur = "3.2s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Guía vertical de trayectoria de la Barra Z -->
      <line x1="146" y1="98" x2="146" y2="152" stroke="${ACC}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.38"/>
      <!-- Pulso isquiotibiales / glúteo -->
      ${musclePulse(170, 118, 10, dur, kt)}
      <!-- Piernas: pie fijo en x=158, rodilla semiflexionada, cadera se empuja ATRÁS -->
      <path d="M160,104 L158,134 L158,162" fill="none" stroke="${BODY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
        <animate attributeName="d" values="M160,104 L158,134 L158,162;M186,106 L162,136 L158,162;M186,106 L162,136 L158,162;M160,104 L158,134 L158,162" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </path>
      <!-- Cola -->
      <g>
        ${raccoonTail(160, 104, 16, 1)}
        <animateTransform attributeName="transform" type="translate" values="0,0;26,2;26,2;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      <!-- Columna rígida neutra (bisagra cadera) -->
      <line style="${GLOW}" x1="160" y1="104" x2="158" y2="62" stroke="${ACC}" stroke-width="7" stroke-linecap="round">
        <animate attributeName="x1" values="160;186;186;160" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y1" values="104;106;106;104" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="x2" values="158;148;148;158" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="62;88;88;62" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Cabeza neutra acompañando la columna -->
      <g>
        ${raccoonHead(156, 46, 11.5, "left")}
        <animateTransform attributeName="transform" type="translate" values="0,0;-10,26;-10,26;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      <!-- Brazos cayendo VERTICALES rozando muslos y espinillas -->
      <line x1="158" y1="68" x2="146" y2="108" stroke="${BODY}" stroke-width="4.5" stroke-linecap="round">
        <animate attributeName="x1" values="158;148;148;158" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y1" values="68;88;88;68" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="x2" values="146;146;146;146" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        <animate attributeName="y2" values="108;138;138;108" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </line>
      <!-- Barra Z bajando estrictamente VERTICAL (x=146 constante) -->
      <g style="${GLOW}">
        ${ezBarEnd(146, 108)}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,30;0,30;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
      </g>
      ${arrowRight(188, 224, 104)}`;
    },

    /* 18. Plancha abdominal isométrica */
    plank: () => {
      const dur = "2.8s";
      return `
      <!-- Colchoneta -->
      <rect x="54" y="156" width="212" height="7" rx="3.5" fill="${EQUIP}"/>
      <!-- Línea neutra de alineación -->
      <line x1="88" y1="112" x2="236" y2="144" stroke="${ACC}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.48"/>
      <!-- Pulso core profundo -->
      ${musclePulse(160, 128, 12, dur, "0;0.5;0.5;1")}
      <!-- Mapache en plancha -->
      <g style="${GLOW}">
        ${raccoonTail(172, 129, -12, 1)}
        <path d="M94,116 L100,152 L126,152" fill="none" stroke="${BODY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="96" y1="116" x2="226" y2="140" stroke="${ACC}" stroke-width="6.8" stroke-linecap="round"/>
        <line x1="226" y1="140" x2="232" y2="154" stroke="${BODY}" stroke-width="5" stroke-linecap="round"/>
        ${raccoonHead(82, 106, 11, "left")}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-2;0,0" dur="${dur}" repeatCount="indefinite"/>
      </g>`;
    },

    /* 19. Cindy WOD (Tom Holland): 5 Dominadas -> 10 Flexiones -> 15 Sentadillas */
    cindy_wod: () => {
      const dur = "2.6s";
      const kt = "0;0.42;0.58;1";
      return `
      <!-- Card 1: 5 Dominadas -->
      <g transform="translate(18,42)">
        <rect width="88" height="114" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
        <rect x="8" y="8" width="22" height="18" rx="9" fill="${ACC}"/>
        <text x="19" y="20.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e1905" font-family="system-ui,Segoe UI,sans-serif">5</text>
        <text x="44" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e2e8f0" font-family="system-ui,Segoe UI,sans-serif">Dominadas</text>
        <!-- Barra fija -->
        <line x1="16" y1="36" x2="72" y2="36" stroke="${EQUIP_LIGHT}" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="31" cy="36" r="2.2" fill="${ACC}"/>
        <circle cx="57" cy="36" r="2.2" fill="${ACC}"/>
        <!-- Brazos conectados barra -> hombros -->
        <g fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <path d="M31,36 L34,51 L38,61">
            <animate attributeName="d" values="M31,36 L34,51 L38,61;M31,36 L27,50 L38,47;M31,36 L27,50 L38,47;M31,36 L34,51 L38,61" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
          </path>
          <path d="M57,36 L54,51 L50,61">
            <animate attributeName="d" values="M57,36 L54,51 L50,61;M57,36 L61,50 L50,47;M57,36 L61,50 L50,47;M57,36 L54,51 L50,61" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
          </path>
        </g>
        <!-- Mini Mapache -->
        <g>
          <rect x="38" y="61" width="12" height="17" rx="4.5" fill="${BODY}"/>
          <path d="M41,78 L40,89 M47,78 L48,89" stroke="${BODY}" stroke-width="3.2" stroke-linecap="round"/>
          ${raccoonHead(44, 54, 6.8, "front")}
          <animateTransform attributeName="transform" type="translate" values="0,0;0,-14;0,-14;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </g>
      </g>
      <!-- Flecha 1 -> 2 -->
      <polyline points="109,94 114,99 109,104" fill="none" stroke="${ACC}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>

      <!-- Card 2: 10 Flexiones -->
      <g transform="translate(116,42)">
        <rect width="88" height="114" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
        <rect x="8" y="8" width="24" height="18" rx="9" fill="${ACC}"/>
        <text x="20" y="20.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e1905" font-family="system-ui,Segoe UI,sans-serif">10</text>
        <text x="44" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e2e8f0" font-family="system-ui,Segoe UI,sans-serif">Flexiones</text>
        <!-- Colchoneta -->
        <line x1="12" y1="84" x2="76" y2="84" stroke="${EQUIP}" stroke-width="3" stroke-linecap="round"/>
        <!-- Brazos conectados hombro -> suelo -->
        <path d="M29,63 L27,73 L27,82" fill="none" stroke="${BODY}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" values="M29,63 L27,73 L27,82;M29,73 L36,75 L27,82;M29,73 L36,75 L27,82;M29,63 L27,73 L27,82" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
        <!-- Cuerpo inclinado pivota desde pies (70,82) -->
        <line x1="29" y1="63" x2="70" y2="82" stroke="${ACC}" stroke-width="4.2" stroke-linecap="round">
          <animate attributeName="y1" values="63;73;73;63" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </line>
        <!-- Cabeza -->
        <g>
          ${raccoonHead(21, 58, 6.5, "left")}
          <animateTransform attributeName="transform" type="translate" values="0,0;0,10;0,10;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </g>
      </g>
      <!-- Flecha 2 -> 3 -->
      <polyline points="207,94 212,99 207,104" fill="none" stroke="${ACC}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>

      <!-- Card 3: 15 Sentadillas -->
      <g transform="translate(214,42)">
        <rect width="88" height="114" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
        <rect x="8" y="8" width="24" height="18" rx="9" fill="${ACC}"/>
        <text x="20" y="20.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0e1905" font-family="system-ui,Segoe UI,sans-serif">15</text>
        <text x="44" y="103" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e2e8f0" font-family="system-ui,Segoe UI,sans-serif">Sentadillas</text>
        <!-- Suelo -->
        <line x1="18" y1="86" x2="70" y2="86" stroke="${EQUIP}" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Pierna (cadera -> rodilla -> tobillo) -->
        <path d="M40,62 L44,74 L44,85" fill="none" stroke="${ACC}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
          <animate attributeName="d" values="M40,62 L44,74 L44,85;M32,74 L52,74 L44,85;M32,74 L52,74 L44,85;M40,62 L44,74 L44,85" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </path>
        <!-- Torso, brazo y cabeza -->
        <g>
          <path d="M40,62 L42,46" stroke="${BODY}" stroke-width="4.8" stroke-linecap="round"/>
          <line x1="42" y1="50" x2="55" y2="54" stroke="${BODY}" stroke-width="3" stroke-linecap="round"/>
          ${raccoonHead(43, 39, 6.6, "right")}
          <animateTransform attributeName="transform" type="translate" values="0,0;-8,12;-8,12;0,0" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite"/>
        </g>
      </g>`;
    }
  };

  function getPreview(exId, fallbackName) {
    if (exId && Object.prototype.hasOwnProperty.call(PREVIEWS, exId)) {
      return clonePreview(PREVIEWS[exId]);
    }

    const norm = normalizeText(fallbackName || exId);
    for (let i = 0; i < KEYWORD_RULES.length; i++) {
      if (KEYWORD_RULES[i].re.test(norm)) {
        return clonePreview(PREVIEWS[KEYWORD_RULES[i].ref]);
      }
    }

    return clonePreview(GENERIC_FALLBACK);
  }

  function renderPreviewHTML(preview, title) {
    const p = preview || GENERIC_FALLBACK;
    const svgBuilder = SVG_BUILDERS[p.svgType] || SVG_BUILDERS.chest_press;
    const safeTitle = escapeHTML(title || p.primary || "Vista previa del ejercicio");
    const svgMarkup = svgShell(safeTitle, svgBuilder(), p.tempo);

    const secondaryChips = (Array.isArray(p.secondary) ? p.secondary : [])
      .map(
        (m) =>
          `<span class="preview-chip" style="display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-size:11.5px;color:var(--text-secondary,#cbd5e1);background:var(--bg-input,rgba(255,255,255,0.05));border:1px solid var(--border,rgba(148,163,184,0.18));">${escapeHTML(m)}</span>`
      )
      .join("");

    const stepsHTML = (Array.isArray(p.steps) ? p.steps : [])
      .map(
        (step, idx) =>
          `<li style="display:flex;gap:10px;align-items:flex-start;margin:0;padding:8px 10px;border-radius:10px;background:var(--bg-input,rgba(255,255,255,0.03));border:1px solid var(--border,rgba(148,163,184,0.12));">
             <span style="flex:0 0 22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11.5px;font-weight:700;color:#0e1905;background:var(--accent,#78B043);">${idx + 1}</span>
             <span style="font-size:13px;line-height:1.42;color:var(--text-primary,#f1f5f9);">${escapeHTML(step)}</span>
           </li>`
      )
      .join("");

    const avoidHTML = p.avoid
      ? `<div class="preview-avoid" style="margin-top:12px;padding:10px 12px;border-radius:10px;background:rgba(251,113,133,0.08);border:1px solid rgba(251,113,133,0.28);font-size:12.5px;line-height:1.4;color:#fecdd3;">
           <strong style="color:#fb7185;margin-right:6px;">Evita:</strong>${escapeHTML(p.avoid)}
         </div>`
      : "";

    return `
      <div class="buff-preview" style="display:flex;flex-direction:column;gap:12px;color:var(--text-primary,#f1f5f9);">
        <div class="preview-stage" style="width:100%;overflow:hidden;border-radius:12px;">
          ${svgMarkup}
        </div>
        <div class="preview-controls">
          <button type="button" class="preview-ctrl-btn" data-action="toggle-preview-play" aria-pressed="false">Pausar / Reanudar</button>
          <button type="button" class="preview-ctrl-btn" data-action="toggle-preview-speed" aria-pressed="false">0.5× Lento / 1×</button>
        </div>
        <div class="preview-meta" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:600;color:var(--accent,#78B043);background:rgba(120,176,67,0.14);border:1px solid rgba(120,176,67,0.34);">
            ${escapeHTML(p.primary)}
          </span>
          <span style="display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-size:11.5px;color:var(--text-muted,#94a3b8);background:var(--bg-input,rgba(255,255,255,0.04));border:1px solid var(--border,rgba(148,163,184,0.16));">
            Tempo: ${escapeHTML(p.tempo || "3-1-1")}
          </span>
          ${secondaryChips}
        </div>
        <ol class="preview-steps" style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px;">
          ${stepsHTML}
        </ol>
        ${avoidHTML}
      </div>
    `.trim();
  }

  global.BuffPreviews = {
    getPreview,
    renderPreviewHTML
  };
})(window);
