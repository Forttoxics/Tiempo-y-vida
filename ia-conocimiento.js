/*
 * BASE DE CONOCIMIENTO OFICIAL — TIEMPO Y VIDA
 * Elaborada a partir del manuscrito "La vida de Timit" (111 páginas).
 * Autor indicado en el manuscrito: Christian Yandel Villalobos Arias.
 *
 * Esta base contiene spoilers del manuscrito completo. El asistente debe
 * evitarlos al conversar con lectores, salvo que estos pidan explícitamente
 * conocer el desenlace o los acontecimientos posteriores.
 *
 * Criterio editorial:
 * - "Canon": información expresamente mostrada o afirmada en el manuscrito.
 * - "Abierto": misterio, dato incompleto o explicación que el texto todavía
 *   no confirma. No convertirlo en una respuesta definitiva.
 * - Las interpretaciones filosóficas deben presentarse como interpretaciones,
 *   nunca como hechos objetivos del argumento.
 */

window.TIEMPO_VIDA_KNOWLEDGE = {
  bookTitle: "Tiempo y Vida",
  manuscriptTitle: "La vida de Timit",
  author: "Christian Yandel Villalobos Arias",

  summary: `La obra sigue a Timit, un adolescente de 15 años que vive en un pueblo humilde de una ambientación antigua. Es un chico introspectivo, curioso y propenso a perderse en sus pensamientos. A través de su relación con su abuelo, sus amistades y varios encuentros extraordinarios, comienza a cuestionarse el tiempo, la vida, la identidad, la conciencia, la religión, la muerte, la sociedad y la responsabilidad hacia los demás.

La historia combina escenas cotidianas y familiares con conversaciones filosóficas y un viaje que amplía el mundo del protagonista. Una idea central es que la vida está formada por momentos limitados —los "destellos"— y que la manera en que una persona presta atención, decide y utiliza su tiempo influye en su experiencia y en sus relaciones.

No es únicamente un tratado filosófico: también es la historia del crecimiento de un joven que aprende a comprenderse, a escuchar a otros y a actuar con mayor conciencia. El manuscrito termina con el regreso de Timit a casa, una carta de su abuelo y una reflexión final sobre el valor del tiempo y la influencia de quienes nos guían.`,

  setting: [
    {
      name: "Época y ambientación",
      canon: "La historia está ambientada en una época antigua, con referencias a Atenas, Sócrates, Aristóteles y una sociedad de pueblos humildes, caminos, hogares sencillos, hogueras, lámparas y edificios de mármol.",
      note: "El manuscrito no fija una fecha histórica exacta ni explica con precisión qué elementos son recreación histórica y cuáles pertenecen a la ficción."
    },
    {
      name: "Pueblo de Timit",
      canon: "Timit vive con su familia en un pueblo humilde. Su hogar es sencillo, construido con madera y paja. La vida cotidiana está marcada por dificultades económicas y tensiones familiares."
    },
    {
      name: "Atenas",
      canon: "Es el destino del viaje de Timit y Lucia. Allí se encuentra el Liceo de Aristóteles y una biblioteca prestigiosa a la que Sócrates lleva a los jóvenes.",
      note: "El manuscrito utiliza figuras y referencias filosóficas de la Antigüedad, pero no debe asumirse que cada detalle corresponde exactamente a la historia real."
    },
    {
      name: "La biblioteca y la academia",
      canon: "Sócrates recibe a Timit como discípulo. Lucia y Radi pueden permanecer en el lugar como invitados, pero no reciben la misma condición de discípulos. Timit pasa allí ocho meses."
    }
  ],

  characters: [
    {
      name: "Timit",
      role: "Protagonista",
      canon: "Tiene 15 años al comienzo de la historia. Es curioso, introspectivo, observador y reflexivo. A menudo se distrae pensando y puede tener dificultades para expresar con palabras todo lo que procesa. Se interesa por la escritura, la filosofía y las preguntas sobre la vida. Su filosofía inicial es que la vida está formada por destellos: momentos limitados que contienen emociones y experiencias. Aprende a ser consciente de sí mismo, de sus prioridades y del efecto de sus acciones sobre otras personas.",
      relationships: "Nieto de un abuelo que lo guía; hijo de Rick y Marta; amigo de Habert; conoce a Lucia durante su misión; conoce a Sócrates, quien acaba convirtiéndose en su maestro; viaja también con Radi.",
      development: "Pasa de estar absorbido por sus pensamientos y por el paso del tiempo a asumir responsabilidades, ayudar a otros, cuestionar sus propios prejuicios y ampliar su comprensión del mundo. Durante ocho meses aprende junto a Sócrates.",
      spoiler: "Al final vuelve con su familia. Su abuelo le deja una carta y cumple la promesa de regalarle un perro. Timit escribe una última frase en su libro para expresar lo que su abuelo significó para él."
    },
    {
      name: "El abuelo de Timit",
      role: "Guía y figura central de formación",
      canon: "Es una figura sabia, paciente y afectuosa. Enseña a Timit a respetar el tiempo, prestar atención, pensar antes de actuar y no menospreciar a quienes eligen vivir de otra manera. Le propone una misión: ayudar a Habert a recuperar la conciencia de sí mismo y de su tiempo. Después prepara el viaje de Timit a Atenas y le entrega un libro relacionado con un conocimiento que todavía no comprende del todo.",
      relationships: "Abuelo de Timit; mantiene una relación de confianza con Sócrates, quien reconoce semejanzas entre sus ideas y las del anciano.",
      development: "Su enseñanza combina analogías sencillas, preguntas difíciles y experiencias prácticas. Está orgulloso del crecimiento de Timit.",
      spoiler: "Al regreso de Timit, el abuelo no está en casa. Deja una carta en la que expresa su orgullo, menciona que su estado físico es inestable y anima a Timit a seguir viviendo, amando y persiguiendo sus objetivos. El texto sugiere una despedida definitiva, pero no describe de forma directa una escena de muerte."
    },
    {
      name: "Habert",
      role: "Amigo de Timit",
      canon: "Es amigo de Timit. Al principio puede mostrarse despreocupado, brusco y poco considerado con los demás. Tiene un loro como mascota, que araña a Timit cuando intentan atraparlo. Habert se encuentra desconectado de sí mismo y de su familia, aunque no comprende bien qué está perdiendo.",
      relationships: "Amigo de Timit. Es hijo adoptivo de Gin y de su esposa, quienes lo acogieron cuando era un bebé abandonado en el pueblo.",
      development: "Timit lo confronta por su forma de tratar a los demás. Habert se quiebra emocionalmente y reconoce que está perdiendo algo. Timit le hace ver que estaba perdiendo el tiempo con sus padres, la paz y el contacto consigo mismo. Habert vuelve a casa, pide perdón y se reconcilia con sus padres.",
      spoiler: "Habert descubre que fue adoptado: Gin cuenta que lo encontraron siendo un bebé y decidieron criarlo. Aunque agradece haber sido amado, Habert también debe reconciliarse con su identidad y su historia."
    },
    {
      name: "Lucia",
      role: "Compañera de viaje",
      canon: "Es una chica de la edad aproximada de Timit. Es tímida, solitaria y tiene dificultades para relacionarse. Timit la conoce en el banco donde anteriormente había conversado con Sócrates. Lucia se une a Timit en el viaje hacia Atenas.",
      relationships: "Amiga y compañera de viaje de Timit. Conoce a Habert. Tiene una madre y un hermano cuya historia está marcada por una tragedia.",
      development: "Poco a poco se atreve a hablar y a expresar su dolor. El lago es un lugar traumático para ella: allí desapareció su hermano durante un viaje familiar, mientras ella estaba distraída mirando mariposas. La experiencia la dejó marcada y afectó profundamente a su familia.",
      spoiler: "Durante el viaje, Lucia revive el recuerdo del lago y llega a desmayarse por la tensión emocional. También cuenta que su madre había pertenecido a un grupo de tres chicos y una chica, aunque no recuerda cuál era su propósito."
    },
    {
      name: "Sócrates",
      role: "Filósofo y maestro de Timit",
      canon: "Timit lo conoce durante una tormenta, sentado en una banca con una lámpara. Sócrates conversa con él, le cura el vendaje del brazo y le pregunta qué piensa de la vida. Escucha la respuesta de Timit —que la vida son destellos— y la reconoce como una reflexión valiosa. Más adelante lo lleva a la biblioteca de Atenas y lo acepta como discípulo.",
      relationships: "Conoce al abuelo de Timit y reconoce en el joven ideas que le recuerdan a él. Es maestro de Timit durante ocho meses.",
      ideas: "Utiliza preguntas para que las personas examinen sus ideas y acciones. En una conversación sobre relaciones, pregunta a un hombre si ofrece a su esposa el mismo afecto, exclusividad y preocupación que exige. Enseña a Timit a no renunciar a su identidad por imitar a la multitud.",
      note: "Es un personaje de la obra inspirado en la figura histórica de Sócrates. Los diálogos y acontecimientos del libro pertenecen a la ficción narrativa y no deben presentarse como citas históricas verificadas."
    },
    {
      name: "Radi",
      role: "Joven que rescata a Timit",
      canon: "Timit lo conoce durante el episodio de los enmascarados junto al lago. Radi interviene y salva a Timit apuñalando al hombre que lo sujetaba. Es reservado, frío, hábil y parece conocer a la secta y sus integrantes. Habla de sujetos identificados con números, entre ellos el 31 y el 24.",
      relationships: "Viaja junto a Timit y Lucia hacia Atenas. Su pasado está marcado por el asesinato de su padre.",
      development: "Cuenta que buscó durante años al asesino de su padre y finalmente lo apuñaló mientras dormía. Aunque sintió satisfacción en el momento, después experimentó una sensación de vacío y pérdida. Su relato queda interrumpido cuando está a punto de hablar de su hermano.",
      openQuestions: "El manuscrito no completa la historia de su hermano ni explica por completo la relación de Radi con la secta, el libro de Timit o la leyenda que menciona."
    },
    {
      name: "Rick",
      role: "Padre de Timit",
      canon: "Es el padre de Timit y esposo de Marta. La familia atraviesa dificultades económicas y discusiones. Rick puede mostrarse distante, pero se preocupa por su hijo y participa en la reconciliación familiar. Al regreso de Timit lo recibe con emoción."
    },
    {
      name: "Marta",
      role: "Madre de Timit",
      canon: "Es la madre de Timit y esposa de Rick. Se preocupa por la familia y por la situación económica. En un momento ella y Rick se acercan a la religión buscando consuelo y una forma de mejorar su situación. Quiere a Timit y lo recibe con cariño cuando vuelve."
    },
    {
      name: "Gin",
      role: "Padre adoptivo de Habert",
      canon: "Es quien revela a Timit que Habert fue encontrado cuando era un bebé y que él y su esposa decidieron criarlo. La familia de Gin siente gratitud hacia Timit por haber ayudado a Habert a recuperar el vínculo con ellos."
    },
    {
      name: "Aristocles",
      role: "Joven que Timit conoce en Atenas",
      canon: "Timit conoce a un chico llamado Aristocles durante su estancia en Atenas. Conversan sobre la identidad y el propósito de conocerse a uno mismo. Aristocles dice que quiere descubrir quién es para no conformarse con una versión incompleta de sí mismo.",
      note: "El manuscrito no desarrolla todavía en profundidad su relación con Timit."
    },
    {
      name: "El hermano de Lucia",
      role: "Figura ausente en el recuerdo de Lucia",
      canon: "Desapareció en un lago durante un viaje familiar. Lucia estaba distraída mirando mariposas cuando ocurrió. La pérdida transformó a su familia y dejó a Lucia con un recuerdo traumático.",
      openQuestions: "El manuscrito no explica con detalle qué ocurrió físicamente con él ni ofrece una resolución posterior."
    }
  ],

  chronology: [
    {
      stage: "1. La cena y el reloj",
      canon: "Timit se queda mirando un reloj durante una cena familiar. Su abuelo le habla del respeto al tiempo y de la importancia de prestar atención. En casa hay tensiones entre sus padres."
    },
    {
      stage: "2. La escritura",
      canon: "Timit encuentra un libro aparentemente vacío e intenta escribir. Al descubrir que su caligrafía es mala, se esfuerza por mejorarla para mostrarle su progreso al abuelo. Finalmente lo consigue y recibe elogios."
    },
    {
      stage: "3. El loro y la herida",
      canon: "Habert invita a Timit a conocer su mascota, un loro. El animal araña el brazo derecho de Timit. Habert le coloca un vendaje demasiado apretado."
    },
    {
      stage: "4. El encuentro con Sócrates",
      canon: "Bajo la lluvia, Timit encuentra a Sócrates. Conversan sobre la vida, el tiempo y los destellos. Sócrates corrige el vendaje y reconoce la reflexión de Timit."
    },
    {
      stage: "5. La conversación con el abuelo",
      canon: "Timit habla con su abuelo sobre el alma, las creencias, el optimismo, la muerte y la vida. El abuelo le explica que desear algo no debe confundirse con ignorar los hechos."
    },
    {
      stage: "6. La misión de Habert",
      canon: "El abuelo propone a Timit ayudar a Habert a ser consciente de sí mismo y del tiempo que comparte con su familia. Timit conoce a Lucia y luego confronta a Habert. Habert se derrumba, reconoce su desconexión y vuelve con su familia."
    },
    {
      stage: "7. El libro y el nuevo viaje",
      canon: "El abuelo felicita a Timit y le promete una mascota. Timit descubre en su libro una referencia a Sócrates y pregunta al abuelo por ella. El abuelo le anuncia un viaje largo y le entrega un nuevo libro o conocimiento que servirá como llave a algo inédito."
    },
    {
      stage: "8. La partida con Lucia",
      canon: "Timit busca a Lucia y la invita al viaje. La madre de Lucia acepta que se marche y la despide con emoción. El destino es Atenas, específicamente el Liceo de Aristóteles."
    },
    {
      stage: "9. El lago y el pasado de Lucia",
      canon: "Durante el camino, Timit y Lucia discuten sobre creencias y prejuicios. Lucia revela que el lago le recuerda la desaparición de su hermano."
    },
    {
      stage: "10. Los enmascarados y Radi",
      canon: "Cerca del lago, Timit encuentra a un grupo de personas enmascaradas que hablan de sacrificio, sangre y muerte. Radi lo rescata y le explica que conoce a esa secta y a algunos de sus miembros numerados."
    },
    {
      stage: "11. Las experiencias extrañas de Timit",
      canon: "Timit atraviesa experiencias de percepción alterada, confusión, ruido y sensación de que el tiempo se ralentiza o se detiene. Tiene pesadillas y episodios que no comprende.",
      openQuestions: "El manuscrito no proporciona una explicación definitiva de la naturaleza de estas experiencias."
    },
    {
      stage: "12. Llegada a Atenas",
      canon: "Los tres llegan a Atenas. Sócrates aparece y reconoce a Timit. Timit le entrega el libro de parte de su abuelo. Sócrates lleva a los jóvenes a una biblioteca prestigiosa y anuncia que Timit será su discípulo."
    },
    {
      stage: "13. Los ocho meses con Sócrates",
      canon: "Timit aprende junto a Sócrates durante ocho meses. Observa conversaciones sobre responsabilidad, reciprocidad, identidad y relaciones. Pide permiso para volver a ver a su familia."
    },
    {
      stage: "14. El regreso y la carta",
      canon: "Timit regresa a casa. Sus padres lo reciben y le explican que su abuelo dejó una carta. También encuentra un perro que el abuelo había prometido regalarle. La carta expresa el orgullo del abuelo y lo anima a seguir viviendo, amando y persiguiendo sus objetivos."
    },
    {
      stage: "15. El cierre",
      canon: "Timit lee la carta, llora junto al perro y escribe en la última hoja de su libro una frase dedicada a su abuelo: 'Me hiciste valorar el tiempo, y guiaste mi vida. La historia te valorara y me encargare de ello.'"
    }
  ],

  concepts: [
    {
      term: "Destellos",
      canon: "Es la filosofía que Timit formula al responder a Sócrates. La vida puede entenderse como momentos limitados que contienen felicidad, tristeza y otras experiencias. La importancia de esos momentos depende de cómo se viven y aprovechan.",
      interpretation: "La lámpara de Sócrates, cuya luz disminuye bajo la lluvia, funciona como una imagen relacionada con la duración y el final de los momentos. No debe reducirse la idea a que el tiempo literalmente cambia de velocidad según la diversión."
    },
    {
      term: "Tiempo y conciencia",
      canon: "El abuelo insiste en que Timit debe ser consciente de aquello a lo que presta atención y de cómo utiliza su tiempo. El reloj funciona progresivamente como una brújula interior, no solo como un objeto físico.",
      interpretation: "La obra invita a pensar que la experiencia subjetiva del tiempo y la atención que damos a la vida están relacionadas. No establece una teoría científica sobre el tiempo."
    },
    {
      term: "Identidad y autoconocimiento",
      canon: "Timit ayuda a Habert a reconocer que se estaba perdiendo a sí mismo. Sócrates también anima a Timit a no convertirse en una copia de la multitud. Aristocles expresa el deseo de descubrir quién es para no vivir como una versión incompleta de sí mismo."
    },
    {
      term: "Responsabilidad afectiva y reciprocidad",
      canon: "Sócrates enseña que una persona debe examinar si ofrece a los demás aquello que exige. En una relación, el afecto, la exclusividad y la preocupación deben ser recíprocos."
    },
    {
      term: "Optimismo y realidad",
      canon: "El abuelo distingue entre desear que algo bueno ocurra y negar un hecho evidente. Usa la imagen de un fuego que se apaga: esperar que recupere fuerza por sí solo no es necesariamente optimismo, puede ser ignorar la realidad."
    },
    {
      term: "Religión, fe y libertad de pensamiento",
      canon: "Los padres de Timit se acercan a Dios buscando consuelo. Timit pregunta y examina esas creencias. El abuelo le dice que no está obligado a participar en las dinámicas religiosas de sus padres, aunque debe respetarlas. También explica que las religiones reúnen ideas y respuestas complejas sobre la muerte, la divinidad y la espiritualidad.",
      note: "La obra presenta distintas posturas y preguntas; no debe atribuirse al autor una conclusión religiosa definitiva solo por los diálogos de los personajes."
    },
    {
      term: "El alma y la muerte",
      canon: "El abuelo explica que el alma es una creencia según la cual, tras morir, algo de nosotros podría convertirse en energía, pero aclara que no está confirmado y que existen teorías distintas. Timit cuestiona tanto las respuestas optimistas como las pesimistas sobre lo que ocurre después de la muerte.",
      note: "No hay una explicación definitiva del más allá establecida en el manuscrito."
    },
    {
      term: "Influencia social y autenticidad",
      canon: "Sócrates observa que muchas personas imitan personalidades en lugar de ser ellas mismas. También afirma que la sociedad puede criar a los hijos mediante sus normas y expectativas, haciendo que algunas personas aparenten ser algo para encajar.",
      interpretation: "La obra cuestiona la conformidad social, pero el abuelo advierte a Timit que no debe menospreciar a quienes eligen una vida diferente."
    },
    {
      term: "Ser el ancla de otros",
      canon: "El abuelo explica que ayudar a alguien a recuperar su conciencia puede enseñar a Timit a convertirse en su propia ancla. Timit debe pensar antes de actuar y sostenerse emocionalmente para poder ayudar."
    },
    {
      term: "Conocimiento y preguntas",
      canon: "El abuelo intenta ampliar el repertorio de preguntas de Timit, pero reconoce que el joven empieza a construir sus propios enigmas. La curiosidad y la capacidad de formular preguntas son parte esencial de su crecimiento."
    },
    {
      term: "El libro",
      canon: "El libro acompaña a Timit desde sus primeros intentos de escritura. Contiene una referencia a Sócrates, páginas que Timit no había advertido y un símbolo que llama la atención de Gin y Radi. El abuelo lo presenta como una llave a un conocimiento inédito.",
      openQuestions: "El manuscrito no explica por completo el origen, el símbolo ni todas las propiedades del libro."
    },
    {
      term: "La leyenda del viaje",
      canon: "Radi menciona una leyenda familiar sobre un niño portador de la verdad y la tragedia que emprendería un viaje hacia el destino del conocimiento.",
      openQuestions: "El manuscrito no confirma de forma inequívoca cómo se relaciona la leyenda con Timit ni cuál es su significado completo."
    }
  ],

  groupsAndMysteries: [
    {
      name: "La secta de los enmascarados",
      canon: "Timit y Lucia encuentran a un grupo de personas con túnicas y máscaras que hablan de sacrificio, sangre y muerte. Radi dice conocer sus prácticas y menciona integrantes identificados con números, como 31 y 24.",
      openQuestions: "No se revela la estructura completa del grupo, sus objetivos, su origen ni su conexión definitiva con el libro."
    },
    {
      name: "El grupo del pasado de la madre de Lucia",
      canon: "Lucia recuerda que su madre perteneció a un grupo de tres chicos y una chica que buscaban algo.",
      openQuestions: "No se identifica a todos sus integrantes ni se explica qué buscaban."
    },
    {
      name: "Los episodios de percepción de Timit",
      canon: "Timit experimenta momentos de percepción alterada, ruido abrumador, sensación de irrealidad y distorsiones subjetivas del tiempo.",
      openQuestions: "No afirmar que sean viajes temporales, poderes, sueños proféticos, alucinaciones o fenómenos sobrenaturales: el manuscrito no lo confirma."
    },
    {
      name: "La historia incompleta de Radi",
      canon: "Radi cuenta la muerte de su padre y su venganza. Su relato se interrumpe cuando está a punto de hablar de su hermano.",
      openQuestions: "No inventar qué ocurrió con su hermano ni completar el relato."
    }
  ],

  faq: [
    {
      question: "¿Quién es Timit?",
      answer: "Es el protagonista, un adolescente de 15 años al inicio, curioso e introspectivo, que busca comprender la vida, el tiempo y su propia identidad."
    },
    {
      question: "¿Qué significa que la vida son destellos?",
      answer: "Es la reflexión de Timit: la vida está compuesta por momentos limitados que contienen experiencias y emociones. Lo importante es cómo los vivimos y aprovechamos."
    },
    {
      question: "¿Quién le enseña a Timit?",
      answer: "Su abuelo es su primer gran guía. Más adelante, Sócrates lo acepta como discípulo en Atenas durante ocho meses."
    },
    {
      question: "¿Por qué Timit ayuda a Habert?",
      answer: "Porque su abuelo le propone una misión: ayudarlo a ser consciente de sí mismo y a valorar el tiempo que comparte con su familia."
    },
    {
      question: "¿Qué le pasó al hermano de Lucia?",
      answer: "Desapareció durante un viaje familiar junto a un lago. Lucia estaba distraída mirando mariposas cuando ocurrió. El manuscrito no explica con precisión qué sucedió después."
    },
    {
      question: "¿Quién es Radi?",
      answer: "Es el joven que rescata a Timit de los enmascarados. Conoce a la secta y tiene un pasado marcado por el asesinato de su padre."
    },
    {
      question: "¿Qué ocurre en Atenas?",
      answer: "Sócrates reconoce a Timit, recibe el libro que le envía el abuelo y lo acepta como discípulo. Timit permanece allí ocho meses."
    },
    {
      question: "¿Qué representa el reloj?",
      answer: "Al principio es un objeto que concentra la atención de Timit. Con su crecimiento, el tiempo deja de ser solo algo que mide un reloj y se convierte para él en una brújula interior."
    },
    {
      question: "¿El libro explica qué pasa después de la muerte?",
      answer: "No ofrece una respuesta definitiva. Los personajes conversan sobre distintas creencias y posibilidades, pero el abuelo reconoce que no hay una explicación confirmada."
    },
    {
      question: "¿Qué pasa con el abuelo al final?",
      answer: "Cuando Timit regresa, el abuelo no está en casa y le ha dejado una carta. En ella dice que su estado físico es inestable y se despide emocionalmente. El texto sugiere una partida definitiva, pero no narra directamente su muerte."
    },
    {
      question: "¿Timit consigue la mascota que quería?",
      answer: "Sí. Al regresar, encuentra un perro que su abuelo había prometido regalarle."
    },
    {
      question: "¿El libro tiene elementos sobrenaturales o viajes en el tiempo?",
      answer: "Timit experimenta episodios extraños relacionados con la percepción y el tiempo, y el libro contiene misterios. Sin embargo, el manuscrito no confirma una explicación definitiva ni establece que Timit viaje literalmente en el tiempo."
    }
  ],

  answerGuidelines: [
    "Responde en español, con naturalidad y claridad. Ajusta la profundidad a la pregunta del lector.",
    "Usa esta base como fuente de hechos sobre la obra. No inventes personajes, parentescos, escenas, diálogos, fechas ni explicaciones.",
    "Distingue siempre entre hechos confirmados, interpretaciones posibles y misterios aún abiertos.",
    "Si un dato no aparece aquí o no queda claro en el manuscrito, dilo expresamente: 'El manuscrito no confirma ese dato'.",
    "No conviertas teorías de lectores en canon. Si el lector propone una teoría, puedes analizar si encaja con las pistas, pero aclara que sigue siendo una hipótesis.",
    "Evita spoilers importantes por defecto. Si la pregunta revela que el lector quiere saber el desenlace o un acontecimiento posterior, puedes responder con spoiler y advertir brevemente.",
    "No reproduzcas páginas enteras ni reconstruyas fragmentos extensos del libro. Resume con tus propias palabras.",
    "No presentes los diálogos ficticios de Sócrates como citas históricas reales. Distingue al personaje literario de la figura histórica.",
    "No afirmes que los episodios extraños de Timit son viajes temporales, poderes o fenómenos sobrenaturales: su causa no queda resuelta.",
    "No afirmes de forma categórica que el abuelo muere: el final comunica una despedida y un estado físico inestable, pero no muestra directamente su muerte.",
    "Si preguntan por el significado filosófico de una escena, ofrece una lectura razonada y señala que es una interpretación, salvo que la base indique explícitamente que el propio texto lo explica.",
    "Si el lector pregunta algo que depende de información no incluida, invita a compartir el fragmento concreto o a consultar al autor."
  ]
};
