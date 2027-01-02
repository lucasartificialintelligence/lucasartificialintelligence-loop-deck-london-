/**
 * School subjects in both languages (1 Jan 2027): maths, science, history and geography at KS3 (Years 7–9) and KS4
 * (Years 10–11). The same pairs serve both directions: a Spanish-speaking pupil following lessons taught in English
 * (the English course, Spanish screens), and an English speaker learning the subjects in Spanish (?c=es). Pairs are
 * [Spanish, English]. Everyday classroom wording only: no exam board's wording, no claim to match any specification.
 */
export type Pair = [es: string, en: string];
export type Topic = { id: string; title: Pair; words: Pair[]; lines: Pair[] };
export type Subject = { id: string; icon: string; title: Pair; teacher: Pair[]; ks3: Topic[]; ks4: Topic[] };

export const SUBJECTS: Subject[] = [
  {
    id: "maths",
    icon: "➗",
    title: ["Matemáticas", "Maths"],
    teacher: [
      ["Muestra cómo lo has hecho.", "Show your working."],
      ["Redondea a dos decimales.", "Round to two decimal places."],
      ["Simplifica la expresión.", "Simplify the expression."],
      ["Comprueba tu respuesta.", "Check your answer."],
      ["Usa la calculadora.", "Use your calculator."],
      ["Sin calculadora, por favor.", "No calculators, please."],
      ["Dibuja la gráfica.", "Draw the graph."],
      ["Explica tu razonamiento.", "Explain your reasoning."],
    ],
    ks3: [
      { id: "number", title: ["Números y fracciones", "Number and fractions"], words: [["la suma", "addition"], ["la resta", "subtraction"], ["la multiplicación", "multiplication"], ["la división", "division"], ["la fracción", "fraction"], ["el decimal", "decimal"], ["el porcentaje", "percentage"], ["el número negativo", "negative number"]], lines: [["Un medio es lo mismo que cero coma cinco.", "A half is the same as nought point five."], ["El veinticinco por ciento de ochenta es veinte.", "Twenty-five per cent of eighty is twenty."], ["Menos tres más cinco son dos.", "Minus three plus five is two."]] },
      { id: "shape", title: ["Formas y ángulos", "Shape and angles"], words: [["el ángulo recto", "right angle"], ["el triángulo", "triangle"], ["el cuadrado", "square"], ["el rectángulo", "rectangle"], ["el círculo", "circle"], ["el perímetro", "perimeter"], ["el área", "area"], ["paralelo", "parallel"]], lines: [["Los ángulos de un triángulo suman ciento ochenta grados.", "The angles in a triangle add up to a hundred and eighty degrees."], ["El área de un rectángulo es la base por la altura.", "The area of a rectangle is length times width."], ["Estas dos líneas son paralelas.", "These two lines are parallel."]] },
      { id: "algebra", title: ["Primeros pasos en álgebra", "First steps in algebra"], words: [["la letra", "letter"], ["la ecuación", "equation"], ["resolver", "solve"], ["el valor", "value"], ["la secuencia", "sequence"], ["la regla", "rule"], ["sustituir", "substitute"], ["el término", "term"]], lines: [["Si x es igual a tres, dos x es seis.", "If x equals three, two x is six."], ["Resuelve: x más cuatro es igual a diez.", "Solve: x plus four equals ten."], ["La regla es sumar tres cada vez.", "The rule is add three each time."]] },
    ],
    ks4: [
      { id: "algfrac", title: ["Fracciones algebraicas", "Algebraic fractions"], words: [["el numerador", "numerator"], ["el denominador", "denominator"], ["el denominador común", "common denominator"], ["simplificar", "simplify"], ["el factor común", "common factor"], ["cancelar", "cancel"], ["la expresión", "expression"], ["multiplicar en cruz", "cross-multiply"]], lines: [["Busca un denominador común.", "Find a common denominator."], ["Primero factoriza y luego simplifica.", "Factorise first, then simplify."], ["No se puede dividir entre cero.", "You can't divide by zero."]] },
      { id: "equations", title: ["Ecuaciones y gráficas", "Equations and graphs"], words: [["la ecuación de segundo grado", "quadratic equation"], ["factorizar", "factorise"], ["la pendiente", "gradient"], ["el punto de corte", "intercept"], ["el sistema de ecuaciones", "simultaneous equations"], ["la desigualdad", "inequality"], ["el eje x", "x-axis"], ["el eje y", "y-axis"]], lines: [["La recta tiene pendiente dos y corta el eje y en tres.", "The line has a gradient of two and crosses the y-axis at three."], ["Factoriza x al cuadrado más cinco x más seis.", "Factorise x squared plus five x plus six."], ["Hay dos soluciones: x es dos o x es tres.", "There are two solutions: x is two or x is three."]] },
      { id: "trig", title: ["Pitágoras y trigonometría", "Pythagoras and trigonometry"], words: [["la hipotenusa", "hypotenuse"], ["el cateto opuesto", "opposite side"], ["el cateto contiguo", "adjacent side"], ["el seno", "sine"], ["el coseno", "cosine"], ["la tangente", "tangent"], ["al cuadrado", "squared"], ["la raíz cuadrada", "square root"]], lines: [["La hipotenusa es el lado más largo.", "The hypotenuse is the longest side."], ["A al cuadrado más b al cuadrado es igual a c al cuadrado.", "A squared plus b squared equals c squared."], ["Usa la tangente porque conoces el opuesto y el contiguo.", "Use tangent because you know the opposite and the adjacent."]] },
      { id: "stats", title: ["Probabilidad y estadística", "Probability and statistics"], words: [["la probabilidad", "probability"], ["la media", "mean"], ["la mediana", "median"], ["la moda", "mode"], ["el rango", "range"], ["la frecuencia", "frequency"], ["el diagrama de árbol", "tree diagram"], ["la muestra", "sample"]], lines: [["La probabilidad de sacar un seis es un sexto.", "The probability of rolling a six is one sixth."], ["La mediana es el valor del medio.", "The median is the middle value."], ["Una muestra más grande da un resultado más fiable.", "A bigger sample gives a more reliable result."]] },
    ],
  },
  {
    id: "science",
    icon: "🔬",
    title: ["Ciencias", "Science"],
    teacher: [
      ["Ponte las gafas de seguridad.", "Put your safety goggles on."],
      ["Anota tus resultados en la tabla.", "Record your results in the table."],
      ["¿Cuál es tu predicción?", "What's your prediction?"],
      ["Repite el experimento tres veces.", "Repeat the experiment three times."],
      ["Etiqueta el diagrama.", "Label the diagram."],
      ["No toques nada hasta que te lo diga.", "Don't touch anything until I say."],
      ["Escribe una conclusión.", "Write a conclusion."],
      ["¿Es una prueba justa?", "Is it a fair test?"],
    ],
    ks3: [
      { id: "cells", title: ["Células y seres vivos", "Cells and living things"], words: [["la célula", "cell"], ["el núcleo", "nucleus"], ["la membrana", "membrane"], ["el microscopio", "microscope"], ["el órgano", "organ"], ["la fotosíntesis", "photosynthesis"], ["la respiración", "respiration"], ["el hábitat", "habitat"]], lines: [["Las plantas hacen su comida con la luz del sol.", "Plants make their food using sunlight."], ["El núcleo controla la célula.", "The nucleus controls the cell."], ["Miramos la célula con el microscopio.", "We look at the cell under the microscope."]] },
      { id: "matter", title: ["Materia y reacciones", "Matter and reactions"], words: [["sólido", "solid"], ["líquido", "liquid"], ["gas", "gas"], ["derretirse", "melt"], ["evaporarse", "evaporate"], ["la mezcla", "mixture"], ["el ácido", "acid"], ["la reacción", "reaction"]], lines: [["El hielo se derrite y se convierte en agua.", "Ice melts and turns into water."], ["Cuando calentamos el agua, se evapora.", "When we heat water, it evaporates."], ["El ácido reacciona con el metal.", "The acid reacts with the metal."]] },
      { id: "forces", title: ["Fuerzas y energía", "Forces and energy"], words: [["la fuerza", "force"], ["la gravedad", "gravity"], ["la fricción", "friction"], ["la velocidad", "speed"], ["la energía", "energy"], ["el circuito", "circuit"], ["la pila", "battery"], ["el imán", "magnet"]], lines: [["La gravedad tira de las cosas hacia abajo.", "Gravity pulls things down."], ["La fricción frena la bici.", "Friction slows the bike down."], ["El circuito está abierto, así que la bombilla no se enciende.", "The circuit is open, so the bulb doesn't light."]] },
    ],
    ks4: [
      { id: "motion", title: ["Fuerzas y movimiento", "Forces and motion"], words: [["la fuerza resultante", "resultant force"], ["la masa", "mass"], ["el peso", "weight"], ["el momento", "momentum"], ["la distancia de frenado", "braking distance"], ["el tiempo de reacción", "reaction time"], ["la inercia", "inertia"], ["el newton", "newton"]], lines: [["La fuerza es igual a la masa por la aceleración.", "Force equals mass times acceleration."], ["El peso depende de la gravedad; la masa no.", "Weight depends on gravity; mass doesn't."], ["Con la carretera mojada, la distancia de frenado es mayor.", "On a wet road, the braking distance is longer."]] },
      { id: "bio", title: ["Biología: genes y salud", "Biology: genes and health"], words: [["el ADN", "DNA"], ["el gen", "gene"], ["el cromosoma", "chromosome"], ["la evolución", "evolution"], ["la enzima", "enzyme"], ["la vacuna", "vaccine"], ["el sistema inmunitario", "immune system"], ["la homeostasis", "homeostasis"]], lines: [["Los genes están hechos de ADN.", "Genes are made of DNA."], ["Las enzimas aceleran las reacciones.", "Enzymes speed up reactions."], ["Una vacuna ayuda al cuerpo a defenderse.", "A vaccine helps the body defend itself."]] },
      { id: "chem", title: ["Química: átomos y enlaces", "Chemistry: atoms and bonds"], words: [["el átomo", "atom"], ["el electrón", "electron"], ["el protón", "proton"], ["el neutrón", "neutron"], ["la tabla periódica", "periodic table"], ["el enlace", "bond"], ["el ion", "ion"], ["la molécula", "molecule"]], lines: [["Un átomo tiene protones, neutrones y electrones.", "An atom has protons, neutrons and electrons."], ["Los elementos del mismo grupo reaccionan de forma parecida.", "Elements in the same group react in a similar way."], ["El agua es una molécula con dos átomos de hidrógeno y uno de oxígeno.", "Water is a molecule with two hydrogen atoms and one oxygen atom."]] },
      { id: "phys", title: ["Física: ondas y electricidad", "Physics: waves and electricity"], words: [["la onda", "wave"], ["la frecuencia", "frequency"], ["la longitud de onda", "wavelength"], ["la corriente", "current"], ["el voltaje", "voltage"], ["la resistencia", "resistance"], ["la potencia", "power"], ["la aceleración", "acceleration"]], lines: [["La luz viaja más rápido que el sonido.", "Light travels faster than sound."], ["Más resistencia significa menos corriente.", "More resistance means less current."], ["La aceleración es el cambio de velocidad en el tiempo.", "Acceleration is the change in velocity over time."]] },
    ],
  },
  {
    id: "history",
    icon: "🏛️",
    title: ["Historia", "History"],
    teacher: [
      ["Compara las dos fuentes.", "Compare the two sources."],
      ["¿Qué tan útil es esta fuente?", "How useful is this source?"],
      ["Pon los hechos en orden.", "Put the events in order."],
      ["Da dos causas.", "Give two causes."],
      ["Explica por qué pasó.", "Explain why it happened."],
      ["¿Quién escribió esto y por qué?", "Who wrote this, and why?"],
      ["Usa pruebas de la fuente.", "Use evidence from the source."],
      ["¿Hasta qué punto estás de acuerdo?", "How far do you agree?"],
    ],
    ks3: [
      { id: "tudors", title: ["Los Tudor", "The Tudors"], words: [["la dinastía", "dynasty"], ["la corona", "crown"], ["la reforma", "reformation"], ["el monasterio", "monastery"], ["la armada", "armada"], ["el heredero", "heir"], ["la rebelión", "rebellion"], ["el protestante", "Protestant"]], lines: [["Enrique VIII tuvo seis esposas.", "Henry VIII had six wives."], ["Enrique VIII rompió con la Iglesia de Roma.", "Henry VIII broke with the Church in Rome."], ["En 1588 Inglaterra derrotó a la Armada española.", "In 1588 England defeated the Spanish Armada."]] },
      { id: "medieval", title: ["La Edad Media", "The Middle Ages"], words: [["el rey", "king"], ["la reina", "queen"], ["el castillo", "castle"], ["el caballero", "knight"], ["el campesino", "peasant"], ["la iglesia", "church"], ["la batalla", "battle"], ["la peste", "plague"]], lines: [["En 1066 hubo una batalla en Hastings.", "In 1066 there was a battle at Hastings."], ["La mayoría de la gente era campesina.", "Most people were peasants."], ["La peste negra mató a muchísima gente.", "The Black Death killed a huge number of people."]] },
      { id: "empire", title: ["Imperio y comercio", "Empire and trade"], words: [["el imperio", "empire"], ["la colonia", "colony"], ["el comercio", "trade"], ["la esclavitud", "slavery"], ["la abolición", "abolition"], ["el barco", "ship"], ["la fábrica", "factory"], ["la revolución industrial", "industrial revolution"]], lines: [["Con la revolución industrial llegaron las fábricas.", "The industrial revolution brought factories."], ["La esclavitud se abolió en el Imperio británico en el siglo diecinueve.", "Slavery was abolished in the British Empire in the nineteenth century."], ["Mucha gente se mudó del campo a la ciudad.", "Many people moved from the countryside to the city."]] },
      { id: "sources", title: ["Trabajar con fuentes", "Working with sources"], words: [["la fuente", "source"], ["la prueba", "evidence"], ["primaria", "primary"], ["secundaria", "secondary"], ["fiable", "reliable"], ["el sesgo", "bias"], ["la línea del tiempo", "timeline"], ["el siglo", "century"]], lines: [["Esta fuente es de la época, así que es primaria.", "This source is from the time, so it's primary."], ["El autor quiere convencernos, así que puede tener sesgo.", "The author wants to persuade us, so it may be biased."], ["Pongo los hechos en la línea del tiempo.", "I put the events on the timeline."]] },
    ],
    ks4: [
      { id: "ww", title: ["Las guerras mundiales", "The world wars"], words: [["la guerra", "war"], ["la alianza", "alliance"], ["la trinchera", "trench"], ["el tratado", "treaty"], ["la dictadura", "dictatorship"], ["la evacuación", "evacuation"], ["el racionamiento", "rationing"], ["la paz", "peace"]], lines: [["La Primera Guerra Mundial empezó en 1914.", "The First World War began in 1914."], ["El tratado de Versalles castigó a Alemania.", "The Treaty of Versailles punished Germany."], ["Evacuaron a muchos niños al campo.", "Many children were evacuated to the countryside."]] },
      { id: "coldwar", title: ["La Guerra Fría", "The Cold War"], words: [["la superpotencia", "superpower"], ["el comunismo", "communism"], ["el capitalismo", "capitalism"], ["el telón de acero", "Iron Curtain"], ["el muro de Berlín", "Berlin Wall"], ["la carrera armamentística", "arms race"], ["la crisis", "crisis"], ["la tensión", "tension"]], lines: [["Estados Unidos y la Unión Soviética no lucharon directamente.", "The USA and the Soviet Union didn't fight each other directly."], ["El muro de Berlín cayó en 1989.", "The Berlin Wall fell in 1989."], ["La tensión subió durante la crisis de los misiles de Cuba.", "Tension rose during the Cuban Missile Crisis."]] },
      { id: "essay", title: ["Escribir y argumentar", "Writing and arguing"], words: [["la causa", "cause"], ["la consecuencia", "consequence"], ["el cambio", "change"], ["la continuidad", "continuity"], ["el argumento", "argument"], ["el contraargumento", "counter-argument"], ["la valoración", "judgement"], ["a corto plazo", "short-term"]], lines: [["La causa más importante fue la economía.", "The most important cause was the economy."], ["Por otro lado, algunos historiadores opinan lo contrario.", "On the other hand, some historians argue the opposite."], ["En conclusión, estoy bastante de acuerdo.", "In conclusion, I largely agree."]] },
    ],
  },
  {
    id: "geography",
    icon: "🌍",
    title: ["Geografía", "Geography"],
    teacher: [
      ["Mira el mapa.", "Look at the map."],
      ["Describe la tendencia del gráfico.", "Describe the trend in the graph."],
      ["Usa las coordenadas.", "Use the grid reference."],
      ["Da un ejemplo real.", "Give a real example."],
      ["¿Cuáles son las ventajas y los inconvenientes?", "What are the advantages and disadvantages?"],
      ["Etiqueta el mapa.", "Label the map."],
      ["Hoy hacemos trabajo de campo.", "Today we're doing fieldwork."],
      ["Usa datos para apoyar tu respuesta.", "Use data to support your answer."],
    ],
    ks3: [
      { id: "plates", title: ["La Tierra por dentro", "Inside the Earth"], words: [["la corteza", "crust"], ["el manto", "mantle"], ["el núcleo", "core"], ["la placa", "plate"], ["el magma", "magma"], ["la lava", "lava"], ["la falla", "fault"], ["la cordillera", "mountain range"]], lines: [["La corteza está dividida en placas.", "The crust is split into plates."], ["Las placas se mueven muy despacio.", "The plates move very slowly."], ["Cuando el magma sale a la superficie se llama lava.", "When magma reaches the surface it's called lava."]] },
      { id: "maps", title: ["Mapas y lugares", "Maps and places"], words: [["el mapa", "map"], ["la escala", "scale"], ["la leyenda", "key"], ["el norte", "north"], ["el sur", "south"], ["el este", "east"], ["el oeste", "west"], ["el continente", "continent"]], lines: [["Londres está en el sureste de Inglaterra.", "London is in the south-east of England."], ["La leyenda explica los símbolos del mapa.", "The key explains the symbols on the map."], ["Hay siete continentes.", "There are seven continents."]] },
      { id: "weather", title: ["Tiempo y clima", "Weather and climate"], words: [["el tiempo", "weather"], ["el clima", "climate"], ["la lluvia", "rainfall"], ["la temperatura", "temperature"], ["el ecuador", "equator"], ["la estación", "season"], ["el desierto", "desert"], ["la selva tropical", "rainforest"]], lines: [["El tiempo cambia cada día; el clima es la media de muchos años.", "Weather changes every day; climate is the average over many years."], ["Cerca del ecuador hace calor todo el año.", "Near the equator it's hot all year."], ["En la selva tropical llueve casi todos los días.", "In the rainforest it rains almost every day."]] },
      { id: "rivers", title: ["Ríos y costas", "Rivers and coasts"], words: [["el río", "river"], ["la fuente", "source"], ["la desembocadura", "mouth"], ["la erosión", "erosion"], ["la inundación", "flood"], ["el valle", "valley"], ["la costa", "coast"], ["el acantilado", "cliff"]], lines: [["El Támesis pasa por Londres y desemboca en el mar del Norte.", "The Thames flows through London into the North Sea."], ["La erosión desgasta el acantilado.", "Erosion wears the cliff away."], ["Después de mucha lluvia puede haber inundaciones.", "After heavy rain there can be floods."]] },
    ],
    ks4: [
      { id: "hazards", title: ["Riesgos naturales", "Natural hazards"], words: [["el terremoto", "earthquake"], ["el volcán", "volcano"], ["la placa tectónica", "tectonic plate"], ["el tsunami", "tsunami"], ["el huracán", "hurricane"], ["la sequía", "drought"], ["la evacuación", "evacuation"], ["la gestión", "management"]], lines: [["Los terremotos pasan donde se encuentran las placas tectónicas.", "Earthquakes happen where tectonic plates meet."], ["Los países más ricos suelen recuperarse antes.", "Richer countries usually recover more quickly."], ["Los sistemas de alerta salvan vidas.", "Warning systems save lives."]] },
      { id: "cities", title: ["Ciudades y desarrollo", "Cities and development"], words: [["la urbanización", "urbanisation"], ["la migración", "migration"], ["la población", "population"], ["el desarrollo", "development"], ["la desigualdad", "inequality"], ["la regeneración", "regeneration"], ["el transporte público", "public transport"], ["sostenible", "sustainable"]], lines: [["Cada vez más gente vive en ciudades.", "More and more people live in cities."], ["La regeneración mejoró una zona antigua del puerto.", "Regeneration improved an old area by the docks."], ["El transporte público hace la ciudad más sostenible.", "Public transport makes the city more sustainable."]] },
      { id: "resources", title: ["Recursos y medio ambiente", "Resources and the environment"], words: [["el recurso", "resource"], ["la energía renovable", "renewable energy"], ["el combustible fósil", "fossil fuel"], ["el cambio climático", "climate change"], ["la deforestación", "deforestation"], ["el ecosistema", "ecosystem"], ["la huella de carbono", "carbon footprint"], ["el abastecimiento de agua", "water supply"]], lines: [["La energía eólica es renovable.", "Wind power is renewable."], ["La deforestación daña el ecosistema.", "Deforestation damages the ecosystem."], ["Podemos reducir nuestra huella de carbono.", "We can reduce our carbon footprint."]] },
    ],
  },
{
    id: "art",
    icon: "🎨",
    title: ["Arte", "Art"],
    teacher: [["Coge un lápiz y un pincel.", "Get a pencil and a brush."], ["Haz un boceto primero.", "Do a sketch first."], ["Mira la luz y las sombras.", "Look at the light and the shadows."], ["Limpia los pinceles al terminar.", "Clean the brushes when you finish."], ["Comenta la obra de tu compañero.", "Comment on your partner's work."], ["Pon tu nombre por detrás.", "Put your name on the back."]],
    ks3: [
      { id: "colour", title: ["El color", "Colour"], words: [["los colores primarios", "primary colours"], ["mezclar", "mix"], ["claro", "light"], ["oscuro", "dark"], ["cálido", "warm"], ["frío", "cool"]], lines: [["Si mezclas azul y amarillo, sale verde.", "If you mix blue and yellow, you get green."], ["Los colores cálidos parecen más cerca.", "Warm colours seem closer."]] },
      { id: "drawing", title: ["Dibujo", "Drawing"], words: [["el boceto", "sketch"], ["el sombreado", "shading"], ["la línea", "line"], ["la textura", "texture"], ["la forma", "shape"], ["la perspectiva", "perspective"]], lines: [["Usa el sombreado para dar volumen.", "Use shading to give it depth."], ["Las líneas se juntan en el horizonte.", "The lines meet on the horizon."]] },
    ],
    ks4: [{ id: "artists", title: ["Analizar una obra", "Analysing an artwork"], words: [["la composición", "composition"], ["el estilo", "style"], ["el artista", "artist"], ["la técnica", "technique"], ["el ambiente", "mood"], ["el contraste", "contrast"]], lines: [["El artista usa colores oscuros para crear un ambiente triste.", "The artist uses dark colours to create a sad mood."], ["En mi obra, he probado una técnica nueva.", "In my work, I've tried a new technique."]] }],
  },
  {
    id: "music",
    icon: "🎵",
    title: ["Música", "Music"],
    teacher: [["Escuchad con atención.", "Listen carefully."], ["Seguid el ritmo con las palmas.", "Clap along to the rhythm."], ["Practicad en parejas.", "Practise in pairs."], ["Más suave, por favor.", "Softer, please."], ["Empezamos desde el principio.", "Let's start from the beginning."], ["Guarda el instrumento con cuidado.", "Put the instrument away carefully."]],
    ks3: [
      { id: "basics", title: ["Lo básico", "The basics"], words: [["el ritmo", "rhythm"], ["la melodía", "melody"], ["el tempo", "tempo"], ["fuerte", "loud"], ["suave", "soft"], ["la nota", "note"]], lines: [["El tempo es rápido y alegre.", "The tempo is fast and cheerful."], ["La melodía sube y luego baja.", "The melody goes up and then down."]] },
      { id: "instruments", title: ["Instrumentos", "Instruments"], words: [["el teclado", "keyboard"], ["la guitarra", "guitar"], ["el tambor", "drum"], ["el violín", "violin"], ["la flauta", "flute"], ["la trompeta", "trumpet"]], lines: [["Toco el teclado desde hace un año.", "I've played the keyboard for a year."], ["La trompeta es un instrumento de viento.", "The trumpet is a wind instrument."]] },
    ],
    ks4: [{ id: "analysis", title: ["Analizar una pieza", "Analysing a piece"], words: [["la armonía", "harmony"], ["la textura", "texture"], ["la estructura", "structure"], ["el estribillo", "chorus"], ["la estrofa", "verse"], ["la dinámica", "dynamics"]], lines: [["La pieza empieza suave y se hace cada vez más fuerte.", "The piece starts soft and gets louder and louder."], ["La estructura es estrofa, estribillo, estrofa.", "The structure is verse, chorus, verse."]] }],
  },
  {
    id: "pe",
    icon: "⚽",
    title: ["Educación física", "PE"],
    teacher: [["Poneos en fila.", "Line up."], ["Calentad primero.", "Warm up first."], ["Formad equipos de cuatro.", "Get into teams of four."], ["Pásala a tu compañero.", "Pass it to your teammate."], ["¡Parad!", "Stop!"], ["Bebed agua.", "Have some water."]],
    ks3: [
      { id: "games", title: ["Juegos de equipo", "Team games"], words: [["el equipo", "team"], ["el partido", "match"], ["marcar", "score"], ["la portería", "goal"], ["el árbitro", "referee"], ["el silbato", "whistle"]], lines: [["Cuando suena el silbato, paramos.", "When the whistle blows, we stop."], ["Hemos ganado tres a dos.", "We won three-two."]] },
      { id: "body", title: ["El cuerpo", "The body"], words: [["el músculo", "muscle"], ["el corazón", "heart"], ["estirar", "stretch"], ["el ritmo cardíaco", "heart rate"], ["la resistencia", "stamina"], ["la flexibilidad", "flexibility"]], lines: [["Estira antes de correr.", "Stretch before you run."], ["El ritmo cardíaco sube cuando corremos.", "Your heart rate goes up when we run."]] },
    ],
    ks4: [{ id: "fitness", title: ["Forma física", "Fitness"], words: [["el entrenamiento", "training"], ["la fuerza", "strength"], ["la velocidad", "speed"], ["la lesión", "injury"], ["la recuperación", "recovery"], ["el descanso", "rest"]], lines: [["El descanso es parte del entrenamiento.", "Rest is part of training."], ["Para evitar lesiones, calienta bien.", "To avoid injuries, warm up properly."]] }],
  },
  {
    id: "computing",
    icon: "💻",
    title: ["Informática", "Computing"],
    teacher: [["Inicia sesión en el ordenador.", "Log in to the computer."], ["Guarda tu trabajo a menudo.", "Save your work often."], ["Abre el archivo de la clase.", "Open the class file."], ["No compartas tu contraseña.", "Don't share your password."], ["Prueba tu programa.", "Test your program."], ["Cierra sesión al terminar.", "Log out when you finish."]],
    ks3: [
      { id: "coding", title: ["Programar", "Coding"], words: [["el programa", "program"], ["el algoritmo", "algorithm"], ["el bucle", "loop"], ["la variable", "variable"], ["el error", "bug"], ["depurar", "debug"]], lines: [["Un bucle repite los pasos.", "A loop repeats the steps."], ["Hay un error en la línea cinco.", "There's a bug on line five."]] },
      { id: "safety", title: ["Seguridad en internet", "Staying safe online"], words: [["la contraseña", "password"], ["la privacidad", "privacy"], ["el enlace", "link"], ["descargar", "download"], ["la estafa", "scam"], ["denunciar", "report"]], lines: [["No hagas clic en enlaces raros.", "Don't click on strange links."], ["Si algo te preocupa, díselo a un adulto de confianza.", "If something worries you, tell a trusted adult."]] },
    ],
    ks4: [{ id: "systems", title: ["Sistemas y datos", "Systems and data"], words: [["el procesador", "processor"], ["la memoria", "memory"], ["la red", "network"], ["el binario", "binary"], ["la base de datos", "database"], ["el cifrado", "encryption"]], lines: [["El binario solo usa ceros y unos.", "Binary only uses noughts and ones."], ["El cifrado protege los datos.", "Encryption protects data."]] }],
  },
  {
    id: "re",
    icon: "🕊️",
    title: ["Religión y valores", "Religious education"],
    teacher: [["Escucha las opiniones de los demás.", "Listen to other people's views."], ["Da tu opinión con respeto.", "Give your view respectfully."], ["¿En qué se parecen?", "How are they similar?"], ["¿En qué se diferencian?", "How are they different?"], ["Da una razón.", "Give a reason."], ["Piensa en los dos lados.", "Think about both sides."]],
    ks3: [
      { id: "beliefs", title: ["Creencias", "Beliefs"], words: [["la religión", "religion"], ["la creencia", "belief"], ["la fiesta", "festival"], ["el lugar de culto", "place of worship"], ["la oración", "prayer"], ["la tradición", "tradition"]], lines: [["Muchas religiones tienen fiestas importantes.", "Many religions have important festivals."], ["Respetamos las creencias de todos.", "We respect everyone's beliefs."]] },
      { id: "values", title: ["Valores", "Values"], words: [["el respeto", "respect"], ["la justicia", "fairness"], ["la amabilidad", "kindness"], ["la verdad", "truth"], ["el perdón", "forgiveness"], ["la comunidad", "community"]], lines: [["Creo que el perdón es importante porque…", "I think forgiveness is important because…"], ["Ayudar a la comunidad nos une.", "Helping the community brings us together."]] },
    ],
    ks4: [{ id: "ethics", title: ["Debates éticos", "Ethical debates"], words: [["la ética", "ethics"], ["el argumento", "argument"], ["el punto de vista", "point of view"], ["la moral", "morality"], ["la responsabilidad", "responsibility"], ["el desacuerdo", "disagreement"]], lines: [["Desde otro punto de vista, se podría decir que…", "From another point of view, you could say that…"], ["Estoy de acuerdo en parte, pero…", "I partly agree, but…"]] }],
  },
];

export const subject = (id: string) => SUBJECTS.find((s) => s.id === id);
