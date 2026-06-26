/**
 * Resolu landing — "B Inmersiva". Single source of truth for copy.
 * Spanish (LATAM), informal "tú". Dark-default immersive design.
 */

export const nav = {
  links: [
    { label: "Producto", href: "#producto" },
    { label: "Embudo", href: "#embudo" },
    { label: "Precios", href: "#precios" },
    { label: "Recursos", href: "#recursos" },
  ],
  cta: { label: "Empezar gratis", href: "#cta" },
} as const;

export const hero = {
  titlePre: "La IA que ",
  titleGrad: "cierra",
  titlePost: " mientras tu equipo duerme.",
  subtitle:
    "Capta, califica, agenda y cierra por WhatsApp e Instagram. Tú miras el Embudo Kanban moverse solo, en tiempo real.",
  primaryCta: { label: "Empezar gratis", href: "#cta" },
  secondaryCta: { label: "Ver demo →", href: "#embudo" },
  chat: {
    agent: "Agente Resolu",
    status: "en línea · WhatsApp",
    messages: [
      { from: "user", text: "Hola 👋 quiero info de precios" },
      { from: "agent", text: "¡Claro! ¿Para cuántos agentes?" },
      { from: "agent", text: "Te agendo demo el jueves 10:00 ✅" },
    ],
  },
  lead: {
    label: "LEAD CALIFICADO",
    name: "Emilia R.",
    note: "Decide esta semana",
    value: "$389.900",
    pill: "→ Agendar",
  },
} as const;

export const trust = {
  label: "EQUIPOS QUE YA VENDEN CON RESOLU",
  logos: ["Nimbus", "Vendral", "Lumio", "Conecta", "Pactum"],
} as const;

type Channel = "WhatsApp" | "Instagram" | "Messenger";
type KanbanCard = {
  name: string;
  chan: Channel;
  note: string;
  value: string;
  time: string;
};

export const embudo = {
  eyebrow: "El embudo, en vivo",
  heading: "Tu embudo de ventas, operado por IA.",
  window: "Maqia Store · embudo",
  columns: [
    {
      name: "Nuevo",
      count: "57",
      cards: [
        { name: "Catalina Cáceres", chan: "Messenger", note: "Pregunta por un generador 5kW", value: "$439.900", time: "3m" },
        { name: "Felipe Sepúlveda", chan: "WhatsApp", note: "Quiere cotizar una soldadora", value: "$259.900", time: "11m" },
        { name: "benja.makes", chan: "Instagram", note: "Comentó en un reel: ¿precio?", value: "—", time: "17m" },
      ] as KanbanCard[],
    },
    {
      name: "Interesado",
      count: "19",
      cards: [
        { name: "Francisca Garrido", chan: "Instagram", note: "¿Hacen despacho a regiones?", value: "$612.000", time: "40m" },
        { name: "Cristóbal Aravena", chan: "WhatsApp", note: "Compara dos motobombas", value: "$184.900", time: "2h" },
      ] as KanbanCard[],
    },
    {
      name: "Conversando",
      count: "08",
      cards: [
        { name: "Renata Carrasco", chan: "WhatsApp", note: "Le envié la cotización, la revisa", value: "$439.900", time: "1h" },
        { name: "vicente.diy", chan: "Instagram", note: "Pidió medios de pago", value: "$321.500", time: "3h" },
      ] as KanbanCard[],
    },
    {
      name: "Ganado",
      count: "14",
      cards: [
        { name: "Esteban Maldonado", chan: "WhatsApp", note: "Pagó con link · listo para despacho", value: "$439.900", time: "hoy" },
      ] as KanbanCard[],
    },
  ],
} as const;

export const howItWorks = {
  eyebrow: "Del primer mensaje al cierre",
  heading: "Completamente automático.",
  steps: [
    { n: "1", title: "Captación", body: "Responde en segundos en WhatsApp e Instagram, 24/7. Ningún lead se enfría esperando a tu equipo." },
    { n: "2", title: "Conversación", body: "Califica, resuelve dudas y detecta intención de compra con el contexto real de cada cliente." },
    { n: "3", title: "Agendamiento", body: "Agenda en el calendario de tu equipo y hace el traspaso IA↔humano sin fricción." },
  ],
} as const;

