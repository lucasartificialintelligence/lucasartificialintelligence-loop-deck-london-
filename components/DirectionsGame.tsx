"use client";
/**
 * Directions (18 Dec, the owner: "go straight ahead, the first right… the third left… on the map, you need to learn how
 * to say how to get there"). A moving town map with traffic. Two games on every level:
 *  - Follow: hear the directions, then drive there with ⬅️ ⬆️ ➡️.
 *  - Give: the place is marked; say the directions out loud (or type them) and the car drives exactly what you said.
 * Our own drawings; no recordings kept; the route logic lives in lib/directions.ts.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { COLS, LANDMARKS, LIGHTS, PER_LEVEL, ROUNDABOUT, ROWS, START, STREETS, bothSides, chip, describe, describeCmds, divergeAt, drive, exercise, firstDiff, isRepeat, isStop, isUndo, mistake, passes, errand, planLeg, describeLeg, endOf, MARKET, SHORTCUTS, move, oneMove, WORKS, parse, reached, sameEdge, type Cmd, type DLevel, type Edge, type Lang, type Pos } from "@/lib/directions";
import { ding, speak, warmVoice } from "@/lib/audio";
import { ISO_H, ISO_M, IsoCity, IsoGround, UPRIGHT } from "@/components/IsoCity";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";

const X = (x: number) => 70 + x * 115;
const Y = (y: number) => 50 + y * 110;
const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const INK = "#3b2a1f";

const T = {
  en: {
    levels: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
    follow: "🚗 Follow the directions",
    give: "🗣️ Give the directions",
    hear: "🔊 Hear the directions",
    again: "🔊 Again",
    slow: "🐢 Slower",
    words: "Show the words",
    hide: "Hide the words",
    left: "Left",
    straight: "Straight on",
    right: "Right",
    restart: "↺ Back to the start",
    showWay: "🗺️ Show me the way",
    showWaySure: "Show the whole route? Tap again",
    roadEnds: "The road ends there: try another way.",
    youGot: (p: string, gloss: string) => `✅ You got to «${p}» (${gloss})!`,
    close: "So close: you're at the right corner, but the place is on the next street along. Check the last turn.",
    next: "Next ➜",
    task: (icon: string, p: string) => `Tell the driver how to get to ${icon} ${p}.`,
    say: "🎤 Say the directions",
    listening: "🎤 Listening… say the whole route",
    type: "…or type them here",
    drive: "Drive ▶",
    heard: "I heard:",
    nothing: "I couldn't make out any directions. Try: «Toma la segunda a la derecha…»",
    madeIt: (p: string) => `✅ The driver got to «${p}». Perfect directions!`,
    errand: (m: string, p: string) => `🧭 Errand: go past ${m} on the way to ${p}.`,
    viaMissed: (m: string) => `You got there, but not past ${m}. Find a way that goes by it.`,
    followTipAdv: "Listen, then drive by voice, one move at a time. The arrows are there if you need them.",
    errStyle: "🧭 Errand run",
    errTip: "Talk the driver to each stop in order. Turns, street names and «sigue recto hasta…» all work. When the car stops, «gira a la derecha» turns right there.",
    errSay: "🎤 Tell the driver",
    errModel: "💡 Show a way to say it",
    errHide: "Hide",
    errHelp: "Tap to add:",
    errUndo: "↶ Undo last leg",
    errWorks: (on: boolean) => (on ? "🚧 Roadworks: on" : "🚧 Roadworks: off"),
    errNext: (n: number, m: string) => `Next stop: ${n}. ${m}`,
    errStop: (m: string) => `✅ ${m}: done. On to the next stop.`,
    errNotYet: "The driver has stopped. Not at the stop yet: keep going.",
    errDetour: "🚧 That street is closed for roadworks. The driver has stopped: tell them which way to go round.",
    errOff: "That way leaves the town. The driver has stopped where the road ends.",
    errDone: "✅ All three stops! You talked the driver round the whole errand.",
    sayStop: (m: string) => `Ya estamos en ${m.replace(/^el /, "el ")}. ¿Y ahora?`,
    sayAgain: "Vale. ¿Y ahora?",
    sayDetour: "¡Uy! Está cortado por obras. ¿Por dónde voy?",
    sayDone: "¡Hecho! Ya está todo.",
    errTipWalk: "Guide the walker to each stop in order. Turns, street names, «sigue recto hasta…» and the shortcuts all work. When they stop, «gira a la derecha» turns right there.",
    errDoneWalk: "✅ All three stops! You guided the walker round the whole errand.",
    byCar: "🚗 Car",
    onFoot: "🚶 On foot",
    walkTip: "On foot you can cut across the square and through the park («cruza la plaza», «atraviesa el parque») and walk round the roundabout. A street market blocks one street.",
    errMarket: "🛍️ A street market fills that street. Say which way to go round it.",
    sayMarket: "Uf, hay un mercadillo. ¿Por dónde voy?",
    walkOnly: "A car can't cut across there. Go on foot, or go round by the streets.",
    score: (n: number, b: number) => `You took ${n} ${n === 1 ? "move" : "moves"}; the shortest way is ${b}.`,
    missed: "❌ The driver ended up somewhere else. Watch where your words took them, then try again.",
    model: "💡 How a local would say it",
    followTip: "Listen, then drive: each tap goes one block. You don't see the place until you get there.",
    giveTip: "Say the whole route in one go: each turn, then which side the place is on.",
    phrases: "Key phrases for this level",
    done: (n: number) => `${n} of ${PER_LEVEL} done`,
    noMic: "This browser can't hear you, but you can type the directions.",
    spot: "🕵️ Spot the mistake",
    spotTip: "The green line is the right way. One of these directions sends the driver somewhere else: tap it.",
    spotFix: "Now pick what it should say:",
    spotYes: "✅ Well spotted! That's the line that goes wrong.",
    spotNo: "Not that one: that line matches the green route. Look again.",
    fixYes: "✅ Fixed: now the directions match the route.",
    fixNo: "That still goes the wrong way. Try the other one.",
    allAtOnce: "All at once",
    stepByStep: "Step by step",
    stepTip: "Give one direction at a time. The driver drives it, then waits for the next. Finish with which side it's on.",
    nextDir: "🎤 Next direction",
    sayMove: "🎤 Drive by voice",
    undo: "↶ Undo last move",
    ok: "Vale.",
    okStraight: "Vale, sigo recto. ¿Y luego?",
    clarify: "¿Perdón? ¿A la derecha, a la izquierda o todo recto?",
    clarifySide: "¿Perdón, a la derecha o a la izquierda?",
    whichSide: "Ya estamos. ¿Y está a la derecha o a la izquierda?",
    cant: "No puedo: por ahí no se puede.",
    asked: (n: number) => `The driver asked ${n === 1 ? "once" : `${n} times`}: answering clearly is part of it.`,
    sayNoun: "Say «recto», «a la derecha» or «a la izquierda».",
    read: "Read it",
    live: "Watch the driver",
    liveTip: "You'll hear the right directions, then the driver drives them, but takes one wrong turn. Stop them the moment it happens: tap ✋ or say «¡No!».",
    watch: "▶ Watch the driver",
    stopBtn: "✋ ¡No!",
    notYet: "Not yet: so far the driver is right. Keep watching.",
    caughtFast: "✅ Straight away! That's exactly where it went wrong.",
    caught: "✅ Caught it. The wrong turn was just back there.",
    missedIt: "The driver went the wrong way at the turn marked in green, and nobody stopped them. Try again.",
    fixLive: "What should the driver have done?",
    ghost: "👻 Show the right route",
    works: "🚧 Roadworks: this road is closed. Find another way round.",
    wentWrong: (said: string, need: string) => `Here's where it went wrong: you said «${said}», but the route needs «${need}».`,
    missing: (need: string) => `Here's where it went wrong: you stopped too soon. Next, the route needs «${need}».`,
    extra: "Here's where it went wrong: the route ends before that last direction.",
    replay: "↺ Replay the drive",
    flat: "▦ Flat map",
    tilt: "🏙️ 3D map",
    of: "of",
  },
  es: {
    levels: { beginner: "Principiante", intermediate: "Intermedio", advanced: "Avanzado" },
    follow: "🚗 Sigue las indicaciones",
    give: "🗣️ Da las indicaciones",
    hear: "🔊 Escuchar las indicaciones",
    again: "🔊 Otra vez",
    slow: "🐢 Más despacio",
    words: "Ver el texto",
    hide: "Ocultar el texto",
    left: "Izquierda",
    straight: "Recto",
    right: "Derecha",
    restart: "↺ Volver al inicio",
    showWay: "🗺️ Enséñame el camino",
    showWaySure: "¿Ver toda la ruta? Toca otra vez",
    roadEnds: "La calle se acaba ahí: prueba por otro lado.",
    youGot: (p: string, gloss: string) => `✅ ¡Has llegado a «${p}» (${gloss})!`,
    close: "¡Casi! Estás en la esquina buena, pero el sitio está en la calle de al lado. Revisa el último giro.",
    next: "Siguiente ➜",
    task: (icon: string, p: string) => `Explícale al conductor cómo llegar a ${icon} ${p}.`,
    say: "🎤 Di las indicaciones",
    listening: "🎤 Te escucho… di todo el camino",
    type: "…o escríbelas aquí",
    drive: "Conducir ▶",
    heard: "He entendido:",
    nothing: "No he entendido ninguna indicación. Prueba: «Take the second right…»",
    madeIt: (p: string) => `✅ El conductor ha llegado a «${p}». ¡Indicaciones perfectas!`,
    errand: (m: string, p: string) => `🧭 Recado: pasa por ${m} de camino ${/^el /.test(p) ? p.replace(/^el /, "al ") : `a ${p}`}.`,
    viaMissed: (m: string) => `Has llegado, pero sin pasar por ${m}. Busca un camino que pase por ahí.`,
    followTipAdv: "Escucha y conduce con la voz, un movimiento cada vez. Las flechas están por si las necesitas.",
    errStyle: "🧭 Recados",
    errTip: "Lleva al conductor a cada parada, en orden. Valen los giros, los nombres de calle y «go straight on to…». Cuando el coche está parado, «turn right» gira ahí mismo.",
    errSay: "🎤 Habla al conductor",
    errModel: "💡 Cómo se podría decir",
    errHide: "Ocultar",
    errHelp: "Toca para añadir:",
    errUndo: "↶ Deshacer el último tramo",
    errWorks: (on: boolean) => (on ? "🚧 Obras: sí" : "🚧 Obras: no"),
    errNext: (n: number, m: string) => `Siguiente parada: ${n}. ${m}`,
    errStop: (m: string) => `✅ ${m}: hecho. A por la siguiente parada.`,
    errNotYet: "El conductor se ha parado. Todavía no está en la parada: sigue.",
    errDetour: "🚧 Esa calle está cortada por obras. El conductor se ha parado: dile por dónde rodearla.",
    errOff: "Por ahí se sale del pueblo. El conductor se ha parado donde acaba la calle.",
    errDone: "✅ ¡Las tres paradas! Has llevado al conductor por todo el recado.",
    sayStop: (m: string) => `We're at ${m}. Where next?`,
    sayAgain: "OK. Where now?",
    sayDetour: "Oh, it's closed for roadworks. Which way now?",
    sayDone: "Done! That's everything.",
    errTipWalk: "Guía al peatón a cada parada, en orden. Valen los giros, los nombres de calle, «go straight on to…» y los atajos. Cuando se para, «turn right» gira ahí mismo.",
    errDoneWalk: "✅ ¡Las tres paradas! Has guiado al peatón por todo el recado.",
    byCar: "🚗 En coche",
    onFoot: "🚶 A pie",
    walkTip: "A pie puedes cruzar la plaza y el parque en diagonal («cut across the square», «cut across the park») y rodear la rotonda andando. Un mercadillo corta una calle.",
    errMarket: "🛍️ Hay un mercadillo en esa calle. Di por dónde rodearlo.",
    sayMarket: "Oh, there's a street market. Which way now?",
    walkOnly: "Un coche no puede atajar por ahí. Ve a pie o da la vuelta por las calles.",
    score: (n: number, b: number) => `Has usado ${n} ${n === 1 ? "movimiento" : "movimientos"}; el camino más corto tiene ${b}.`,
    missed: "❌ El conductor ha acabado en otro sitio. Mira adónde le han llevado tus palabras y vuelve a intentarlo.",
    model: "💡 Cómo lo diría alguien de allí",
    followTip: "Escucha y conduce: cada toque avanza una manzana. No ves el sitio hasta que llegas.",
    giveTip: "Di todo el camino de una vez: cada giro y luego a qué lado está el sitio.",
    phrases: "Frases clave de este nivel",
    done: (n: number) => `${n} de ${PER_LEVEL} hechos`,
    noMic: "Este navegador no te oye, pero puedes escribir las indicaciones.",
    spot: "🕵️ Encuentra el error",
    spotTip: "La línea verde es el camino bueno. Una de estas indicaciones lleva al conductor a otro sitio: tócala.",
    spotFix: "Ahora elige lo que debería decir:",
    spotYes: "✅ ¡Bien visto! Esa es la indicación que falla.",
    spotNo: "Esa no: esa coincide con el camino verde. Mira otra vez.",
    fixYes: "✅ Arreglado: ahora las indicaciones coinciden con el camino.",
    fixNo: "Así sigue yendo mal. Prueba la otra.",
    allAtOnce: "Todo de una vez",
    stepByStep: "Paso a paso",
    stepTip: "Da una indicación cada vez. El conductor la sigue y espera la siguiente. Termina diciendo a qué lado está.",
    nextDir: "🎤 Siguiente indicación",
    sayMove: "🎤 Conducir con la voz",
    undo: "↶ Deshacer el último paso",
    ok: "OK.",
    okStraight: "OK, straight on. Then what?",
    clarify: "Sorry? Left, right or straight on?",
    clarifySide: "Sorry, left or right?",
    whichSide: "We're here. Is it on the left or the right?",
    cant: "I can't go that way.",
    asked: (n: number) => `El conductor ha preguntado ${n === 1 ? "una vez" : `${n} veces`}: contestar claro también es practicar.`,
    sayNoun: "Di «straight on», «right» o «left».",
    read: "Leerlo",
    live: "Mirar al conductor",
    liveTip: "Oirás las indicaciones buenas y el conductor las seguirá, pero se equivocará en un giro. Páralo en cuanto pase: toca ✋ o di «No!».",
    watch: "▶ Mirar al conductor",
    stopBtn: "✋ No!",
    notYet: "Todavía no: de momento va bien. Sigue mirando.",
    caughtFast: "✅ ¡Al momento! Ahí es justo donde se equivocó.",
    caught: "✅ Pillado. El giro equivocado fue justo ahí atrás.",
    missedIt: "El conductor se equivocó en el giro marcado en verde y nadie lo paró. Prueba otra vez.",
    fixLive: "¿Qué tendría que haber hecho el conductor?",
    ghost: "👻 Ver el camino bueno",
    works: "🚧 Obras: esta calle está cortada. Busca otro camino.",
    wentWrong: (said: string, need: string) => `Aquí se torció: dijiste «${said}», pero el camino necesita «${need}».`,
    missing: (need: string) => `Aquí se torció: te paraste antes. Después, el camino necesita «${need}».`,
    extra: "Aquí se torció: el camino acaba antes de esa última indicación.",
    replay: "↺ Repetir el trayecto",
    flat: "▦ Mapa plano",
    tilt: "🏙️ Mapa en 3D",
    of: "de",
  },
};

/** What each level teaches, in the learner's own language beside the words to learn. */
const PHRASES: Record<Lang, Record<DLevel, [string, string][]>> = {
  es: {
    beginner: [
      ["todo recto", "straight on"],
      ["la primera a la derecha", "the first on the right"],
      ["la segunda a la izquierda", "the second on the left"],
      ["está a la derecha", "it's on the right"],
    ],
    intermediate: [
      ["en el primer semáforo", "at the first traffic lights"],
      ["gira a la izquierda", "turn left"],
      ["hasta el final de la calle", "to the end of the road"],
      ["coge la tercera a la derecha", "take the third right"],
    ],
    advanced: [
      ["sigue recto hasta la rotonda", "go straight on to the roundabout"],
      ["coge la segunda salida", "take the second exit"],
      ["en el segundo semáforo", "at the second set of lights"],
      ["In Spain you go round a roundabout anticlockwise, so the first exit is on your right.", ""],
    ],
  },
  en: {
    beginner: [
      ["straight on", "todo recto"],
      ["take the first right", "la primera a la derecha"],
      ["take the second left", "la segunda a la izquierda"],
      ["it's on your right", "está a la derecha"],
    ],
    intermediate: [
      ["at the first set of traffic lights", "en el primer semáforo"],
      ["turn left", "gira a la izquierda"],
      ["to the end of the road", "hasta el final de la calle"],
      ["take the third turning on the right", "la tercera a la derecha"],
    ],
    advanced: [
      ["go straight on to the roundabout", "sigue recto hasta la rotonda"],
      ["take the second exit", "coge la segunda salida"],
      ["at the second set of lights", "en el segundo semáforo"],
      ["En el Reino Unido se conduce por la izquierda: en la rotonda se gira en el sentido de las agujas del reloj y la primera salida está a la izquierda.", ""],
    ],
  },
};

