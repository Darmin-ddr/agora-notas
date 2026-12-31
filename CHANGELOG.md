# Novedades

Historial de cambios de Ágora · notas. La app muestra este mismo archivo en su ventana de **Novedades** (pulsando el número de versión, junto al título).

<!-- Formato: cada versión empieza con «## X.Y.Z — AAAA-MM-DD» y sigue con una lista de «- ».
     Añade las versiones nuevas arriba y sube el mismo número en js/version.js. -->

## 2.0.0 — 2026-12-31

Una interfaz nueva, ordenada según el trabajo de cada día: **Grupos · Pruebas · Resultados · Programación · Ajustes**. Tus datos y tus notas no cambian.

- **Pruebas y Calificar, en una sola pestaña.** Cada prueba es una **tarjeta** con su fecha, sus criterios, cuántos alumnos tienen ya nota, su peso y su peso real. Al abrirla hay dos apartados: **Calificar** (la tabla de notas) y **Preparar** (nombre, grupos, preguntas y criterios).
- **Por materia o por grupo**: elige cómo ver las pruebas. Las materias se ven como cajas con sus grupos dentro, y la evaluación filtra las tarjetas de debajo. Por grupo, las pruebas compartidas lo indican («También en 1º Bach B»).
- **Nueva prueba** desde su propia tarjeta: se crea ya en el grupo (o la materia) y la evaluación que estás viendo.
- **Resultados** usa el mismo selector: el grupo y la evaluación se mantienen al cambiar de pestaña, y la app recuerda dónde estabas aunque cierres el navegador.
- **Grupos**, pestaña propia: tus grupos y sus alumnos, con sus etiquetas. Con las flechas ▲▼ de la lista **ordenas materias y grupos** a tu gusto, y ese orden se usa en toda la app.
- **Programación**, pestaña propia: los criterios con tu redacción y sus porcentajes, y el cálculo de notas (redondeo, pesos de las evaluaciones, la final).
- **Ajustes**, solo para la app: *Datos y copias*, *Curso* (su nombre, cerrarlo y los cursos cerrados), *Contraseña*, *Aplicación* (tema, instalar, guía, manual y versión) y **Zona de peligro**.
- **Borrar todos los datos** dice exactamente qué se borra, ofrece guardar antes una copia y, como al borrar un repositorio, el botón no se activa hasta que escribes el nombre del curso. Lo mismo para **borrar un curso cerrado** del archivo.
- **Cerrar el curso** explica antes qué pasa: copia de seguridad, el curso al archivo en solo lectura y un curso nuevo.
- La **ficha del alumno**, más ancha y más limpia: las tres evaluaciones en **columnas**, una al lado de otra, y las etiquetas junto a las anotaciones. Los criterios salen solo con su código, sus pruebas y su nota, y **cualquier nota se puede pulsar** para ver de dónde sale, como en Resultados. Las descripciones aparecen al pasar el ratón por el código o, todas a la vez, con «Ver la descripción de los criterios».
- Para añadir una **etiqueta que ya usas**, pulsa en el campo: sale la lista de las del curso, que se filtra al escribir.
- En *Grupos*, el botón **✎ Ficha** de cada alumno se ve como botón, con un **punto azul** si tiene anotaciones.
- Pulsando el **logo o el nombre** de la app vuelves al inicio: la lista de pruebas del grupo en el que estabas.
- El **selector de curso** de la cabecera se ve siempre, también antes de cerrar el primer curso, y se oculta con la app bloqueada.
- **Datos de ejemplo**: solo se pueden cargar con la app vacía. Mientras los usas, un aviso fijo lo recuerda, con un botón para borrarlos y empezar con tus datos.
- El **manual** y su chuleta, al día con la nueva interfaz, con capturas nuevas.

## 1.11.0 — 2026-12-31

