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
    id: 2,
    pagina: 62,
    titulo: "Página 62",
    desc: "Un momento decisivo en la historia de Timit.",
    frase: "El caos… aquel caos que se encontraba en mi confusión me consumió.",
    costo: 20,
    dia: 0,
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
    id: 3,
    pagina: 91,
    titulo: "Página 91",
    desc: "Un sueño irreversible.",
    frase: "Un alma, regresa, otra descansa…",
    costo: 30,
    dia: 0,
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

  /* ── Páginas por llenar (7 más hasta completar las 10) ── */
  { id: 4, pagina: 0, titulo: "", desc: "", frase: "", costo: 40, dia: 3, texto: `` },
  { id: 5, pagina: 0, titulo: "", desc: "", frase: "", costo: 50, dia: 5, texto: `` },
  { id: 6, pagina: 0, titulo: "", desc: "", frase: "", costo: 60, dia: 7, texto: `` },
  { id: 7, pagina: 0, titulo: "", desc: "", frase: "", costo: 70, dia: 10, texto: `` },
  { id: 8, pagina: 0, titulo: "", desc: "", frase: "", costo: 80, dia: 14, texto: `` },
  { id: 9, pagina: 0, titulo: "", desc: "", frase: "", costo: 90, dia: 21, texto: `` },
  { id: 10, pagina: 0, titulo: "", desc: "", frase: "", costo: 100, dia: 30, texto: `` },
];
