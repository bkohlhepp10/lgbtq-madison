// Santiago pilot. Every entry comes from a published source and still needs a
// check by someone who knows the city.
export type Bi = { es: string; en: string };
export type SPlace = { id: string; name: string; group: "ayuda" | "salud" | "noche"; address?: string; about: Bi; url?: string; source: { label: string; url: string } };

const LA = { label: "Lavender Atlas", url: "https://www.lavenderatlas.com/santiago" };
const LAS = { label: "Lavender Atlas", url: "https://www.lavenderatlas.com/santiago/services" };
const GO = { label: "GayOut", url: "https://www.gayout.com/south-america/chile/santiago" };

export const GROUPS: { id: SPlace["group"]; title: Bi; color: string }[] = [
  { id: "ayuda", title: { es: "Apoyo y derechos", en: "Support and rights" }, color: "people" },
  { id: "salud", title: { es: "Salud", en: "Health" }, color: "health" },
  { id: "noche", title: { es: "Salir de noche", en: "Going out" }, color: "night" },
];

export const SANTIAGO: SPlace[] = [
  { id: "movilh", name: "Movilh", group: "ayuda", address: "Coquimbo 1410, Santiago Centro", url: "https://www.movilh.cl/contactanos/", source: { label: "Movilh", url: "https://www.movilh.cl/contactanos/" },
    about: { es: "Defiende los derechos de las personas LGBTI desde 1991. Orienta a quienes viven discriminación.", en: "Has defended LGBTI rights since 1991. Helps people who face discrimination." } },
  { id: "iguales", name: "Fundación Iguales", group: "ayuda", address: "Bombero Núñez 235, Recoleta", source: LAS,
    about: { es: "Trabaja por la inclusión con apoyo legal, educación e incidencia en las leyes.", en: "Works for inclusion through legal support, education and lawmaking." } },
  { id: "otd", name: "OTD Chile", group: "ayuda", source: LAS,
    about: { es: "Organización por los derechos de las personas trans, con acompañamiento entre pares.", en: "Trans rights organization that offers peer support." } },
  { id: "todo-mejora", name: "Fundación Todo Mejora", group: "ayuda", source: { label: "GayOut", url: "https://www.gayout.com/es/south-america/chile/santiago/organizations" },
    about: { es: "Organización LGBTQ+ en Providencia.", en: "LGBTQ+ organization in Providencia." } },
  { id: "ahf", name: "AHF Chile", group: "salud", address: "Estado 360, piso 4, Santiago Centro", url: "https://ahfchile.cl/hazte-la-prueba/", source: { label: "AHF Chile", url: "https://ahfchile.cl/hazte-la-prueba/" },
    about: { es: "Test rápido de VIH y sífilis, gratis, confidencial y sin cita. Lunes a jueves de 9:00 a 17:30 y viernes de 9:00 a 17:00.", en: "Free, confidential rapid HIV and syphilis tests with no appointment. Monday to Thursday 9:00–17:30, Friday 9:00–17:00." } },
  { id: "accion-gay", name: "Acción Gay", group: "salud", address: "San Ignacio 165, Santiago Centro", source: LAS,
    about: { es: "Fundada en 1987 para prevenir el VIH. Ofrece test, salud sexual, apoyo psicológico y orientación legal.", en: "Founded in 1987 to prevent HIV. Offers testing, sexual health care, counseling and legal help." } },
  { id: "mums", name: "MUMS", group: "salud", address: "Pasaje Echaurren 55, Santiago", source: LA,
    about: { es: "Movimiento por la Diversidad Sexual, con test rápido de VIH y terapia afirmativa.", en: "Sexual diversity movement with rapid HIV tests and affirming therapy." } },
  { id: "fausto", name: "Fausto", group: "noche", address: "Av. Santa María 832, Providencia", source: { label: "GayCities", url: "https://santiago.gaycities.com/bars" },
    about: { es: "La discoteca gay más antigua de Santiago, abierta desde 1979 y famosa por su drag.", en: "Santiago's oldest gay club, open since 1979 and known for drag." } },
  { id: "farinelli", name: "Farinelli", group: "noche", address: "Bombero Núñez, Bellavista", source: GO,
    about: { es: "Shows de drag con mesas, en la calle gay de Bellavista.", en: "Drag shows with table seating, on Bellavista's gay street." } },
  { id: "contramano", name: "Contramano", group: "noche", address: "Bombero Núñez 388, Recoleta", source: LA,
    about: { es: "Bar y restaurante con cabaret y drag.", en: "Bar and bistro with cabaret and drag." } },
  { id: "limon", name: "Limón", group: "noche", address: "Dardignac 142, Recoleta", source: { label: "GayCities", url: "https://santiago.gaycities.com/bars" },
    about: { es: "Discoteca de Bellavista con público joven.", en: "Bellavista club with a young crowd." } },
  { id: "blondie", name: "Blondie", group: "noche", address: "Alameda 2879, Santiago", url: "https://www.blondie.cl/", source: LA,
    about: { es: "Discoteca alternativa de varios pisos, con fiestas temáticas y mucho público LGBTQ+.", en: "Alternative club with several floors, theme nights and a big LGBTQ+ crowd." } },
];