- **Etiquetas de alumnos**: marcas cortas (NEAE, Refuerzo, Repetidor…) que se ven como **galletas de color** junto al nombre al calificar, en Resultados y en *Ajustes → Grupos y alumnos*. Al pasar el ratón aparece un lápiz: pulsa una etiqueta (o **+ etiqueta**) para añadir, quitar o cambiar el color. Cada etiqueta tiene su color, el mismo en todos los alumnos, y las que ya usas en el curso se ofrecen con un clic.
- Las **observaciones** pasan a llamarse **anotaciones** y viven solo en la **ficha** del alumno: ya no aparecen como 📝 en las tablas.
- Al actualizar, las observaciones **cortas** se convierten solas en etiquetas («NEAE, refuerzo» → dos etiquetas). Las largas se quedan enteras como anotaciones: no se pierde nada.

## 1.10.0 — 2026-12-29

- **Manual de uso** dentro de la app: pulsa **?** arriba y se abre en la parte que explica la pantalla en la que estás. Incluye *Empezar en 10 minutos* (con capturas), *Cómo hago para…* (las tareas de cada día), cómo se calculan las notas con un ejemplo hecho a mano, cerrar el curso, privacidad y copias, preguntas frecuentes y una **chuleta de una página** para imprimir y repartir.
- Funciona **sin conexión**, como la app, y se puede **imprimir** entero o solo la chuleta.

## 1.9.0 — 2026-12-29

- **Cerrar el curso** (*Ajustes → Datos y copias*). Al terminar el curso, se guarda en un **archivo de cursos cerrados** y empiezas el siguiente:
  - **con la misma configuración** (criterios con tu redacción, reglas del boletín, pesos de las evaluaciones y los grupos con su nombre, sin alumnos), y si quieres también con las **pruebas sin notas** para reutilizarlas;
  - o **de cero**.
  Antes de cerrar se descarga siempre una copia de seguridad.
- **Consultar un curso cerrado**: elígelo en el selector de curso, arriba. Se ve todo (Resultados, fichas, de dónde sale cada nota, pruebas) y se puede **imprimir y exportar a Excel**, pero **no se puede cambiar nada**; un aviso lo recuerda. Para corregir algo, «Permitir cambios» (con confirmación) y después «Terminar de corregir».
- Cada curso cerrado se puede **guardar como copia aparte** (para abrirlo en otro dispositivo) o **borrar** del archivo cuando ya no haga falta conservarlo.
- Los cursos cerrados van en la **copia de seguridad** y cifrados con la contraseña, como el resto. La app avisa si el espacio del navegador empieza a llenarse.

## 1.8.1 — 2026-12-28

- Los **pesos de criterio** de versiones anteriores (si eran distintos de 1) se respetan en el reparto automático de cada evaluación (aparece «Según los pesos anteriores»), también en las evaluaciones nuevas. Antes solo se convertían en las evaluaciones que ya tenían pruebas, y en datos de antes de la 1.4.0 se perdían.
- **Evaluación continua**: mientras no escribas porcentajes, la nota final se calcula como antes de la 1.7.0 (todos los criterios del curso por igual).

## 1.8.0 — 2026-12-28

- **Observaciones de cada alumno**: un campo de texto libre (adaptaciones, seguimiento, acuerdos con la familia…). Se escribe en su ficha, pulsando su nombre en Resultados, o en *Ajustes → Grupos y alumnos*, al lado de su nombre.
- Quien tiene observaciones lleva un 📝 junto a su nombre en **Calificar** y **Resultados**; al pasar el ratón se leen.
- Son datos sensibles: van cifradas con el resto si tienes contraseña (la app te lo recuerda la primera vez) y viajan en las copias de seguridad, pero **no** en el Excel exportado.
- **La app aprovecha todo el ancho** en pantallas grandes: antes el contenido se quedaba en 1680 píxeles con márgenes vacíos a los lados.
- *Grupos y alumnos*: la lista de alumnos ocupa la altura de la pantalla en vez de un recuadro pequeño.

## 1.7.0 — 2026-12-28

