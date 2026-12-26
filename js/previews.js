/* ==========================================================================
   BuffApp · Previsualizaciones visuales offline de ejercicios (js/previews.js)
   100% offline · Sin dependencias externas · SVG inline con animación sutil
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
        "Fija muslos bajo el rodillo y sujeta la barra más ancho que los hombros.",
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
        "Afirma pies en el suelo, activa el core y retrae ligeramente escápulas.",
        "Empuja al frente juntando suavemente los brazos sin bloquear codos.",
        "Controla el regreso hasta sentir un estiramiento cómodo en el pecho."
      ],
      avoid: "Encoger los hombros hacia las orejas durante el empuje.",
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
        "Apoya rodillas y antebrazos relajando el cuello sobre el soporte.",
        "Exhala mientras enroscas la pelvis llevando rodillas hacia el pecho.",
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
        "Ajusta la tobillera firme y mantén la cadera estable durante la serie.",
        "Flexiona la rodilla acercando el talón al glúteo de forma fluida.",
        "Sostén 1 s en contracción y extiende la pierna lentamente en 3 s."
      ],
      avoid: "Despegar la pelvis o acelerar la bajada perdiendo control.",
      svgType: "leg_curl"
    },
    d2_gluteo_polea: {
      primary: "Glúteo mayor y medio",
      secondary: ["Isquiotibiales", "Estabilizadores de cadera"],
      tempo: "2-2-1",
      steps: [
        "Inclina suavemente el torso con apoyo firme y el abdomen activo.",
        "Lleva la pierna hacia atrás o afuera contrayendo el glúteo con fuerza.",
        "Pausa de 2 s arriba y vuelve lento sin balancear la cadera."
      ],
      avoid: "Arquear la zona lumbar para ganar recorrido extra.",
      svgType: "glute_kickback"
    },
    d2_elev_rodillas: {
      primary: "Abdomen inferior",
      secondary: ["Recto abdominal", "Agarre", "Flexores de cadera"],
      tempo: "2-1-2",
      steps: [
        "Cuelga con hombros activos (sin hundir el cuello) y piernas juntas.",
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
        "Agarra la barra firme y activa escápulas antes de iniciar el tirón.",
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
        "Sujeta el agarre alto y da un paso atrás para tensar el cable.",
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
      avoid: "Encoger los trapecios o balancear la espalda para subir las mancuernas.",
      svgType: "lateral_raise"
    },
    d3_oblicuos_riel: {
      primary: "Oblicuos",
      secondary: ["Recto abdominal", "Transverso"],
      tempo: "2-1-2",
      steps: [
        "Coloca las rodillas en diagonal sobre el cojín manteniendo torso estable.",
        "Gira suavemente la pelvis subiendo en el riel con exhalación controlada.",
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
        "Siéntate con espalda firme y lleva las mancuernas ajustables a la altura de las orejas.",
        "Empuja verticalmente alineando muñecas sobre los codos sin bloquear de golpe.",
        "Desciende en 3 s manteniendo el abdomen activo y sin arquear la lumbar."
      ],
      avoid: "Hiperextender la espalda baja o abrir demasiado los codos hacia atrás.",
      svgType: "shoulder_press"
    },
    d4_pmr: {
      primary: "Isquiotibiales y glúteos",
      secondary: ["Erectores espinales", "Core", "Antebrazos"],
      tempo: "3-1-1",
      steps: [
        "Sujeta la Barra Z curva pegada a los muslos con pies al ancho de cadera.",
        "Con rodillas semiflexionadas, empuja la cadera atrás (bisagra) manteniendo espalda neutra.",
        "Siente el estiramiento en isquios y empuja el suelo contrayendo glúteos al subir."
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
    }
  };

  /* Fallback inteligente por palabras clave para ejercicios sustituidos */
  const KEYWORD_RULES = [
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
  const GLOW = "filter:drop-shadow(0 0 3px rgba(120,176,67,0.32))";
  const FUR = "#737d8c";
  const FUR_DARK = "#1a1f28";
  const CREAM = "#dde4ec";
  const BODY = "#8c96a6";
  const EQUIP = "#475569";
  const EQUIP_DARK = "#1a202c";

  function raccoonHead(cx, cy, r = 11.5, facing = "front") {
    const s = r / 11.5;
    if (facing === "right" || facing === "left") {
      const dir = facing === "left" ? -1 : 1;
      return `<g transform="translate(${cx},${cy}) scale(${dir * s},${s})">
        <!-- Orejas -->
        <polygon points="-8,-6 -10,-16 -1,-9" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
        <polygon points="-7,-7 -8.5,-13 -3,-9" fill="${CREAM}"/>
        <polygon points="1,-8 4,-16 8,-6" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
        <polygon points="2.5,-8.5 4.2,-13 6.6,-7.5" fill="${CREAM}"/>
        <!-- Cabeza base + hocico -->
        <ellipse cx="0" cy="0" rx="11" ry="9.5" fill="${FUR}"/>
        <path d="M5,-1 Q14,0 13.5,3 Q11,6.5 4,5.5 Z" fill="${CREAM}"/>
        <!-- Antifaz clásico de mapache -->
        <path d="M-4,-3 Q3,-5 9,-1 Q8,4 2,3.5 Q-4,3 -4,-3 Z" fill="${FUR_DARK}"/>
        <!-- Ojo expresivo -->
        <circle cx="4.5" cy="-0.2" r="2.1" fill="#f8fafc"/>
        <circle cx="5.2" cy="-0.2" r="1.1" fill="#0b0d12"/>
        <circle cx="5.6" cy="-0.7" r="0.45" fill="#ffffff"/>
        <!-- Nariz -->
        <circle cx="13" cy="2.2" r="1.8" fill="${FUR_DARK}"/>
        <!-- Banda deportiva verde hoja -->
        <path d="M-10.6,-4.2 Q0,-7.8 10.6,-4.2 L10.2,-2.2 Q0,-5.4 -10.2,-2.2 Z" fill="${ACC}"/>
        <path d="M-10.5,-3.2 L-16,-1.2 M-10.5,-3.2 L-15.5,1.2" stroke="${ACC}" stroke-width="1.6" stroke-linecap="round"/>
      </g>`;
    }

    // Vista frontal icónica (Dynamicoon raccoon)
    return `<g transform="translate(${cx},${cy}) scale(${s})">
      <!-- Orejas puntiagudas -->
      <polygon points="-10,-4 -12,-16 -2,-9" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
      <polygon points="-9,-5.5 -10.2,-13 -4,-9" fill="${CREAM}"/>
      <polygon points="10,-4 12,-16 2,-9" fill="${FUR_DARK}" stroke="${FUR}" stroke-width="1"/>
      <polygon points="9,-5.5 10.2,-13 4,-9" fill="${CREAM}"/>
      <!-- Cabeza y mejillas crema -->
      <ellipse cx="0" cy="0" rx="12" ry="9.8" fill="${FUR}"/>
      <ellipse cx="-6.8" cy="3.6" rx="4.2" ry="3.2" fill="${CREAM}"/>
      <ellipse cx="6.8" cy="3.6" rx="4.2" ry="3.2" fill="${CREAM}"/>
      <!-- Antifaz oscuro -->
      <ellipse cx="-5" cy="0" rx="4.4" ry="3.3" fill="${FUR_DARK}"/>
      <ellipse cx="5" cy="0" rx="4.4" ry="3.3" fill="${FUR_DARK}"/>
      <rect x="-3" y="-1.6" width="6" height="3.2" fill="${FUR_DARK}"/>
      <!-- Ojos con brillo -->
      <circle cx="-4.6" cy="-0.2" r="1.9" fill="#f8fafc"/>
      <circle cx="-4.6" cy="-0.2" r="1.05" fill="#0b0d12"/>
      <circle cx="-4.1" cy="-0.7" r="0.45" fill="#ffffff"/>
      <circle cx="4.6" cy="-0.2" r="1.9" fill="#f8fafc"/>
      <circle cx="4.6" cy="-0.2" r="1.05" fill="#0b0d12"/>
      <circle cx="5.1" cy="-0.7" r="0.45" fill="#ffffff"/>
      <!-- Hocico crema + nariz -->
      <ellipse cx="0" cy="4.2" rx="4.4" ry="3.1" fill="${CREAM}"/>
      <ellipse cx="0" cy="2.9" rx="2.1" ry="1.4" fill="${FUR_DARK}"/>
      <!-- Banda deportiva #78B043 -->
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
      <ellipse cx="160" cy="112" rx="95" ry="50" fill="${ACC}" fill-opacity="0.045"/>
      <line x1="24" y1="166" x2="296" y2="166" stroke="rgba(148,163,184,0.22)" stroke-width="1.5" stroke-linecap="round"/>
      ${mascotBadge}
      ${tag}
      ${inner}
    </svg>`;
  }

  function arrowDown(x, y1, y2) {
    return `<g stroke="${ACC}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
      <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke-dasharray="3 3"/>
      <polyline points="${x - 4},${y2 - 5} ${x},${y2} ${x + 4},${y2 - 5}" fill="none"/>
    </g>`;
  }

  function arrowUp(x, y1, y2) {
    return `<g stroke="${ACC}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
      <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke-dasharray="3 3"/>
      <polyline points="${x - 4},${y2 + 5} ${x},${y2} ${x + 4},${y2 + 5}" fill="none"/>
    </g>`;
  }

  function arrowRight(x1, x2, y) {
    return `<g stroke="${ACC}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke-dasharray="3 3"/>
      <polyline points="${x2 - 5},${y - 4} ${x2},${y} ${x2 - 5},${y + 4}" fill="none"/>
    </g>`;
  }

  function arrowLeft(x1, x2, y) {
    return `<g stroke="${ACC}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke-dasharray="3 3"/>
      <polyline points="${x2 + 5},${y - 4} ${x2},${y} ${x2 + 5},${y + 4}" fill="none"/>
    </g>`;
  }

  const SVG_BUILDERS = {
    lat_pulldown: () => `
      <!-- Torre polea alta -->
      <rect x="64" y="18" width="8" height="148" rx="3" fill="${EQUIP}"/>
      <rect x="64" y="18" width="110" height="7" rx="3" fill="${EQUIP}"/>
      <circle cx="164" cy="28" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="2"/>
      <!-- Banco y rodillos -->
      <rect x="132" y="124" width="60" height="9" rx="4" fill="${EQUIP}"/>
      <rect x="156" y="133" width="8" height="33" fill="${EQUIP}"/>
      <rect x="122" y="108" width="20" height="7" rx="3.5" fill="${EQUIP}"/>
      <!-- Mapache sentado -->
      ${raccoonTail(172, 122, -8, 1)}
      <path d="M164,82 L162,123 L136,123 L136,160" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(164, 68, 12, "front")}
      <!-- Movimiento barra + brazos -->
      <g class="anim-move" style="${GLOW}">
        <line x1="164" y1="34" x2="164" y2="52" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7"/>
        <line x1="126" y1="52" x2="202" y2="52" stroke="${ACC}" stroke-width="4" stroke-linecap="round"/>
        <path d="M134,52 L144,82 L164,88 L184,82 L194,52" fill="none" stroke="${ACC}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <animateTransform attributeName="transform" type="translate" values="0,0;0,28;0,0" dur="3s" repeatCount="indefinite"/>
      </g>
      ${arrowDown(222, 54, 96)}
    `,

    seated_row: () => `
      <!-- Athletic Advanced 300M: Respaldo vertical y asiento (usuario sentado al revés) -->
      <rect x="86" y="48" width="12" height="90" rx="4" fill="${EQUIP}"/>
      <rect x="86" y="132" width="64" height="10" rx="4" fill="${EQUIP}"/>
      <rect x="108" y="142" width="8" height="24" fill="${EQUIP}"/>
      <!-- Brazos pivote del Pec-Deck / Press -->
      <rect x="52" y="34" width="10" height="132" rx="3" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="1.8"/>
      <!-- Mapache con el pecho apoyado contra el respaldo -->
      ${raccoonTail(118, 128, 14, 1)}
      <path d="M110,66 L108,128 L142,130 L152,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(112, 52, 11.5, "left")}
      <!-- Brazo del Pec-Deck y tirón horizontal hacia atrás -->
      <g class="anim-move" style="${GLOW}">
        <line x1="60" y1="62" x2="108" y2="82" stroke="${ACC}" stroke-width="3" stroke-linecap="round"/>
        <line x1="108" y1="73" x2="108" y2="91" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M112,78 L144,86 L166,82" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <animateTransform attributeName="transform" type="translate" values="-16,0;20,0;-16,0" dur="2.9s" repeatCount="indefinite"/>
      </g>
      ${arrowRight(140, 206, 62)}
    `,

    chest_press: () => `
      <!-- Marco polea -->
      <rect x="64" y="24" width="9" height="142" rx="3" fill="${EQUIP}"/>
      <circle cx="77" cy="90" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="2"/>
      <!-- Mapache de pie / leve zancada -->
      ${raccoonTail(128, 114, 24, -1)}
      <path d="M142,66 L136,114 L118,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M136,114 L158,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round"/>
      ${raccoonHead(144, 52, 11.5, "right")}
      <!-- Brazo empujando -->
      <g class="anim-move" style="${GLOW}">
        <line x1="83" y1="90" x2="176" y2="90" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.6"/>
        <path d="M140,78 L164,86 L186,86" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="188" cy="86" r="4.5" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="translate" values="-18,0;22,0;-18,0" dur="2.8s" repeatCount="indefinite"/>
      </g>
      ${arrowRight(166, 226, 62)}
    `,

    tricep_pushdown: () => `
      <!-- Torre polea alta -->
      <rect x="86" y="18" width="9" height="148" rx="3" fill="${EQUIP}"/>
      <rect x="86" y="18" width="70" height="7" rx="3" fill="${EQUIP}"/>
      <circle cx="146" cy="28" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="2"/>
      <!-- Mapache -->
      ${raccoonTail(186, 116, 10, 1)}
      <path d="M174,68 L178,116 L172,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M178,116 L192,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round"/>
      ${raccoonHead(176, 54, 11.5, "left")}
      <!-- Brazo superior fijo -->
      <line x1="172" y1="78" x2="162" y2="108" stroke="${BODY}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Antebrazo + cuerda -->
      <g class="anim-move" style="${GLOW}">
        <line x1="146" y1="34" x2="144" y2="96" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7"/>
        <path d="M162,108 L142,98" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="142" cy="98" r="4" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="rotate" values="0 162 108;-52 162 108;0 162 108" dur="2.5s" repeatCount="indefinite"/>
      </g>
      ${arrowDown(118, 86, 134)}
    `,

    ab_crunch: () => `
      <!-- Riel curvo -->
      <path d="M74,152 Q165,164 246,72" fill="none" stroke="${EQUIP}" stroke-width="6" stroke-linecap="round"/>
      <line x1="232" y1="88" x2="232" y2="164" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
      <line x1="112" y1="156" x2="112" y2="164" stroke="${EQUIP}" stroke-width="5"/>
      <!-- Manillar -->
      <line x1="232" y1="74" x2="210" y2="68" stroke="${EQUIP}" stroke-width="4" stroke-linecap="round"/>
      <!-- Torso mapache apoyado -->
      <path d="M196,68 L210,70" stroke="${BODY}" stroke-width="5" stroke-linecap="round"/>
      ${raccoonHead(194, 56, 11, "left")}
      <!-- Cojín rodillas + core animado -->
      <g class="anim-move" style="${GLOW}">
        <path d="M188,74 Q152,96 130,126 L104,132" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="118" y="128" width="24" height="8" rx="4" fill="${EQUIP}" stroke="${ACC}" stroke-width="1.2"/>
        <animateTransform attributeName="transform" type="translate" values="0,0;26,-22;0,0" dur="2.8s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(112, 118, 88)}
    `,

    bulgarian_split: () => `
      <!-- Banco trasero -->
      <rect x="74" y="122" width="44" height="9" rx="4" fill="${EQUIP}"/>
      <rect x="82" y="131" width="6" height="35" fill="${EQUIP}"/>
      <rect x="106" y="131" width="6" height="35" fill="${EQUIP}"/>
      <!-- Mapache en búlgara -->
      <g class="anim-move">
        ${raccoonTail(148, 102, 18, -1)}
        <path d="M164,60 L156,102" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round"/>
        <!-- Pierna trasera -->
        <path d="M156,102 L126,124 L98,118" fill="none" stroke="${BODY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.82"/>
        <!-- Pierna delantera destacada -->
        <path d="M156,102 L192,116 L192,162" fill="none" stroke="${ACC}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" style="${GLOW}"/>
        ${raccoonHead(164, 46, 11.5, "right")}
        <animateTransform attributeName="transform" type="translate" values="0,-6;0,18;0,-6" dur="3.1s" repeatCount="indefinite"/>
      </g>
      ${arrowDown(226, 62, 112)}
    `,

    leg_curl: () => `
      <!-- Polea baja -->
      <rect x="44" y="114" width="8" height="52" rx="3" fill="${EQUIP}"/>
      <circle cx="56" cy="146" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="2"/>
      <!-- Colchoneta / banco -->
      <rect x="106" y="126" width="136" height="9" rx="4" fill="${EQUIP}"/>
      <rect x="122" y="135" width="7" height="31" fill="${EQUIP}"/>
      <rect x="218" y="135" width="7" height="31" fill="${EQUIP}"/>
      <!-- Torso mapache acostado -->
      ${raccoonTail(162, 114, -22, -1)}
      <path d="M222,118 L156,120" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round"/>
      ${raccoonHead(232, 110, 11, "left")}
      <!-- Pierna femoral animada -->
      <g class="anim-move" style="${GLOW}">
        <line x1="62" y1="146" x2="102" y2="118" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7"/>
        <path d="M156,120 L102,118" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="102" cy="118" r="4" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="rotate" values="0 156 120;68 156 120;0 156 120" dur="2.9s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(98, 108, 66)}
    `,

    glute_kickback: () => `
      <!-- Polea baja -->
      <rect x="64" y="102" width="8" height="64" rx="3" fill="${EQUIP}"/>
      <circle cx="76" cy="150" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="2"/>
      <!-- Mapache apoyado -->
      ${raccoonTail(146, 108, -14, -1)}
      <path d="M138,68 L112,86 L72,96" fill="none" stroke="${BODY}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M138,68 L154,108 L152,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(144, 56, 11.5, "left")}
      <!-- Patada glúteo -->
      <g class="anim-move" style="${GLOW}">
        <line x1="82" y1="150" x2="162" y2="152" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.65"/>
        <path d="M154,108 L178,148" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="178" cy="148" r="4" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="rotate" values="0 154 108;-48 154 108;0 154 108" dur="2.7s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(216, 134, 92)}
    `,

    hanging_knee: () => `
      <!-- Barra de puerta -->
      <rect x="74" y="20" width="172" height="7" rx="3.5" fill="${EQUIP}"/>
      <rect x="74" y="20" width="7" height="146" fill="${EQUIP}" opacity="0.5"/>
      <rect x="239" y="20" width="7" height="146" fill="${EQUIP}" opacity="0.5"/>
      <!-- Brazos y torso mapache -->
      ${raccoonTail(168, 102, 16, 1)}
      <path d="M134,26 L142,58 L160,64 L178,58 L186,26" fill="none" stroke="${BODY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="160" y1="64" x2="160" y2="104" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round"/>
      ${raccoonHead(160, 52, 11.5, "front")}
      <!-- Rodillas elevándose -->
      <g class="anim-move" style="${GLOW}">
        <path d="M160,104 L164,132 L158,154" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <animateTransform attributeName="transform" type="rotate" values="0 160 104;-74 160 104;0 160 104" dur="2.8s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(214, 132, 82)}
    `,

    treadmill: () => `
      <!-- Caminadora -->
      <path d="M74,148 L226,148 L236,162 L64,162 Z" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="2"/>
      <line x1="214" y1="148" x2="226" y2="70" stroke="${EQUIP}" stroke-width="6" stroke-linecap="round"/>
      <line x1="200" y1="70" x2="234" y2="66" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
      <!-- Cinta animada -->
      <line x1="86" y1="155" x2="212" y2="155" stroke="${ACC}" stroke-width="2" stroke-dasharray="10 12" opacity="0.8">
        <animate attributeName="stroke-dashoffset" values="0;44" dur="1.6s" repeatCount="indefinite"/>
      </line>
      <!-- Mapache caminando suave -->
      <g class="anim-move">
        ${raccoonTail(140, 104, 18, -1)}
        <path d="M152,64 L148,104" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M150,74 L168,92 L182,86" fill="none" stroke="${BODY}" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M148,104 L126,144" fill="none" stroke="${ACC}" stroke-width="5.5" stroke-linecap="round" style="${GLOW}"/>
        <path d="M148,104 L172,144" fill="none" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
        ${raccoonHead(152, 50, 11.5, "right")}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-4;0,0" dur="1.1s" repeatCount="indefinite"/>
      </g>
      ${arrowRight(96, 146, 86)}
    `,

    pullup: () => `
      <!-- Barra de puerta -->
      <rect x="74" y="20" width="172" height="7" rx="3.5" fill="${EQUIP}"/>
      <rect x="74" y="20" width="7" height="146" fill="${EQUIP}" opacity="0.45"/>
      <rect x="239" y="20" width="7" height="146" fill="${EQUIP}" opacity="0.45"/>
      <!-- Mapache subiendo en dominada -->
      <g class="anim-move" style="${GLOW}">
        ${raccoonTail(168, 124, 18, 1)}
        <path d="M132,26 L138,62 L160,80 L182,62 L188,26" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M160,80 L160,126 L154,158" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${raccoonHead(160, 66, 12, "front")}
        <animateTransform attributeName="transform" type="translate" values="0,10;0,-20;0,10" dur="3.1s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(216, 106, 56)}
    `,

    facepull: () => `
      <!-- Polea alta -->
      <rect x="64" y="18" width="9" height="148" rx="3" fill="${EQUIP}"/>
      <circle cx="78" cy="52" r="6" fill="${EQUIP_DARK}" stroke="${EQUIP}" stroke-width="2"/>
      <!-- Mapache de pie -->
      ${raccoonTail(192, 116, 10, 1)}
      <path d="M182,70 L180,116 L168,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M180,116 L196,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round"/>
      ${raccoonHead(182, 56, 11.5, "left")}
      <!-- Tirón hacia rostro -->
      <g class="anim-move" style="${GLOW}">
        <line x1="84" y1="52" x2="142" y2="56" stroke="${ACC}" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7"/>
        <path d="M182,78 L162,64 L142,56" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="142" cy="56" r="4" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="translate" values="-16,0;18,0;-16,0" dur="2.6s" repeatCount="indefinite"/>
      </g>
      ${arrowRight(114, 158, 38)}
    `,

    bicep_curl: () => `
      <!-- Banco Scott / Predicador 300M -->
      <rect x="82" y="130" width="46" height="9" rx="4" fill="${EQUIP}"/>
      <rect x="102" y="139" width="7" height="27" fill="${EQUIP}"/>
      <path d="M138,166 L138,108 L166,86" fill="none" stroke="${EQUIP}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Mapache sentado en banco Scott -->
      ${raccoonTail(106, 126, 22, -1)}
      <path d="M116,68 L112,128 L138,132 L144,162" fill="none" stroke="${BODY}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${raccoonHead(116, 54, 11.5, "right")}
      <!-- Brazo superior apoyado en cojín Scott -->
      <line x1="120" y1="78" x2="156" y2="108" stroke="${BODY}" stroke-width="4.8" stroke-linecap="round"/>
      <!-- Antebrazo + Barra Z curling -->
      <g class="anim-move" style="${GLOW}">
        <line x1="156" y1="108" x2="194" y2="112" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M190,104 L196,108 L192,116 L198,120" fill="none" stroke="${ACC}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="196" cy="112" r="5" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="2"/>
        <animateTransform attributeName="transform" type="rotate" values="0 156 108;-74 156 108;0 156 108" dur="2.8s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(216, 108, 62)}
    `,

    lateral_raise: () => `
      <!-- Vista frontal mapache con mancuernas ajustables -->
      ${raccoonTail(168, 112, 16, 1)}
      <path d="M160,60 L160,112" stroke="${BODY}" stroke-width="7" stroke-linecap="round"/>
      <path d="M144,72 L176,72" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M160,112 L146,162" fill="none" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M160,112 L174,162" fill="none" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      ${raccoonHead(160, 46, 12, "front")}
      <!-- Brazo izquierdo + mancuerna -->
      <g class="anim-move" style="${GLOW}">
        <path d="M144,72 L124,116" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="116" y="114" width="14" height="6" rx="2.5" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="rotate" values="0 144 72;70 144 72;0 144 72" dur="2.9s" repeatCount="indefinite"/>
      </g>
      <!-- Brazo derecho + mancuerna -->
      <g class="anim-move" style="${GLOW}">
        <path d="M176,72 L196,116" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="190" y="114" width="14" height="6" rx="2.5" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="rotate" values="0 176 72;-70 176 72;0 176 72" dur="2.9s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(86, 114, 68)}
      ${arrowUp(234, 114, 68)}
    `,

    oblique_twist: () => `
      <!-- Riel curvo -->
      <path d="M84,148 Q162,162 238,76" fill="none" stroke="${EQUIP}" stroke-width="6" stroke-linecap="round"/>
      <line x1="226" y1="90" x2="226" y2="164" stroke="${EQUIP}" stroke-width="5" stroke-linecap="round"/>
      <!-- Torso mapache rotando -->
      <line x1="192" y1="64" x2="210" y2="72" stroke="${BODY}" stroke-width="4.5" stroke-linecap="round"/>
      ${raccoonHead(188, 52, 11, "left")}
      <!-- Oblicuos animados -->
      <g class="anim-move" style="${GLOW}">
        <path d="M186,70 C158,92 146,118 122,130" fill="none" stroke="${ACC}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="122" cy="130" rx="14" ry="7" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="1.6"/>
        <animateTransform attributeName="transform" type="translate" values="-8,6;28,-22;-8,6" dur="2.8s" repeatCount="indefinite"/>
      </g>
      <path d="M112,92 A26,18 0 0,1 156,82" fill="none" stroke="${ACC}" stroke-width="2" stroke-dasharray="3 3" opacity="0.85"/>
    `,

    shoulder_press: () => `
      <!-- Asiento / banco estable -->
      <rect x="132" y="130" width="56" height="9" rx="4" fill="${EQUIP}"/>
      <rect x="156" y="139" width="8" height="27" fill="${EQUIP}"/>
      <!-- Mapache sentado -->
      ${raccoonTail(168, 126, 14, 1)}
      <path d="M160,82 L160,128" stroke="${BODY}" stroke-width="7" stroke-linecap="round"/>
      <path d="M148,130 L140,162" fill="none" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M172,130 L180,162" fill="none" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      ${raccoonHead(160, 68, 12, "front")}
      <!-- Brazos empujando mancuernas ajustables sobre la cabeza -->
      <g class="anim-move" style="${GLOW}">
        <path d="M160,88 L134,88 L134,68" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M160,88 L186,88 L186,68" fill="none" stroke="${ACC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="125" y="61" width="18" height="7" rx="3" fill="${ACC}"/>
        <rect x="177" y="61" width="18" height="7" rx="3" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="translate" values="0,8;0,-26;0,8" dur="2.9s" repeatCount="indefinite"/>
      </g>
      ${arrowUp(218, 86, 40)}
    `,

    rdl: () => `
      <!-- Piernas semiflexionadas fijas -->
      <path d="M170,116 L176,162" fill="none" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M170,116 L156,162" fill="none" stroke="${BODY}" stroke-width="5.5" stroke-linecap="round" opacity="0.75"/>
      <!-- Bisagra cadera mapache con Barra Z (curva) pegada a los muslos -->
      <g class="anim-move" style="${GLOW}">
        ${raccoonTail(178, 114, 16, 1)}
        <line x1="170" y1="116" x2="152" y2="68" stroke="${ACC}" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M156,76 L142,120" fill="none" stroke="${BODY}" stroke-width="5" stroke-linecap="round"/>
        ${raccoonHead(146, 54, 11.5, "left")}
        <!-- Discos Barra Z -->
        <circle cx="142" cy="122" r="9" fill="${EQUIP_DARK}" stroke="${ACC}" stroke-width="2.4"/>
        <circle cx="142" cy="122" r="3" fill="${ACC}"/>
        <animateTransform attributeName="transform" type="rotate" values="0 170 116;-48 170 116;0 170 116" dur="3.2s" repeatCount="indefinite"/>
      </g>
      ${arrowLeft(140, 96, 44)}
    `,

    plank: () => `
      <!-- Colchoneta -->
      <rect x="54" y="156" width="212" height="7" rx="3.5" fill="${EQUIP}"/>
      <!-- Línea de alineación -->
      <line x1="90" y1="110" x2="236" y2="144" stroke="${ACC}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.5"/>
      <!-- Mapache en plancha -->
      <g class="anim-move" style="${GLOW}">
        ${raccoonTail(226, 138, 12, 1)}
        <path d="M94,116 L100,152 L124,152" fill="none" stroke="${BODY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="96" y1="116" x2="226" y2="140" stroke="${ACC}" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="226" y1="140" x2="232" y2="154" stroke="${BODY}" stroke-width="5" stroke-linecap="round"/>
        ${raccoonHead(82, 106, 11, "left")}
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-2;0,0" dur="2.6s" repeatCount="indefinite"/>
      </g>
      <!-- Pulso de core -->
      <circle cx="158" cy="128" r="8" fill="none" stroke="${ACC}" stroke-width="1.5" opacity="0.7">
        <animate attributeName="r" values="6;15;6" dur="2.6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.75;0.1;0.75" dur="2.6s" repeatCount="indefinite"/>
      </circle>
    `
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
