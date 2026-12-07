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
      "Llega solo con las apps que tú nos pidas + escudo de 3 capas (DNS >3M webs, filtro 1.052 palabras) y peticiones por nota de voz.",
    includes: [
      "Solo las apps que tú elijas (WhatsApp, Gmail, Maps, Spotify, banca…)",
      "Redes sociales, apuestas, contenido para adultos y Play Store bloqueados de raíz",
      "A los 2 años se deja de pagar: licencia tuya de por vida",
      "Pide cualquier app útil por nota de voz y te la instalamos a distancia",
    ],
    excludes: ["Lastre infinito", "Redes sociales", "Contenido para adultos", "Play Store"],
  },
  {
    id: "blindado",
    name: "T1 Blindado · Para siempre",
    short: "Blindado (Pago único)",
    tag: "Sin cuotas · Pago único",
    price: PRICE,
    priceSuffix: "pago único",
    license:
      "129 € el móvil + 40 € licencia perpetua del software. Pagas una sola vez y te olvidas de cuotas desde el primer día. Envío +4,90 €.",
    pitch:
      "Exactamente el mismo blindaje total en 3 capas, solo con las apps que nos pidas, actualizaciones silenciosas y soporte de por vida.",
    includes: [
      "Llega limpio solo con tus apps elegidas + solicitudes por voz",
      "Licencia de software blindado de por vida incluida",
      "Actualizaciones silenciosas de WhatsApp, Spotify y bancos",
      "Preparación a medida (3–4 sem.) y 2 años de garantía",
    ],
    excludes: ["Cuotas mensuales", "Redes sociales", "Contenido para adultos", "Play Store"],
  },
  {
    id: "abierto",
    name: "T1 Abierto · Modo Normal",
    short: "Abierto",
    tag: "Compacto 2,8\" · Sin filtros",
    price: PRICE_OPEN,
    priceSuffix: "pago único",
    license:
      "Móvil normal en tamaño bolsillo (118 g). Si algún día quieres activar el software blindado, lo encendemos a distancia. Envío +4,90 €.",
    pitch:
      "Incluso sin software bloqueador, su pantalla compacta de 2,8\" y sus teclas físicas reducen de forma natural tus horas de pantalla y cabe en cualquier bolsillo.",
    includes: [
      "Tamaño ultra-compacto (118 g): comodísimo de llevar y cero ladrillo",
      "Android 14 normal con teclas físicas T9, táctil o dictado por voz",
      "Funciona libre (Play Store y apps) pero disuade el scroll infinito",
      "Actualizable a Modo Blindado en remoto si algún día lo quieres",
    ],
    excludes: ["Bloqueo de redes (desactivado)", "Filtro DNS (desactivado)"],
  },
  {
    id: "solo_software",
    name: "Solo Software · Tu Android actual",
    short: "Solo Software",
    tag: "0 € de alta · Instalación hoy",
    price: PRICE_SOFTWARE_ONLY,
    priceSuffix: "/mes",
    license:
      "Configuración incluida (en 10 min por videollamada o presencial). Permanencia mínima de 12 meses. Sin comprar móvil ni esperar envíos.",
    pitch:
      "Instalamos nuestro sistema blindado Device Owner en cualquier Android que ya tengas en casa: bloqueo profesional a nivel de sistema, imposible de desactivar desde el móvil.",
    includes: [
      "Mismo bloqueo de 3 capas (DNS >3M webs + Chrome + 1.052 palabras)",
      "Imposible de burlar (sin modo seguro, sin usuario invitado, sin APKs)",
      "Launcher minimalista en Modo Tinta Electrónica incluido",
      "Ideal para padres o para reutilizar un Android que ya tengas",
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
    body: "Tu hijo tiene 12 años y necesita estar localizable, no tener un casino en el bolsillo. Con T1 habla por WhatsApp y llama, pero no hay redes sociales, ni contenido adulto, ni forma de saltarse el bloqueo. La configuración se aplica desde el sistema, no desde una app que se pueda desactivar.",
    bullets: [
      "Bloqueo Device Owner: no se puede desinstalar ni eludir desde Ajustes",
      "GPS y ubicación compartida con el tutor",
      "Sin navegador libre ni instalación de APKs",
      "Llamadas y WhatsApp con contactos autorizados",
    ],
    stat: "0 apps adictivas instalables",
    icon: "users",
  },
  {
    id: "mayores",
    kicker: "Perfil 02",
    title: "Personas mayores",
    subtitle: "Teclas de verdad. Letra grande. Cero líos.",
    body: "Pantalla táctil clara con iconos grandes en alto contraste, teclado físico retroiluminado que se pulsa sin mirar y volumen alto. Sin menús escondidos, sin anuncios, sin actualizaciones que cambian todo de sitio. WhatsApp y las llamadas funcionan como siempre.",
    bullets: [
      "Teclas físicas grandes, con respuesta clara al pulsar",
      "Escala de grises y alto contraste nativos",
      "Volumen alto y timbre potente",
      "Sin publicidad, sin notificaciones basura",
    ],
    stat: "Iconos de 64 px · contraste 7:1",
    icon: "accessibility",
  },
  {
    id: "detox",
    kicker: "Perfil 03",
    title: "Detox y foco",
    subtitle: "Recupera tus tardes. Sin renunciar a tu vida.",
    body: "Sigues pagando con Bizum, pidiendo un Uber y escuchando Spotify en el metro. Lo que desaparece es el scroll infinito, las notificaciones y las tres horas de pantalla que no sabes de dónde salieron. El móvil vuelve a ser una herramienta, no un pasatiempo.",
    bullets: [
      "3 h 12 min menos de pantalla al día (media declarada por usuarios)",
      "Modo escala de grises para bajar el impulso de mirar",
      "Batería que aguanta días, no horas",
      "Sin Play Store: la tentación no está a un toque",
    ],
    stat: "−3 h 12 min / día de media",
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
  { label: "Sistema", value: "Android 14 · MDM Device Owner", note: "Launcher minimalista Niagara" },
  { label: "Seguridad", value: "3 capas: DNS >3M + Chrome + Filtro", note: "1.052 términos en 6 idiomas" },
  { label: "Red", value: "4G LTE · Dual SIM · Wi-Fi", note: "Nano-SIM libre" },
  { label: "Batería", value: "1.800 mAh extraíble", note: "Optimizada (3-5 días uso ligero)" },
  { label: "Carga y fotos", value: "USB-C (fotos al PC sí, ADB no)", note: "Cable incluido" },
  { label: "Cámara", value: "2 MP trasera con flash", note: "Compatible con Google Fotos" },
  { label: "Memoria", value: "3 GB RAM · 32 GB + microSD", note: "Hasta 128 GB" },
  { label: "Extras", value: "Jack 3,5 mm · Bluetooth · GPS", note: "Manos libres y Modo Descanso" },
];

export const COMPARISON = {
  columns: ["Smartphone normal", "Dumbphone antiguo", "TREGUA T1"],
  rows: [
    { label: "WhatsApp y Gmail", values: ["Sí", "No o fatal", "Sí, nativos"] },
    { label: "Google Maps y Fotos", values: ["Sí", "No", "Sí, completos"] },
    { label: "Spotify y Banca / Bizum", values: ["Sí", "No", "Sí"] },
    { label: "Modo Tinta Electrónica", values: ["No", "No", "Sí (Color o B&N)"] },
    { label: "Redes, apuestas y adultos", values: ["Sí (el problema)", "No", "Bloqueo 3 capas (>3M webs)"] },
    { label: "Búsquedas en Google", values: ["Sin filtro", "No", "Solo Google seguro + filtro"] },
    { label: "Instalar apps nuevas", values: ["Todo", "Nada", "Por nota de voz a distancia"] },
    { label: "Batería real", values: ["1 día", "5-7 días", "3-5 días"] },
    { label: "Se puede saltar el bloqueo", values: ["—", "—", "No, es Device Owner"] },
  ],
};

export const FAQS = [
  {
    q: "¿Funciona WhatsApp, Gmail y Google Fotos?",
    a: "Sí. WhatsApp funciona al 100% (mensajes, audios, llamadas y vídeo), Gmail viene listo de serie y Google Fotos sustituye automáticamente a la galería básica. Además puedes enchufar el cable USB a cualquier ordenador para sacar tus fotos, sin que nadie pueda modificar el sistema ni instalar apps por cable.",
  },
  {
    q: "¿Puedo pagar con Bizum, ver mi banco o escuchar Spotify?",
    a: "Sí. Tenemos una biblioteca de más de 100 apps útiles verificadas en España (CaixaBank, BBVA, Santander, ING, Revolut, Spotify, Renfe, Uber, Cabify, Strava, Chess, ePrex…). Nos dices cuáles usas y llegan preinstaladas o te las enviamos a distancia sin coste.",
  },
  {
    q: "¿Cómo funciona el bloqueo de redes, apuestas y contenido adulto?",
    a: "Actúa en 3 capas simultáneas imposibles de desactivar desde el móvil: 1) DNS Privado permanente que bloquea más de 3 millones de dominios (redes sociales, apuestas, contenido para adultos, citas, proxies y VPNs); 2) Chrome blindado solo con Google SafeSearch estricto (sin incógnito, sin buscadores alternativos ni visores espejo); 3) Filtro en tiempo real de 1.052 términos en 6 idiomas.",
  },
  {
    q: "¿Y si un día necesito una app nueva o actualizar WhatsApp?",
    a: "Súper fácil: desde Ajustes del propio teléfono grabas una nota de voz de 10 segundos diciendo qué app necesitas y por qué. Si es una app útil (tu banco, parking, universidad…), la aprobamos y se instala sola en silencio por Wi-Fi sin tocar el móvil. Las actualizaciones de WhatsApp, Spotify y tus apps también llegan solas.",
  },
  {
    q: "¿Qué es el Modo Tinta Electrónica y los 3 modos de escritura?",
    a: "Desde Ajustes puedes elegir entre Tinta Electrónica Color (tono papel cálido suave para la vista), Tinta Electrónica Blanco y Negro (máximo detox) o pantalla normal. También puedes elegir escribir con el teclado físico T9, teclado táctil en pantalla o dictado por voz.",
  },
  {
    q: "¿Se puede pasar de Modo Abierto a Blindado más adelante?",
    a: "Sí. Si compras el T1 Abierto (funciona como un Android 14 normal sin filtros), queda preparado por si algún día decides activar el Modo Blindado a distancia sin tener que devolvernos el teléfono.",
  },
  {
    q: "¿Se puede desactivar el bloqueo desde el teléfono?",
    a: "No, y esa es la clave. El sistema corre como Device Owner en Android 14: bloquea ajustes críticos, depuración USB (ADB), creación de usuarios invitados, instalaciones de APKs y borrado de fábrica. Si algún día decides venderlo o liberarlo, lo desbloqueamos nosotros en remoto.",
  },
  {
    q: "¿Cuánto tarda el envío y qué garantía tengo?",
    a: "Trabajamos bajo pedido preparando y verificando cada unidad a medida con tus apps antes de salir: el plazo estimado de entrega es de 3 a 4 semanas con seguimiento en todo momento. Incluye 2 años de garantía legal en España y 30 días de devolución. Compatible con Movistar, Vodafone, Orange, Yoigo, Digi, Lowi y cualquier operador 4G Dual SIM.",
  },
];

export const INCLUDED_IN_BOX = [
  "T1 en negro mate",
  "Cable USB-C",
  "Guía de 4 pasos (en papel, no un PDF)",
  "PIN de configuración y contacto directo de soporte",
];
