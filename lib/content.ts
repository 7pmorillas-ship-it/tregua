export const PRICE_MONTHLY_DEVICE = 129;
export const PRICE_MONTHLY_FEE = "1,50 €/mes";
export const PRICE = 169;
export const PRICE_OPEN = 139;
export const PRICE_SOFTWARE_ONLY = 4.99;

export const MODES = [
  {
    id: "blindado_mensual",
    name: "T1 Blindado · Plan Café",
    short: "Blindado (1,50 €/mes)",
    tag: "Más popular · Tope 2 años",
    price: PRICE_MONTHLY_DEVICE,
    priceSuffix: "+ 1,50 €/mes",
    license:
      "Mín. 12 meses de permanencia, máx. 24 meses: a los 2 años dejas de pagar y es tuyo para siempre (0 €/mes). Envío +4,90 €.",
    pitch:
      "Llega solo con las apps que tú nos pidas, protección total integrada y peticiones de nuevas apps por nota de voz.",
    includes: [
      "Solo las apps que tú elijas (WhatsApp, Gmail, Maps, Spotify, banca…)",
      "Redes sociales, apuestas y contenido para adultos bloqueados de raíz",
      "A los 2 años se deja de pagar: tuyo de por vida",
      "Pide cualquier app útil por nota de voz y te la enviamos a distancia",
    ],
    excludes: ["Lastre infinito", "Redes sociales", "Contenido para adultos", "Distracciones"],
  },
  {
    id: "blindado",
    name: "T1 Blindado · Para siempre",
    short: "Blindado (Pago único)",
    tag: "Sin cuotas · Pago único",
    price: PRICE,
    priceSuffix: "pago único",
    license:
      "129 € el móvil + 40 € licencia perpetua. Pagas una sola vez y te olvidas de cuotas desde el primer día. Envío +4,90 €.",
    pitch:
      "Exactamente la misma protección integrada, solo con las apps que nos pidas, actualizaciones automáticas y soporte de por vida.",
    includes: [
      "Llega limpio solo con tus apps elegidas + solicitudes por voz",
      "Protección permanente de por vida incluida",
      "Actualizaciones automáticas de tus apps esenciales",
      "Preparación a medida (3–4 sem.) y 2 años de garantía",
    ],
    excludes: ["Cuotas mensuales", "Redes sociales", "Contenido para adultos", "Distracciones"],
  },
  {
    id: "abierto",
    name: "T1 Abierto · Modo Normal",
    short: "Abierto",
    tag: "Compacto 2,8\" · Sin filtros",
    price: PRICE_OPEN,
    priceSuffix: "pago único",
    license:
      "Móvil normal en tamaño bolsillo (118 g). Si algún día quieres activar el modo blindado, lo encendemos a distancia. Envío +4,90 €.",
    pitch:
      "Incluso sin bloqueo, su pantalla compacta de 2,8\" y sus teclas físicas reducen de forma natural tus horas de pantalla y cabe en cualquier bolsillo.",
    includes: [
      "Tamaño ultra-compacto (118 g): comodísimo de llevar",
      "Teclas físicas retroiluminadas, táctil o dictado por voz",
      "Funciona como móvil libre pero disuade el scroll infinito",
      "Activable a Modo Blindado en remoto si cambias de idea",
    ],
    excludes: ["Bloqueo (desactivado)", "Filtros (desactivados)"],
  },
  {
    id: "solo_software",
    name: "Solo Software · Tu Android actual",
    short: "Solo Software",
    tag: "0 € de alta · Instalación hoy",
    price: PRICE_SOFTWARE_ONLY,
    priceSuffix: "/mes",
    license:
      "Configuración incluida en 10 min (videollamada o presencial). Permanencia mínima de 12 meses. Sin comprar móvil ni esperar envíos.",
    pitch:
      "Convertimos cualquier Android que ya tengas en casa en un teléfono seguro y minimalista, imposible de desactivar desde el propio móvil.",
    includes: [
      "Redes sociales, apuestas y contenido para adultos bloqueados",
      "Interfaz minimalista en Modo Tinta Electrónica incluida",
      "Imposible de desactivar ni desinstalar desde el teléfono",
      "Ideal para padres o para reutilizar un móvil que ya tengas",
    ],
    excludes: ["0 € de alta", "Sin esperar envío", "Redes y apuestas", "Contenido adulto"],
  },
] as const;

export type ModeId = (typeof MODES)[number]["id"];

