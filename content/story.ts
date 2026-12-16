import type { Lesson } from "@/lib/types";

/**
 * The Ana and Diego story: modules 1–12 as one light, continuous London storyline. Each lesson opens with what happened
 * last time and ends with a hint of what's next, so learners come back to hear what happens to them.
 */
export const EPISODES: Record<string, NonNullable<Lesson["episode"]>> = {
  l01: { beforeEs: "Episodio uno. Ana y Diego acaban de llegar a Londres desde Bogotá y Buenos Aires. Primera mañana, primer café, y nadie habla como en los libros.", afterEs: "Diego ha visto un cartel en la ventana del café: «Se busca camarero». Ana le dice que se presente. Diego tiene planes… pero eso es el próximo episodio." },
  l02: { beforeEs: "Episodio dos. Diego ha conseguido una prueba en el café de Soho, el sábado. Ana tiene muchos planes para él. Demasiados.", afterEs: "Esa noche Diego se encuentra fatal. Mañana, a la farmacia." },
  l03: { beforeEs: "Episodio tres. Diego se ha despertado con dolor de cabeza el día antes de su prueba. Ana lo lleva a la farmacia.", afterEs: "Diego se recupera justo a tiempo. Mañana es su primer turno en el café, a la hora de más gente." },
  l04: { beforeEs: "Episodio cuatro. El turno de prueba de Diego. Ocho y media de la mañana, una cola hasta la puerta. Hoy tú estás en esa cola.", afterEs: "¡A Diego le dan el trabajo! Ahora necesitan algo más barato que el hostal. Toca buscar piso." },
  l05: { beforeEs: "Episodio cinco. Ana y Diego buscan habitación en la zona 2. Los precios asustan. ¿Vale la pena?", afterEs: "Encuentran una habitación en un piso compartido. El compañero, Tom, los invita a un concierto en Camden." },
  l06: { beforeEs: "Episodio seis. Un concierto en Camden con Tom y sus amigos. Todo el mundo pregunta lo mismo: ¿alguna vez has…?", afterEs: "Al volver a casa, la caldera no funciona y la agencia no contesta. Mañana, a pedir las cosas a la británica." },
  l07: { beforeEs: "Episodio siete. La caldera, el depósito, el contrato. Ana tiene que hablar con la agencia sin sonar brusca.", afterEs: "La agencia lo arregla. Y a Ana la llaman para una entrevista en Camden. Tiene que cruzar Londres a la hora punta." },
  l08: { beforeEs: "Episodio ocho. Ana va a su entrevista en Camden. El metro se para en King's Cross. Queda media hora.", afterEs: "Ana llega justo a tiempo y empieza a trabajar en una oficina. Pero su jefa habla de una manera que no entiende del todo." },
  l09: { beforeEs: "Episodio nueve. Primera reunión de Ana. Su jefa dice «quite interesting» y Ana no sabe si es bueno o malo.", afterEs: "Ana ya lee entre líneas. Ahora le toca a Diego: le han ofrecido una entrevista para encargado." },
  l10: { beforeEs: "Episodio diez. La entrevista de Diego para encargado. Preguntas que no espera. No puede quedarse callado.", afterEs: "Diego sale de la entrevista sin saber cómo le fue. Para despejarse, se van todos a ver el partido." },
  l11: { beforeEs: "Episodio once. Después del partido, en el pub. Diego llegó tarde y tiene que contar por qué.", afterEs: "Suena el móvil de Diego: ¡le dan el puesto! El viernes lo celebran en Brixton. Último episodio." },
  l12: { beforeEs: "Episodio doce, el final. Viernes por la noche en Brixton. Ana y Diego te han invitado, y vas a conocer a Sam, un amigo de Ana. Toda la historia, en una noche.", afterEs: "Llegaron sin entender a nadie. Ahora piden rondas, cuentan historias y leen la ironía británica. Igual que tú." },
};