export const powers = {
  eyebrow: "Una plataforma",
  heading: "Tres superpoderes, un agente.",
  items: [
    { n: "A", title: "Capta y califica", body: "Filtra curiosos de compradores reales antes de que toquen a tu equipo, sin perder ninguna conversación." },
    { n: "B", title: "Conversa y vende", body: "Respuestas con el tono de tu marca, objeciones resueltas y cierre asistido en el mismo chat." },
    { n: "C", title: "Agenda y traspasa", body: "Del chat al calendario; el humano entra solo cuando suma, con todo el contexto a la vista." },
  ],
} as const;

export const stats = {
  heading: "Números que hablan solos.",
  items: [
    { value: "<30s", label: "Tiempo de primera respuesta" },
    { value: "3×", label: "Más reuniones agendadas" },
    { value: "+48%", label: "Tasa de cierre" },
    { value: "24/7", label: "Sin turnos ni descansos" },
  ],
} as const;

type Plan = {
  name: string;
  price: string;
  period: string;
  tagline: string;
  featured: boolean;
  cta: string;
  features: string[];
};

export const pricing = {
  eyebrow: "Precios",
  heading: "Planes simples, sin sorpresas.",
  plans: [
    {
      name: "Inicia",
      price: "$49",
      period: "/mes",
      tagline: "Para empezar a vender con IA en un canal.",
      featured: false,
      cta: "Empezar",
      features: ["1 agente IA", "WhatsApp Business", "Embudo Kanban básico", "Hasta 500 conversaciones/mes"],
    },
    {
      name: "Pro",
      price: "$149",
      period: "/mes",
      tagline: "Para equipos que venden en todos los canales.",
      featured: true,
      cta: "Probar gratis",
      features: ["5 agentes IA", "WhatsApp + Instagram", "Traspaso IA↔humano", "Analítica y reportes", "Conversaciones ilimitadas"],
    },
    {
      name: "Empresa",
      price: "Custom",
      period: "",
      tagline: "Para operaciones a escala con necesidades propias.",
      featured: false,
      cta: "Hablar con ventas",
      features: ["Agentes ilimitados", "SSO y roles avanzados", "SLA y soporte dedicado", "Integraciones a medida"],
    },
  ] as Plan[],
} as const;

export const faq = {
  heading: "Todo lo que necesitas saber.",
  items: [
    { q: "¿Necesito tarjeta para empezar?", a: "No. Tienes 14 días gratis con acceso completo; conectas tu WhatsApp y pruebas el embudo sin compromiso." },
    { q: "¿Funciona con mi número de WhatsApp actual?", a: "Sí, vía la API oficial de WhatsApp Business. Mantienes tu número y tu historial; Resolu se conecta encima." },
    { q: "¿La IA puede pasarle la conversación a un humano?", a: "En cualquier momento. Defines las reglas de traspaso y tu equipo entra con todo el contexto de la charla." },
    { q: "¿La IA se entrena con mi información?", a: "Sí. Aprende de tu catálogo, precios y tono de marca para responder como parte real de tu equipo." },
  ],
} as const;

export const finalCta = {
  titlePre: "Deja que la IA ",
  titleGrad: "venda",
  titlePost: " por ti.",
  subtitle: "Conecta tu WhatsApp y mira tu embudo moverse solo. Empieza hoy.",
  primaryCta: { label: "Empezar gratis", href: "#cta" },
  secondaryCta: { label: "Hablar con ventas", href: "#cta" },
} as const;

export const footer = {
  blurb: "Agentes IA conversacionales para vender por WhatsApp e Instagram.",
  columns: [
    { title: "Producto", links: ["Embudo Kanban", "Agentes IA", "Integraciones", "Precios"] },
    { title: "Recursos", links: ["Documentación", "Blog", "Casos de éxito", "Estado"] },
    { title: "Empresa", links: ["Nosotros", "Contacto", "Privacidad", "Términos"] },
  ],
  copyright: "© 2026 Resolu. Todos los derechos reservados.",
  tagline: "Hecho para equipos que venden conversando.",
} as const;
