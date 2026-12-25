/* ═══════════════════════════════════════════════════════════
   TIENDA DE FRAGMENTOS · fragmentos.js
   Aquí viven las 10 páginas que se canjean con monedas. Solo se muestran
   las que tienen "texto"; las que lo tienen vacío quedan ocultas hasta que
   las llenes.

     id      → número único (no lo cambies si ya hay gente que canjeó esa página)
     pagina  → número de página del libro (así se ordenan en la tienda)
     titulo  → "Página 62"
     desc    → frase corta que describe la escena (sin spoilers)
     frase   → frase REAL del libro que se ve aunque la página esté cerrada
               (el "flashback" que da ganas de abrirla)
     costo   → monedas que cuesta
     dia     → días de racha que hacen falta para poder canjearla (0 = desde el inicio)
     texto   → el fragmento. Las líneas que empiezan con "-" o "–" son diálogos
               y se muestran en párrafo aparte.

   OJO con el total: entre todas las páginas no deberías pasar de ~10 % del libro
   (unas 11 páginas de las 111). Es el límite de muestra que Amazon tolera fuera
   de Kindle si el libro está en KDP Select.
   ═══════════════════════════════════════════════════════════ */
window.TVFragmentos = [
  {
    id: 1,
    pagina: 1,
    titulo: "Página 1",
    desc: "El inicio de todo. El primer paso de Timit.",
    frase: "…deja su mirada perdida en un reloj, el cual parece estar extraviado.",
    costo: 10,
    dia: 0,
    texto: `Timit cenando junto a su familia deja su mirada
perdida en un reloj, el cual parece estar extraviado.
La madre miro preocupada a su hijo, observando su
mirada perdida llena de confusión en sus pupilas. Las
cuales, algo dilatadas miraban un punto fijo, como sí
observar ese extraño y viejo reloj fuera algo importante.
-Que ocurre hijo? ¿Algo te preocupa? –Dice la madre
inclinándose de forma precavida hacia su querido
hijo...
El abuelo al ver la nula comunicación de Timit hacia el
entorno, presenta una breve preocupación oculta, la
cual sin problema retiene, hasta que sus ojos logran
resaltar lo que Timit observaba. al ver esto responde
con algo de preocupación reprimida
-Timit, estas bien? Timit reacciona¡¡ -Dice el abuelo a su
vez dejando los cubiertos en la mesa, sin poder evitar
del todo ese tono de afecto en su voz`,
  },
  {
    id: 4,
    pagina: 2,
    titulo: "Página 2",
    desc: "El abuelo habla del respeto al tiempo.",
    frase: "El tiempo pide respeto como nosotros admiración.",
    costo: 15,
    dia: 0,
    texto: `Timit reacciona mirando confuso al abuelo, el cual brevemente aliviado le expresa de forma relajada pero estricta, las siguientes palabras

-El tiempo pide respeto como nosotros admiración, debes tener cuidado con lo que te concentras niño

Timit repone sus brazos en la mesa, se calma y se dirige al abuelo con algo de formalidad...

-Entiendo abuelo, quizá… mis pensamientos me hicieron una mala jugada.

Timit continúa comiendo intentando evitar la situación, con lentitud...

El abuelo deja su comida, se levanta lentamente, a los ojos de Timit mostraba una intimidación sabia, quizá su energía había cambiado.

Timit ante el silencio persistente nota la fuerte tensión, regresa su punto de vista, dando atención a su abuelo, el cual mirando hacia la ventana con las manos cruzadas...

-Es como sí estuviese viendo su vida pasar por la ventana –dijo Timit a su padre con palabras apenas audibles...`,
  },
  {
    id: 5,
    pagina: 16,
    titulo: "Página 16",
    desc: "Veinte páginas de intentos y una pequeña victoria.",
    frase: "Su alma se siente llena, la satisfacción de lograr un objetivo…",
    costo: 25,
    dia: 0,
    texto: `…su abuelo se motiva más, pero siente que nada mejora. Pasan horas y horas, el abuelo mira a Timit algo preocupado, pero feliz de que tenga un objetivo productivo. Timit se despierta, va hacia su libro, se sienta en el suelo, se ensucia la ropa, es tan rutinario que no se percata de nada, se pone a escribir y… Siiii, finalmente… lo logre –una pequeña lagrima sale de su ojo mientras escribe parafraseo durante minutos, su alma se siente llena, la satisfacción de lograr un objetivo… rápidamente corre hacia su abuelo. ¡Abuelo! ¡Abuelo! ¡mira!

-Que paso niño? ¿Estás bien? –mirando con los ojos entrecerrados a Timit

Timit le enseña el libro al abuelo emocionado, el abuelo revisa el libro, ve que uso 20 páginas en solo el intento de lograr escribir bien.

-Muy bien niño, te felicito, ahora podrías ser un filósofo de grande ehh, pero dime, ¿con qué fin aprendiste una decente caligrafía?`,
  },
  {
    id: 6,
    pagina: 34,
    titulo: "Página 34",
    desc: "La lámpara de Sócrates se apaga bajo la lluvia.",
    frase: "Me divertí en nuestro tiempo, pero como puedes ver, este destello ha acabado.",
    costo: 35,
    dia: 2,
    texto: `De forma estrictamente elocuente evita resbalarse mientras dice-El tiempo, esa es tu filosofía, niño, consérvala. Me divertí en nuestro tiempo, pero como puedes ver, este destello ha acabado.

-Timit conserva su mirada, enfocando con sus pupilas esa lámpara, al ver como pierde su fuerza, siente una mezcla de sentimientos, se acerca a la lámpara y con sus manos desliza el agua de allí-La textura, es cálida, pero su brillo se fue desvaneciendo, al igual que los momentos felices.

Sócrates se va de allí lentamente con una sonrisa-Ese niño supero mis expectativas-pensó- Sin embargo, se moría de intriga y emoción cuando recopilaba lo dicho por el niño y concluía en que su abuelo, quizá, era igual de sabio que él… Timit, sin mover un solo musculo, procesa lo que acaba de pasar, sentado, sintiendo entre adrenalina y emoción que quizás ese momento sería un destello, un destello tan luminoso y fuerte como las mismas estrellas-Buscare los mejores momentos-Exclamo Timit, al ver como…`,
  },
  {
    id: 7,
    pagina: 42,
    titulo: "Página 42",
    desc: "Frente al fuego, una conversación sobre la vida y lo que viene después.",
    frase: "Yo pienso que no puede haber un final tan optimista, ni uno tan pesimista.",
    costo: 45,
    dia: 4,
    texto: `…no ignorante, es distinto querer que ocurra algo a ignorar algo que ya es un hecho inminente. Timit quedo asombrado debido a la analogía de su abuelo, sin embargo, fue un gran precedente ayudándolo a unirlo con la pregunta que le hizo aquel filosofo que admiraba… “¿Que es la vida?” recordó esa confusa cuestión que lo hizo pensar en lo más profundo de su criterio.

-Entonces abuelo, así como el fuego y los destellos de la vida se apagan, ¿la vida también? Así como creemos que la felicidad radica en el azar, también esperamos que la muerte no lo sea ¿por desear otro destino continuo?

-Has crecido mucho Timit, pero dime, ¿tú qué opinas que hay más haya?

-Abuelo, todos creen en un cielo más haya, otros creen en un vacío sin retorno, yo pienso que no puede haber un final tan optimista, ni uno tan pesimista.

El abuelo sonríe tras esa respuesta, cualquiera cuestionaría esa madurez irreal… Suponer que no es digno de ese crecimiento sería ser pesimista e ignorante-Pensó el abuelo mientras observaba el fuego…`,
  },
  {
    id: 8,
    pagina: 59,
    titulo: "Página 59",
    desc: "Bajo la lluvia, Timit le dice a su amigo lo que está perdiendo.",
    frase: "El tiempo con tus padres, el tiempo de sentirte vivo… de sentirte en paz.",
    costo: 55,
    dia: 7,
    texto: `Timit, empapado de la lluvia, se inmutaba de sus sentimientos, era claro lo que quería debía conseguirlo, ya no por él, ya no por la misión, sí no por su amigo.

-Habert, te estabas perdiendo a ti mismo, y sobretodo, estabas perdiendo algo que no podrías recuperar

-Qué cosa Timit! ¡Qué cosa! –Gritaba Habert con intensidad, suplicando una respuesta, bajo la incertidumbre de su caos… caos, en el que se había refugiado.

-El tiempo amigo, el tiempo con tus padres, el tiempo de sentirte vivo… de sentirte en paz. Algo se calma, el ambiente se dispersa, la lluvia disminuye y Timit, ese niño que no sabía que decir, mira al cielo, quita su mano del hombro de Habert y observa como el sol vuelve a renacer. Los minutos pasan, Habert respira, cierra sus ojos, al abrirlos ve un cielo despejado “¿Por qué no está lloviendo?” se preguntaba a sí mismo. Al ver a Timit sentado a su lado con su mirada en el cielo y su mano derecha apoyada en sí pierna… por alguna razón, la paz de Timit era bondadosa, pero, a la vez misteriosa.

-Qué debo hacer ahora amigo?`,
  },
  {
    id: 2,
    pagina: 62,
    titulo: "Página 62",
    desc: "Un momento decisivo en la historia de Timit.",
    frase: "El caos… aquel caos que se encontraba en mi confusión me consumió.",
    costo: 65,
    dia: 10,
    texto: `Esa ves, ese día todo cambio, sí bien Habert agradecía
ser amado, no quería ser quien era.
El caos…aquel caos que se encontraba en mi confusión
me consumió, me influyo a ser otro, a olvidarlos…a
olvidarme.
Los tres abrazados conformaban un instinto familiar,
aquel pasado era imborrable, las intenciones nunca
dejaron de ser puras, los llantos calmaron y Habert,
agradecido con su amigo por eso, describió
-Timit, mi amigo logro descifrarme y hacerme
consciente de quien era
-Le debemos todo a él, ese niño se merece nuestra
admiración-Exclama Gin, quien limpiándose las
lágrimas agradecía a dios por haber enviado a Timit a
sus vidas
Quien era ese chico tan bendecido-Pensaban ambos
padres, sin embargo, en otra casa
Timit por suerte o destino tenia alguien quien aclamara
sus méritos, quien lo considerara un creador, una
persona valiosa, quien viera su desarrollo como algo
propio y no como algo “Divino”`,
  },
  {
    id: 9,
    pagina: 88,
    titulo: "Página 88",
    desc: "Una noche junto al lago. El tiempo se congela.",
    frase: "Un destello corta su vista, no era dios, ni un milagro, nadie revivió.",
    costo: 75,
    dia: 14,
    texto: `…misma, era el miedo a un final, o la maldad resaltando lo físico de sus almas… El tiempo se congelo para Timit, ¿Sacrificio? ¿Muerte? acaso ¿Fueron ellos? La adrenalina recorría su ser, era insoportable la sensación de impotencia, durante unos segundos esperaba su destino, ya no quería luchar, quería pensar ¿El mundo es justo? Un destello corta su vista, no era dios, ni un milagro, nadie revivió, al volver sus ojos, el hombre que tenía a sus espaldas había sido apuñalado Con un cuchillo improvisado de piedra, un chico, solo su silueta era reconocible en la oscuridad El extraño joven, retira con fuerza la cuchilla, y la vuelve a accionar con fuerza, con una agilidad, se coloca a la espalda, y como sí el tiempo transcurriera diferente, dirige su mirada a la espalda del sujeto herido…

-Vamos, ¡corre! –Expresaba con un rostro tranquilo, sin mirar atrás, confiaba en que el indefenso Timit siguiera su acelerado y preciso ritmo.`,
  },
  {
    id: 3,
    pagina: 91,
    titulo: "Página 91",
    desc: "Un sueño irreversible.",
    frase: "Un alma, regresa, otra descansa…",
    costo: 90,
    dia: 21,
    texto: `Un alma, regresa, otra descansa…
Timit se despertó, o eso pensaba, o eso soñaba… tras
unos segundos de lucidez, analizo su alrededor, las
hojas no caían como antes, los arboles simulaban ser los
mismos, las personas no reaccionaban con naturalidad,
parecía una actuación, como aquellas que su madre le
narraba haber visto en el pasado, de repente, tras un
pestañeo, un escándalo saturaba sus oídos, puso sus
manos en su cabeza… eso intento
-Que me ocurre, donde estoy –Gritaba con angustia
Parecía un infierno en carne viva, el tiempo se
ralentizaba en sus peores sensaciones, gritaba con
euforia “¿Dónde estoy?, ¿qué es esto?”. Las luces de la
luna se apagaron por completo durante un segundo, la
multitud no se iba, seguía gritando, palabras,
discusiones, opiniones, eran debates incontrolados, o
gritos rebuscados. En su poca consciencia Timit hacia el
intento de hablar, quizás era el ruido, un nudo en su
garganta no lo dejaba expresar, las palabras no salían,
era lo único de lo que podría sostenerse, sus
movimientos lentos, y la multitud mostrando una
ráfaga de acciones y palabras.
Su lucidez se fue apagando…`,
  },
  {
    id: 10,
    pagina: 98,
    titulo: "Página 98",
    desc: "Una mano se posa en su hombro y el tiempo se detiene.",
    frase: "De repente el tiempo se difumina, se ralentiza… se detiene.",
    costo: 100,
    dia: 30,
    texto: `Mientras Radi calmado observa a Timit, su instinto lo hace enfocarse en su derecha Solo hay gente común, porque siento que algo se acerca De repente el tiempo se difumina, se ralentiza… se detiene, una mano se posa sobre Radi y Timit.

-Timit eh, hace tanto que no te veía, ¿qué haces por aquí?

Lucia vuelve a ver a Sócrates con incredulidad

-El en verdad es… Sócrates?

-Ese mismo, ¿no Timit?

-Eh, si… creo que debo darte esto, de parte de mi abuelo, lo eh estado pensando, al parecer esto tiene algo de importancia –Timit le entrega su libro a

Sócrates, el cual sorprendido responde

-Genial, así que a ti te eh estado esperando… Ya decía yo que tu abuelo se me hacía familiar, como narrabas tus ideales, eran igual a él. En fin, vengan conmigo.

Sócrates lleva a los chicos a la gran prestigiosa Biblioteca de Atenas, nadie se opone ante sus presencias, al entrar Sócrates explica con filo en sus palabras.`,
  },
];