const DONE_KEY = "loopdeck.dirs";
const loadDone = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
};

/** Where the place sits: beside the middle of its block, on the side the directions say. */
function placeSpot(e: Edge, side: "L" | "R") {
  const mx = (X(e.x) + X(e.x + DX[e.h]!)) / 2;
  const my = (Y(e.y) + Y(e.y + DY[e.h]!)) / 2;
  const rh = side === "R" ? (e.h + 1) % 4 : (e.h + 3) % 4;
  return { x: mx + DX[rh]! * 36, y: my + DY[rh]! * 36 };
}

function TownMap({ car, angle, trail, target, show, place, lost, ghost, exits, course, works, blink, level, flat, via, stops, walker, market }: { walker?: boolean; market?: boolean; stops?: { m: number; n: number; done: boolean }[]; via?: number; flat?: boolean; level: DLevel; works?: boolean; blink?: "L" | "R" | null; car: Pos; angle: number; trail: Pos[]; target: { e: Edge; side: "L" | "R" }; show: boolean; place: { icon: string; label: string }; lost?: Pos | null; ghost?: Pos[] | null; exits?: { x: number; y: number; n: number }[]; course: Lang }) {
  const spot = placeSpot(target.e, target.side);
  // Advanced, 3D: the town seen from a diagonal (IsoCity). Things that should stand up get U.
  const iso = level !== "beginner" && !flat;
  const theme = level === "advanced" ? "old" : "modern";
  const U = iso ? ` ${UPRIGHT}` : "";
  return (
    <svg viewBox={`0 0 600 ${iso ? ISO_H : 430}`} className="dg-map" role="img" aria-label="Town map">
      <rect width="600" height={iso ? ISO_H : 430} fill={iso ? "#8a8f99" : "#cde8c0"} />
      <g transform={iso ? ISO_M : undefined}>
      {iso && <IsoGround theme={theme} />}
      {/* blocks: buildings with a roof, a front wall and windows (they stand up in 3D), parks with trees; Advanced adds the seafront */}
      {!iso && Array.from({ length: COLS + 1 }, (_, bx) =>
        Array.from({ length: ROWS + 1 }, (_, by) => {
          const x0 = bx === 0 ? 0 : X(bx - 1) + 18;
          const x1 = bx === COLS ? 600 : X(bx) - 18;
          const y0 = by === 0 ? 0 : Y(by - 1) + 18;
          const y1 = by === ROWS ? 430 : Y(by) - 18;
          if (level === "advanced" && by === ROWS) return <Sea key={`${bx}-${by}`} x0={x0} x1={x1} y0={y0} />;
          const park = (bx * 3 + by * 5) % 7 === 0;
          if (level === "advanced") return <OldBlock key={`${bx}-${by}`} x0={x0} x1={x1} y0={y0} y1={y1} park={park} seed={bx * 7 + by * 13} kind={OLD_SPECIAL[`${bx},${by}`]} />;
          return <Block key={`${bx}-${by}`} x0={x0} x1={x1} y0={y0} y1={y1} park={park} seed={bx * 7 + by * 13} level={level} />;
        }),
      )}
      {/* roads */}
      {Array.from({ length: ROWS }, (_, y) => (
        <g key={`r${y}`}>
          <line x1={X(0)} y1={Y(y)} x2={X(COLS - 1)} y2={Y(y)} stroke="#64748b" strokeWidth="30" strokeLinecap="round" />
          <line x1={X(0)} y1={Y(y)} x2={X(COLS - 1)} y2={Y(y)} stroke="#f8fafc" strokeWidth="2" strokeDasharray="8 10" />
        </g>
      ))}
      {Array.from({ length: COLS }, (_, x) => (
        <g key={`c${x}`}>
          <line x1={X(x)} y1={Y(0)} x2={X(x)} y2={Y(ROWS - 1)} stroke="#64748b" strokeWidth="30" strokeLinecap="round" />
          <line x1={X(x)} y1={Y(0)} x2={X(x)} y2={Y(ROWS - 1)} stroke="#f8fafc" strokeWidth="2" strokeDasharray="8 10" />
        </g>
      ))}
      {/* the roundabout */}
      {(() => {
        const [rx, ry] = ROUNDABOUT.split(",").map(Number) as [number, number];
        return (
          <g>
            <circle cx={X(rx)} cy={Y(ry)} r="30" fill="#64748b" />
            <circle cx={X(rx)} cy={Y(ry)} r="14" fill="#4d9a3a" stroke="#f8fafc" strokeWidth="2" />
            {level !== "beginner" && (
              <g>
                <circle cx={X(rx)} cy={Y(ry)} r="8" fill="#7dd3fc" stroke="#e0f2fe" strokeWidth="1.5" />
                <circle cx={X(rx)} cy={Y(ry)} r="3" fill="#f0f9ff" className="dg-fountain" />
              </g>
            )}
          </g>
        );
      })()}
      {/* on foot: the paths across the square and the park */}
      {walker &&
        Object.values(SHORTCUTS).map((b) => (
          <g key={`fp${b.x0}`} stroke="#f5e6c4" strokeWidth="5" strokeDasharray="7 6" strokeLinecap="round" opacity=".95">
            <line x1={X(b.x0)} y1={Y(b.y0)} x2={X(b.x0 + 1)} y2={Y(b.y0 + 1)} />
            <line x1={X(b.x0 + 1)} y1={Y(b.y0)} x2={X(b.x0)} y2={Y(b.y0 + 1)} />
          </g>
        ))}
      {iso && <IsoCity theme={theme} />}
      {/* street names */}
      {Array.from({ length: ROWS }, (_, y) => (
        <text key={`rn${y}`} x={X(0) + 36} y={iso ? Y(y) + 4 : Y(y) - 19} fontSize="10" fontWeight="800" fill="#334155" className="dg-street">
          {STREETS[course][`r${y}`]!.replace(/^la /, "")}
        </text>
      ))}
      {/* On the flat map the up-and-down street names sit level under the map instead (20 Dec): no sideways text,
          no clash with «avenida del Mar». The 3D map keeps them on the streets. */}
      {iso && Array.from({ length: COLS }, (_, x) => (
        <text key={`cn${x}`} x={X(x) + (iso ? 4 : 19)} y={Y(ROWS - 1) - 24} fontSize="10" fontWeight="800" fill="#334155" transform={`rotate(-90 ${X(x) + (iso ? 4 : 19)} ${Y(ROWS - 1) - 24})`} className="dg-street">
          {STREETS[course][`c${x}`]!.replace(/^la /, "")}
        </text>
      ))}
      {/* roundabout exits, numbered the way you'd count them from where you come in */}
      {exits?.map((e) => (
        <g key={e.n} transform={`translate(${e.x} ${e.y})${U}`}>
          <g className="dg-exit">
            <circle r="11" fill="#7c3aed" stroke="#fff" strokeWidth="2" />
            <text y="4" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fff">
              {e.n}
            </text>
          </g>
        </g>
      ))}
      {/* zebra crossings where the lights are (Intermediate up) */}
      {level !== "beginner" &&
        [...LIGHTS].map((k) => {
          const [lx, ly] = k.split(",").map(Number) as [number, number];
          return (
            <g key={`z${k}`} opacity=".9">
              {[0, 1, 2, 3, 4].map((n) => (
                <rect key={n} x={X(lx) + 17} y={Y(ly) - 12 + n * 5.5} width="9" height="3" fill="#f8fafc" />
              ))}
            </g>
          );
        })}
      {/* traffic lights, changing colour */}
      {[...LIGHTS].map((k, i) => {
        const [lx, ly] = k.split(",").map(Number) as [number, number];
        return (
          <g key={k} transform={iso ? `translate(${X(lx) + 20} ${Y(ly) - 20})${U} translate(-5 -30)` : `translate(${X(lx) + 20} ${Y(ly) - 34})`}>
            <rect x="0" y="0" width="10" height="24" rx="3" fill="#1f2937" />
            <circle className="dg-red" cx="5" cy="5" r="3" fill="#ef4444" style={{ animationDelay: `${-i * 0.7}s` }} />
            <circle className="dg-amber" cx="5" cy="12" r="3" fill="#f59e0b" style={{ animationDelay: `${-i * 0.7}s` }} />
            <circle className="dg-green" cx="5" cy="19" r="3" fill="#22c55e" style={{ animationDelay: `${-i * 0.7}s` }} />
          </g>
        );
      })}
      {/* traffic going about its day */}
      {[
        { d: `M${X(0)} ${Y(0)} H${X(COLS - 1)} V${Y(ROWS - 1)} H${X(0)} Z`, c: "#3b82f6", dur: "22s" },
        { d: `M${X(COLS - 1)} ${Y(1)} H${X(0)} V${Y(3)} H${X(COLS - 1)} Z`, c: "#f59e0b", dur: "18s" },
      ].map((t, i) => (
        <g key={i} className="dg-traffic">
          <rect x="-10" y="-6" width="20" height="12" rx="3" fill={t.c} stroke={INK} strokeWidth="1.5" />
          <animateMotion dur={t.dur} repeatCount="indefinite" rotate="auto" path={t.d} />
        </g>
      ))}
      {/* landmarks on the corners, drawn over the lights and traffic so their names stay readable (20 Dec) */}
      {LANDMARKS.map((l, m) => {
        if (l.adv && level !== "advanced") return null;
        const [lx, ly] = l.at.split(",").map(Number) as [number, number];
        const nm = course === "es" ? l.es : l.en;
        const st = stops?.find((x) => x.m === m);
        const hot = m === via || (!!st && !st.done);
        const muted = !!stops && !st;
        // Place names a size up (20 Dec): they were hard to read on the 3D map.
        const tw = nm.length * 6.9 + 18;
        return (
          <g key={`${l.at}${m}`} transform={`translate(${X(lx) + (l.tag?.[0] ?? -30)} ${Y(ly) + (l.tag?.[1] ?? 30)})${U}${iso ? " translate(0 -14)" : ""}`} className="dg-mark" opacity={muted ? 0.6 : 1}>
            <g className={hot ? "dg-hot" : undefined}>
            <circle r="15" fill={iso ? "#0f172a" : "#fffaf0"} stroke={hot ? "#fbbf24" : iso ? "#e2e8f0" : INK} strokeWidth={hot ? 3 : 2} />
            <text y="6" textAnchor="middle" fontSize="16">
              {l.icon}
            </text>
            {level !== "beginner" && (
              <g transform="translate(0 25)">
                <rect x={-tw / 2} y="-9" width={tw} height="17" rx="8.5" fill={iso ? "#0f172a" : "#fffaf0"} stroke={hot ? "#fbbf24" : iso ? "#64748b" : INK} strokeWidth={hot ? 2 : 1} />
                <text y="3.5" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={iso ? "#fff" : INK}>
                  {nm}
                </text>
              </g>
            )}
            {st && (
              <g transform="translate(13 -13)">
                <circle r="8" fill={st.done ? "#16a34a" : "#f59e0b"} stroke="#0f172a" strokeWidth="1.5" />
                <text y="3.5" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">
                  {st.done ? "✓" : st.n}
                </text>
              </g>
            )}
            </g>
          </g>
        );
      })}
      {/* start flag */}
      <g transform={`translate(${X(START.x) - 34} ${Y(START.y) + 4})${U}`}>
        <line x1="0" y1="0" x2="0" y2="-26" stroke={INK} strokeWidth="2" />
        <path d="M0 -26 l16 5 l-16 5 z" fill="#ef4444" />
      </g>
      {/* where you've been */}
      {trail.length > 1 && <polyline points={trail.map((p) => `${X(p.x)},${Y(p.y)}`).join(" ")} fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 9" opacity=".95" />}
      {/* roadworks: a closed block */}
      {works &&
        (() => {
          const [ax, ay] = WORKS.a.split(",").map(Number) as [number, number];
          const [bx, by] = WORKS.b.split(",").map(Number) as [number, number];
          const mx = (X(ax) + X(bx)) / 2;
          const my = (Y(ay) + Y(by)) / 2;
          return (
            <g transform={`translate(${mx} ${my})`} className="dg-works">
              <rect x="-17" y="-8" width="34" height="16" rx="3" fill="#fff" stroke={INK} strokeWidth="2" />
              {[-12, -4, 4, 12].map((x) => (
                <path key={x} d={`M${x - 3} -8 l6 0 l-6 16 l-6 0 z`} fill="#f97316" />
              ))}
              <circle className="dg-lamp" cx="-14" cy="-12" r="3.5" fill="#fbbf24" />
              <circle className="dg-lamp dg-late" cx="14" cy="-12" r="3.5" fill="#fbbf24" />
            </g>
          );
        })()}
      {/* the right way, drawn in after a miss or for spotting the mistake */}
      {ghost && ghost.length > 1 && <polyline className="dg-ghost" pathLength={1} points={ghost.map((p) => `${X(p.x)},${Y(p.y)}`).join(" ")} fill="none" stroke="#14b8a6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />}
      {/* the place */}
      {show && (
        <g transform={`translate(${spot.x} ${spot.y})${U}${iso ? " translate(0 -16)" : ""}`} className="dg-place">
          <circle className="dg-ping" r="22" fill="none" stroke="#7c3aed" strokeWidth="3" />
          <circle r="19" fill="#fffaf0" stroke="#7c3aed" strokeWidth="3" />
          <text y="7" textAnchor="middle" fontSize="20">
            {place.icon}
          </text>
          <rect x="-42" y={spot.y > 360 ? -42 : 22} width="84" height="18" rx="9" fill="#7c3aed" />
          <text y={spot.y > 360 ? -29 : 35} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
            {place.label}
          </text>
        </g>
      )}
      {lost && (
        <g transform={`translate(${X(lost.x)} ${Y(lost.y)})${U}`}>
          <text y="-22" textAnchor="middle" fontSize="22">
            📍
          </text>
        </g>
      )}
      {/* on foot: a street market across one street */}
      {market &&
        (() => {
          const [ax, ay] = MARKET.a.split(",").map(Number) as [number, number];
          const [bx, by] = MARKET.b.split(",").map(Number) as [number, number];
          return (
            <g transform={`translate(${(X(ax) + X(bx)) / 2} ${(Y(ay) + Y(by)) / 2})${U}`}>
              <rect x="-20" y="-24" width="40" height="22" rx="6" fill="#fffaf0" stroke={INK} strokeWidth="2" />
              <text y="-7" textAnchor="middle" fontSize="16">
                🛍️
              </text>
              <path d="M-16 -24 l4 -6 h24 l4 6" fill="#ef4444" stroke={INK} strokeWidth="1.5" />
            </g>
          );
        })()}
      {/* on foot: the walker, standing up, facing the way they're going */}
      {walker && (
        <g className="dg-car" style={{ transform: `translate(${X(car.x)}px, ${Y(car.y)}px)` }}>
          <g transform={U.trim() || undefined}>
            <ellipse rx="9" ry="3.5" fill="#000" opacity=".25" />
            <g className="dg-walker">
              <text y="-3" textAnchor="middle" fontSize="24" transform={car.h === 0 || car.h === 1 ? "scale(-1 1)" : undefined}>
                🚶
              </text>
            </g>
          </g>
        </g>
      )}
      {/* your car */}
      {!walker && <g className="dg-car" style={{ transform: `translate(${X(car.x)}px, ${Y(car.y)}px) rotate(${angle}deg)` }}>
        <rect x="-10" y="-16" width="20" height="32" rx="6" fill="#dc2626" stroke={INK} strokeWidth="2" />
        <rect x="-7" y="-11" width="14" height="8" rx="2" fill="#dbeafe" />
        <rect x="-7" y="4" width="14" height="6" rx="2" fill="#dbeafe" opacity=".8" />
        <circle cx="-5" cy="-16" r="2" fill="#fde047" />
        <circle cx="5" cy="-16" r="2" fill="#fde047" />
        {blink && <path className="dg-blink" d={blink === "L" ? "M-14 -4 l-9 6 l9 6 z" : "M14 -4 l9 6 l-9 6 z"} fill="#f59e0b" stroke={INK} strokeWidth="1.5" />}
      </g>}
      </g>
    </svg>
  );
}

export default function DirectionsGame({ course }: { course: Lang }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const [level, setLevel] = useState<DLevel>("beginner");
  const [mode, setMode] = useState<"follow" | "give" | "spot">("follow");
  const [i, setI] = useState(0);
  const ex = exercise(level, i, course);
  const placeName = course === "es" ? ex.place.es : ex.place.en;
  const viaMark = ex.via === undefined ? undefined : LANDMARKS[ex.via];
  const viaName = viaMark ? (course === "es" ? viaMark.es : viaMark.en) : "";
  const [car, setCar] = useState<Pos>({ ...START });
  const [angle, setAngle] = useState(0);
  const [trail, setTrail] = useState<Pos[]>([{ ...START }]);
  const [won, setWon] = useState(false);
  const [note, setNote] = useState("");
  const [showWords, setShowWords] = useState(false);
  const [sureWay, setSureWay] = useState(false);
  const [heard, setHeard] = useState("");
  const [chips, setChips] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false);
  const [lost, setLost] = useState<Pos | null>(null);
  const [shown, setShown] = useState(false);
  const [ghost, setGhost] = useState<Pos[] | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [fixed, setFixed] = useState(false);
  const [blink, setBlink] = useState<"L" | "R" | null>(null);
  const [flat, setFlat] = useState(false);
  const [wrongAt, setWrongAt] = useState(-1);
  const [why, setWhy] = useState("");
  const lastRun = useRef<Pos[] | null>(null);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [rec, setRec] = useState(true);
  // Step by step (19 Dec): each spoken direction is added, driven, and can be undone.
  const [giveStyle, setGiveStyle] = useState<"all" | "step" | "errand">("all");
  // Errands (19 Dec, Advanced): three stops in order, talked through leg by leg, round the roadworks.
  const [detoursOn, setDetoursOn] = useState(true);
  const stops = useMemo(() => errand(i, detoursOn), [i, detoursOn]);
  const [errAt, setErrAt] = useState(0);
  const [errPos, setErrPos] = useState<Pos>({ ...START });
  const [errHist, setErrHist] = useState<{ pos: Pos; at: number; trailLen: number; moves: number }[]>([]);
  const [showLeg, setShowLeg] = useState(false);
  // On foot (19 Dec, Gemini): shortcuts across the square and the park; a street market instead of the roadworks.
  const [walk, setWalk] = useState(false);
  const [errMoves, setErrMoves] = useState(0);
  const bestMoves = useMemo(() => {
    let at: Pos = { ...START };
    let n = 0;
    for (const m of stops) {
      const leg = planLeg(at, m, detoursOn, walk);
      if (!leg) return 0;
      const run = drive(leg, "es", detoursOn, { from: at, errand: true, here: true, walk });
      n += run.path.length - 1;
      at = endOf(run);
    }
    return n;
  }, [stops, detoursOn, walk]);
  const [steps, setSteps] = useState<Cmd[][]>([]);
  const [repairs, setRepairs] = useState(0);
  // Spot the mistake, live: the driver makes one wrong turn and you stop them.
  const [spotStyle, setSpotStyle] = useState<"read" | "live">("read");
  const [livePhase, setLivePhase] = useState<"" | "driving" | "stopped" | "missed" | "fixed">("");
  const stepAt = useRef(0);
  const stopRef = useRef<(() => void) | null>(null);
  const ctl = useRef<AbortController | null>(null);
  const angleRef = useRef(0);
  const hRef = useRef(0);
  const words = describe(ex, course);
  // Numbered exits: only on routes that use the roundabout, counted from the side the car comes in.
  const exits = (() => {
    if (!ex.cmds.some((c) => c.k === "round")) return undefined;
    const [rx, ry] = ROUNDABOUT.split(",").map(Number) as [number, number];
    const k = ex.path.findIndex((p) => p.x === rx && p.y === ry);
    if (k < 1) return undefined;
    const inH = DIRH(ex.path[k - 1]!, { x: rx, y: ry, h: 0 });
    const order = course === "es" ? [1, 0, 3] : [3, 0, 1];
    return order.map((turn, i) => {
      const h = (inH + turn) % 4;
      return { x: X(rx) + DX[h]! * 44, y: Y(ry) + DY[h]! * 44, n: i + 1 };
    });
  })();
  // The live version needs a mistake the driver can be seen making (a different turn, not just the other side).
  const spot = mode === "spot" ? (spotStyle === "live" ? mistake(ex, course, i, true) ?? mistake(ex, course, i) : mistake(ex, course, i)) : null;
  const spotLines = spot ? describeCmds(ex.cmds.map((c, k) => (k === spot.at ? spot.wrong : c)), ex, course) : [];
  const fixOptions: Cmd[] = spot ? [ex.cmds[spot.at]!, spot.other].sort(() => (i % 2 ? 1 : -1)) : [];
  const doneKey = (m: string, id: string) => `${course}:${m}:${id}`;

  useEffect(() => {
    setDoneIds(loadDone());
    setRec(canRecognise());
    warmVoice(course, "a", course === "es" ? "spain" : "neutral");
    return () => ctl.current?.abort();
  }, [course]);

  const place = (p: Pos) => {
    const delta = (p.h - hRef.current + 4) % 4;
    angleRef.current += delta === 3 ? -90 : delta * 90;
    hRef.current = p.h;
    setAngle(angleRef.current);
    setCar(p);
  };
  const reset = () => {
    ctl.current?.abort();
    angleRef.current = 0;
    hRef.current = 0;
    setAngle(0);
    setCar({ ...START });
    setTrail([{ ...START }]);
    setWon(false);
    setNote("");
    setLost(null);
    setShown(false);
    setGhost(null);
    setPicked(null);
    setFixed(false);
    setBlink(null);
    setWrongAt(-1);
    setWhy("");
    setBusy(false);
    setSteps([]);
    setRepairs(0);
    setErrAt(0);
    setErrPos({ ...START });
    setErrHist([]);
    setShowLeg(false);
    setErrMoves(0);
    setLivePhase("");
    stopRef.current = null;
  };
  useEffect(() => {
    reset();
    setHeard("");
    setChips([]);
    setTyped("");
    setShowWords(false);
  }, [level, mode, i, giveStyle, spotStyle, detoursOn, walk]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (level !== "advanced" && giveStyle === "errand") setGiveStyle("all");
  }, [level, giveStyle]);
  // Walking only exists in errands: leave them and you're back in the car.
  useEffect(() => {
    if (walk && !(mode === "give" && giveStyle === "errand" && level === "advanced")) setWalk(false);
  }, [walk, mode, giveStyle, level]);
  // The calm, flat map for Beginner; the 3D town from Intermediate (19 Dec, the owner's mock-ups). The switch stays.
  useEffect(() => setFlat(level === "beginner"), [level]);

  const markDone = () => {
    const k = doneKey(mode, ex.id);
    const next = [...new Set([...loadDone(), k])];
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(next));
      // When (19 Dec): the stars page dates each "three routes" star. Only the first time each route is done.
      const when = JSON.parse(localStorage.getItem(`${DONE_KEY}.at`) ?? "{}") as Record<string, string>;
      if (!when[k]) localStorage.setItem(`${DONE_KEY}.at`, JSON.stringify({ ...when, [k]: new Date().toISOString() }));
    } catch {
      /* private mode */
    }
    setDoneIds(next);
  };

  const say = async (rate = level === "beginner" ? 0.85 : level === "intermediate" ? 0.95 : 1.05) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    try {
      for (const w of words) await speak(w, { lang: course, voice: "a", flavour: course === "es" ? "spain" : "neutral", rate, signal: c.signal });
    } catch {
      /* stopped */
    }
  };

  const sayLines = async (lines: string[]) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    try {
      for (const w of lines) await speak(w, { lang: course, voice: "a", flavour: course === "es" ? "spain" : "neutral", rate: 0.9, signal: c.signal });
    } catch {
      /* stopped */
    }
  };

  const animate = async (path: Pos[], signal: AbortSignal, o: { ms?: number; onStep?: (k: number) => void; from?: Pos[] } = {}) => {
    setBusy(true);
    const seen: Pos[] = o.from ? [...o.from] : [path[0]!];
    for (const [k, p] of path.slice(1).entries()) {
      if (signal.aborted) return setBusy(false);
      await new Promise((r) => setTimeout(r, o.ms ?? 520));
      if (signal.aborted) return setBusy(false);
      o.onStep?.(k + 1);
      // Turn first, then drive the block, so the car never slides sideways.
      const prev = seen[seen.length - 1]!;
      const nh = DIRH(prev, p);
      if (prev.h !== nh) {
        // Indicate first, like a real driver, then turn.
        setBlink((nh - prev.h + 4) % 4 === 1 ? "R" : "L");
        await new Promise((r) => setTimeout(r, 320));
        setBlink(null);
        place({ ...prev, h: nh });
      }
      await new Promise((r) => setTimeout(r, 120));
      place(p);
      seen.push(p);
      setTrail([...seen]);
    }
    setBusy(false);
  };

  // Follow: one tap, one block.
  const go = (m: "S" | "L" | "R") => {
    if (won || busy) return;
    const r = move(car, m, ex.works);
    if (r === "works") {
      setNote(t.works);
      return;
    }
    if (!r) {
      setNote(t.roadEnds);
      return;
    }
    setNote("");
    place({ ...car, h: r.to.h });
    setTimeout(() => place(r.to), 140);
    setTrail((xs) => [...xs, r.to]);
    if (sameEdge(r.edge, ex.target)) {
      setWon(true);
      ding();
      markDone();
    }
  };
  useEffect(() => {
    if (mode !== "follow") return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowUp") go("S");
      else if (e.key === "ArrowLeft") go("L");
      else if (e.key === "ArrowRight") go("R");
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  // The driver's own voice (the second voice), short and in the language being learned.
  const driverSay = (text: string) => {
    const c = new AbortController();
    return speak(text, { lang: course, voice: "b", flavour: course === "es" ? "spain" : "neutral", rate: 0.95, signal: c.signal }).catch(() => {});
  };
  const listenOnce = async (ms: number, expect: number) => {
    void primeMic();
    const c = new AbortController();
    ctl.current = c;
    setListening(true);
    try {
      const h = await listen({ ms, signal: c.signal, lang: course === "es" ? "es-ES" : "en-GB", expect });
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) {
        setNote(micReason(h.error, ui));
        return "";
      }
      return h.text || "";
    } catch {
      return "";
    } finally {
      releaseMic();
      setListening(false);
    }
  };

  // Follow: undo one block, or drive by voice («recto», «a la derecha»).
  const undoFollow = () => {
    if (busy || trail.length < 2) return;
    const back = trail.slice(0, -1);
    setTrail(back);
    place(back[back.length - 1]!);
    setWon(false);
    setNote("");
  };
  const voiceMove = async () => {
    if (listening || busy || won) return;
    const text = await listenOnce(5000, 3);
    if (!text) return;
    setHeard(text);
    if (isUndo(text, course)) return undoFollow();
    const m = oneMove(text, course);
    if (m) return go(m);
    setRepairs((n) => n + 1);
    setNote(t.sayNoun);
    void driverSay(bothSides(text, course) ? t.clarifySide : t.clarify);
  };

  // Give, step by step: each direction is added to the route, the car drives just that part and waits.
  const runOf = (groups: Cmd[][]) => drive(groups.flat(), course, ex.works);
  const undoStep = () => {
    if (busy || !steps.length) return;
    const left = steps.slice(0, -1);
    const run = runOf(left);
    setSteps(left);
    setChips(left.flat().map((c) => chip(c, course)));
    setTrail(run.path);
    place(run.path[run.path.length - 1]!);
    setWon(false);
    setNote("");
  };
  const stepWords = async (text: string) => {
    if (busy || won) return;
    setHeard(text);
    setNote("");
    if (isUndo(text, course)) return undoStep();
    const cmds = parse(text, course);
    if (!cmds.length) {
      if (oneMove(text, course) === "S") return void driverSay(t.okStraight);
      if (isRepeat(text, course) && steps.length) return void driverSay(chip(steps[steps.length - 1]![0]!, course));
      setRepairs((n) => n + 1);
      setNote(bothSides(text, course) ? t.clarifySide : t.clarify);
      return void driverSay(bothSides(text, course) ? t.clarifySide : t.clarify);
    }
    if (bothSides(text, course) && cmds.length === 1) {
      setRepairs((n) => n + 1);
      setNote(t.clarifySide);
      return void driverSay(t.clarifySide);
    }
    const before = runOf(steps);
    const next = [...steps, cmds];
    const run = runOf(next);
    if (!run.ok && run.path.length <= before.path.length) {
      setNote(run.why === "works" ? t.works : t.cant);
      return void driverSay(t.cant);
    }
    setSteps(next);
    setChips(next.flat().map((c) => chip(c, course)));
    await driverSay(t.ok);
    const c = new AbortController();
    ctl.current = c;
    await animate(run.path.slice(before.path.length - 1), c.signal, { from: before.path });
    if (c.signal.aborted) return;
    if (!run.ok) {
      setNote(run.why === "works" ? t.works : t.cant);
      return;
    }
    if (reached(run, ex) && !passes(run.path, ex.via)) {
      setNote(t.viaMissed(viaName));
      return;
    }
    if (reached(run, ex)) {
      if (next.flat().some((x) => x.k === "arrive")) {
        setWon(true);
        setNote(t.madeIt(placeName));
        ding();
        markDone();
      } else {
        setNote(t.whichSide);
        void driverSay(t.whichSide);
      }
    }
  };
  const sayStep = async () => {
    if (listening || busy || won) return;
    const text = await listenOnce(8000, 6);
    if (text) await stepWords(text);
    else setNote(t.nothing);
  };

  // Spot the mistake, live: hear the right directions, watch the driver take one wrong turn, stop them.
  const wrongCmds = spot ? ex.cmds.map((c, k) => (k === spot.at ? spot.wrong : c)) : [];
  const watchLive = async () => {
    if (!spot || busy) return;
    reset();
    setShowWords(true);
    const right = drive(ex.cmds, course, ex.works).path;
    const wrongRun = drive(wrongCmds, course, ex.works);
    const at = divergeAt(right, wrongRun.path);
    await sayLines(words);
    const c = new AbortController();
    ctl.current = c;
    setLivePhase("driving");
    stepAt.current = 0;
    let stopped = false;
    stopRef.current = () => {
      if (stopped) return;
      if (at < 0 || stepAt.current < at) {
        setNote(t.notYet);
        return;
      }
      stopped = true;
      c.abort();
      setLivePhase("stopped");
      setNote(stepAt.current - at <= 1 ? t.caughtFast : t.caught);
      ding();
    };
    // Listen for «¡No!» / «para» while the car drives (the directions have finished, so it doesn't hear itself).
    if (rec) {
      void primeMic();
      void listen({ ms: wrongRun.path.length * 900 + 1500, signal: c.signal, lang: course === "es" ? "es-ES" : "en-GB", expect: 8, onWords: (w) => void (isStop(w, course) && stopRef.current?.()) })
        .catch(() => {})
        .finally(() => releaseMic());
    }
    await animate(wrongRun.path, c.signal, { ms: 900, onStep: (k) => (stepAt.current = k) });
    // The wrong turn is often near the end: the car waits where it ended up, and ✋ still counts, so there's time to react.
    if (!stopped && !c.signal.aborted) await new Promise((r) => setTimeout(r, 3000));
    if (!stopped && !c.signal.aborted) {
      c.abort();
      setLivePhase("missed");
      setGhost(ex.path);
      setNote(t.missedIt);
    }
  };
  const fixLive = async (cmd: Cmd) => {
    if (!spot) return;
    if (JSON.stringify(cmd) !== JSON.stringify(ex.cmds[spot.at])) {
      setNote(t.fixNo);
      return;
    }
    reset();
    setLivePhase("fixed");
    const c = new AbortController();
    ctl.current = c;
    await animate(ex.path, c.signal);
    if (c.signal.aborted) return;
    setWon(true);
    setNote(t.fixYes);
    ding();
    markDone();
  };

  const showWay = () => {
    reset();
    const c = new AbortController();
    ctl.current = c;
    setShowWords(true);
    void animate(ex.path, c.signal).then(() => !c.signal.aborted && setShown(true));
  };

  // Give: the learner's own words become the route.
  const tryWords = async (text: string) => {
    reset();
    const cmds = parse(text, course);
    setHeard(text);
    setChips(cmds.map((c) => chip(c, course)));
    if (!cmds.length) {
      setNote(t.nothing);
      return;
    }
    const run = drive(cmds, course, ex.works);
    lastRun.current = run.path;
    const c = new AbortController();
    ctl.current = c;
    await animate(run.path, c.signal);
    if (c.signal.aborted) return;
    if (reached(run, ex) && !passes(run.path, ex.via)) {
      setNote(t.viaMissed(viaName));
    } else if (reached(run, ex)) {
      setWon(true);
      setNote(t.madeIt(placeName));
      ding();
      markDone();
    } else {
      setGhost(null);
      const end = run.path[run.path.length - 1];
      setLost(end ?? null);
      const a = ex.target;
      const b = { x: a.x + [0, 1, 0, -1][a.h]!, y: a.y + [-1, 0, 1, 0][a.h]! };
      const near = !!end && ((end.x === a.x && end.y === a.y) || (end.x === b.x && end.y === b.y));
      setNote(run.why === "works" ? t.works : near ? t.close : t.missed);
      // Point at the phrase that sent the driver the wrong way.
      const k = firstDiff(cmds, ex.cmds);
      setWrongAt(k);
      if (k >= 0 && k < cmds.length && k < ex.cmds.length) setWhy(t.wentWrong(chip(cmds[k]!, course), chip(ex.cmds[k]!, course)));
      else if (k >= cmds.length && k < ex.cmds.length) setWhy(t.missing(chip(ex.cmds[k]!, course)));
      else if (k >= 0) setWhy(t.extra);
    }
  };
  const sayIt = async () => {
    if (listening) return;
    reset();
    setListening(true);
    setNote("");
    void primeMic();
    const c = new AbortController();
    ctl.current = c;
    try {
      const h = await listen({ ms: 16000, signal: c.signal, lang: course === "es" ? "es-ES" : "en-GB", expect: words.join(" ").split(/\s+/).length });
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setNote(micReason(h.error, ui));
      else if (h.text) await tryWords(h.text);
      else setNote(t.nothing);
    } catch {
      /* stopped */
    } finally {
      releaseMic();
      setListening(false);
    }
  };

  const errand_ = mode === "give" && giveStyle === "errand" && level === "advanced";
  const markName = (m: number) => (course === "es" ? LANDMARKS[m]!.es : LANDMARKS[m]!.en);
  const legCmds = errand_ && errAt < stops.length ? planLeg(errPos, stops[errAt]!, detoursOn, walk) : null;
  const legWords = legCmds ? describeLeg(legCmds, course) : [];
  const runLeg = async (text: string) => {
    if (busy || won || !text.trim()) return;
    setHeard(text);
    const cmds = parse(text, course);
    setChips(cmds.map((c) => chip(c, course)));
    if (!cmds.length) {
      setRepairs((r) => r + 1);
      setNote(t.nothing);
      void driverSay(t.clarify);
      return;
    }
    // "Gira a la derecha" while stopped turns here; "la primera a la derecha" means the next one.
    const here = !/\b(primera|segunda|tercera|siguiente|first|second|third|next)\b/i.test(text);
    const run = drive(cmds, course, detoursOn, { from: errPos, errand: true, here, walk });
    const moves = errMoves + run.path.length - 1;
    setErrMoves(moves);
    const before = { pos: errPos, at: errAt, trailLen: trail.length, moves: errMoves };
    void driverSay(t.ok);
    const c = new AbortController();
    ctl.current = c;
    if (run.path.length === 1) place(run.path[0]!);
    await animate(run.path, c.signal, { from: trail });
    if (c.signal.aborted) return;
    let at = errAt;
    for (const p of run.path) if (at < stops.length && `${p.x},${p.y}` === LANDMARKS[stops[at]!]!.at) at++;
    const end = endOf(run);
    setErrHist((h) => [...h, before]);
    setErrPos(end);
    setErrAt(at);
    if (at >= stops.length) {
      setWon(true);
      setNote(`${walk ? t.errDoneWalk : t.errDone} ${t.score(moves, bestMoves)}`);
      ding();
      markDone();
      void driverSay(t.sayDone);
    } else if (run.why === "works") {
      setNote(t.errDetour);
      void driverSay(t.sayDetour);
    } else if (run.why === "market") {
      setNote(t.errMarket);
      void driverSay(t.sayMarket);
    } else if (run.why === "walk-only") {
      setNote(t.walkOnly);
    } else if (!run.ok) {
      setNote(t.errOff);
      void driverSay(t.sayAgain);
    } else if (at > errAt) {
      setNote(t.errStop(markName(stops[at - 1]!)));
      void driverSay(t.sayStop(markName(stops[at - 1]!)));
    } else {
      setNote(t.errNotYet);
      void driverSay(t.sayAgain);
    }
  };
  const sayLeg = async () => {
    if (listening || busy || won) return;
    const text = await listenOnce(9000, 8);
    if (!text) {
      setNote(t.nothing);
      return;
    }
    await runLeg(text);
  };
  const undoLeg = () => {
    const last = errHist[errHist.length - 1];
    if (!last || busy) return;
    ctl.current?.abort();
    setErrHist((h) => h.slice(0, -1));
    setErrPos(last.pos);
    setErrAt(last.at);
    setErrMoves(last.moves);
    setTrail((tr) => tr.slice(0, last.trailLen));
    place(last.pos);
    setWon(false);
    setNote("");
  };
  const sayModel = async (rate: number) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    try {
      await speak(legWords.join(" "), { lang: course, voice: "a", flavour: course === "es" ? "spain" : "neutral", rate, signal: c.signal });
    } catch {
      /* stopped */
    }
  };
  const HELP = [
    ...(course === "es" ? ["Gira a la derecha", "Gira a la izquierda", "en la calle ", "Sigue recto hasta ", "Pasa por "] : ["Turn right", "Turn left", "into ", "Go straight on to ", "Go past "]),
    ...(walk ? (course === "es" ? ["Cruza la plaza", "Atraviesa el parque"] : ["Cut across the square", "Cut across the park"]) : []),
  ];

  const doneHere = Array.from({ length: PER_LEVEL }, (_, k) => doneIds.includes(doneKey(mode, `${level}-${k}`))).filter(Boolean).length;

  return (
    <section className="dgame" lang={ui}>
      <div className="dg-bar">
        <div className="dg-chips" role="tablist">
          {(["beginner", "intermediate", "advanced"] as DLevel[]).map((lv) => (
            <button key={lv} role="tab" aria-selected={level === lv} className={level === lv ? "on" : ""} onClick={() => (setLevel(lv), setI(0))}>
              {t.levels[lv]}
            </button>
          ))}
        </div>
        <div className="dg-chips" role="tablist">
          {(["follow", "give", "spot"] as const).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "on" : ""} onClick={() => setMode(m)}>
              {t[m]}
            </button>
          ))}
        </div>
        {/* Advanced (19 Dec, the owner: "no Car | Walk toggle"): walking is one tap away, not inside Give → Errand run */}
        {level === "advanced" && (
          <div className="dg-chips dg-travel" role="radiogroup">
            {([false, true] as const).map((w) => (
              <button
                key={String(w)}
                role="radio"
                aria-checked={(walk && errand_) === w}
                className={(walk && errand_) === w ? "on" : ""}
                disabled={busy}
                onClick={() => {
                  if (w) {
                    setMode("give");
                    setGiveStyle("errand");
                  }
                  setWalk(w);
                }}
              >
                {w ? t.onFoot : t.byCar}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="dg-layout">
        <div className={`dg-mapwrap${flat ? " flat" : ""}${level !== "beginner" ? " dg-adv" : ""}`}>
          <button className="dg-flat" onClick={() => setFlat((v) => !v)}>
            {flat ? t.tilt : t.flat}
          </button>
          <TownMap stops={errand_ ? stops.map((m, k) => ({ m, n: k + 1, done: k < errAt })) : undefined} via={mode === "give" && !errand_ ? ex.via : undefined} flat={flat} level={level} works={errand_ ? detoursOn && !walk : ex.works} walker={errand_ && walk} market={errand_ && walk && detoursOn} blink={blink} car={car} angle={angle} trail={trail} target={{ e: ex.target, side: ex.side }} show={!errand_ && (mode !== "follow" || won || shown)} place={{ icon: ex.place.icon, label: placeName }} lost={lost} ghost={mode === "spot" && spotStyle === "read" ? ex.path : ghost} exits={level === "advanced" && !errand_ ? exits : undefined} course={course} />
          <span className="dg-count">
            {i + 1} {t.of} {PER_LEVEL} · {t.done(doneHere)}
          </span>
          {flat && (
            <div className="dg-colnames" aria-hidden="true">
              {Array.from({ length: COLS }, (_, x) => (
                <span key={x} style={{ left: `${(X(x) / 600) * 100}%` }}>
                  ↑ {STREETS[course][`c${x}`]!.replace(/^la /, "")}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="dg-side">
          {mode === "spot" ? (
            <>
              <div className="dg-chips dg-style" role="radiogroup">
                {(["read", "live"] as const).map((g) => (
                  <button key={g} role="radio" aria-checked={spotStyle === g} className={spotStyle === g ? "on" : ""} onClick={() => setSpotStyle(g)}>
                    {g === "read" ? t.read : t.live}
                  </button>
                ))}
              </div>
              {spotStyle === "live" ? (
                <>
                  <p className="note">{t.liveTip}</p>
                  {livePhase === "driving" ? (
                    <button className="btn dg-stop" onClick={() => stopRef.current?.()}>
                      {t.stopBtn}
                    </button>
                  ) : (
                    livePhase !== "fixed" && (
                      <button className="btn" onClick={() => void watchLive()} disabled={busy}>
                        {t.watch}
                      </button>
                    )
                  )}
                  {(livePhase === "stopped" || livePhase === "missed") && spot && (
                    <>
                      <p className="note">{t.fixLive}</p>
                      <div className="dg-chiprow">
                        {fixOptions.map((c) => (
                          <button key={JSON.stringify(c)} className="dg-chip dg-fix" lang={course} onClick={() => void fixLive(c)}>
                            {chip(c, course)}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </>
              ) : (
              <>
              <p className="dg-task">{t.task(ex.place.icon, placeName).replace(/^Tell the driver how to get to|^Explícale al conductor cómo llegar a/, "🗺️")}</p>
              <p className="note">{t.spotTip}</p>
              <div className="row">
                <button className="btn ghost" onClick={() => void sayLines(spotLines)}>
                  {t.again}
                </button>
              </div>
              <ol className="dg-spot" lang={course}>
                {spotLines.map((w, k) => (
                  <li key={k}>
                    <button className={picked === k ? (k === spot?.at ? "yes" : "no") : fixed && k === spot?.at ? "yes" : ""} onClick={() => !fixed && setPicked(k)}>
                      {fixed && k === spot?.at ? describe(ex, course)[k] : w}
                    </button>
                  </li>
                ))}
              </ol>
              {picked !== null && spot && picked !== spot.at && <p className="dg-note">{t.spotNo}</p>}
              {picked === spot?.at && !fixed && (
                <>
                  <p className="dg-note win">{t.spotYes}</p>
                  <p className="note">{t.spotFix}</p>
                  <div className="dg-chiprow">
                    {fixOptions.map((c) => (
                      <button
                        key={JSON.stringify(c)}
                        className="dg-chip dg-fix"
                        lang={course}
                        onClick={() => {
                          if (JSON.stringify(c) === JSON.stringify(ex.cmds[spot.at])) {
                            setFixed(true);
                            setWon(true);
                            ding();
                            markDone();
                          } else setNote(t.fixNo);
                        }}
                      >
                        {chip(c, course)}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {fixed && <p className="dg-note win">{t.fixYes}</p>}
              </>
              )}
            </>
          ) : mode === "follow" ? (
            <>
              <p className="note">{level === "advanced" && rec ? t.followTipAdv : t.followTip}</p>
              {level === "advanced" && rec && (
                <div className="row">
                  <button className="btn dg-voice-first" onClick={() => void voiceMove()} disabled={won || busy || listening}>
                    {listening ? t.listening : t.sayMove}
                  </button>
                </div>
              )}
              <div className="row">
                <button className="btn" onClick={() => void say()}>
                  {t.hear}
                </button>
                <button className="btn ghost" onClick={() => void say(0.7)}>
                  {t.slow}
                </button>
                <button className={`btn ghost dg-wordsbtn ${showWords ? "on" : ""}`} aria-pressed={showWords} onClick={() => setShowWords((v) => !v)}>
                  {showWords ? t.hide : t.words}
                </button>
              </div>
              {showWords && (
                <ol className="dg-words" lang={course}>
                  {words.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ol>
              )}
              <div className="dg-pad">
                <button onClick={() => go("L")} disabled={won || busy} aria-label={t.left}>
                  ⬅️
                  <small>{t.left}</small>
                </button>
                <button onClick={() => go("S")} disabled={won || busy} aria-label={t.straight}>
                  ⬆️
                  <small>{t.straight}</small>
                </button>
                <button onClick={() => go("R")} disabled={won || busy} aria-label={t.right}>
                  ➡️
                  <small>{t.right}</small>
                </button>
              </div>
              <div className="row">
                {rec && level !== "advanced" && (
                  <button className="btn" onClick={() => void voiceMove()} disabled={won || busy || listening}>
                    {listening ? t.listening : t.sayMove}
                  </button>
                )}
                <button className="btn ghost" onClick={undoFollow} disabled={busy || trail.length < 2}>
                  {t.undo}
                </button>
              </div>
              {heard && (
                <p className="dg-heard">
                  <small>{t.heard}</small> <em lang={course}>«{heard}»</em>
                </p>
              )}
              {/* Helpers, quieter than the driving (20 Dec); showing the way asks once, so it isn't tapped by accident. */}
              <div className="dg-utility">
                <button onClick={reset}>{t.restart}</button>
                <button
                  className={sureWay ? "sure" : ""}
                  onClick={() => {
                    if (!sureWay) {
                      setSureWay(true);
                      setTimeout(() => setSureWay(false), 4000);
                      return;
                    }
                    setSureWay(false);
                    showWay();
                  }}
                >
                  {sureWay ? t.showWaySure : t.showWay}
                </button>
              </div>
            </>
          ) : (
            <>
              {!errand_ && <p className="dg-task">{t.task(ex.place.icon, placeName)}</p>}
              {viaMark && !errand_ && <p className="dg-errand" lang={course}>{t.errand(`${viaMark.icon} ${viaName}`, placeName)}</p>}
              <div className="dg-chips dg-style" role="radiogroup">
                {(level === "advanced" ? (["all", "step", "errand"] as const) : (["all", "step"] as const)).map((g) => (
                  <button key={g} role="radio" aria-checked={giveStyle === g} className={giveStyle === g ? "on" : ""} onClick={() => setGiveStyle(g)}>
                    {g === "all" ? t.allAtOnce : g === "step" ? t.stepByStep : t.errStyle}
                  </button>
                ))}
              </div>
              {errand_ ? (
                <>
                  {walk && <p className="note">{t.walkTip}</p>}
                  <ol className="dg-errlist" lang={course}>
                    {stops.map((m, k) => (
                      <li key={m} className={k < errAt ? "done" : k === errAt ? "now" : ""}>
                        <b>{k < errAt ? "✓" : k + 1}</b> {LANDMARKS[m]!.icon} {markName(m)}
                      </li>
                    ))}
                  </ol>
                  <p className="note">{walk ? t.errTipWalk : t.errTip}</p>
                  <div className="row">
                    <button className="btn dg-voice-first" onClick={() => void sayLeg()} disabled={!rec || busy || won || listening}>
                      {listening ? t.listening : t.errSay}
                    </button>
                  </div>
                  {!rec && <p className="note">{t.noMic}</p>}
                  <form
                    className="dg-type"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (typed.trim()) void runLeg(typed).then(() => setTyped(""));
                    }}
                  >
                    <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} lang={course} aria-label={t.type} />
                    <button className="btn ghost" disabled={busy || won}>
                      {t.drive}
                    </button>
                  </form>
                  <div className="dg-chiprow dg-help">
                    <small>{t.errHelp}</small>
                    {HELP.map((h) => (
                      <button key={h} className="dg-chip" lang={course} onClick={() => setTyped((v) => (v.trim() ? `${v.trim()}, ${h}` : h))}>
                        {h.trim()}…
                      </button>
                    ))}
                  </div>
                  {heard && (
                    <div className="dg-heard">
                      <small>{t.heard}</small> <em lang={course}>«{heard}»</em>
                      <div className="dg-chiprow">
                        {chips.map((c, k) => (
                          <span key={k} className="dg-chip" lang={course}>
                            {k + 1}. {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {!won && legWords.length > 0 && (
                    <div className="dg-model">
                      <button className="btn ghost" onClick={() => setShowLeg((v) => !v)}>
                        {showLeg ? t.errHide : t.errModel}
                      </button>
                      {showLeg && (
                        <>
                          <p lang={course}>{legWords.join(" ")}</p>
                          <div className="row">
                            <button className="btn ghost" onClick={() => void sayModel(1)}>🔊 1.0×</button>
                            <button className="btn ghost" onClick={() => void sayModel(0.85)}>🐢 0.85×</button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  <div className="row">
                    <button className="btn ghost" onClick={undoLeg} disabled={busy || !errHist.length}>
                      {t.errUndo}
                    </button>
                    <button className="btn ghost" aria-pressed={detoursOn} onClick={() => setDetoursOn((v) => !v)} disabled={busy}>
                      {t.errWorks(detoursOn)}
                    </button>
                  </div>
                  {repairs > 0 && <p className="note">👂 {t.asked(repairs)}</p>}
                </>
              ) : giveStyle === "step" ? (
                <>
                  <p className="note">{t.stepTip}</p>
                  <div className="row">
                    <button className="btn" onClick={() => void sayStep()} disabled={!rec || busy || won || listening}>
                      {listening ? t.listening : t.nextDir}
                    </button>
                    <button className="btn ghost" onClick={undoStep} disabled={busy || !steps.length}>
                      {t.undo}
                    </button>
                  </div>
                  {!rec && <p className="note">{t.noMic}</p>}
                  <form
                    className="dg-type"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (typed.trim()) void stepWords(typed).then(() => setTyped(""));
                    }}
                  >
                    <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} lang={course} aria-label={t.type} />
                    <button className="btn ghost" disabled={busy || won}>
                      {t.drive}
                    </button>
                  </form>
                  {heard && (
                    <div className="dg-heard">
                      <small>{t.heard}</small> <em lang={course}>«{heard}»</em>
                      <div className="dg-chiprow">
                        {chips.map((c, k) => (
                          <span key={k} className="dg-chip" lang={course}>
                            {k + 1}. {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {repairs > 0 && <p className="note">👂 {t.asked(repairs)}</p>}
                </>
              ) : (
              <>
              <p className="note">{t.giveTip}</p>
              <div className="row">
                <button className="btn" onClick={() => void sayIt()} disabled={!rec || busy}>
                  {listening ? t.listening : t.say}
                </button>
              </div>
              {!rec && <p className="note">{t.noMic}</p>}
              <form
                className="dg-type"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (typed.trim()) void tryWords(typed);
                }}
              >
                <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} lang={course} aria-label={t.type} />
                <button className="btn ghost" disabled={busy}>
                  {t.drive}
                </button>
              </form>
              {heard && (
                <div className="dg-heard">
                  <small>{t.heard}</small> <em lang={course}>«{heard}»</em>
                  <div className="dg-chiprow">
                    {chips.map((c, k) => (
                      <span key={k} className={`dg-chip${k === wrongAt ? " bad" : ""}`} lang={course}>
                        {k + 1}. {c}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {why && <p className="dg-why">{why}</p>}
              <div className="row">
                {lost && (
                  <button className="btn ghost" onClick={() => setGhost(ex.path)}>
                    {t.ghost}
                  </button>
                )}
                {lastRun.current && heard && !busy && (
                  <button
                    className="btn ghost"
                    onClick={() => {
                      const keep = lastRun.current!;
                      const g = ghost;
                      reset();
                      setGhost(g);
                      const c = new AbortController();
                      ctl.current = c;
                      void animate(keep, c.signal);
                    }}
                  >
                    {t.replay}
                  </button>
                )}
              </div>
              </>
              )}
              <details className="dg-model">
                <summary>{t.model}</summary>
                <ol className="dg-words" lang={course}>
                  {words.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ol>
                <button className="btn ghost" onClick={() => void say()}>
                  {t.again}
                </button>
              </details>
            </>
          )}
          {note && <p className={`dg-note${won ? " win" : ""}`}>{note}</p>}
          {won && mode === "follow" && <p className="dg-note win">{t.youGot(placeName, ui === "es" ? ex.place.es : ex.place.en)}</p>}
          {won && (
            <button className="btn fgo" onClick={() => setI((n) => (n + 1) % PER_LEVEL)}>
              {t.next}
            </button>
          )}
          <details className="dg-phrases">
            <summary>{t.phrases}</summary>
            <ul>
              {PHRASES[course][level].map(([a, b]) => (
                <li key={a}>
                  {b ? (
                    <>
                      <strong lang={course}>{a}</strong> · {b}
                    </>
                  ) : (
                    <em>{a}</em>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}

/** The heading that takes you from one junction to the next. */
function DIRH(a: Pos, b: Pos): number {
  if (b.x > a.x) return 1;
  if (b.x < a.x) return 3;
  if (b.y > a.y) return 2;
  if (b.y < a.y) return 0;
  return b.h;
}

const ROOFS = ["#f4a261", "#e76f51", "#94a3b8", "#a3b18a", "#e9c46a", "#b392ac", "#90be6d", "#f28482"];
const WALLS = ["#f8edeb", "#fde2e4", "#e2ece9", "#fff1e6", "#dfe7fd", "#fae1dd", "#f0efeb", "#e8e8e4"];

/** One block: one or two buildings (a roof on top, a front wall with windows below, so they stand up when the map
 *  tilts), or a park with trees. Taller and busier from Intermediate; a little rooftop detail on some. */
function Block({ x0, x1, y0, y1, park, seed, level }: { x0: number; x1: number; y0: number; y1: number; park: boolean; seed: number; level: DLevel }) {
  const w = Math.max(0, x1 - x0);
  const h = Math.max(0, y1 - y0);
  if (park)
    return (
      <g>
        <rect x={x0} y={y0} width={w} height={h} rx="8" fill="#86c96a" />
        {w > 40 && h > 30 && <path d={`M${x0 + 8} ${y0 + h / 2} Q${x0 + w / 2} ${y0 + h / 2 - 10} ${x1 - 8} ${y0 + h / 2}`} stroke="#e9dcc2" strokeWidth="4" fill="none" strokeLinecap="round" />}
        {[
          [0.25, 0.3],
          [0.7, 0.28],
          [0.45, 0.72],
          [0.8, 0.75],
        ]
          .slice(0, level === "beginner" ? 1 : level === "intermediate" ? 3 : 4)
          .map(([fx, fy], k) => (
            <g key={k} className="dg-sway" style={{ animationDelay: `${-k * 0.9}s` }}>
              <ellipse cx={x0 + w * fx! + 2} cy={y0 + h * fy! + 6} rx="9" ry="4" fill="#000" opacity=".15" />
              <circle cx={x0 + w * fx!} cy={y0 + h * fy!} r="9" fill="#3f8f3a" />
              <circle cx={x0 + w * fx! - 3} cy={y0 + h * fy! - 3} r="4" fill="#6fbf5a" />
            </g>
          ))}
      </g>
    );
  // The pavement, then the buildings on it.
  const two = w > 70;
  const parts = two ? [[x0 + 4, x0 + w / 2 - 2], [x0 + w / 2 + 2, x1 - 4]] : [[x0 + 4, x1 - 4]];
  const tall = level === "beginner" ? 0 : level === "intermediate" ? 6 : 12;
  return (
    <g>
      <rect x={x0} y={y0} width={w} height={h} rx="8" fill="#d6d3cd" />
      {h > 24 &&
        parts.map(([a, b], k) => {
          const s = seed + k * 5;
          const front = Math.min(h * 0.45, 10 + (s % 3) * 4 + tall);
          const roofH = Math.max(6, h - 8 - front);
          const top = y0 + 4;
          const roof = ROOFS[s % ROOFS.length]!;
          const wall = WALLS[(s * 3) % WALLS.length]!;
          const bw = b! - a!;
          const cols = Math.max(1, Math.floor((bw - 6) / 10));
          const rows = Math.max(1, Math.floor((front - 4) / 8));
          return (
            <g key={k}>
              <rect className="dg-shade" x={a} y={top + 4} width={bw} height={roofH + front} rx="4" fill="#000" opacity=".18" />
              {/* the front wall, with windows and sometimes a door */}
              <rect x={a} y={top + roofH} width={bw} height={front} rx="3" fill={wall} stroke="#00000022" />
              {Array.from({ length: rows }, (_, r) =>
                Array.from({ length: cols }, (_, c) => (
                  <rect key={`${r}-${c}`} x={a! + 5 + c * ((bw - 8) / cols)} y={top + roofH + 3 + r * 8} width="5" height="4.5" rx="1" fill={(r + c + s) % 5 === 0 ? "#fde68a" : "#9cc3e6"} />
                )),
              )}
              {s % 2 === 0 && <rect x={a! + bw / 2 - 3} y={top + roofH + front - 7} width="6" height="7" rx="1" fill="#7c5a3a" />}
              {/* the roof */}
              <rect x={a} y={top} width={bw} height={roofH} rx="4" fill={roof} />
              {s % 3 === 0 ? (
                <line x1={a! + 4} y1={top + roofH / 2} x2={b! - 4} y2={top + roofH / 2} stroke="#00000033" strokeWidth="2" />
              ) : (
                <rect x={a! + 3} y={top + 3} width={bw - 6} height={roofH - 6} rx="3" fill="none" stroke="#ffffff55" strokeWidth="1.5" />
              )}
              {level !== "beginner" && s % 4 === 1 && <rect x={a! + bw * 0.6} y={top + 4} width="8" height="6" rx="1" fill="#cbd5e1" stroke="#64748b" strokeWidth=".8" />}
            </g>
          );
        })}
    </g>
  );
}

/** Advanced: the bottom of town is the seafront (avenida del Mar / Park Lane runs along it). */
function Sea({ x0, x1, y0 }: { x0: number; x1: number; y0: number }) {
  const w = Math.max(0, x1 - x0);
  return (
    <g>
      <rect x={x0} y={y0} width={w} height={10} fill="#f4e3b5" />
      <rect x={x0} y={y0 + 10} width={w} height={430 - y0} fill="#5fb3d9" />
      {w > 60 && (
        <g transform={`translate(${x0 + w * 0.6} ${y0 + 26})`}>
          <ellipse rx="10" ry="3.5" fill="#fff" stroke="#334155" strokeWidth="1" />
          <rect x="-3" y="-6" width="6" height="4" rx="1" fill="#e76f51" />
        </g>
      )}
      {[0, 1].map((k) => (
        <path key={k} className="dg-wave" style={{ animationDelay: `${-k * 1.5}s` }} d={`M${x0} ${y0 + 18 + k * 9} q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} stroke="#e0f2fe" strokeWidth="1.5" fill="none" opacity=".8" />
      ))}
    </g>
  );
}

/** Advanced (19 Dec, the owner: "the advanced version to look more like this"): an old town. Blocks are packed with
 *  small terracotta-roofed houses; a few blocks are the town's big buildings. All drawn here, nothing from the mock-up. */
const OLD_SPECIAL: Record<string, "cathedral" | "museum" | "market" | "plaza"> = { "2,2": "cathedral", "4,1": "museum", "1,2": "market", "3,1": "plaza" };
const OLD_ROOFS = ["#c8553d", "#b5482f", "#d9734e", "#a94a33", "#e08e5a", "#c96442"];
const OLD_WALLS = ["#f3e3c3", "#ead7b0", "#f6ead2", "#e9d2a8"];

function OldBlock({ x0, x1, y0, y1, park, seed, kind }: { x0: number; x1: number; y0: number; y1: number; park: boolean; seed: number; kind?: "cathedral" | "museum" | "market" | "plaza" }) {
  const w = Math.max(0, x1 - x0);
  const h = Math.max(0, y1 - y0);
  const cx = x0 + w / 2;
  const cy = y0 + h / 2;
  const base = <rect x={x0} y={y0} width={w} height={h} rx="6" fill="#cfc2a4" />;
  if (kind === "plaza" || (park && !kind))
    return (
      <g>
        {base}
        <rect x={x0 + 4} y={y0 + 4} width={w - 8} height={h - 8} rx="5" fill={kind === "plaza" ? "#e6dcc6" : "#7cb867"} />
        {kind === "plaza" && <circle cx={cx} cy={cy} r={Math.min(w, h) * 0.22} fill="#8ecae6" stroke="#b7a98a" strokeWidth="3" />}
        {[[0.18, 0.22], [0.82, 0.22], [0.18, 0.8], [0.82, 0.8], [0.5, 0.15], [0.5, 0.86]].map(([fx, fy], k) => (
          <g key={k}>
            <circle cx={x0 + w * fx! + 1.5} cy={y0 + h * fy! + 3} r="6" fill="#000" opacity=".15" />
            <circle cx={x0 + w * fx!} cy={y0 + h * fy!} r="6" fill="#3f8f3a" />
            <circle cx={x0 + w * fx! - 2} cy={y0 + h * fy! - 2} r="2.5" fill="#6fbf5a" />
          </g>
        ))}
      </g>
    );
  if (kind === "cathedral")
    return (
      <g>
        {base}
        <rect x={x0 + 10} y={y0 + 16} width={w - 20} height={h - 22} rx="2" fill="#000" opacity=".18" transform="translate(3 4)" />
        {/* the nave and transept, slate roofs */}
        <rect x={x0 + 10} y={y0 + 22} width={w - 20} height={h - 30} fill="#d8c7a3" />
        <rect x={x0 + 12} y={y0 + 22} width={w - 24} height={(h - 30) * 0.55} fill="#5b6b7a" />
        <line x1={x0 + 12} y1={y0 + 22 + (h - 30) * 0.27} x2={x1 - 12} y2={y0 + 22 + (h - 30) * 0.27} stroke="#3e4a56" strokeWidth="1.5" />
        <rect x={cx - 8} y={y0 + 14} width="16" height={h - 18} fill="#4f5e6c" />
        <circle cx={cx} cy={y1 - 12} r="4" fill="#9cc3e6" stroke="#7a6a50" strokeWidth="1" />
        {/* two towers with spires */}
        {[x0 + 8, x1 - 22].map((tx, k) => (
          <g key={k}>
            <rect x={tx} y={y0 + 10} width="14" height="22" fill="#cdb88f" stroke="#a8936a" strokeWidth=".8" />
            <path d={`M${tx - 1} ${y0 + 10} L${tx + 7} ${y0 - 12} L${tx + 15} ${y0 + 10} Z`} fill="#4f5e6c" />
            <rect x={tx + 5} y={y0 + 16} width="4" height="7" rx="2" fill="#7a6a50" />
          </g>
        ))}
      </g>
    );
  if (kind === "museum")
    return (
      <g>
        {base}
        <rect x={x0 + 8} y={y0 + 12} width={w - 16} height={h - 18} fill="#000" opacity=".18" transform="translate(3 4)" />
        <rect x={x0 + 8} y={y0 + 12} width={w - 16} height={h - 32} fill="#6d8f7e" />
        <line x1={x0 + 10} y1={y0 + 12 + (h - 32) / 2} x2={x1 - 10} y2={y0 + 12 + (h - 32) / 2} stroke="#4e6b5c" strokeWidth="1.5" />
        <path d={`M${x0 + 8} ${y1 - 20} L${cx} ${y1 - 30} L${x1 - 8} ${y1 - 20} Z`} fill="#efe6d2" stroke="#b7a98a" strokeWidth="1" />
        <rect x={x0 + 8} y={y1 - 20} width={w - 16} height="14" fill="#f3ecdc" />
        {Array.from({ length: 7 }, (_, k) => (
          <rect key={k} x={x0 + 11 + k * ((w - 24) / 6)} y={y1 - 19} width="2.5" height="12" fill="#c9bb9c" />
        ))}
      </g>
    );
  if (kind === "market")
    return (
      <g>
        {base}
        <rect x={x0 + 6} y={y0 + 10} width={w - 12} height={h - 16} fill="#000" opacity=".18" transform="translate(3 4)" />
        <rect x={x0 + 6} y={y0 + 10} width={w - 12} height={h - 22} fill="#b9c7cf" stroke="#6b7f8a" strokeWidth="1.2" />
        {Array.from({ length: 6 }, (_, k) => (
          <line key={k} x1={x0 + 8 + k * ((w - 16) / 5)} y1={y0 + 11} x2={x0 + 8 + k * ((w - 16) / 5)} y2={y1 - 13} stroke="#6b7f8a" strokeWidth=".9" />
        ))}
        <rect x={x0 + 6} y={y1 - 12} width={w - 12} height="8" fill="#a3543b" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={x0 + 10 + k * ((w - 24) / 3)} y={y1 - 10} width="6" height="5" fill={["#f4a261", "#90be6d", "#e76f51", "#f9c74f"][k]} />
        ))}
      </g>
    );
  // An ordinary block: rows of small houses, roof on top and a cream front with windows below.
  const cw = w / Math.max(1, Math.round(w / 24));
  const ch = h / Math.max(1, Math.round(h / 22));
  const cols = Math.round(w / cw);
  const rows = Math.round(h / ch);
  return (
    <g>
      {base}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const k = seed + r * 5 + c * 3;
          if (rows > 2 && cols > 2 && r > 0 && r < rows - 1 && c > 0 && c < cols - 1) return <rect key={`${r}-${c}`} x={x0 + c * cw + 2} y={y0 + r * ch + 2} width={cw - 4} height={ch - 4} fill="#bfae8a" />; // a courtyard
          const hx = x0 + c * cw + 1;
          const hy = y0 + r * ch + 1;
          const roofH = ch * 0.58;
          return (
            <g key={`${r}-${c}`}>
              <rect x={hx + 2} y={hy + 3} width={cw - 2} height={ch - 2} fill="#000" opacity=".16" />
              <rect x={hx} y={hy + roofH} width={cw - 2} height={ch - 2 - roofH} fill={OLD_WALLS[k % OLD_WALLS.length]} />
              <rect x={hx + cw * 0.22} y={hy + roofH + 2} width="3" height="3" fill="#6b8fb0" />
              <rect x={hx + cw * 0.58} y={hy + roofH + 2} width="3" height="3" fill={k % 4 === 0 ? "#fde68a" : "#6b8fb0"} />
              <rect x={hx} y={hy} width={cw - 2} height={roofH} fill={OLD_ROOFS[k % OLD_ROOFS.length]} />
              <line x1={hx + 1} y1={hy + roofH / 2} x2={hx + cw - 3} y2={hy + roofH / 2} stroke="#00000030" strokeWidth="1" />
            </g>
          );
        }),
      )}
    </g>
  );
}