export const ESSENTIALS = [
  { name: "WhatsApp", detail: "Mensajes, llamadas, audios y vídeo" },
  { name: "Gmail y Google Fotos", detail: "Correo y tus fotos siempre a mano" },
  { name: "Google Maps", detail: "Navegación, tráfico y transporte" },
  { name: "Spotify y podcasts", detail: "Música, iVoox y Audible sin feed" },
  { name: "Banco + Bizum", detail: "CaixaBank, BBVA, Santander, ING, Revolut…" },
  { name: "Chrome seguro", detail: "Solo Google con SafeSearch estricto y filtro real" },
  { name: "Tinta Electrónica", detail: "Modo papel cálido (Color o B&N) para descansar la vista" },
  { name: "Teclado T9, táctil o voz", detail: "Tú eliges cómo escribir en Ajustes" },
];

export const BLOCKED = [
  { name: "Redes sociales y visores espejo", detail: "Instagram, TikTok, Facebook, X, Reddit, Twitch…" },
  { name: "Apuestas y casinos online", detail: "Bet365, Codere, PokerStars y >390.000 dominios" },
  { name: "Contenido adulto y búsquedas +18", detail: ">1,7M webs en DNS + filtro de 1.052 términos en 6 idiomas" },
  { name: "YouTube y streaming", detail: "Sin app ni web de vídeo infinito" },
  { name: "Play Store y tiendas de APKs", detail: "Imposible instalar apps fuera de tu lista" },
  { name: "Buscadores sin filtro y proxies/VPN", detail: "Solo Google seguro; imposible saltarse el bloqueo" },
];

export const PROFILES = [
  {
    id: "familias",
    kicker: "Perfil 01",
    title: "Padres e hijos",
    subtitle: "El primer móvil que no da miedo.",
    body: "Localizable por WhatsApp y llamadas, sin redes sociales, sin apuestas ni contenido para adultos. Bloqueo de sistema imposible de desactivar.",
    bullets: [
      "Protección integrada imposible de desinstalar",
      "WhatsApp, llamadas y ubicación activa",
      "Sin tiendas ni apps fuera de tu lista",
    ],
    stat: "0 apps adictivas",
    icon: "users",
  },
  {
    id: "mayores",
    kicker: "Perfil 02",
    title: "Personas mayores",
    subtitle: "Teclas de verdad. Letra grande. Cero líos.",
    body: "Teclado físico retroiluminado, lista limpia sin menús escondidos y volumen alto. WhatsApp y llamadas como siempre, sin anuncios.",
    bullets: [
      "Teclas físicas claras y retroiluminadas",
      "Modo Tinta Electrónica de alto contraste",
      "Sin publicidad ni menús complicados",
    ],
    stat: "Sencillo desde el día 1",
    icon: "accessibility",
  },
  {
    id: "detox",
    kicker: "Perfil 03",
    title: "Detox y foco",
    subtitle: "Recupera tus tardes sin renunciar a tu vida.",
    body: "Sigues usando Bizum, Maps, Spotify y Gmail. Lo único que desaparece es el scroll infinito y el ladrillo de 200 g en el bolsillo.",
    bullets: [
      "−3 h de pantalla al día",
      "Modo Tinta Electrónica Color o B&N",
      "Batería de días en 118 gramos",
    ],
    stat: "−3 h / día de media",
    icon: "battery-charging",
  },
] as const;

export const STATS = [
  {
    value: "4 h 12 min",
    label: "al día con el móvil",
    note: "Media de adultos en España.",
  },
  {
    value: "≈ 110",
    label: "veces que lo desbloqueas",
    note: "Uno cada 9 minutos.",
  },
  {
    value: "61 días",
    label: "al año mirando una pantalla",
    note: "Dos meses de tu vida, cada año.",
  },
];

export const STATS_FOOTNOTE =
  "Medias publicadas en estudios de consumo digital en España (2024–2025). Son estimaciones de terceros, no mediciones propias.";