- **Un solo sistema para decidir cuánto cuenta cada criterio: su porcentaje en cada evaluación** (*Ajustes → Criterios*). Desaparece la elección entre «peso» y «porcentaje».
  - Sin hacer nada, **todos los criterios cuentan igual**, y el reparto se ajusta solo cuando añades pruebas o criterios. Cada casilla muestra el porcentaje que le toca.
  - Si escribes un porcentaje, esa evaluación pasa a ser tuya: los demás criterios empiezan con el reparto igual, y tienen que sumar 100 % (si no, la evaluación no se calcula). **«Todos por igual»** vuelve al reparto automático.
  - Cada evaluación tiene sus porcentajes: un criterio puede contar más en la 1ª que en la 2ª.
- Si usabas pesos de criterio distintos de 1, se convierten en porcentajes en las evaluaciones que ya tienen criterios evaluados.
- La explicación de cada nota, el peso real de las pruebas y el Excel exportado muestran siempre el porcentaje de cada criterio.

## 1.6.0 — 2026-12-12

- **Pruebas, más ordenadas**: eliges materia y evaluación y ves una **tabla** con todas sus pruebas: grupos, criterios, cuántos alumnos están calificados, su **peso** (editable ahí mismo) y su **peso real**. Al pulsar una prueba se abre su ficha, con un botón para volver a la tabla. *Nueva prueba* la crea ya en esa materia y evaluación, con sus grupos marcados.
- **Peso real** de cada prueba: cuánto acaba contando en la nota de la evaluación. No se escribe: sale de los criterios que evalúa y de los pesos. Si una prueba es la única que evalúa sus criterios, la app te avisa de que, para que cuente menos, hay que tocar el peso de los criterios.
- **La nota sale siempre de los criterios.** Se quita el modo «por pruebas» de la 1.4.0: en la LOMLOE las pruebas son instrumentos para evaluar criterios, y su valor debe salir de ellos. Si alguna materia lo usaba, pasa a criterios y el porcentaje de cada prueba se conserva como su peso.
- **Una prueba sin criterios no se puede calificar**, y si ya tenía notas (por ejemplo, importadas), su evaluación no se calcula hasta que se le marque al menos uno. Resultados lo avisa con un botón para ir a las pruebas.
- Los criterios que no existen en la materia se marcan en la tabla (por ejemplo, «4.2 ?»).
- El Excel exportado incluye el peso y el peso real de cada prueba.

## 1.5.0 — 2026-12-12

- **Ajustar a mano el boletín de un alumno**: en Resultados, pulsa su nota del boletín y elige otra (por ejemplo, subir un 9,70 a 10), con un motivo si quieres. Queda marcada con ✎ y la nota calculada se sigue viendo. Si la final usa la nota del boletín de cada evaluación, cuenta la ajustada. Se quita eligiendo «Calculada».
- **Término de la calificación** junto al número del boletín: IN, SU, BI, NT, SB (Insuficiente 1-4, Suficiente 5, Bien 6, Notable 7-8, Sobresaliente 9-10, como en el Real Decreto 217/2022). Activado de serie en ESO; se cambia por materia en *Ajustes → Criterios*.
- El **Excel exportado** añade la columna *Calificación* (si la materia usa términos) y *Ajuste manual* con la nota calculada y el motivo.

## 1.4.0 — 2026-12-12

- **Cada materia elige cómo se calcula la nota de la evaluación** (*Ajustes → Criterios*):
  - **Por criterios**, como hasta ahora, con un **peso** para cada criterio o con un **porcentaje de cada criterio en cada evaluación** (por ejemplo, 5,55 % / 8,33 % / 11,11 % como en la programación).
  - **Por pruebas**: cada prueba cuenta un **porcentaje** de la evaluación (examen 40 %, trabajo 20 %…). Es lo que se hace en muchas hojas de cálculo: la nota es la suma de lo que aporta cada prueba. Los criterios se siguen calculando y se ven en Resultados.
- **Los porcentajes tienen que sumar 100 %.** Mientras falte alguno o no cuadren, esa evaluación (y la final) no se calcula y Resultados dice por qué, con un botón para arreglarlo. Así no se cuela una nota mal hecha, como un 3 % que en realidad era un 3,75 % y daba notas por encima de 10.
- Botones **«Todos por igual»** y **«Ajustar a 100 %»** (mantiene las proporciones) para repartir los porcentajes de cada evaluación. También se pueden cambiar sobre la marcha, por ejemplo para quitar peso a un examen que salió mal.
- En las materias por pruebas, **Resultados muestra una columna por prueba** con su porcentaje, y la ficha del alumno y el Excel exportado también.
- Lo que ya tenías **no cambia**: todas las materias siguen calculándose por criterios con sus pesos hasta que elijas otra cosa.

