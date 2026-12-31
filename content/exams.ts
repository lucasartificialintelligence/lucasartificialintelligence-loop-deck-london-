/**
 * Real exams (31 Dec): where to get an official certificate, for each course. Only facts checked on the exam bodies'
 * own pages or official sources on 31 Dec 2026; no prices or dates, because they change and differ by centre.
 * Loop Deck is not a partner of any of these bodies and is paid nothing for pointing learners to them.
 */
type Two = { en: string; es: string };
export type Exam = { id: string; name: string; body: Two; what: Two; how: Two; levels: string; url: string; good: Two };

export const EXAMS: Record<"es" | "en", Exam[]> = {
  // Official certificates of Spanish, for learners on the Spain Spanish course.
  es: [
    {
      id: "dele",
      name: "DELE",
      body: { en: "Instituto Cervantes", es: "Instituto Cervantes" },
      what: { en: "The Spanish diplomas issued by the Instituto Cervantes, one exam per level.", es: "Los diplomas de español que expide el Instituto Cervantes, un examen por nivel." },
      how: { en: "Sat on set dates at an Instituto Cervantes centre or one of its approved exam centres. Each centre handles enrolment.", es: "Se hace en fechas fijas en un centro del Instituto Cervantes o en uno de sus centros de examen. Cada centro gestiona la inscripción." },
      levels: "A1 · A2 · B1 · B2 · C1 · C2",
      url: "https://examenes.cervantes.es/dele/",
      good: { en: "A diploma for one level, recognised internationally.", es: "Un diploma de un nivel, con reconocimiento internacional." },
    },
    {
      id: "siele",
      name: "SIELE",
      body: { en: "Instituto Cervantes with partner universities, including UNAM (Mexico) and the University of Salamanca", es: "Instituto Cervantes con universidades socias, entre ellas la UNAM (México) y la Universidad de Salamanca" },
      what: { en: "One multilevel exam, managed online. The full exam gives a certificate showing a CEFR level for each part (reading, listening, writing, speaking).", es: "Un único examen multinivel, gestionado en línea. El examen completo da un certificado con un nivel del MCER por cada parte (leer, escuchar, escribir, hablar)." },
      how: { en: "Book on siele.org, choosing the date and an approved centre. Results within three weeks.", es: "Se reserva en siele.org, eligiendo fecha y un centro autorizado. Resultados en un máximo de tres semanas." },
      levels: "A1 → C1",
      url: "https://siele.org/",
      good: { en: "Flexible dates and a level for each skill, not just pass or fail.", es: "Fechas flexibles y un nivel por destreza, no solo apto o no apto." },
    },
  ],
  // Official certificates of English, for learners on the London English course.
  en: [
    {
      id: "cambridge",
      name: "Cambridge English Qualifications",
      body: { en: "Cambridge English (Cambridge University Press & Assessment)", es: "Cambridge English (Cambridge University Press & Assessment)" },
      what: { en: "English exams at set levels: A2 Key, B1 Preliminary, B2 First, C1 Advanced and C2 Proficiency.", es: "Exámenes de inglés por niveles: A2 Key, B1 Preliminary, B2 First, C1 Advanced y C2 Proficiency." },
      how: { en: "Book through an authorised Cambridge English exam centre near you; schools can prepare and enter students through one.", es: "Se reserva en un centro examinador autorizado de Cambridge English cercano; los colegios pueden preparar e inscribir a sus alumnos a través de uno." },
      levels: "A2 · B1 · B2 · C1 · C2",
      url: "https://www.cambridgeenglish.org/find-a-centre/",
      good: { en: "Widely known by schools, universities and employers.", es: "Muy conocidos por colegios, universidades y empresas." },
    },
    {
      id: "languagecert",
      name: "LanguageCert",
      body: { en: "LanguageCert", es: "LanguageCert" },
      what: { en: "English exams regulated by Ofqual and Qualification Wales. Some are Home Office-approved English tests (SELT) for UK visas.", es: "Exámenes de inglés regulados por Ofqual y Qualification Wales. Algunos son pruebas de inglés aprobadas por el Home Office (SELT) para visados de Reino Unido." },
      how: { en: "Sit it at an approved test centre or online with a live remote invigilator.", es: "Se hace en un centro autorizado o en línea con un vigilante remoto en directo." },
      levels: "Several levels · varios niveles",
      url: "https://www.languagecert.org/",
      good: { en: "Online option, and a route if you need English for a UK visa.", es: "Opción en línea, y una vía si necesitas inglés para un visado de Reino Unido." },
    },
    {
      id: "ielts",
      name: "IELTS",
      body: { en: "British Council and IDP", es: "British Council e IDP" },
      what: { en: "A test often asked for by universities and for moving abroad. Results are a band score, not a single level.", es: "Una prueba que suelen pedir las universidades y para emigrar. El resultado es una puntuación por bandas, no un único nivel." },
      how: { en: "Booked through the British Council or IDP, who run the test centres.", es: "Se reserva con el British Council o IDP, que gestionan los centros." },
      levels: "Band score · puntuación por bandas",
      url: "https://ielts.org/",
      good: { en: "When a university or visa asks for IELTS by name.", es: "Cuando una universidad o un visado piden IELTS por su nombre." },
    },
  ],
};

/** Which exam level to look at next, from Loop Deck's stage estimate. A guide only: not a prediction of a pass. */
export function aimFor(cefr: string): string {
  const order = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const i = order.indexOf(cefr);
  return i < 0 ? "A1" : order[i]!;
}

export const EXAM_SOURCES = [
  "https://pro.cervantes.es/ms/web/chicago/certifications-exams/dele-examination-center",
  "https://www.uma.es/centrointernacionaldeespanol/info/102383/examenes-siele",
  "https://www.ucm.es/ccee-en/siele",
  "https://cambridgeenglish.org/exams-and-tests/ways-to-take-your-cambridge-english-qualification",
  "https://support.cambridgeenglish.org/hc/en-gb/articles/202842206-Working-with-us-becoming-a-centre",
  "https://www.languagecert.org/en/partners/partner-with-us",
  "https://www.languagecert.org/en/partners",
  "https://www.telefonica.com/en/communication-room/siele-launches-the-new-electronic-spanish-certificate",
];
