/**
 * Storybooks (20 Dec, a test: "animated children's books", the owner said yes). Picture books for a parent and child
 * to read together, in the language the family is learning, with the other language a tap away.
 *
 * The rules for these, because children will see them:
 * - Nothing is saved, nothing is sent, no accounts, no ads, no microphone. The phone's own voice reads aloud.
 * - Drawn characters only, no real people; no brand names; no grammar terms.
 * - Calm on purpose: nothing plays by itself, there are no streaks or rewards to chase, and every book has an end.
 *
 * Every line is written in both languages. On the Spanish course the book is in Spanish with English help; on the
 * English course it's the other way round.
 */
import type { Film, Pose, Look } from "./films";

export type Two = { es: string; en: string };
export type Who = "child" | "grown";
export type BookPage = {
  id: string;
  set: Film["set"];
  /** Where the child, the grown-up and the dog stand (null = not in this picture). */
  child: number | null;
  grown: number | null;
  dog: number | null;
  poses?: { child?: Pose; grown?: Pose };
  /** The dog is asleep on this page. */
  sleepy?: boolean;
  lines: Two[];
  /** Words to tap and hear on this page. */
  words: Two[];
  /** Pick where the story goes next. */
  choice?: { q: Two; options: { label: Two; to: string }[] };
  next?: string;
};
export type Book = {
  id: string;
  title: Two;
  ages: string;
  /** The language level of the words, for the level badge (26 Dec, #9). */
  cefr: string;
  blurb: Two;
  child: Look;
  grown: Look;
  /** What the dog says when you tap it. */
  bark: Two;
  start: string;
  pages: BookPage[];
};

const NINA: Look = { name: "Nina", skin: "#d9a066", hair: "#3b2416", hairStyle: "ponytail", jacket: "#ffb703", trousers: "#e63946", outfit: "skirt", height: 0.72 };
const GRANDAD: Look = { name: "Grandad", skin: "#f1c9a5", hair: "#d9d9d9", hairStyle: "short", jacket: "#52796f", trousers: "#495057", beard: true, glasses: true, outfit: "coat", height: 1.04 };