## 1.3.1 — 2026-12-12

- **Criterios revisados** uno a uno contra los documentos oficiales de Aragón: todos coinciden. Se corrige una errata en el criterio **1.2 de Valores Cívicos y Éticos** («afectivo-sexual»). Si no habías cambiado su redacción, se actualiza sola.

## 1.3.0 — 2026-12-09

- **Más formas de pasar la nota a entero** en el boletín: redondear (desde ,50), **académico** (desde ,75), truncar, **siempre hacia arriba** y **personalizado** (eliges a partir de qué decimal se sube, por ejemplo 0,60). Se aplica a la nota con 2 decimales que ves en pantalla.
- **Una regla para cada evaluación y otra para la nota final** (*Ajustes → Cálculo de notas*). Por ejemplo: las evaluaciones truncan y la final siempre sube.
- Elige **qué nota de cada evaluación pasa a la final**: la exacta o la del boletín.
- En **Resultados**, pulsa cualquier nota para ver **de dónde sale**: las pruebas y preguntas de cada criterio, los criterios de cada evaluación, las evaluaciones de la final y la regla del boletín, con la cuenta hecha.
- Los ajustes que tenías se mantienen: si truncabas, ahora truncan todas las evaluaciones y la final.

## 1.2.0 — 2026-12-08

- **Guía «Antes de empezar»** la primera vez que se abre la app: por qué hay que **instalarla** (Safari en iPhone y iPad borra los datos de las webs que no se abren en 7 días; otros navegadores, al borrar el historial o cuando falta espacio), por qué ponerle **contraseña** (son datos personales de menores) y por qué guardar **copias de seguridad** (no hay nube). Cada paso tiene su botón y se marca ✓ cuando ya está hecho.
- Sale una sola vez, también a quien ya usaba la app, salvo que ya lo tenga todo hecho. Se puede volver a ver en *Ajustes → Datos y copias*.

## 1.1.1 — 2026-12-08

- El **Excel exportado** también lleva **todos los criterios** de la materia, como Resultados. Donde no hay nota pone «–».

## 1.1.0 — 2026-12-08

- **Comprobación de los puntos** antes de calificar: si las preguntas no suman la nota sobre la que se califica la prueba (por ejemplo, 9 puntos en una prueba sobre 10), aparece un aviso con un botón para ajustarlo. Se compara con 2 decimales, así que tres preguntas de 3,333 cuentan como 10.
- Al pulsar **Calificar**, si la prueba no tiene grupos o preguntas, o si los puntos no cuadran, se avisa antes. Se puede ajustar, volver a la prueba o calificar igualmente. Las preguntas sin criterio se avisan solo en la prueba.
- En **Resultados** salen siempre **todos los criterios** de la materia. Los que aún no aparecen en ninguna prueba se ven atenuados y con «–», y se listan debajo de la tabla (en la nota final, como aviso). No cuentan en la nota.

## 1.0.0 — 2026-12-08

- Primera versión, gemela de *Carnet de notes* (la app de Francés), para el departamento de Filosofía.
- **Criterios oficiales de Aragón** de cuatro materias: Filosofía (1º Bachillerato), Historia de la Filosofía (2º Bachillerato), Psicología (2º Bachillerato) y Educación en Valores Cívicos y Éticos (3º ESO).
- Cada grupo recibe su **materia** según su nombre (p. ej. «1º Bach A», «2º Bach Psicología», «3º ESO B»), y se puede cambiar en *Ajustes → Grupos*.
- Incluye todo lo de Carnet de notes: pruebas con preguntas y criterios, calificación por preguntas o nota global, notas por criterio, evaluación y final, pesos, exportar a Excel, contraseña que cifra los datos, copias de seguridad, instalación como app y modo oscuro.
