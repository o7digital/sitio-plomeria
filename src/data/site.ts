// CLIENT VALIDATION REQUIRED:
// The business name, phone, WhatsApp number, hours, emergency availability,
// testimonials and reputation figures must be confirmed before publication.

export type Service = {
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
};

export const site = {
  name: "HIDROTEX",
  tagline: "Plomería técnica",
  canonical: "https://sitio-plomeria.vercel.app",
  locale: "es_MX",
  base: "Texcoco, Estado de México",
  address: "Base operativa en Texcoco · Dirección por confirmar",
  phoneDisplay: "Teléfono por confirmar",
  phoneHref: "",
  whatsappNumber: "", // Add digits with country code, e.g. 521XXXXXXXXXX.
  hours: "Horario por confirmar",
  emergency24hConfirmed: false,
  social: { facebook: "", instagram: "" },
  coverage: ["Texcoco y alrededores", "Ciudad de México", "Estado de México", "Morelos"],
  services: [
    { title: "Detección y reparación de fugas", shortTitle: "Fugas", description: "Tuberías, llaves, sanitarios, tinacos y conexiones con diagnóstico preciso.", icon: "droplets" },
    { title: "Destape y desazolve", shortTitle: "Destape", description: "Lavabos, fregaderos, baños, coladeras y líneas de drenaje sin improvisaciones.", icon: "wind" },
    { title: "Instalaciones hidráulicas", shortTitle: "Instalaciones", description: "Redes nuevas, remodelaciones, baños, cocinas y conexiones especializadas.", icon: "wrench" },
    { title: "Boilers y calentadores", shortTitle: "Boilers", description: "Instalación, sustitución y mantenimiento para un funcionamiento seguro.", icon: "flame" },
    { title: "Bombas e hidroneumáticos", shortTitle: "Bombas", description: "Presión constante, revisión de equipos y solución de fallas de suministro.", icon: "gauge" },
    { title: "Mantenimiento preventivo", shortTitle: "Mantenimiento", description: "Planes para casas, comercios, oficinas, condominios y administradores.", icon: "building" },
    { title: "Sanitarios, lavabos y mezcladoras", shortTitle: "Muebles de baño", description: "Instalación y sustitución cuidando conexiones, sellos y acabados.", icon: "bath" },
    { title: "Atención residencial y comercial", shortTitle: "Proyectos", description: "Soluciones para hogares, comercios, oficinas y condominios.", icon: "home" },
  ] satisfies Service[],
  testimonials: [
    {
      quote: "Llegaron a la hora acordada, encontraron la fuga y explicaron todo antes de reparar. Trabajo limpio y muy profesional.",
      author: "Testimonio de muestra · Validación pendiente",
    },
  ],
  faq: [
    { question: "¿Atienden emergencias de madrugada?", answer: "La disponibilidad de emergencia está pendiente de confirmación. Escríbenos para conocer horarios y tiempo estimado según tu zona." },
    { question: "¿La visita de diagnóstico tiene costo?", answer: "El costo se informa antes de programar la visita. Si autorizas el trabajo, su integración al precio final depende del servicio." },
    { question: "¿Trabajan con comercios y condominios?", answer: "Sí. El catálogo contempla mantenimiento para oficinas, locales, edificios, condominios y administradores." },
    { question: "¿Qué zonas cubren?", answer: "La cobertura contempla Texcoco, zonas seleccionadas de CDMX, Estado de México y Morelos. La disponibilidad se confirma para cada ubicación." },
  ],
} as const;

export function whatsappUrl(message: string): string | null {
  return site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}` : null;
}
