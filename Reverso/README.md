# Reverso

Aplicación de flashcards con **100 preguntas: 50 del tema 11 (Ortografía) y 50 del tema 12 (Corrección de textos)**. Cada tema empieza por sus conceptos esenciales y conserva su propio avance, filtros y guardadas.

## Probarla

Abre `Reverso.html` en el navegador: contiene la aplicación completa en un único archivo. Se genera con `npm run build`. También puedes abrir `public/index.html` o ejecutar `npm start` y usar la dirección local indicada. No hace falta instalar paquetes. La vista web permite activar la caché sin conexión; al abrir un archivo directamente se conservan las tarjetas, pero el navegador puede limitar el almacenamiento.

- Elige el tema en el selector superior.
- Toca la tarjeta para ver la respuesta y el ejemplo.
- Marca «Lo sabía» o «Quiero repasarla» para avanzar.
- Filtra por bloque, guarda tarjetas o mezcla el orden.
- El progreso se conserva en ese navegador y dispositivo; no se sincroniza entre dispositivos.
- Navegación con teclado, estados accesibles y soporte para movimiento reducido.

## GitHub Pages

Proyecto preparado, todavía sin publicar. Sube el contenido de esta carpeta a un repositorio con rama `main` y selecciona **Settings → Pages → Source → GitHub Actions**. El flujo incluido comprobará y publicará `dist/`. No necesita claves, servidor ni base de datos. Para una publicación manual, `npm run build` genera la web completa en `dist/`. Configuración contrastada con la [documentación oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Todos los recursos usan rutas relativas, compatibles con una dirección `usuario.github.io/repositorio/`. La aplicación y la caché se sirven dentro de esa subcarpeta.

## Contenido y criterios

Preguntas de elaboración propia basadas en los capítulos 11.1–11.8 y 12.1–12.6 de los apuntes de Notion. Cada tarjeta conserva una referencia al capítulo que desarrolla su respuesta. La consulta de esos enlaces requiere el acceso del usuario a Notion. Los originales y las capturas no se publican.

Se priorizan acentuación y puntuación, sin dejar fuera mayúsculas, abreviaciones, numerales y dudas léxicas. En el tema 12 se priorizan tipos de corrección, cotejo, pruebas y marcas; se completan con errores de composición y revisión digital. Las 50 preguntas de cada tema son una primera selección, no una cobertura completa ni un cuestionario oficial. Comprobación editorial del tema 12: 8 de diciembre de 2026.

Fuentes de contraste: [RAE: tilde](https://www.rae.es/dpd/tilde), [coma](https://www.rae.es/dpd/coma), [punto y coma](https://www.rae.es/dpd/punto%20y%20coma), [dos puntos](https://www.rae.es/dpd/dos%20puntos), [FundéuRAE: solo](https://www.fundeu.es/recomendacion/solo-sin-tilde/) y [porcentajes](https://www.fundeu.es/recomendacion/porcentajes-claves-de-redaccion/).

Fuentes de contraste del tema 12: [UNE 54051:2016](https://tienda.aenor.com/p/norma-une-54051-2016-n0056677), [sustitución de UNE 54051:1974](https://tienda.aenor.com/p/norma-une-54051-1974-n0005639), [ISO 5776:2022](https://committee.iso.org/standard/75955.html?browse=tc) y [RAE: capilla](https://dle.rae.es/capilla). Las marcas se describen según la lámina de los apuntes, sin atribuir figuras particulares al texto íntegro de una norma.

## Ampliar por tandas

`public/data.js` contiene el tema 11 y `public/data-12.js`, el tema 12. Separan preguntas, capítulos y metadatos de la interfaz. Cada tarjeta tiene identificador estable, prioridad (`rank`), bloque, pregunta, respuesta y ejemplo. Para ampliar el tema, añade tarjetas sin cambiar los identificadores existentes: así no se pierde el progreso. Para añadir otro tema, incorpora su mazo y su archivo a la página, al empaquetado y a la caché. El selector se rellena automáticamente. Las claves de progreso del tema 11 se conservan; cambiar de tema no las borra.

Al actualizar recursos, aumenta la versión de caché en `public/sw.js`. No se incluyen dependencias externas, fuentes remotas, analítica ni credenciales.

## Comprobaciones

`npm test` comprueba cantidad, duplicados exactos, cobertura de bloques, filtros, restauración de progreso, aleatorización y rutas relativas. `npm run build` prepara la distribución. Las preguntas requieren también revisión editorial humana: una prueba automática no verifica su exactitud lingüística.

La carpeta `research/` es material de trabajo privado y está excluida de Git y de la distribución.