export const SPECS = [
  { label: "Pantalla", value: 'IPS 2.8" táctil · 480 × 640', note: "Modo Tinta Electrónica Color / B&N" },
  { label: "Teclado", value: "T9 físico retroiluminado", note: "T9, táctil o dictado por voz" },
  { label: "Sistema", value: "Interfaz minimalista enpausa", note: "Protección integrada de fábrica" },
  { label: "Seguridad", value: "Bloqueo total de distracciones", note: "Redes, apuestas y adultos fuera" },
  { label: "Red", value: "4G LTE · Dual SIM · Wi-Fi", note: "Libre para cualquier operador" },
  { label: "Batería", value: "1.800 mAh extraíble", note: "3–5 días en uso ligero" },
  { label: "Conexión", value: "USB-C (carga y copia de fotos)", note: "Cable incluido" },
  { label: "Cámara", value: "2 MP trasera con flash", note: "Compatible con Google Fotos" },
  { label: "Memoria", value: "3 GB RAM · 32 GB + microSD", note: "Hasta 128 GB" },
  { label: "Extras", value: "Jack 3,5 mm · Bluetooth · GPS", note: "Manos libres y Modo Descanso" },
];

export const COMPARISON = {
  columns: ["Smartphone normal", "Dumbphone antiguo", "enpausa T1"],
  rows: [
    { label: "WhatsApp y Gmail", values: ["Sí", "No o fatal", "Sí, nativos"] },
    { label: "Google Maps y Fotos", values: ["Sí", "No", "Sí, completos"] },
    { label: "Spotify y Banca / Bizum", values: ["Sí", "No", "Sí"] },
    { label: "Modo Tinta Electrónica", values: ["No", "No", "Sí (Color o B&N)"] },
    { label: "Redes, apuestas y adultos", values: ["Sí (el problema)", "No", "Bloqueados de raíz"] },
    { label: "Búsquedas en internet", values: ["Sin filtro", "No", "Solo búsquedas seguras"] },
    { label: "Instalar apps nuevas", values: ["Todo", "Nada", "Por nota de voz a distancia"] },
    { label: "Batería real", values: ["1 día", "5-7 días", "3-5 días"] },
    { label: "Se puede saltar el bloqueo", values: ["—", "—", "No, viene integrado"] },
  ],
};

export const FAQS = [
  {
    q: "¿Funciona WhatsApp, Gmail y Google Fotos?",
    a: "Sí. WhatsApp funciona al 100% (mensajes, audios, llamadas y vídeo), Gmail viene listo y puedes usar Google Fotos. Además puedes conectar el cable al ordenador para pasar tus fotos con normalidad.",
  },
  {
    q: "¿Puedo pagar con Bizum, ver mi banco o escuchar Spotify?",
    a: "Sí. Disponemos de más de 100 apps útiles verificadas en España (CaixaBank, BBVA, Santander, ING, Revolut, Spotify, Renfe, Uber, Cabify, Strava, Chess, ePrex…). Nos dices cuáles usas y llegan listas sin coste.",
  },
  {
    q: "¿Cómo de seguro es el bloqueo de redes, apuestas y contenido para adultos?",
    a: "Viene integrado de fábrica a nivel de sistema: bloquea redes sociales, casas de apuestas, contenido para adultos y búsquedas inapropiadas sin que el usuario pueda desactivarlo ni desinstalarlo desde el teléfono.",
  },
  {
    q: "¿Y si un día necesito una app nueva o actualizar WhatsApp?",
    a: "Desde Ajustes del propio móvil grabas una nota de voz de 10 segundos pidiendo la app que necesites y te la enviamos a distancia sin que tengas que configurar nada. Tus apps esenciales también se actualizan solas.",
  },
  {
    q: "¿Qué es el Modo Tinta Electrónica y los 3 modos de escritura?",
    a: "Desde Ajustes puedes alternar entre Tinta Electrónica Color (papel cálido suave para la vista), Tinta Electrónica Blanco y Negro o pantalla normal, y elegir escribir con teclado físico T9, táctil o dictado por voz.",
  },
  {
    q: "¿Se puede pasar de Modo Abierto a Blindado más adelante?",
    a: "Sí. Si empiezas con el T1 Abierto (móvil libre y compacto), queda listo para activar el Modo Blindado a distancia si algún día decides dar el paso.",
  },
  {
    q: "¿Cuánto tarda el envío y qué garantía tengo?",
    a: "Trabajamos bajo pedido preparando cada unidad a medida con tus apps: el plazo estimado es de 3 a 4 semanas con seguimiento. Incluye 2 años de garantía legal en España y 30 días de devolución. Libre para cualquier operador 4G.",
  },
];

export const INCLUDED_IN_BOX = [
  "T1 en negro mate",
  "Cable USB-C",
  "Guía de 4 pasos (en papel, no un PDF)",
  "PIN de configuración y contacto directo de soporte",
];
