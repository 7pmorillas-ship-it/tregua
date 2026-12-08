/**
 * Fotos reales del producto.
 *
 * Deja los archivos en /public/render/ (frente.jpg, trasera.jpg, angulo.jpg…)
 * y escribe aquí la ruta pública, por ejemplo: "/render/frente.jpg".
 * Mientras `src` sea null, la web muestra un hueco etiquetado para no enseñar una recreación del producto.
 *
 * Recomendado: 1600 × 2000 px, fondo claro neutro, luz suave lateral.
 */
export type Photo = {
  src: string | null;
  alt: string;
};

export const publicPath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export const PHOTOS: Record<string, Photo> = {
  hero: {
    src: null,
    alt: "enpausa T1 visto de tres cuartos sobre fondo claro",
  },
  front: {
    src: publicPath("/screens/apps-az.png"),
    alt: "Captura real de la lista alfabética A-Z en enpausa T1",
  },
  back: {
    src: null,
    alt: "Tapa trasera de enpausa T1 con cámara de 2 MP y altavoz",
  },
  keypad: {
    src: null,
    alt: "Detalle del teclado T9 retroiluminado de enpausa T1",
  },
  screen: {
    src: publicPath("/screens/home-eink.png"),
    alt: "Captura real de la pantalla de inicio en modo Tinta Electrónica",
  },
  screenHome: {
    src: publicPath("/screens/home-eink.png"),
    alt: "Pantalla de inicio minimalista estilo Niagara en modo Tinta Electrónica",
  },
  screenApps: {
    src: publicPath("/screens/apps-az.png"),
    alt: "Índice alfabético A-Z con navegación rápida",
  },
  screenSettings: {
    src: publicPath("/screens/settings.png"),
    alt: "Ajustes de Tinta Electrónica, teclado y conectividad",
  },
  screenVoice: {
    src: publicPath("/screens/voice-request.png"),
    alt: "Solicitud de nuevas aplicaciones por nota de voz",
  },
  hand: {
    src: publicPath("/photos/abuela-ventana.jpg"),
    alt: "Mujer mayor junto a una ventana con un teléfono en la mano",
  },
  street: {
    src: publicPath("/photos/autobus.jpg"),
    alt: "Mujer sentada en un autobús mirando su teléfono",
  },
  cafe: {
    src: null,
    alt: "enpausa T1 sobre una mesa de cafetería",
  },
};
