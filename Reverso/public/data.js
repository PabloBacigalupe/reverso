/* Preguntas de elaboración propia a partir de los apuntes del tema 11. */
(() => {
  const chapters = [
    ['01', 'Sílabas y vocales', '41d3a2d3724581458560f3ee81b422fb'],
    ['02', 'Acentuación', '4183a2d37245816788cbd6185f598070'],
    ['03', 'La coma', '4183a2d3724581edb24ed939479fb417'],
    ['04', 'Puntuación y signos', '4183a2d3724581e39d99db84607acbe8'],
    ['05', 'Mayúsculas y minúsculas', '4183a2d3724581da8598fde34a92bf60'],
    ['06', 'Abreviaturas y símbolos', '4183a2d3724581debd4dfe3eb5c23bde'],
    ['07', 'Números y fechas', '4183a2d3724581169de5db144f57a5e6'],
    ['08', 'Palabras dudosas', '4183a2d372458153b4fefcd65c74cc2d']
  ].map(([id, title, page]) => ({ id, title, url: 'https://app.notion.com/p/' + page }));
  // El orden prioriza reglas generales; después introduce aplicaciones y contrastes.
  const rows = [
    ['01', '¿Qué diferencia hay entre acento prosódico y tilde?', 'El acento prosódico es el relieve al pronunciar una sílaba. La tilde es el signo escrito que se coloca cuando lo exige una regla.', '«Papel» tiene acento en «pel», pero no lleva tilde.'],
    ['02', '¿Cuándo lleva tilde una palabra aguda?', 'Cuando termina en vocal, o en n o s precedidas de vocal. La sílaba tónica es la última.', '«Café» y «compás» llevan tilde; «reloj» y «robots», no.'],
    ['02', '¿Cuándo lleva tilde una palabra llana?', 'Cuando no termina en vocal, n o s. También cuando acaba en un grupo consonántico o en y. Su sílaba tónica es la penúltima.', '«Árbol», «bíceps» y «yóquey» llevan tilde; «libro», no.'],
    ['02', '¿Cuándo se tildan las palabras esdrújulas y sobresdrújulas?', 'Siempre. Las esdrújulas tienen la sílaba tónica en la antepenúltima; las sobresdrújulas, antes de ella.', '«Página» es esdrújula; «cuéntamelo», sobresdrújula. Los adverbios en -mente tienen una regla especial.'],
    ['02', '¿Llevan tilde «fue», «dio», «vio» y «ti»?', 'No. Son monosílabos sin tilde diacrítica. Los monosílabos solo se tildan en los casos establecidos de esa tilde distintiva.', 'Se escribe «Fue para ti», sin ninguna tilde.'],
    ['01', '¿Por qué «país» lleva tilde aunque termina en s?', 'Porque la vocal cerrada tónica forma hiato con una abierta átona. La tilde en la cerrada es obligatoria, al margen de las reglas generales.', 'pa-ís; también rí-o y bú-ho. La h intercalada no cambia la regla.'],
    ['01', '¿Una tilde rompe siempre un diptongo?', 'No. Un diptongo puede llevar tilde y seguir siendo una sola sílaba.', '«Canción» conserva el diptongo ió; «cuídate» conserva uí y se tilda por ser esdrújula.'],
    ['05', '¿Las mayúsculas deben llevar tilde?', 'Sí, cuando la palabra la necesita. Escribir un texto en mayúsculas no elimina las reglas de acentuación.', 'ORTOGRAFÍA, ÁNGEL. Las siglas enteramente en mayúsculas, como CIA, siguen una regla distinta.'],
    ['03', 'Corrige: «Los originales revisados, llegaron ayer».', 'Los originales revisados llegaron ayer.', 'Sobra la coma: separa sujeto y verbo. La longitud del sujeto no justifica ponerla.'],
    ['03', '¿Cómo se puntúa el nombre de la persona a la que nos dirigimos?', 'Se separa con coma: es un vocativo. Si está intercalado, queda entre dos comas.', '«Ana, revisa la prueba». «Revisa, Ana, la prueba».'],
    ['03', '¿Cómo se delimita un inciso explicativo en medio de una oración?', 'Con dos comas, una al principio y otra al final. También pueden emplearse rayas o paréntesis según el contexto.', '«El original, ya corregido, está listo». No basta con poner solo la primera coma.'],
    ['04', '¿Qué signo ayuda a separar elementos de una enumeración que ya contienen comas?', 'El punto y coma. Permite distinguir con claridad cada grupo de la enumeración.', '«Ana revisa textos; Luis, imágenes; Marta, tablas».'],
    ['04', '¿Qué función cumplen los dos puntos en «Revisa tres aspectos: tildes, cifras y signos»?', 'Introducen una enumeración anunciada por un elemento anterior: «tres aspectos».', 'También pueden anunciar una explicación, una consecuencia o una cita textual.'],
    ['04', '¿Se añade un punto justo después de ? o ! para cerrar el enunciado?', 'No. El signo de cierre ya cumple esa función.', '«¿Está listo?» es correcto. En «Preguntó: “¿Está listo?”.», el punto es exterior a las comillas.'],
    ['08', '¿Qué distingue «por qué», «porque», «porqué» y «por que»?', 'Por qué pregunta; porque expresa causa; porqué es el sustantivo «motivo»; por que combina la preposición por con que.', '«¿Por qué?»; «porque falta»; «el porqué»; «optó por que se repitiera».'],
    ['02', '¿Es obligatorio tildar «solo» cuando significa «solamente»?', 'No. Se escribe sin tilde cuando no hay ambigüedad. Si quien escribe aprecia riesgo de ambigüedad, puede tildar el adverbio; es opcional.', 'El adjetivo «solo», con sentido de «sin compañía», no se tilda. También puedes aclarar la frase usando «solamente».'],
    ['02', '¿Por qué lleva tilde «qué» en «No sé qué revisar»?', 'Porque introduce una interrogativa indirecta. Los interrogativos y exclamativos pueden llevar tilde sin signos de interrogación o exclamación.', 'En «El texto que revisas», que es relativo y no lleva tilde.'],
    ['02', 'Completa con «tu» o «tú»: «___ revisas ___ copia».', 'Tú revisas tu copia.', 'Tú es un pronombre personal; tu es un posesivo. La tilde diacrítica distingue sus funciones.'],
    ['02', '¿Cuándo se escribe «aún» y cuándo «aun»?', 'Aún lleva tilde cuando equivale a «todavía». Aun no la lleva cuando equivale a «incluso», «hasta» o «ni siquiera».', '«Aún falta una página». «Aun los expertos se equivocan».'],
    ['06', 'Clasifica «pág.», «BOE» y «kg»: ¿abreviatura, sigla o símbolo?', 'pág.: abreviatura. BOE: sigla. kg: símbolo.', 'No se escriben igual: pág. conserva punto y tilde; BOE no lleva puntos; kg no añade punto abreviativo ni plural.'],
    ['08', '¿Qué diferencia hay entre «sino» y «si no»?', 'Sino contrapone o corrige algo negado. Si no introduce una condición negativa o significa «de lo contrario».', '«No cambió la fuente, sino el tamaño». «Si no está aprobado, no lo imprimas».'],
    ['02', 'Completa con «te» o «té»: «___ preparo un ___».', 'Te preparo un té.', 'Te es un pronombre; té nombra la infusión. El sustantivo conserva la tilde en plural: «los tés».'],
    ['02', 'Completa: «___ que ___ ha corregido», con «sé» o «se».', 'Sé que se ha corregido.', 'Sé es una forma de saber; también de ser: «Sé prudente». Se es un pronombre.'],
    ['02', '¿Cómo se acentúan los adverbios terminados en -mente?', 'Conservan la tilde del adjetivo del que proceden. Si el adjetivo no lleva tilde, el adverbio tampoco.', 'fácil → fácilmente; cordial → cordialmente.'],
    ['02', '¿Qué ocurre con la tilde al unir pronombres detrás de un verbo?', 'Se aplican las reglas de acentuación a la palabra resultante, no se conserva automáticamente la tilde del verbo aislado.', 'da + me + lo → dámelo; dé + me → deme.'],
    ['03', 'En una enumeración simple, ¿se pone normalmente coma antes de la última «y»?', 'No. La conjunción sustituye a la última coma entre los elementos de la serie.', '«Revisa tildes, comas y cifras». Hay otros contextos en los que sí puede aparecer coma delante de y.'],
    ['03', '¿Cambia el sentido al añadir comas en «Las pruebas que tenían errores se repitieron»?', 'Sí. Sin comas, se seleccionan las pruebas erróneas. Con «Las pruebas, que tenían errores, se repitieron», se afirma que todas tenían errores.', 'Especificativa: selecciona, sin comas. Explicativa: añade información, entre comas.'],
    ['03', '¿Qué señala la coma en «Ana revisa textos; Luis, imágenes»?', 'La omisión del verbo «revisa», que se entiende por el contexto. Es una elipsis verbal.', 'La segunda parte equivale a «Luis revisa imágenes».'],
    ['03', 'Puntúa el conector en «El texto por tanto debe revisarse».', 'El texto, por tanto, debe revisarse.', 'El conector intercalado se delimita por ambos lados. Al inicio: «Por tanto, el texto debe revisarse».'],
    ['04', '¿Es correcta, en una misma línea, «Revisó: tildes, comas y cifras»?', 'No. Los dos puntos separan indebidamente el verbo de su complemento.', '«Revisó tildes, comas y cifras» o «Revisó tres aspectos: tildes, comas y cifras».'],
    ['04', '¿Siempre se escribe mayúscula después de dos puntos?', 'No. Lo habitual es minúscula. Hay casos específicos con mayúscula, como una cita textual completa o el comienzo del cuerpo de una carta tras el saludo.', '«Falta algo: la firma». «Dijo: “Falta la firma”».'],
    ['04', '¿Cuántos puntos suspensivos se escriben? ¿Se añade otro punto al cerrar el enunciado?', 'Se escriben tres. No se añade un punto de cierre. Un punto abreviativo puede coincidir con ellos, pero cumple otra función.', '«Quizá mañana…». No acumules «etc.» y puntos suspensivos para cerrar la misma enumeración.'],
    ['04', '¿Dónde va el punto de cierre del enunciado cuando termina con un texto entre comillas?', 'Después de las comillas de cierre.', 'Dijo «sí». En edición española se prefieren las comillas angulares como primer nivel.'],
    ['04', '¿Son intercambiables el guion (-) y la raya (—)?', 'No. El guion une elementos o marca una partición. La raya introduce intervenciones en diálogos o delimita incisos.', '«teórico-práctico»; «El informe —ya corregido— se imprimió».'],
    ['04', 'Corrige los espacios: «Hola ,Ana . ¿ Está listo ?»', 'Hola, Ana. ¿Está listo?', 'Coma y punto se pegan a lo anterior y dejan espacio después. Los signos de interrogación se pegan al texto que encierran.'],
    ['05', '¿Se escribe «el Director» o «el director» al mencionar un cargo concreto?', 'El director, con minúscula. Los nombres de cargos y profesiones son comunes aunque designen a una persona concreta.', 'También «la ministra», «el presidente» y «la correctora».'],
    ['05', '¿Por qué «Ministerio de Cultura» lleva mayúsculas y «varios ministerios» no?', 'El primero es una denominación institucional propia. El segundo es un uso genérico de un nombre común.', 'Las palabras significativas del nombre oficial llevan inicial mayúscula; la preposición interior de permanece en minúscula.'],
    ['05', 'Corrige: «El Lunes 7 de Diciembre revisaremos el texto».', 'El lunes 7 de diciembre revisaremos el texto.', 'Los nombres de días y meses se escriben con minúscula en estos usos.'],
    ['05', '¿Qué palabras llevan normalmente mayúscula inicial en el título de un libro?', 'La primera palabra y los nombres propios. No todas las palabras importantes.', 'Manual de ortografía española. En texto corrido, los títulos de libros suelen destacarse en cursiva.'],
    ['06', '¿Cómo se escribe el plural de la sigla ONG?', 'Las ONG, sin añadir s ni apóstrofo.', 'La sigla conserva su forma gráfica. No confundirla con palabras lexicalizadas: «ovni» sí forma «ovnis».'],
    ['06', '¿Es correcto escribir «5 kgs.»?', 'No. El símbolo correcto es kg: no lleva punto abreviativo ni cambia en plural.', '«5 kg». Si cierra una oración, puede seguirle el punto de esa oración: «Pesa 5 kg.».'],
    ['06', '¿Pierde la tilde una palabra al abreviarse?', 'La abreviatura conserva la tilde si permanece la vocal que la llevaba en la palabra completa.', 'página → pág.; administración → admón.'],
    ['07', '¿Cómo se abrevia correctamente el ordinal «primero»: 1.º o 1°?', '1.º: cifra, punto abreviativo y letra o volada.', 'El signo ° es el símbolo de grado; no sustituye a la letra volada del ordinal.'],
    ['01', '¿Una separación silábica correcta siempre permite cortar ahí una palabra al final de línea?', 'No. El corte de línea tiene restricciones adicionales: por ejemplo, no se separan vocales consecutivas, aunque formen hiato.', '«Poeta» se analiza po-e-ta, pero el corte po- / eta no es adecuado. Sí puede cortarse poe- / ta.'],
    ['07', '¿Se escribe «25%» o «25 %»?', '25 %, con un espacio entre la cifra y el símbolo.', 'Conviene usar un espacio de no separación para mantener cifra y símbolo en la misma línea.'],
    ['07', '¿Se escribe «año 2.026» o «año 2026»?', 'Año 2026. Los años no llevan separación de millares.', 'Tampoco se agrupan como cantidades los códigos postales ni los números de página.'],
    ['08', '¿Cómo se une un prefijo a una palabra, a una sigla y a una expresión de varias palabras?', 'A una palabra se une directamente; ante una sigla se usa guion; ante una base de varias palabras se escribe separado.', 'exministro; anti-OTAN; ex primer ministro.'],
    ['08', 'Completa: «___ ___ una errata. ¡___!», con «ahí», «hay» y «ay».', 'Ahí hay una errata. ¡Ay!', 'Ahí indica lugar; hay expresa existencia; ay es una interjección.'],
    ['08', '¿Qué diferencia hay entre «hecho» y «echo»?', 'Hecho procede de hacer o es un sustantivo. Echo es una forma del verbo echar.', '«He hecho una copia». «Echo el papel al contenedor».'],
    ['08', '¿Qué forma es correcta: «el agua frío» o «el agua fría»?', 'El agua fría. Agua es un sustantivo femenino.', 'Usa el artículo el ante la a tónica, pero mantiene la concordancia femenina: «esta agua», «las aguas frías».']
  ];
  const cards = rows.map(([chapter, question, answer, example], index) => ({
    id: 't11-' + String(index + 1).padStart(3, '0'), rank: index + 1,
    chapter, question, answer, example
  }));
  globalThis.REVERSO_DECKS = [{ id: 'tema-11', number: 11, title: 'Ortografía', subtitle: 'Las reglas que sostienen un buen texto.', updated: '2026-12-07', chapters, cards }];
})();
