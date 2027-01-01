/**
 * Ten more workplace packs (1 Jan, the eighth set #14), in both courses: nurse, chef, developer, cleaner, driver,
 * teacher, hairdresser, warehouse, office admin, security. Three groups of three lines each. Not medical, legal or
 * safety advice: follow your employer's rules. Invented names only.
 */
type Pair = [string, string];
type Work = { id: string; icon: string; title: string; note: string; groups: { head: string; lines: Pair[] }[] };
const w = (id: string, icon: string, title: string, note: string, g: [string, Pair[]][]): Work => ({ id, icon, title, note, groups: g.map(([head, lines]) => ({ head, lines })) });

export const WORK_PRO: Record<"en" | "es", Work[]> = {
  es: [
    w("nurse", "🩺", "Nursing: a hospital or clinic in Spain", "For nurses and care assistants. Not medical advice: follow your ward's protocols.", [
      ["With patients", [["Buenos días, soy la enfermera de hoy.", "Good morning, I'm today's nurse."], ["¿Cómo se encuentra hoy?", "How are you feeling today?"], ["¿Le duele algo?", "Does anything hurt?"]]],
      ["Handover", [["Ha pasado buena noche.", "They've had a good night."], ["Le toca la medicación a las diez.", "Their medication is due at ten."], ["Lo anoto en la historia.", "I'll note it in the record."]]],
      ["Family", [["El médico pasa por la mañana.", "The doctor comes round in the morning."], ["Puede visitarla por la tarde.", "You can visit her in the afternoon."], ["Se lo consulto al médico.", "I'll check with the doctor."]]],
    ]),
    w("chef", "👩‍🍳", "Kitchen: a restaurant in Spain", "For chefs and kitchen porters.", [
      ["Service", [["¡Marchando dos paellas!", "Two paellas coming up!"], ["¿Cuánto le falta a la mesa cuatro?", "How long for table four?"], ["¡Oído!", "Heard! (got it)"]]],
      ["Prep", [["¿Dónde está la tabla de la carne?", "Where's the meat board?"], ["Se ha acabado el aceite.", "We've run out of oil."], ["Corta la cebolla en juliana.", "Slice the onion thinly."]]],
      ["Allergies", [["La mesa dos es celíaca.", "Table two is coeliac."], ["¿Esto lleva frutos secos?", "Does this have nuts in it?"], ["Lo preparo aparte.", "I'll make it separately."]]],
    ]),
    w("developer", "💻", "Tech: a software team in Spain", "For developers and IT staff.", [
      ["Stand-up", [["Ayer terminé la pantalla de pagos.", "Yesterday I finished the payments screen."], ["Hoy sigo con los errores.", "Today I'm carrying on with the bugs."], ["Estoy bloqueado con el servidor.", "I'm blocked on the server."]]],
      ["Code review", [["¿Puedes revisar mi código?", "Can you review my code?"], ["Esto se puede simplificar.", "This can be simplified."], ["Ya lo he corregido.", "I've already fixed it."]]],
      ["Meetings", [["¿Lo vemos en una llamada?", "Shall we look at it on a call?"], ["Comparto pantalla.", "I'll share my screen."], ["Se te ha congelado la imagen.", "Your video's frozen."]]],
    ]),
    w("cleaner", "🧹", "Cleaning: offices and homes in Spain", "For cleaners.", [
      ["Arriving", [["Buenos días, vengo a limpiar.", "Good morning, I've come to clean."], ["¿Por dónde empiezo?", "Where shall I start?"], ["¿Dónde están los productos?", "Where are the cleaning products?"]]],
      ["On the job", [["¿Esto se puede mover?", "Can this be moved?"], ["El suelo está mojado.", "The floor's wet."], ["Se ha roto un vaso.", "A glass has broken."]]],
      ["Finishing", [["Ya he terminado el baño.", "I've finished the bathroom."], ["Falta papel higiénico.", "We're out of toilet paper."], ["Vuelvo el jueves.", "I'll be back on Thursday."]]],
    ]),
    w("driver", "🚐", "Driving: taxis, vans and transfers in Spain", "For drivers. Follow the traffic rules and your employer's policies.", [
      ["Passengers", [["¿A dónde le llevo?", "Where can I take you?"], ["¿Le ayudo con la maleta?", "Shall I help you with your case?"], ["Póngase el cinturón, por favor.", "Please put your seatbelt on."]]],
      ["On the road", [["Hay un atasco en la autovía.", "There's a traffic jam on the motorway."], ["Voy por otro camino.", "I'll go another way."], ["Llegamos en diez minutos.", "We'll be there in ten minutes."]]],
      ["Problems", [["Se me ha pinchado una rueda.", "I've got a flat tyre."], ["Llamo a la central.", "I'll call the office."], ["Lo siento por el retraso.", "Sorry about the delay."]]],
    ]),
    w("teacher", "🧑‍🏫", "Teaching: a school in Spain", "For teachers and teaching assistants. Seat numbers, no pupil names, as everywhere in Loop Deck.", [
      ["In class", [["Sacad el cuaderno, por favor.", "Get your exercise books out, please."], ["Trabajad en parejas.", "Work in pairs."], ["¿Lo habéis entendido?", "Have you understood?"]]],
      ["Staffroom", [["¿Me cubres la tercera hora?", "Can you cover my third period?"], ["La reunión es a las cuatro.", "The meeting's at four."], ["¿Quién tiene la llave del aula?", "Who's got the classroom key?"]]],
      ["Parents", [["Va muy bien este trimestre.", "They're doing very well this term."], ["Tiene que practicar más en casa.", "They need to practise more at home."], ["¿Podemos hablar otro día?", "Can we talk another day?"]]],
    ]),
    w("hair", "💇", "Hairdressing: a salon in Spain", "For hairdressers and barbers.", [
      ["Welcome", [["¿Tienes cita?", "Have you got an appointment?"], ["Siéntate, ahora te atiendo.", "Take a seat, I'll be with you in a moment."], ["¿Qué te hacemos hoy?", "What are we doing today?"]]],
      ["The cut", [["¿Cuánto te corto?", "How much shall I take off?"], ["¿Así está bien?", "Is that OK?"], ["Un poco más corto por los lados.", "A bit shorter at the sides."]]],
      ["Paying", [["¿Te cobro?", "Shall I take payment?"], ["¿Te doy cita para el mes que viene?", "Shall I book you in for next month?"], ["¡Te queda genial!", "It looks great on you!"]]],
    ]),
    w("warehouse", "📦", "Warehouse: picking and packing in Spain", "For warehouse staff. Follow the site's safety rules.", [
      ["The shift", [["¿En qué zona estoy hoy?", "Which area am I in today?"], ["Me falta el escáner.", "I haven't got a scanner."], ["¿A qué hora es el descanso?", "What time's the break?"]]],
      ["Picking", [["Este pedido está incompleto.", "This order's incomplete."], ["No queda stock de esto.", "There's no stock of this left."], ["¿Dónde va este palé?", "Where does this pallet go?"]]],
      ["Safety", [["¡Cuidado, que pasa la carretilla!", "Watch out, forklift coming!"], ["Esta caja pesa mucho.", "This box is very heavy."], ["¿Me ayudas a levantarla?", "Can you help me lift it?"]]],
    ]),
    w("admin", "🗂️", "Office admin: a company in Spain", "For receptionists, assistants and admin staff.", [
      ["Phone", [["Buenos días, ¿en qué puedo ayudarle?", "Good morning, how can I help?"], ["Le paso con contabilidad.", "I'll put you through to accounts."], ["¿De parte de quién?", "Who's calling, please?"]]],
      ["Email and diary", [["Le mando la factura por correo.", "I'll email you the invoice."], ["¿Le va bien el martes a las diez?", "Does Tuesday at ten suit you?"], ["Ya está en la agenda.", "It's in the diary."]]],
      ["Problems", [["La impresora no funciona.", "The printer isn't working."], ["Se ha caído el sistema.", "The system's down."], ["Lo reviso y le digo algo.", "I'll look into it and let you know."]]],
    ]),
    w("security", "🛡️", "Security: a building or event in Spain", "For security staff. Follow your site's procedures.", [
      ["At the door", [["Buenas tardes, ¿me enseña la entrada?", "Good afternoon, can I see your ticket?"], ["Abra el bolso, por favor.", "Open your bag, please."], ["Por aquí, gracias.", "This way, thank you."]]],
      ["Helping", [["Los aseos están al fondo.", "The toilets are at the back."], ["La salida está a la izquierda.", "The exit's on the left."], ["¿Ha perdido algo?", "Have you lost something?"]]],
      ["Problems", [["Aquí no se puede pasar.", "You can't go through here."], ["Voy a llamar a mi compañero.", "I'm going to call my colleague."], ["Tranquilo, lo solucionamos.", "Don't worry, we'll sort it out."]]],
    ]),
  ],
  en: [
    w("nurse", "🩺", "Enfermería: un hospital o centro de salud en Londres", "Para enfermeros y auxiliares. No son consejos médicos: sigue los protocolos de tu planta.", [
      ["Con los pacientes", [["Morning, I'm your nurse today.", "Buenos días, hoy soy su enfermera."], ["How are you feeling today?", "¿Cómo se encuentra hoy?"], ["Are you in any pain?", "¿Le duele algo?"]]],
      ["El relevo", [["She's had a settled night.", "Ha pasado buena noche."], ["His meds are due at ten.", "Le toca la medicación a las diez."], ["I'll put it in the notes.", "Lo anoto en la historia."]]],
      ["La familia", [["The doctor will be round this morning.", "El médico pasa esta mañana."], ["Visiting's in the afternoon.", "Las visitas son por la tarde."], ["Let me check with the doctor.", "Se lo consulto al médico."]]],
    ]),
    w("chef", "👩‍🍳", "Cocina: un restaurante en Londres", "Para cocineros y friegaplatos.", [
      ["El servicio", [["Two risottos, please!", "¡Marchando dos risottos!"], ["How long on table four?", "¿Cuánto le falta a la mesa cuatro?"], ["Yes, chef!", "¡Oído, chef!"]]],
      ["La preparación", [["Where's the meat board?", "¿Dónde está la tabla de la carne?"], ["We're out of oil.", "Se ha acabado el aceite."], ["Dice the onions, please.", "Corta la cebolla en dados."]]],
      ["Alergias", [["Table two's got a nut allergy.", "La mesa dos tiene alergia a los frutos secos."], ["Is there any gluten in this?", "¿Esto lleva gluten?"], ["I'll do it separately.", "Lo preparo aparte."]]],
    ]),
    w("developer", "💻", "Tecnología: un equipo de software en Londres", "Para programadores y personal de IT.", [
      ["El stand-up", [["Yesterday I finished the payments page.", "Ayer terminé la página de pagos."], ["Today I'm carrying on with the bugs.", "Hoy sigo con los errores."], ["I'm blocked on the server.", "Estoy bloqueado con el servidor."]]],
      ["Revisión de código", [["Could you review my PR?", "¿Puedes revisar mi PR?"], ["This could be simpler.", "Esto podría ser más sencillo."], ["I've pushed a fix.", "He subido un arreglo."]]],
      ["Reuniones", [["Shall we jump on a call?", "¿Lo vemos en una llamada?"], ["I'll share my screen.", "Comparto pantalla."], ["You've frozen.", "Se te ha congelado la imagen."]]],
    ]),
    w("cleaner", "🧹", "Limpieza: oficinas y casas en Londres", "Para personal de limpieza.", [
      ["Al llegar", [["Morning, I'm here to clean.", "Buenos días, vengo a limpiar."], ["Where shall I start?", "¿Por dónde empiezo?"], ["Where are the cleaning products?", "¿Dónde están los productos?"]]],
      ["En el trabajo", [["Is it OK to move this?", "¿Se puede mover esto?"], ["Careful, the floor's wet.", "Cuidado, el suelo está mojado."], ["Sorry, a glass got broken.", "Perdón, se ha roto un vaso."]]],
      ["Al terminar", [["I've done the bathroom.", "He terminado el baño."], ["You're running low on loo roll.", "Queda poco papel higiénico."], ["See you on Thursday.", "Hasta el jueves."]]],
    ]),
    w("driver", "🚐", "Conducción: taxis, furgonetas y traslados en Londres", "Para conductores. Sigue las normas de tráfico y de tu empresa.", [
      ["Pasajeros", [["Where are you heading?", "¿A dónde va?"], ["Can I help with your bag?", "¿Le ayudo con la maleta?"], ["Seatbelt on, please.", "Póngase el cinturón, por favor."]]],
      ["En la carretera", [["There's traffic on the A406.", "Hay tráfico en la A406."], ["I'll take another route.", "Voy por otro camino."], ["We'll be there in ten minutes.", "Llegamos en diez minutos."]]],
      ["Problemas", [["I've got a flat tyre.", "Se me ha pinchado una rueda."], ["I'll ring the office.", "Llamo a la oficina."], ["Sorry about the delay.", "Perdone el retraso."]]],
    ]),
    w("teacher", "🧑‍🏫", "Docencia: un colegio en Londres", "Para profesores y auxiliares. Números de asiento, sin nombres de alumnos.", [
      ["En clase", [["Books out, please.", "Sacad los cuadernos, por favor."], ["Work in pairs.", "Trabajad en parejas."], ["Does that make sense?", "¿Se entiende?"]]],
      ["La sala de profes", [["Could you cover my period three?", "¿Me cubres la tercera hora?"], ["The meeting's at four.", "La reunión es a las cuatro."], ["Who's got the key for room six?", "¿Quién tiene la llave del aula seis?"]]],
      ["Padres", [["They're doing really well this term.", "Va muy bien este trimestre."], ["A bit more practice at home would help.", "Un poco más de práctica en casa ayudaría."], ["Could we talk another day?", "¿Podemos hablar otro día?"]]],
    ]),
    w("hair", "💇", "Peluquería: un salón en Londres", "Para peluqueros y barberos.", [
      ["Recibir", [["Have you got an appointment?", "¿Tienes cita?"], ["Take a seat, I'll be with you in a sec.", "Siéntate, ahora te atiendo."], ["What are we doing today?", "¿Qué te hacemos hoy?"]]],
      ["El corte", [["How much would you like off?", "¿Cuánto te corto?"], ["Is that alright?", "¿Así está bien?"], ["A bit shorter at the sides.", "Un poco más corto por los lados."]]],
      ["Cobrar", [["Shall I take payment?", "¿Te cobro?"], ["Do you want to book in for next month?", "¿Te doy cita para el mes que viene?"], ["That looks great on you!", "¡Te queda genial!"]]],
    ]),
    w("warehouse", "📦", "Almacén: preparar pedidos en Londres", "Para personal de almacén. Sigue las normas de seguridad.", [
      ["El turno", [["Which section am I on today?", "¿En qué zona estoy hoy?"], ["I haven't got a scanner.", "No tengo escáner."], ["What time's the break?", "¿A qué hora es el descanso?"]]],
      ["Preparar pedidos", [["This order's short.", "A este pedido le falta algo."], ["We're out of stock on this.", "No queda stock de esto."], ["Where does this pallet go?", "¿Dónde va este palé?"]]],
      ["Seguridad", [["Watch out, forklift!", "¡Cuidado, la carretilla!"], ["This box is really heavy.", "Esta caja pesa mucho."], ["Can you give me a hand?", "¿Me echas una mano?"]]],
    ]),
    w("admin", "🗂️", "Administración: una oficina en Londres", "Para recepción, asistentes y administración.", [
      ["Teléfono", [["Good morning, how can I help?", "Buenos días, ¿en qué puedo ayudarle?"], ["I'll put you through to accounts.", "Le paso con contabilidad."], ["Who's calling, please?", "¿De parte de quién?"]]],
      ["Correo y agenda", [["I'll email you the invoice.", "Le mando la factura por correo."], ["Does Tuesday at ten suit you?", "¿Le va bien el martes a las diez?"], ["That's in the diary.", "Ya está en la agenda."]]],
      ["Problemas", [["The printer's jammed.", "La impresora se ha atascado."], ["The system's down.", "Se ha caído el sistema."], ["I'll look into it and get back to you.", "Lo reviso y le digo algo."]]],
    ]),
    w("security", "🛡️", "Seguridad: un edificio o evento en Londres", "Para vigilantes. Sigue los procedimientos del sitio.", [
      ["En la puerta", [["Evening, can I see your ticket?", "Buenas tardes, ¿me enseña la entrada?"], ["Can you open your bag, please?", "¿Puede abrir el bolso, por favor?"], ["This way, thanks.", "Por aquí, gracias."]]],
      ["Ayudar", [["The toilets are at the back.", "Los aseos están al fondo."], ["The exit's on your left.", "La salida está a su izquierda."], ["Have you lost something?", "¿Ha perdido algo?"]]],
      ["Problemas", [["Sorry, you can't go through here.", "Lo siento, por aquí no se puede pasar."], ["I'm going to call my colleague.", "Voy a llamar a mi compañero."], ["Don't worry, we'll sort it out.", "Tranquilo, lo solucionamos."]]],
    ]),
  ],
};
