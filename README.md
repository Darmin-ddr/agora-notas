# Ágora · notas

**Diseña tus pruebas, asigna criterios a cada pregunta y deja que las notas por criterio, por evaluación y de final de curso se calculen solas.**

### 👉 [Abrir Ágora · notas](https://darmin-ddr.github.io/agora-notas/)

📖 [Manual de uso](https://darmin-ddr.github.io/agora-notas/manual.html) · también dentro de la app, con el botón **?**.

Funciona en el navegador del ordenador, la tableta o el móvil, y se puede instalar como una app. Gratis, sin cuentas y sin anuncios. Las notas no salen de tu dispositivo.

## Qué es

Ágora · notas es una herramienta para profesorado de secundaria que evalúa por **criterios de evaluación (LOMLOE)**. Es la gemela de [Carnet de notes](https://github.com/Darmin-ddr/carnet-de-notes) (hecha para Francés), pensada para el departamento de Filosofía en Aragón. Trae ya cargados los criterios oficiales de:

| Materia | Curso | Criterios |
| --- | --- | --- |
| Filosofía | 1º Bachillerato | 14 |
| Historia de la Filosofía | 2º Bachillerato | 11 |
| Psicología (optativa) | 2º Bachillerato | 23 |
| Educación en Valores Cívicos y Éticos | 3º ESO | 13 |

Lo pesado de evaluar por criterios no es poner la nota de un examen, sino saber qué criterios evalúa cada pregunta y pasar todo eso a una hoja de cálculo para sacar la nota de cada criterio, de cada evaluación y del curso. La app se encarga de esa parte: diseñas la prueba una vez y, al calificar, todo lo demás se calcula solo.

## Cómo se usa

1. **Grupos y alumnos.** Descarga la plantilla Excel, pega tus listas (por ejemplo, desde SIGAD) e impórtala. Cada grupo recibe la materia según su nombre:
   - «1º Bach A» → Filosofía
   - «2º Bach A» → Historia de la Filosofía
   - «2º Bach Psicología» (con *Psicología* o *Psico* en el nombre) → Psicología
   - «3º ESO B» → Educación en Valores Cívicos y Éticos

   Si algún grupo cae en la materia equivocada, se cambia en la pestaña *Grupos*.
2. **Diseña la prueba.** Pon sus preguntas o apartados, cuántos puntos vale cada uno, sobre cuánto se califica (10, 20…) y pulsa los criterios que evalúa cada pregunta. Con el botón ⓘ ves el texto de todos los criterios.
3. **Califica.** Una tabla con los alumnos y las preguntas: puntos de cada pregunta o, si lo prefieres, solo la nota global (útil para debates, exposiciones o trabajos).
4. **Mira los resultados.** La nota de cada criterio, la de la evaluación y la final, con una ficha por alumno que explica de qué prueba sale cada nota. Se puede imprimir y exportar a Excel.

## Qué incluye

Cinco pestañas, según el trabajo de cada día: **Pruebas** (prepararlas y calificarlas), **Resultados**, **Grupos** (grupos, alumnos y etiquetas), **Programación** (criterios, porcentajes y cálculo de notas) y **Ajustes** (copias, curso, contraseña, aplicación y zona de peligro).

- **Criterios oficiales de Aragón** de las cuatro materias, agrupados por competencia específica. Puedes concretar su redacción como en tu programación y volver a la oficial cuando quieras.
- **La nota sale siempre de los criterios.** Por defecto todos cuentan igual; si quieres, das a cada criterio su porcentaje en cada evaluación (tienen que sumar 100 %: si no, la app avisa y no calcula esa nota).
- **Pruebas en tarjetas, por materia o por grupo** y por evaluación, con lo calificado y el **peso real** de cada una: cuánto acaba contando en la nota según sus criterios y sus porcentajes. Cada prueba se prepara y se califica en el mismo sitio. Una prueba sin criterios no se puede calificar.
- **Tu orden** de materias y grupos, y la app recuerda dónde estabas.
- **Pesos** para cada prueba y cada evaluación (por defecto, todos pesan igual).
- **Dos formas de sacar la nota final**: media de las tres evaluaciones o evaluación continua con todos los criterios del curso.
- **Nota del boletín** con la regla que elijas, distinta para cada evaluación y para la final: redondear (desde ,50), académico (desde ,75), truncar, siempre hacia arriba o desde el decimal que quieras. A la final puede pasar la nota exacta de cada evaluación o la del boletín.
- **Pulsa una nota** en Resultados para ver de dónde sale, con la cuenta hecha. Pulsando el boletín de un alumno se puede **ajustar a mano**, con su motivo (queda marcado ✎).
- **Término de la calificación** (IN, SU, BI, NT, SB) junto al boletín, de serie en ESO.
- **Etiquetas de cada alumno** (NEAE, Refuerzo…) como galletas de color junto a su nombre al calificar y en Resultados, y **anotaciones** de texto libre en su ficha. No salen en el Excel exportado.
- **Importar alumnos** desde una plantilla Excel o pegando una lista.
- **Exportar a Excel** las notas de cada grupo por evaluación, la final, las notas de cada prueba y los criterios usados.
- **Contraseña opcional** que cifra los datos y las copias, con bloqueo automático.
- **Cerrar el curso**: el curso terminado pasa a un archivo de consulta (solo lectura, con impresión y exportación a Excel) y el nuevo empieza con la misma configuración o de cero.
- **Borrar todo** solo desde la *Zona de peligro* y escribiendo el nombre del curso, como al borrar un repositorio.
- **Copia de seguridad** en un archivo, que sirve también para pasar los datos del ordenador al móvil.
- **Se instala como una app** (botón *Instalar*) y **funciona sin conexión**; se actualiza sola cuando hay una versión nueva.
- **Modo claro y oscuro**, automático o a elegir.
- **Novedades** de cada versión, pulsando el número de versión junto al título ([historial completo](CHANGELOG.md)).
- **Guía de inicio** la primera vez que se abre: instalarla, ponerle contraseña y guardar copias, y por qué importa.
- **Datos de ejemplo** para probarla con la app vacía, con un aviso fijo y un botón para borrarlos y empezar con tus datos.

## Tus datos

Todo se guarda **en el dispositivo** donde usas la app (en el almacenamiento del navegador). No hay servidor, cuentas ni copia en la nube: nadie más ve las notas.

**Contraseña (recomendada).** En *Ajustes → Contraseña* se puede proteger la app con una contraseña o un PIN de 6 cifras. Con ella, los datos del dispositivo y las copias de seguridad van **cifrados** (AES-256; la clave se obtiene de la contraseña con PBKDF2, 600 000 iteraciones) y la app pide la contraseña al abrirse y tras un rato sin usarla (15 minutos por defecto). La contraseña no se guarda en ningún sitio: **si se olvida, los datos no se pueden recuperar**, así que conviene tener copias. El Excel exportado no va cifrado.

Además, **el móvil y el ordenador no se sincronizan solos**, y si borras los datos del navegador se pierden. Por eso conviene guardar una copia de vez en cuando (*Ajustes → Datos y copias → Guardar copia*). La app te recuerda arriba cuándo fue la última. Con esa copia puedes pasar todo a otro dispositivo con *Cargar copia*.

## Instálala (recomendado)

Instalada, se abre como una app normal, funciona sin conexión y **sus datos están más protegidos**: en iPhone y iPad, Safari borra los datos de las webs que no se abren en 7 días, pero no los de las apps añadidas a la pantalla de inicio.

La app muestra un botón **Instalar** arriba mientras no esté instalada (y las instrucciones en *Ajustes → Aplicación*):

- **Android (Chrome)** y **ordenador (Chrome o Edge):** el botón abre directamente el diálogo de instalación.
- **iPhone / iPad (Safari):** botón *Compartir* → *Añadir a pantalla de inicio*. Ojo: en iPhone y iPad la app instalada **no comparte los datos con Safari**; si ya tenías datos en Safari, guarda una copia antes y cárgala en la app instalada.

## Cómo se calculan las notas

- **Un criterio en una prueba** = puntos obtenidos en las preguntas de ese criterio ÷ sus puntos máximos × 10. Con nota global, la nota de la prueba pasada a /10 cuenta para todos sus criterios.
- **Preguntas en blanco**: si el alumno tiene alguna nota en la prueba, cuentan como 0; si no tiene ninguna, no se presentó y la prueba no le cuenta.
- **Un criterio en una evaluación** = media de sus notas en las pruebas de esa evaluación, ponderada por el peso de cada prueba.
- **Nota de la evaluación** (se configura por materia en *Programación → Criterios*):
  - media de los criterios evaluados: todos por igual o, si los has escrito, según su porcentaje en esa evaluación;
  - con porcentajes, la evaluación no se calcula hasta que estén todos y sumen 100 %;
  - si una prueba con notas no tiene ningún criterio, tampoco.
- **Peso real de una prueba** = la parte de la nota de la evaluación que le toca: cada criterio reparte su porcentaje entre las pruebas que lo evalúan, según el peso de cada prueba.
- **Nota final** = media ponderada de las evaluaciones (con su nota exacta o la de su boletín, a elegir), o bien (evaluación continua) la misma cuenta con todas las pruebas del curso.
- **Boletín** = la nota con 2 decimales pasada a entero con la regla de su evaluación o de la final (nunca baja de 1), salvo que se haya ajustado a mano. En ESO, con su término: IN (1-4), SU (5), BI (6), NT (7-8), SB (9-10).

## Fuente de los criterios

Currículo de Aragón, anexo II de cada orden (documentos de educa.aragon.es). Los textos están copiados literalmente en [`js/curriculo.js`](js/curriculo.js).

- **Bachillerato.** Orden ECD/1173/2022, de 3 de agosto: [Filosofía](https://educa.aragon.es/documents/20126/2773114/[02.21]+Filosof%C3%ADa.pdf/d46df5d2-aa68-ee61-0b04-3ed88e199557?t=1661256120375), [Historia de la Filosofía](https://educa.aragon.es/documents/20126/2773114/%5B02.30%5D+Historia+de+la+Filosof%C3%ADa.pdf/4a5744bd-dc70-05cc-ace3-8f19d33df016?t=1661256133352) y [Psicología](https://educa.aragon.es/documents/20126/2773114/[02.53]+Psicolog%C3%ADa.pdf/42493355-70b9-1bc5-233d-c6e29363d06c?t=1661256171221).
- **ESO.** Orden ECD/1172/2022, de 2 de agosto (BOA de 11/08/2022): [Educación en Valores Cívicos y Éticos](https://educa.aragon.es/documents/20126/2773111/[02.09]+Educaci%C3%B3n+en+Valores+C%C3%ADvicos+y+%C3%89ticos.pdf/b5a1bc0e-902a-3061-c89f-327617faa404?t=1661254643644).

En el documento oficial de Psicología hay dos criterios numerados 4.2; en la app, el segundo («Aplicar la creatividad…») aparece como **4.3**.

Última revisión de los textos: 12/12/2026, contra estos documentos y, para 3º ESO, contra la programación didáctica 2026-2027 del departamento.

---

## Para desarrollar

Es una web estática, sin compilación ni dependencias: HTML, CSS y JavaScript tal cual. Comparte el código con Carnet de notes; las diferencias están en `js/curriculo.js`, en cómo se deduce la materia del nombre del grupo (`guessMarco` en `js/app.js`), en los textos, los colores y los datos de ejemplo.

| Archivo | Qué hay |
| --- | --- |
| `index.html` | La página. |
| `css/app.css` | Estilos (claro y oscuro con variables CSS). |
| `js/app.js` | La app: datos, cálculos y pantallas. |
| `js/curriculo.js` | Criterios oficiales. Para añadir otra materia, se añade un bloque. |
| `js/cifrado.js` | Cifrado con contraseña (Web Crypto: PBKDF2 + AES-GCM). |
| `js/xlsx.js` | Lectura y escritura de Excel (.xlsx) sin librerías externas. |
| `js/tema.js` | Modo claro / oscuro. |
| `js/pwa.js` | Registro del service worker y detección de versiones nuevas. |
| `js/version.js` | Versión de la app y marca de publicación. |
| `CHANGELOG.md` | Historial de versiones; la app lo muestra en *Novedades*. |
| `sw.js` | Service worker: funcionamiento sin conexión. |

### Probar en local

```
python -m http.server 8766
```

y abrir http://localhost:8766. En local la app se identifica como «copia local» y no busca actualizaciones.

### Publicar

Cada `git push` a `main` publica la app en GitHub Pages con el workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml). No hay que hacer nada más.

**Caché y actualizaciones.** Al publicar, el workflow sustituye la marca `__BUILD__` por el commit en `index.html`, `sw.js` y `js/version.js`. Así, cada publicación:

- pide los archivos con una URL nueva (`app.js?v=abc1234`), de modo que ningún navegador reutiliza una copia antigua de la caché de GitHub Pages;
- cambia el service worker, que crea una copia sin conexión nueva y borra la anterior;
- hace que la app, si estaba abierta en segundo plano, se recargue sola al volver a ella (con un aviso «App actualizada»). Las notas no se tocan.

Además, la app carga siempre *primero de la red* (si no responde en 3 s, usa la copia guardada).

**Versión y novedades.** El número de versión de `js/version.js` aparece junto al título de la app; al pulsarlo se abren las novedades, que la app lee de [`CHANGELOG.md`](CHANGELOG.md). Para una versión nueva:

1. Añade arriba en `CHANGELOG.md` un bloque `## X.Y.Z — AAAA-MM-DD` con la lista de cambios (en lenguaje para quien usa la app).
2. Pon el mismo número en `js/version.js`.
3. `git push`. Tras actualizarse, la app marca el número con un punto y avisa de que hay novedades.

La renovación de la caché no depende del número de versión: se hace sola en cada publicación. Si se añade un archivo nuevo, hay que añadirlo a `ASSETS` en `sw.js` y a la copia del workflow.

**Mismo dominio que otras apps.** Todas las apps de la cuenta comparten `darmin-ddr.github.io` y, por tanto, almacenamiento: las claves de `localStorage` llevan el prefijo `agora-notas:` y las cachés `agora-` (Carnet de notes usa `carnet-de-notes:` y `carnet-`, así que no se pisan).

## Licencia

El código se publica con licencia [MIT](LICENSE): se puede usar, copiar y adaptar libremente (por ejemplo, para otra asignatura o comunidad), manteniendo el aviso de copyright.

Los textos de los criterios de evaluación de `js/curriculo.js` son normativa oficial (Órdenes ECD/1172/2022 y ECD/1173/2022 del Gobierno de Aragón) y, como tales, no están sujetos a derechos de autor (art. 13 de la Ley de Propiedad Intelectual); la licencia MIT no se aplica a ellos.
