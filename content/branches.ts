/**
 * Branching scenes (19 Dec): what you answer changes what the other person says. For each turn of a scene, one
 * reaction per accepted answer, in the same order as the turn's `answers`. "" means no reaction (the next line already
 * reacts). `then` also changes their next line, when your answer changes the story.
 * Reactions are short and never questions: the next line of the scene is the question. Free and scripted (no AI).
 * Written so far for the first scenes on each course and "what a day"; scenes without an entry keep the general
 * reactions (lib/call-react.ts).
 */
export type Branch = string | { r: string; then?: string };

export const BRANCHES: Record<string, Branch[][]> = {
  // ── Spanish course (the other person speaks Spanish) ──────────────────────────────────────────────────────────
  "scene-esh1": [
    ["¡Qué bien! Me encanta el cine.", "¡Qué envidia, la playa!", "Vaya, trabajando… qué rollo.", "Ah, qué tranquilo, el parque."],
    ["Ah, por eso no contestabas.", "Claro, estabas liado.", "Ah, ibas por la calle, normal.", "Ah, estabas ocupado, normal."],
    ["Normal, con el día que llevabas.", "Normal, con el día que llevabas.", "Bueno, la próxima vez."],
    ["¡Me alegro!", "¡Me alegro mucho!"],
  ],
  "scene-esh2": [
    ["Sí, estaba lleno.", "Sí, lleno total.", "Yo lo vi por la tele."],
    ["¡Genial, pues lo vemos juntos!", "¡Genial, plan para esta noche!", "Perfecto, pues pido unas pizzas."],
    ["Sí, me han dicho que es la final.", "Sí, va a estar lleno.", "Pues nos lo vemos también."],
    ["Sí, las entradas están carísimas.", "Seguro que sí."],
  ],
  "scene-esh3": [
    ["", "", ""],
    ["¡Hombre, qué amable!", "¡Hombre, gracias!"],
    ["Eso es verdad, aquí se come genial.", "Sí, la comida es lo mejor."],
    ["¡Totalmente de acuerdo!", "Las playas son increíbles, sí.", "La cultura es lo más."],
  ],
  "scene-esh4": [
    ["Pues la pido.", "Vale, pues esa.", "Perfecto, esa entonces."],
    ["Ya, lo siento, es lo que hay.", "Ya… no es la mejor, no.", "Sí, es malísima, perdona."],
    ["¡Gracias! Estoy muy contento.", "¡Sí, me encanta!", "¡Gracias!"],
    ["La comida, sin duda.", "Totalmente.", "Sí, la gente es lo mejor."],
  ],
  "scene-esh5": [
    ["¡Qué detalle!", "Muy bien, para llevar.", "Marchando."],
    ["Vale, aquí la dejo.", "Vale, aquí.", "Perfecto."],
    ["Vale, el primero que venga.", "Venga, el primero.", "Vale, el primero."],
    ["¡Gracias, qué majo!", "Vale, vas tú.", "¡Trato hecho!"],
  ],
  "scene-esh6": [
    ["Perfecto, por aquí.", "Muy bien, una mesa para dos."],
    ["¡Para mí! ¡Qué ilusión!", "Qué bonito, le va a encantar.", "Seguro que le encanta.", "Qué buen amigo eres."],
    ["Pues está muy bien de precio.", "Veinte euros, no está mal.", "Pues no está nada mal."],
    ["¡Dos horas! Qué energía.", "Una hora está muy bien.", "¡Madre mía, dos horas!"],
  ],
  "scene-esh7": [
    ["¡Ah, sí! Gracias.", "¡Ah, ahí está!", "¡Uy, no la veía!"],
    ["Vale, me lo como.", "Vale, como un poco.", "Mmm, lo pruebo… ¡está bueno!"],
    ["¡Ah, mucho mejor!", "¡Uf, qué alivio, entra aire!"],
    ["Vale, pero no se lo digas a nadie.", "Vale, pero es un secreto.", "Vale, ahí va."],
  ],
  "scene-esh8": [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["¡Ja, el sol, sí!", "¡El sol, sí!", "Sí, hace un calor horrible."],
  ],
  "scene-esh9": [
    ["Ah, muy poco tiempo.", "Tres semanas, ¡qué bien!", "Un mes ya, ¡cómo pasa el tiempo!"],
    ["¡Normal que estés cansado!", "Uf, estudiar cansa mucho.", "¡Todo el día! Descansa un poco."],
    ["¡Qué buena idea!", "¡Yo también!", "Una casa, ¡muy sensato!"],
    ["Pues te preparo algo.", "Vale, te traigo algo.", "Marchando."],
  ],
  "scene-esh10": [
    ["Muy bien, agua fresquita.", "Buena elección, el tinto de aquí es buenísimo.", "Marchando una cerveza."],
    ["Me alegro, a mí también me gusta.", "Me alegro, es de mis favoritos.", "Sí, el otro no era tan bueno."],
    ["Sí, es enorme.", "Pues espera a probarla.", "¡A comer!"],
    ["¡No se lo digas a tu madre!", "Las madres siempre ganan.", "¡Pues entonces es buenísima!"],
  ],
  "scene-esh11": [
    ["Madrid es precioso.", "Barcelona es preciosa.", "Ah, entonces ya conoces un poco."],
    ["¡Profesor! Qué interesante.", "Ah, muy bien.", "Uf, ser camarero es duro."],
    ["Pues descansa un poco.", "Normal, trabajas demasiado.", "Vaya, espero que estés mejor."],
    ["Me alegro.", "¡Me alegro mucho!", "¡Qué bien!"],
  ],
  "scene-esh12": [
    ["Me alegro.", "Sí, está riquísima.", "Sí, aquí cocinan muy bien."],
    ["Sí, tiene una voz preciosa.", "Sí, canta genial.", "Sí, canta de maravilla."],
    ["¡Venga, que no será para tanto!", "¡Venga ya, seguro que no!", "¡Ja, venga, inténtalo!"],
    ["Ya, no es muy buena.", "Sí, malísima.", "Pues a mí me gusta."],
  ],
  "scene-esh46": [
    ["¡Qué horror, el metro!", "¡Sin luz! Qué desastre.", "Tren y lluvia, ¡vaya combinación!"],
    ["Bien pensado.", "Media hora, ¡qué paciencia!", { r: "Bien hecho, el taxi.", then: "Pero la entrevista era a las diez. ¿Llegaste?" }],
    ["Vaya, qué mala suerte.", "Uf, qué faena.", "¡Menos mal!"],
    ["¡Qué bien, me alegro!", "¡Menos mal!", "¡Genial, eso es buena señal!"],
  ],

  // ── English course (the other person speaks English) ──────────────────────────────────────────────────────────
  "scene-enh1": [
    ["Good for you.", "Ah, busy busy.", "Brilliant, keep it up."],
    ["Ah, that's why you didn't answer.", "Ah, you were out and about.", "Ah, you were busy.", "Ha, sorry for waking you!"],
    ["So sorry, it's coming right now.", "So sorry, it's on its way.", "It's coming right now, sorry."],
    ["Nice, keeping fit.", "Lovely, a good long walk.", "Ooh, I love cooking too.", "Ha, love it!"],
  ],
  "scene-enh2": [
    ["Nice, a hotel's handy.", "Nice, a hotel's handy.", "Ah, lucky you."],
    ["Me too, it's the best round here.", "Glad you like it.", "Yeah, it's really good."],
    ["This one it is.", "Here you go.", "That one it is."],
    ["Ooh, I'm all ears.", "Brilliant, lead the way.", "Go on then, I'm all ears."],
  ],
  "scene-enh3": [
    ["Ah, Spain, lovely!", "Mexico, amazing!", "Ah, Colombia, brilliant!", "Argentina, wow!"],
    ["", ""],
    ["", "", ""],
    ["Fair enough, you've got a point.", "Can't argue with that.", "The culture, eh. Fair enough."],
  ],
  "scene-enh4": [
    ["I'll get one of those, then.", "Right, that one then.", "Okay, that one."],
    ["Ha, I'll take your word for it.", "High praise!", "Glad you like it."],
    ["I know, sorry about that.", "Yeah, sorry, it's not great.", "Sorry, it's all we've got."],
    ["Ooh, bold choice.", "Of course it is!", "Ha, controversial!"],
  ],
  "scene-enh5": [
    ["Me too, great band.", "Yeah, it's not bad.", "Glad you like it."],
    ["She's got a lovely voice.", "She really does.", "She's brilliant."],
    ["Ah, come on, it can't be that bad!", "Ah, come on, give it a go!", "Ah, nobody's listening anyway!"],
    ["Glad to hear it.", "Nice one.", "Brilliant."],
  ],
  "scene-enh6": [
    ["Lovely, follow me.", "Perfect, this way."],
    ["Aw, for me! That's so kind.", "Aw, she'll love it.", "That's really nice of you."],
    ["Good on you, it's the best place to learn.", "Ah, loads of work here, good shout.", "Nice, London's great for students."],
    ["Two hours! That's a lot of walking.", "Wow, two hours.", "An hour's good going."],
  ],
  "scene-enh7": [
    ["No worries, another time.", "Ah, no worries.", "Great, I'll get them in."],
    ["Nice, good routine.", "Good going.", "Wow, three times!", "Once is better than nothing."],
    ["Three times, you're a regular!", "Just the once, nice.", "Twice, lovely.", "Five times! You love it here."],
    ["Deal!", "Next time it is.", "Next week works for me."],
  ],
  "scene-enh8": [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "Paraguas, I like that word.", "Paraguas, I like that word."],
  ],
  "scene-enh9": [
    ["", "", ""],
    ["Ah, you're still new!", "Two years, you're a local now.", "Five years! Practically a Londoner.", "A month, welcome!"],
    ["Ooh, sounds amazing.", "Sensible!", "In London, of course you would."],
    ["That's four pounds, please.", "That's four pounds, please.", "That's four pounds, please."],
  ],
  "scene-enh26": [
    ["Ooh, lovely. I love the cinema.", "Nice, the park's great this time of year.", "Ah, work… say no more."],
    ["Ah, that's why you didn't pick up.", "Ah, you were busy, fair enough.", "Ah, you were out and about."],
    ["Fair enough, you'd had a long day.", "Fair enough, you'd had a long day.", "Ah, no worries, next time."],
    ["Glad to hear it.", "Great stuff.", "Glad you like it."],
  ],
  "scene-enh35": [
    ["Oh yeah, there it is!", "Oh, got it, thanks.", "Oh, I didn't see it there."],
    ["Alright, I'll eat it.", "Mmm, I'll try it… nice!"],
    ["Ah, much better.", "Phew, a bit of air at last."],
    ["Okay, but don't tell anyone.", "Okay, but it stays between us.", "Right, here goes."],
  ],
  "scene-enh36": [
    ["Water, coming up.", "No problem.", "One Coke, coming up."],
    ["Glad you like it.", "Me too, it's one of my favourites.", "Yeah, the other one wasn't great."],
    ["I know, it's huge!", "Massive portion!", "Proper London portion.", "Told you it was big."],
    ["Don't tell your mum!", "Mums always win.", "High praise!"],
  ],
  "scene-enh52": [
    ["Oh no, the Tube, nightmare.", "No power! What a mess.", "A missed train and rain, what a combo."],
    ["Good thinking.", "Half an hour! You're patient.", { r: "Good call, the taxi.", then: "But your interview was at ten. Did you make it?" }],
    ["Oh no, bad luck.", "Oh no, what a shame.", "Phew, lucky!"],
    ["Brilliant, I'm so glad.", "Great stuff!", "Ooh, that's a good sign!"],
  ],
};