export const BOOKS: Book[] = [
  {
    id: "donde_esta_pip",
    title: { es: "¿Dónde está Pip?", en: "Where's Pip?" },
    ages: "3–7",
    cefr: "A1",
    blurb: {
      es: "Nina, her grandad and their little dog Pip go to the market. Then Pip goes missing… Where will you look?",
      en: "Nina, su abuelo y su perrito Pip van al mercado. Y de repente, Pip no está… ¿Dónde lo buscas tú?",
    },
    child: NINA,
    grown: GRANDAD,
    bark: { es: "¡Guau, guau!", en: "Woof, woof!" },
    start: "p1",
    pages: [
      {
        id: "p1",
        set: "market",
        child: 300,
        grown: 190,
        dog: 400,
        poses: { child: "wave" },
        lines: [
          { es: "Todos los sábados, Nina y el abuelo van al mercado.", en: "Every Saturday, Nina and Grandad go to the market." },
          { es: "El perro Pip también va.", en: "Pip the dog comes too." },
          { es: "Pip tiene un collar rojo y una cola que no para de moverse.", en: "Pip has a red collar and a tail that never stops wagging." },
        ],
        words: [
          { es: "el perro", en: "the dog" },
          { es: "el mercado", en: "the market" },
          { es: "rojo", en: "red" },
        ],
        next: "p2",
      },
      {
        id: "p2",
        set: "market",
        child: 330,
        grown: 210,
        dog: null,
        poses: { child: "point-right", grown: "think" },
        lines: [
          { es: "Nina compra fresas. Una, dos, tres, cuatro… ¡cinco fresas!", en: "Nina buys strawberries. One, two, three, four… five strawberries!" },
          { es: "Pero… ¿dónde está Pip?", en: "But… where's Pip?" },
          { es: "¡Pip no está aquí!", en: "Pip isn't here!" },
        ],
        words: [
          { es: "las fresas", en: "the strawberries" },
          { es: "cinco", en: "five" },
          { es: "¿dónde?", en: "where?" },
        ],
        choice: {
          q: { es: "¿Dónde buscamos a Pip?", en: "Where shall we look for Pip?" },
          options: [
            { label: { es: "⛲ En la plaza", en: "⛲ In the square" }, to: "p3a" },
            { label: { es: "⛵ Junto al río", en: "⛵ By the river" }, to: "p3b" },
          ],
        },
      },
      {
        id: "p3a",
        set: "plaza",
        child: 470,
        grown: 600,
        dog: null,
        poses: { child: "point-left", grown: "think" },
        lines: [
          { es: "Nina y el abuelo corren a la plaza. ¡Chof, chof!, hace la fuente.", en: "Nina and Grandad run to the square. Splish, splash, goes the fountain." },
          { es: "Hay muchas palomas. Pero Pip no está.", en: "There are lots of pigeons. But Pip isn't there." },
          { es: "Entonces el abuelo oye algo: ¡guau, guau!", en: "Then Grandad hears something: woof, woof!" },
        ],
        words: [
          { es: "la fuente", en: "the fountain" },
          { es: "las palomas", en: "the pigeons" },
          { es: "correr", en: "to run" },
        ],
        next: "p4",
      },
      {
        id: "p3b",
        set: "riverside",
        child: 400,
        grown: 540,
        dog: null,
        poses: { child: "point-left", grown: "think" },
        lines: [
          { es: "Nina y el abuelo pasean junto al río. Pasa un barco grande: ¡tuuu, tuuu!", en: "Nina and Grandad walk by the river. A big boat goes by: toot, toot!" },
          { es: "¿Está Pip en el barco? No, Pip no está en el barco.", en: "Is Pip on the boat? No, Pip isn't on the boat." },
          { es: "Entonces Nina oye algo: ¡guau, guau!", en: "Then Nina hears something: woof, woof!" },
        ],
        words: [
          { es: "el río", en: "the river" },
          { es: "el barco", en: "the boat" },
          { es: "grande", en: "big" },
        ],
        next: "p4",
      },
      {
        id: "p4",
        set: "park",
        child: 300,
        grown: 180,
        dog: 450,
        poses: { child: "laugh", grown: "laugh" },
        lines: [
          { es: "Viene del parque. ¡Y ahí está Pip, junto al estanque, con dos patitos!", en: "It's coming from the park. And there's Pip, by the pond, with two little ducks!" },
          { es: "«¡Pip!», dice Nina.", en: "\"Pip!\" says Nina." },
          { es: "Pip corre hacia Nina y le da un lametón enorme.", en: "Pip runs to Nina and gives her a great big lick." },
        ],
        words: [
          { es: "el parque", en: "the park" },
          { es: "los patitos", en: "the little ducks" },
          { es: "contento", en: "happy" },
        ],
        next: "p5",
      },
      {
        id: "p5",
        set: "home",
        child: 470,
        grown: 330,
        dog: 150,
        sleepy: true,
        poses: { child: "wave", grown: "nod" },
        lines: [
          { es: "En casa, Nina se baña y se pone el pijama.", en: "At home, Nina has a bath and puts on her pyjamas." },
          { es: "Pip también está muy cansado.", en: "Pip is very tired too." },
          { es: "Buenas noches, Pip. Buenas noches, abuelo. ¡Que duermas bien!", en: "Goodnight, Pip. Goodnight, Grandad. Sleep tight!" },
        ],
        words: [
          { es: "la casa", en: "home" },
          { es: "el pijama", en: "pyjamas" },
          { es: "buenas noches", en: "goodnight" },
        ],
      },
    ],
  },
];

export const book = (id: string) => BOOKS.find((b) => b.id === id) ?? null;
