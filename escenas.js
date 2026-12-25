// Escenas originales para shadowing. "Personaje: inglés|español"
window.ESCENAS = [
{t:'El taller de Nico',lv:'Principiante',d:'Nico es inventor. Pip es la computadora de su taller.',l:`Nico: Good morning, Pip. Are you ready?|Buenos días, Pip. ¿Estás listo?
Pip: Good morning, Nico. I am always ready.|Buenos días, Nico. Siempre estoy listo.
Nico: Where are my tools?|¿Dónde están mis herramientas?
Pip: They are on the table, near the lamp.|Están sobre la mesa, cerca de la lámpara.
Nico: And where is my coffee?|¿Y dónde está mi café?
Pip: It is in your hand.|Está en tu mano.
Nico: Oh. I need more sleep.|Ah. Necesito dormir más.
Pip: You need more breakfast, too.|También necesitas más desayuno.`},
{t:'La primera prueba',lv:'Básico',d:'Nico enciende por primera vez su bicicleta voladora.',l:`Nico: Today we are going to test the flying bike.|Hoy vamos a probar la bicicleta voladora.
Pip: You should wear a helmet.|Deberías usar casco.
Nico: I can do this. Turn on the engine.|Puedo hacerlo. Enciende el motor.
Pip: The engine is on. Please don't touch the red button.|El motor está encendido. Por favor no toques el botón rojo.
Nico: What does the red button do?|¿Qué hace el botón rojo?
Pip: I don't know. You didn't finish the manual.|No sé. No terminaste el manual.
Nico: It's moving! Pip, it's really moving!|¡Se mueve! ¡Pip, se mueve de verdad!
Pip: Yes. The wall is also very near.|Sí. La pared también está muy cerca.`},
{t:'Después del golpe',lv:'Básico',d:'La pared ganó. Toca contar qué pasó.',l:`Pip: Are you all right? What happened?|¿Estás bien? ¿Qué pasó?
Nico: I was looking at the sky while I was flying.|Estaba mirando el cielo mientras volaba.
Pip: And you didn't see the wall.|Y no viste la pared.
Nico: I saw it. It was just too late.|La vi. Solo que era demasiado tarde.
Pip: The bike lost one wheel and both lights.|La bicicleta perdió una rueda y las dos luces.
Nico: How long will it take to fix it?|¿Cuánto tiempo tomará arreglarla?
Pip: About two weeks, if you follow the plan.|Unas dos semanas, si sigues el plan.
Nico: Then we'll do it in three days.|Entonces lo haremos en tres días.`},
{t:'Sin dormir',lv:'Pre-intermedio',d:'Tercera noche seguida de trabajo en el taller.',l:`Pip: You have been working for twenty hours.|Llevas veinte horas trabajando.
Nico: I've almost finished. I have just changed the battery.|Casi termino. Acabo de cambiar la batería.
Pip: Have you eaten anything since yesterday?|¿Has comido algo desde ayer?
Nico: I had already eaten when you asked me the last time.|Ya había comido cuando me preguntaste la última vez.
Pip: That was on Tuesday.|Eso fue el martes.
Nico: By tomorrow, I will have built the best bike in the city.|Para mañana habré construido la mejor bicicleta de la ciudad.
Pip: By tomorrow, you will have fallen asleep on the keyboard.|Para mañana te habrás quedado dormido sobre el teclado.
Nico: You know me too well.|Me conoces demasiado bien.`},
{t:'Sobre la ciudad',lv:'Intermedio',d:'El vuelo que por fin sale bien.',l:`Nico: There used to be a river here, before they built the highway.|Antes había un río aquí, antes de que construyeran la autopista.
Pip: You're higher than we had planned, aren't you?|Estás más alto de lo que habíamos planeado, ¿no?
Nico: A little. The people who live down there look like ants.|Un poco. La gente que vive allá abajo parece hormigas.
Pip: Since you're enjoying yourself, I should mention the battery.|Ya que te estás divirtiendo, debería mencionar la batería.
Nico: What about the battery?|¿Qué pasa con la batería?
Pip: It might not last as long as your confidence.|Quizás no dure tanto como tu confianza.
Nico: Which way is home?|¿Por dónde queda la casa?
Pip: Turn left at the bridge, and go down slowly this time.|Voltea a la izquierda en el puente, y esta vez baja despacio.`}];
// Escenas de frases largas. "/" separa los tramos para practicar por partes
window.ESCENAS.push(
{t:'Mi día en la ciudad',lv:'Básico',x:1,d:'Un ingeniero joven cuenta su rutina.',l:`Leo: I usually wake up at six in the morning, / because the bus is always full / and I don't like to arrive late to work.|Normalmente me despierto a las seis de la mañana, porque el bus siempre está lleno y no me gusta llegar tarde al trabajo.
Leo: Before I leave the house, / I drink a cup of coffee, eat some bread with cheese, / and read the news on my phone.|Antes de salir de la casa, tomo una taza de café, como un poco de pan con queso y leo las noticias en mi celular.
Leo: My office is on the fourth floor of an old building / near the river, / and from my window I can see the bridge.|Mi oficina está en el cuarto piso de un edificio antiguo cerca del río, y desde mi ventana puedo ver el puente.
Leo: In the afternoon I have a meeting with my team, / and we talk about the problems / that we need to fix before Friday.|En la tarde tengo una reunión con mi equipo, y conversamos sobre los problemas que necesitamos arreglar antes del viernes.
Leo: When I get home I am very tired, / but I always study English for twenty minutes / before I go to sleep.|Cuando llego a casa estoy muy cansado, pero siempre estudio inglés veinte minutos antes de dormir.`},
{t:'El viaje que salió mal',lv:'Básico',x:1,d:'Una familia, un carro viejo y mucha lluvia.',l:`Alan: Last summer my family and I decided to travel to the mountains by car, / although everybody told us / that the road was dangerous.|El verano pasado mi familia y yo decidimos viajar a las montañas en carro, aunque todos nos dijeron que el camino era peligroso.
Alan: We were driving slowly through the rain / when the engine made a terrible noise / and the car stopped in the middle of the road.|Manejábamos despacio bajo la lluvia cuando el motor hizo un ruido terrible y el carro se detuvo en medio del camino.
Alan: My father got out to look at the engine, / but he didn't know what to do, / so we waited inside for almost two hours.|Mi papá bajó a mirar el motor, pero no sabía qué hacer, así que esperamos adentro casi dos horas.
Alan: Finally, an old farmer stopped his truck, / gave us some hot soup, / and took us to the nearest town.|Por fin, un agricultor mayor detuvo su camión, nos dio sopa caliente y nos llevó al pueblo más cercano.
Alan: We never saw the mountains, / but my mother still says / that it was the best trip of our lives.|Nunca vimos las montañas, pero mi mamá todavía dice que fue el mejor viaje de nuestras vidas.`},
{t:'La entrevista de trabajo',lv:'Pre-intermedio',x:1,d:'Camilo postula a una empresa de construcción.',l:`Boss: Thank you for coming today. / Could you tell me a little about yourself / and why you would like to work with us?|Gracias por venir hoy. ¿Podrías contarme un poco sobre ti y por qué te gustaría trabajar con nosotros?
Camilo: Of course. I have been studying civil engineering for five years, / and I have just finished a project / about safer bridges for small towns.|Claro. Llevo cinco años estudiando ingeniería civil, y acabo de terminar un proyecto sobre puentes más seguros para pueblos pequeños.
Boss: That sounds interesting. / What was the most difficult problem that you had, / and how did you solve it?|Suena interesante. ¿Cuál fue el problema más difícil que tuviste y cómo lo resolviste?
Camilo: The concrete was not strong enough in the first test, / so we changed the mix, waited four weeks, / and tested everything again.|El concreto no fue lo bastante resistente en la primera prueba, así que cambiamos la mezcla, esperamos cuatro semanas y probamos todo de nuevo.
Boss: And what would you do / if you noticed a mistake in the plans / one day before the work started?|¿Y qué harías si notaras un error en los planos un día antes de que empiece la obra?
Camilo: I would call my supervisor immediately, / explain the problem with clear numbers, / and suggest that we wait until it was safe.|Llamaría a mi supervisor de inmediato, explicaría el problema con números claros y sugeriría esperar hasta que fuera seguro.`},
{t:'El paraguas volador',lv:'Pre-intermedio',x:1,d:'Vuelve el inventor, con una idea nueva.',l:`Nico: I have been thinking about this all night, Pip, / and I believe that we can build an umbrella / that follows you while you walk.|He estado pensando en esto toda la noche, Pip, y creo que podemos construir un paraguas que te siga mientras caminas.
Pip: That is a wonderful idea, Nico, / but I should remind you / that the last machine that followed you / also followed the neighbor's cat.|Es una idea maravillosa, Nico, pero debo recordarte que la última máquina que te seguía también siguió al gato del vecino.
Nico: This time it will be different, / because I have already changed the program / and I have tested it twice in the garden.|Esta vez será diferente, porque ya cambié el programa y lo he probado dos veces en el jardín.
Pip: According to my notes, / the first test finished in a tree, / and the second one finished when it started to rain.|Según mis notas, la primera prueba terminó en un árbol, y la segunda terminó cuando empezó a llover.
Nico: If we fix the small motor on the left side / and use a lighter battery, / it should fly for at least an hour.|Si arreglamos el motor pequeño del lado izquierdo y usamos una batería más liviana, debería volar por lo menos una hora.
Pip: I will prepare the tools, the battery and some dry clothes, / since we both know / how this is probably going to end.|Prepararé las herramientas, la batería y ropa seca, ya que los dos sabemos cómo va a terminar esto probablemente.`},
{t:'El puente del pueblo',lv:'Intermedio',x:1,d:'Un reportaje corto sobre una obra.',l:`Voice: Before the bridge was built, / the people who lived on the other side of the river / used to walk for three hours / just to reach the nearest hospital.|Antes de que se construyera el puente, la gente que vivía al otro lado del río solía caminar tres horas solo para llegar al hospital más cercano.
Voice: The engineers, who had never worked at that height before, / had to carry every piece of steel by hand, / since there was no road for the trucks.|Los ingenieros, que nunca antes habían trabajado a esa altura, tuvieron que cargar a mano cada pieza de acero, ya que no había camino para los camiones.
Voice: Despite the cold, the wind and several months of heavy rain, / nobody left the project, / because everyone understood / how important it was.|A pesar del frío, el viento y varios meses de lluvia fuerte, nadie dejó el proyecto, porque todos entendían lo importante que era.
Voice: On the day it opened, / an eighty-year-old woman whose house was next to the river / was the first person who walked across it.|El día que se inauguró, una mujer de ochenta años cuya casa estaba junto al río fue la primera persona que lo cruzó.
Voice: By the end of this year, / more than ten thousand people will have used the bridge, / and two new schools will have opened on the other side.|Para fin de este año, más de diez mil personas habrán usado el puente, y dos colegios nuevos habrán abierto al otro lado.`},
{t:'Por qué seguir aprendiendo',lv:'Intermedio',x:1,d:'Una charla corta para practicar ritmo y pausas.',l:`Speaker: When I started learning English, / I was so afraid of making mistakes / that I used to stay silent / even when I knew the answer.|Cuando empecé a aprender inglés, tenía tanto miedo de equivocarme que solía quedarme callado incluso cuando sabía la respuesta.
Speaker: One day a teacher told me something / that I have never forgotten: / people don't remember your mistakes, / they remember what you wanted to say.|Un día un profesor me dijo algo que nunca he olvidado: la gente no recuerda tus errores, recuerda lo que querías decir.
Speaker: Since then, I have tried to speak a little every day, / whether I am talking to a friend, / ordering a coffee, / or simply repeating a line from a movie.|Desde entonces he tratado de hablar un poco todos los días, ya sea conversando con un amigo, pidiendo un café o simplemente repitiendo una línea de una película.
Speaker: You don't need a perfect accent / to be understood, / but you do need the courage / to open your mouth before you feel ready.|No necesitas un acento perfecto para que te entiendan, pero sí necesitas el valor de abrir la boca antes de sentirte listo.
Speaker: If you keep practicing for just fifteen minutes a day, / a year from now you will look back / and wonder why you were ever afraid.|Si sigues practicando solo quince minutos al día, dentro de un año mirarás atrás y te preguntarás por qué alguna vez tuviste miedo.`});
