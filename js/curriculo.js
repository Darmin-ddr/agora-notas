/* Criterios de evaluación oficiales de Aragón (texto copiado literalmente de educa.aragon.es).
 * - Filosofía (1º Bachillerato), Historia de la Filosofía (2º Bachillerato) y Psicología
 *   (optativa de 2º Bachillerato): Orden ECD/1173/2022, de 3 de agosto,
 *   anexo II, documentos [02.21], [02.30] y [02.53].
 * - Educación en Valores Cívicos y Éticos (3º ESO): Orden ECD/1172/2022, de 2 de agosto
 *   (BOA 11/08/2022), anexo II, documento [02.09].
 * Revisados el 12/12/2026 contra esos documentos (copias locales en docs/criterios-aragon/,
 * fuera del repositorio) y, para 3º ESO, contra la programación didáctica 2026-2027 del
 * departamento, que reproduce los criterios oficiales.
 * Errata del original: en Psicología aparecen dos criterios 4.2; el segundo («Aplicar la
 * creatividad…») va aquí como 4.3.
 * "cursos" indica a qué grupos se asignan al deducirlo del nombre: 1B/2B = Bachillerato, 3 = ESO. */
// Textos oficiales que se corrigieron en una actualización: si el usuario aún tiene el
// antiguo sin tocar, la app lo cambia por el actual al cargar (id -> código -> textos viejos).
self.CURRICULOS_ANTERIORES = {
 "ar-evce-eso-3": {
  "1.2": ["Identificar, gestionar y comunicar ideas, emociones, afectos y deseos con comprensión y empatía hacia las demás personas, demostrando autoestima y compartiendo un concepto adecuado de lo que deben ser las relaciones con otras personas, incluyendo el ámbito afectivosexual."]
 }
};
self.CURRICULOS = [
 {
  "id": "ar-fi-bach-1",
  "nombre": "1º Bach · Filosofía",
  "region": "Aragón",
  "cursos": [
   "1B"
  ],
  "comps": {
   "1": {
    "nombre": "Problemas filosóficos",
    "desc": "Identificar problemas y formular preguntas acerca del fundamento, valor y sentido de la realidad y la existencia humana, a partir del análisis e interpretación de textos y otras formas de expresión filosófica y cultural, para reconocer la radicalidad y trascendencia de tales cuestiones, así como la necesidad de afrontarlas para desarrollar una vida reflexiva y consciente de sí."
   },
   "2": {
    "nombre": "Investigación e información",
    "desc": "Buscar, gestionar, interpretar, producir y transmitir correctamente información relativa a cuestiones filosóficas, a partir del empleo contrastado y seguro de fuentes, el uso y análisis riguroso de las mismas, y el empleo de procedimientos elementales de investigación y comunicación, para desarrollar una actitud indagadora, autónoma, rigurosa y creativa en el ámbito de la reflexión filosófica."
   },
   "3": {
    "nombre": "Argumentación",
    "desc": "Usar y valorar adecuadamente argumentos y estructuras argumentales, a partir de su análisis tanto formal como informal, para producir y apreciar distintos tipos de discurso de forma rigurosa, y evitar modos dogmáticos, falaces y sesgados de sostener opiniones e hipótesis."
   },
   "4": {
    "nombre": "Diálogo filosófico",
    "desc": "Practicar el ejercicio del diálogo filosófico de manera rigurosa, crítica, tolerante y empática, interiorizando las pautas éticas y formales que este requiere, mediante la participación en actividades grupales y a través del planteamiento dialógico de las cuestiones filosóficas, para promover el contraste e intercambio de ideas y el ejercicio de una ciudadanía activa y democrática."
   },
   "5": {
    "nombre": "Pluralidad de ideas",
    "desc": "Reconocer el carácter plural de las concepciones, ideas y argumentos en torno a cada uno de los problemas fundamentales de la filosofía, mediante el análisis crítico y dialéctico de diversas tesis relevantes con respecto a los mismos, para generar una concepción compleja y no dogmática de dichas cuestiones e ideas y una actitud abierta, tolerante, y comprometida con la resolución racional y pacífica de los conflictos."
   },
   "6": {
    "nombre": "Teorías y autores",
    "desc": "Comprender las principales ideas y teorías filosóficas de los más importantes pensadores y pensadoras, mediante el examen crítico y dialéctico de dichas ideas y teorías y de los problemas fundamentales a los que responden, para generar un concepción rigurosa y personal de lo que significa la filosofía, de su riqueza e influencia cultural e histórica y de su aportación al patrimonio común."
   },
   "7": {
    "nombre": "Perspectiva global",
    "desc": "Adquirir una perspectiva global, sistémica y transdisciplinar en el planteamiento de cuestiones fundamentales y de actualidad, analizando y categorizando sus múltiples aspectos, distinguiendo lo más substancial de lo accesorio, e integrando información e ideas de distintos ámbitos disciplinares, desde la perspectiva fundamental de la filosofía, para poder tratar cuestiones complejas de modo crítico, creativo y transformador."
   },
   "8": {
    "nombre": "Ética y política",
    "desc": "Analizar problemas éticos y políticos fundamentales y de actualidad, mediante la exposición crítica y dialéctica de distintas posiciones filosóficamente pertinentes en la interpretación y resolución de los mismos, para desarrollar el juicio propio y la autonomía moral."
   },
   "9": {
    "nombre": "Estética",
    "desc": "Desarrollar la sensibilidad y la comprensión crítica del arte y otras manifestaciones con valor estético mediante el ejercicio del pensamiento filosófico acerca de la belleza y la creación artística, para contribuir a la educación de los sentimientos estéticos y al desarrollo de una actitud reflexiva con respecto al lenguaje y sentido de las imágenes."
   }
  },
  "criterios": [
   {
    "code": "1.1",
    "desc": "Reconocer la radicalidad y trascendencia de los problemas filosóficos mediante la formulación, reconocimiento y análisis de los mismos, a través del trabajo con textos y otros medios de expresión, tanto filosófica como literaria, histórica, científica, artística o de cualquier otro ámbito cultural."
   },
   {
    "code": "2.1",
    "desc": "Demostrar un conocimiento práctico de los procedimientos elementales de la investigación filosófica a través de tareas como la identificación de fuentes fiables, la búsqueda eficiente y segura de información, y la correcta organización, análisis, interpretación, evaluación, producción y comunicación de esta, tanto digitalmente como a través de medios más tradicionales."
   },
   {
    "code": "2.2",
    "desc": "Desarrollar una actitud indagadora, autónoma y activa en el ámbito de la reflexión filosófica, mediante el diseño, elaboración y comunicación pública de productos originales, tales como trabajos de investigación, disertaciones o comentarios de texto."
   },
   {
    "code": "3.1",
    "desc": "Producir y evaluar discursos argumentativos, orales y escritos, acerca de cuestiones y problemas filosóficos, demostrando un uso correcto de normas y pautas lógicas, retóricas y argumentativas."
   },
   {
    "code": "3.2",
    "desc": "Detectar y evitar modos dogmáticos, falaces y sesgados de sostener opiniones e hipótesis, y ejercitar las virtudes argumentativas, explicando la naturaleza de dichas falacias y sesgos."
   },
   {
    "code": "3.3",
    "desc": "Reconocer la importancia de la cooperación, el compromiso con la verdad, el respeto a la pluralidad y el rechazo de toda actitud discriminatoria o arbitraria, aplicando dichos principios a la práctica argumentativa y al diálogo con los demás."
   },
   {
    "code": "4.1",
    "desc": "Promover el contraste e intercambio de ideas y el ejercicio de una ciudadanía activa y democrática a través del ejercicio de la participación en actividades grupales y del diálogo racional, respetuoso, abierto, constructivo y comprometido con la verdad, acerca de cuestiones y problemas filosóficamente relevantes."
   },
   {
    "code": "5.1",
    "desc": "Generar una concepción compleja y no dogmática de los problemas filosóficos mediante el análisis crítico de tesis filosóficas distintas y opuestas en torno a los mismos."
   },
   {
    "code": "5.2",
    "desc": "Comprender y exponer distintas tesis y teorías filosóficas como momentos de un proceso dinámico y siempre abierto de reflexión y diálogo, a través del análisis comparativo de los argumentos, principios, metodologías y enfoques de dichas tesis y teorías."
   },
   {
    "code": "6.1",
    "desc": "Tomar consciencia de la riqueza e influencia del pensamiento filosófico identificando y analizando las principales ideas y teorías filosóficas en textos o documentos pertenecientes a cualquier ámbito cultural, así como en relación con experiencias, acciones o acontecimientos comunes y de actualidad."
   },
   {
    "code": "6.2",
    "desc": "Adquirir y demostrar un conocimiento profundo y significativo de las ideas y teorías filosóficas de algunos de los más importantes pensadores y pensadoras de la historia, mediante el uso y el análisis crítico de aquellas en el contexto de la práctica individual o colectiva de la indagación filosófica."
   },
   {
    "code": "7.1",
    "desc": "Afrontar cuestiones y problemas complejos, de carácter fundamental y de actualidad, de modo interdisciplinar, sistémico y transformador, utilizando conceptos, ideas y procedimientos provenientes de distintos campos del saber, y orientándolos y articulándolos críticamente desde una perspectiva filosófica."
   },
   {
    "code": "8.1",
    "desc": "Desarrollar el propio juicio y la autonomía moral mediante el análisis filosófico de problemas éticos y políticos fundamentales y de actualidad, considerando las distintas posiciones en liza y elaborando, argumentando, exponiendo y sometiendo al diálogo con los demás las propias tesis al respecto."
   },
   {
    "code": "9.1",
    "desc": "Generar un adecuado equilibrio entre el aspecto racional y emotivo en la consideración de los problemas filosóficos, especialmente los referidos al ámbito de la estética, a través de la reflexión expresa en torno al arte y a otras actividades o experiencias con valor estético y el análisis del papel de las imágenes y el lenguaje audiovisual en la cultura contemporánea."
   }
  ]
 },
 {
  "id": "ar-hf-bach-2",
  "nombre": "2º Bach · Historia de la Filosofía",
  "region": "Aragón",
  "cursos": [
   "2B"
  ],
  "comps": {
   "1": {
    "nombre": "Investigación histórico-filosófica",
    "desc": "Buscar, analizar, interpretar, producir y transmitir información relativa a hechos histórico-filosóficos, a partir del uso crítico y seguro de fuentes y el dominio de técnicas básicas de investigación, para generar conocimientos y producciones propias acerca de la historia de los problemas e ideas filosóficos."
   },
   "2": {
    "nombre": "Argumentación y diálogo",
    "desc": "Reconocer las normas y pautas de la argumentación y el diálogo filosóficos, mediante la identificación y análisis de las mismas en distintos soportes y a través de diversas actividades, para aplicarlas con rigor en la construcción y exposición de argumentos y en el ejercicio del diálogo con los demás."
   },
   "3": {
    "nombre": "Concepciones filosóficas",
    "desc": "Comprender y expresar diferentes concepciones filosóficas históricamente dadas, mediante el acercamiento a sus fuentes y el trabajo crítico sobre las mismas, para desarrollar el conocimiento de un acervo que constituye parte esencial del patrimonio cultural común."
   },
   "4": {
    "nombre": "Pluralidad del pensamiento",
    "desc": "Reconocer la naturaleza esencialmente plural y diversa de las concepciones filosóficas históricamente dadas, mediante su puesta en relación dialéctica, de confrontación y complementariedad, para generar una concepción compleja y dinámica de la historia del pensamiento, y promover una actitud tolerante y comprometida con la resolución racional y dialogada de los conflictos."
   },
   "5": {
    "nombre": "Problemas en la historia",
    "desc": "Reconocer el modo en que se han planteado sucesivamente, a través de distintas épocas y concepciones filosóficas, los mismos problemas filosóficos, mediante el análisis e interpretación de textos y otros modos de"
   },
   "6": {
    "nombre": "Filosofía y cultura",
    "desc": "Reconocer las formas diversas en que los interrogantes filosóficos y sus intentos de respuesta se han presentado históricamente en otros ámbitos de la cultura, mediante el análisis interpretativo de textos y otras manifestaciones pertenecientes a esos ámbitos, para promover una concepción sistemática, relacional y compleja de la historia de la cultura occidental y del papel de las ideas filosóficas en ella."
   },
   "7": {
    "nombre": "Problemas actuales",
    "desc": "Analizar problemas fundamentales y de actualidad mediante la exposición histórica y crítica de distintas posiciones filosóficas relevantes para su comprensión y discusión, cara a desarrollar la autonomía de juicio y promover actitudes y acciones cívica y éticamente consecuentes."
   }
  },
  "criterios": [
   {
    "code": "1.1",
    "desc": "Generar un conocimiento riguroso de fuentes y documentos filosóficamente relevantes, aplicando técnicas de búsqueda, organización, análisis, comparación e interpretación de los mismos, y relacionándolos correctamente con contextos históricos, problemas, tesis, autores y autoras, así como con elementos pertenecientes a otros ámbitos culturales."
   },
   {
    "code": "1.2",
    "desc": "Construir juicios propios acerca de problemas histórico-filosóficos, a través de la elaboración y presentación de documentos y trabajos de investigación sobre los mismos con precisión y aplicando los protocolos al uso, tanto de forma individual como grupal y cooperativa."
   },
   {
    "code": "2.1",
    "desc": "Emplear argumentos de modo riguroso, reconociendo y aplicando normas, técnicas y pautas lógicas, retóricas y argumentativas, y evitando modos dogmáticos, falaces y sesgados de sostener opiniones e hipótesis."
   },
   {
    "code": "2.2",
    "desc": "Sostener el hábito del diálogo argumentativo, empático, abierto y constructivamente comprometido con la búsqueda del conocimiento, a través de la participación activa, respetuosa y colaborativa en cuantas actividades se propongan."
   },
   {
    "code": "3.1",
    "desc": "Adquirir y expresar un conocimiento significativo de las más importantes propuestas filosóficas que se han sucedido a lo largo de la historia, a través de la indagación sobre ellas y la identificación de las cuestiones a las que responden."
   },
   {
    "code": "3.2",
    "desc": "Identificar, comprender y debatir sobre los principales problemas, ideas, tesis y controversias filosóficas de la historia del pensamiento, a través del análisis y comentario crítico de textos y documentos filosóficos o relevantes para la filosofía."
   },
   {
    "code": "4.1",
    "desc": "Generar una concepción plural, dialéctica, abierta y crítica de la historia del pensamiento, a través de la comprensión y expresión de las relaciones de oposición y complementariedad entre tesis, escuelas, filósofos y filósofas de una misma época o tradición o de distintas épocas y tradiciones, en la forma de actividades de análisis, comparación y síntesis."
   },
   {
    "code": "5.1",
    "desc": "Afrontar los grandes problemas filosóficos en su dimensión temporal y espacial, comprendiendo su doble aspecto histórico y universal, a través del análisis y exposición crítica de las condiciones culturales que han permitido la aparición y evolución de aquellos en distintos momentos de la historia."
   },
   {
    "code": "5.2",
    "desc": "Comprender la dimensión temporal y universal de los problemas filosóficos más importantes, comparando mediante esquemas u otros documentos o actividades el tratamiento filosófico que se hace de ellos en distintas épocas, escuelas, tradiciones, autores y autoras."
   },
   {
    "code": "6.1",
    "desc": "Adquirir una concepción sistémica y relacional de la historia de la cultura occidental, y del papel de las ideas filosóficas en ella, mediante el análisis y el comentario comparativo de textos o documentos literarios, historiográficos, periodísticos, científicos o religiosos, así como de cualquier otra manifestación cultural, en los que se expresen problemas y concepciones filosóficamente relevantes."
   },
   {
    "code": "7.1",
    "desc": "Desarrollar la autonomía de juicio y promover planteamientos, actitudes y acciones ética y cívicamente consecuentes con respecto a problemas fundamentales de la actualidad, a partir de la comprensión de ideas, teorías y controversias histórico-filosóficas que puedan contribuir a clarificar tales problemas y de la elaboración de propuestas de carácter crítico y personal con respecto a los mismos."
   }
  ]
 },
 {
  "id": "ar-ps-bach-2",
  "nombre": "2º Bach · Psicología",
  "region": "Aragón",
  "cursos": [
   "2B"
  ],
  "comps": {
   "1": {
    "nombre": "La Psicología como ciencia",
    "desc": "Entender la Psicología como ciencia con entidad propia para favorecer el conocimiento del ser humano y analizar las bases neurofisiológicas del comportamiento."
   },
   "2": {
    "nombre": "Escuelas y aplicaciones",
    "desc": "Conocer las aplicaciones prácticas de la Psicología en los campos profesionales y las múltiples escuelas para analizar las semejanzas y diferencias entre las tradicionales y las actuales e identificarlas en los diferentes ámbitos de intervención profesional."
   },
   "3": {
    "nombre": "Procesos psicológicos",
    "desc": "Comprender e interrelacionar los procesos psicológicos de la percepción, la atención, la memoria y las funciones ejecutivas como base de la expresión de la conducta humana para que el alumnado tome conciencia de sí mismo y de su entorno, así como para que planifique, resuelva problemas y tome decisiones."
   },
   "4": {
    "nombre": "Inteligencia, lenguaje y creatividad",
    "desc": "Analizar la evolución del concepto de inteligencia y su vinculación inherente al contexto cambiante en el que el alumnado se desarrolla, apoyándose en la creatividad como herramienta para poner en valor las diferentes aptitudes del ser humano en la resolución de problemas."
   },
   "5": {
    "nombre": "Emoción, motivación y aprendizaje",
    "desc": "Analizar y evaluar los procesos físicos y psicológicos implicados en la emoción, la motivación y el aprendizaje, analizando sus implicaciones en la conducta, en la gestión emocional y en el proceso de aprendizaje personal para lograr mayor control sobre las acciones y sus consecuencias en el ámbito personal, social y académico."
   },
   "6": {
    "nombre": "Autocuidado y salud mental",
    "desc": "Identificar los diferentes procesos cognitivos, neuropsicológicos, corporales y emocionales que tienen lugar en el ser humano para poder cuidarse y anticiparse a las dificultades poniendo en marcha recursos propios o del entorno cuando éstas aparecen."
   },
   "7": {
    "nombre": "Psicología social",
    "desc": "Comprender la influencia de los fenómenos sociales en el comportamiento humano y analizar el impacto de las redes sociales y de las distintas situaciones de vulnerabilidad existentes en la sociedad para generar actitudes y prevenir conductas de riesgo, facilitando la adopción de respuestas proactivas y prosociales."
   }
  },
  "criterios": [
   {
    "code": "1.1",
    "desc": "Reconocer las bases científicas de la Psicología y el marco teórico en el que se sustenta, así como su relación con otras disciplinas."
   },
   {
    "code": "1.2",
    "desc": "Conocer las bases fisiológicas y los procesos biológicos implicados en el funcionamiento neurológico y cerebral que regulan el pensamiento, el procesamiento de la información y la conducta humana."
   },
   {
    "code": "1.3",
    "desc": "Identificar las aportaciones de la neurociencia a la Psicología y el modo en que ayuda a la comprensión del ser humano."
   },
   {
    "code": "2.1",
    "desc": "Identificar y diferenciar las distintas corrientes y escuelas teóricas ubicándolas en una dimensión espacial y temporal concreta."
   },
   {
    "code": "2.2",
    "desc": "Reflexionar sobre los diferentes ámbitos y/o campos de actuación y/o de intervención de la Psicología como disciplina potenciadora del bienestar y el rendimiento personal."
   },
   {
    "code": "3.1",
    "desc": "Relacionar los diferentes procesos psicológicos mediante el conocimiento de algunas teorías explicativas de su naturaleza y desarrollo, distinguiendo así mismo los factores que influyen en ellos."
   },
   {
    "code": "3.2",
    "desc": "Comprender los procesos psicológicos como base fundamental del aprendizaje, del pensamiento y de la inteligencia, así como su relación con el desarrollo personal y académico."
   },
   {
    "code": "3.3",
    "desc": "Reflexionar sobre el desarrollo de las funciones ejecutivas en la adolescencia y su vinculación con la planificación, con la toma de decisiones y con el modo de interrelación con los demás."
   },
   {
    "code": "4.1",
    "desc": "Conocer la evolución del concepto de inteligencia hasta los planteamientos actuales y relacionarlo con la capacidad de adaptación al contexto cambiante."
   },
   {
    "code": "4.2",
    "desc": "Entender el desarrollo del lenguaje, su relación con la expresión del pensamiento y su vinculación con la capacidad de formar y desarrollar ideas y representaciones acerca de uno mismo, los demás y el entorno."
   },
   {
    "code": "4.3",
    "desc": "Aplicar la creatividad como herramienta en los planteamientos de resolución de problemas y de toma de decisiones para conseguir soluciones diversas y adaptadas."
   },
   {
    "code": "5.1",
    "desc": "Identificar los procesos físicos y psicológicos que intervienen en la emoción, explicando las diferentes teorías y su implicación en la conducta humana."
   },
   {
    "code": "5.2",
    "desc": "Comprender cómo la motivación nos ayuda a esforzarnos y a lograr mantener unas conductas destinadas a lograr un objetivo."
   },
   {
    "code": "5.3",
    "desc": "Profundizar en las diferentes estrategias de aprendizaje y comprender la influencia de la motivación en el logro de cualquier aprendizaje."
   },
   {
    "code": "5.4",
    "desc": "Desarrollar capacidades para potenciar la tolerancia a la frustración y al estrés que les permita dar respuestas ajustadas a las demandas del entorno."
   },
   {
    "code": "6.1",
    "desc": "Identificar diferentes actividades orientadas al desarrollo personal y el autocuidado, seleccionando aquéllas que mejor respondan a las necesidades, capacidades y características individuales en ese momento concreto."
   },
   {
    "code": "6.2",
    "desc": "Comprender rasgos básicos de su carácter, temperamento y patrón emocional, diseñando estrategias para mejorar aspectos que el alumnado entiende que pueden ser limitantes para un desarrollo individual pleno."
   },
   {
    "code": "6.3",
    "desc": "Identificar aspectos de sus hábitos saludables que deben mantenerse en el tiempo e identificar aquellos que no lo son, buscando alternativas que les ayuden a dar una respuesta más ajustada a sus necesidades."
   },
   {
    "code": "6.4",
    "desc": "Conocer algunos trastornos y enfermedades mentales y diferenciarlos de reacciones ajustadas a los acontecimientos del entorno e identificar herramientas para responder de forma temprana a la aparición de síntomas y superar dificultades."
   },
   {
    "code": "7.1",
    "desc": "Identificar la dimensión social del ser humano y valorar el proceso de socialización como la interiorización de las normas y valores y su influencia en la personalidad, en su vida afectiva, en las relaciones interpersonales y, en definitiva, en su conducta."
   },
   {
    "code": "7.2",
    "desc": "Reconocer los procesos psicológicos de las masas, su naturaleza, características y pautas de comportamiento, con el fin de aplicar e integrar habilidades cooperativas y prosociales a las situaciones de vulnerabilidad de determinados grupos sociales."
   },
   {
    "code": "7.3",
    "desc": "Explorar el impacto de las redes sociales virtuales en la sociedad, y en especial en la población adolescente, analizando las oportunidades que brindan y las amenazas, adoptando una actitud preventiva para la disminución del riesgo de un uso inadecuado."
   },
   {
    "code": "7.4",
    "desc": "Reflexionar sobre el grado de correlación entre las problemáticas que atraviesa la Comunidad de la que forman parte y los recursos existentes que tienen a su alcance."
   }
  ]
 },
 {
  "id": "ar-evce-eso-3",
  "nombre": "3º ESO · Valores Cívicos y Éticos",
  "region": "Aragón",
  "cursos": [
   "3"
  ],
  "comps": {
   "1": {
    "nombre": "Autoconocimiento y autonomía moral",
    "desc": "Inquirir e investigar cuanto se refiere a la identidad humana y a cuestiones éticas relativas al propio proyecto vital, analizando críticamente información fiable y generando una actitud reflexiva al respecto, para promover el autoconocimiento y la elaboración de planteamientos y juicios morales de manera autónoma y razonada."
   },
   "2": {
    "nombre": "Convivencia y ciudadanía",
    "desc": "Actuar e interactuar de acuerdo con normas y valores cívicos y éticos, a partir del reconocimiento fundado de su importancia para regular la vida comunitaria y su aplicación efectiva y justificada en distintos contextos, para promover una convivencia pacífica, respetuosa, democrática y comprometida con el bien común."
   },
   "3": {
    "nombre": "Sostenibilidad",
    "desc": "Entender la naturaleza interconectada e inter y ecodependiente de las actividades humanas, mediante la identificación y análisis de problemas ecosociales de relevancia, para promover hábitos y actitudes éticamente comprometidos con el logro de formas de vida sostenibles."
   },
   "4": {
    "nombre": "Emociones y empatía",
    "desc": "Mostrar una adecuada estima de sí mismo y del entorno, reconociendo y valorando las emociones y los sentimientos propios y ajenos, para el logro de una actitud empática y cuidadosa con respecto a los demás y a la naturaleza."
   }
  },
  "criterios": [
   {
    "code": "1.1",
    "desc": "Construir y expresar un concepto ajustado de sí mismo reconociendo las múltiples dimensiones de su naturaleza y personalidad, así como de la dimensión cívica y moral de la misma, a partir de la investigación y el diálogo en torno a diversas concepciones sobre la naturaleza humana."
   },
   {
    "code": "1.2",
    "desc": "Identificar, gestionar y comunicar ideas, emociones, afectos y deseos con comprensión y empatía hacia las demás personas, demostrando autoestima y compartiendo un concepto adecuado de lo que deben ser las relaciones con otras personas, incluyendo el ámbito afectivo-sexual."
   },
   {
    "code": "1.3",
    "desc": "Desarrollar y demostrar autonomía moral a través de la práctica de la deliberación racional, el uso de conceptos éticos, y el diálogo respetuoso con los demás en torno a distintos valores y modos de vida, así como a problemas relacionados con el ejercicio de los derechos individuales, el uso responsable y seguro de las redes, las conductas adictivas y el acoso escolar."
   },
   {
    "code": "2.1",
    "desc": "Promover y demostrar una convivencia pacífica, respetuosa, democrática y comprometida con el bien común, a partir de la investigación sobre la naturaleza social y política del ser humano y el uso y comprensión crítica de los conceptos de ley, poder, soberanía, justicia, Estado, democracia, memoria democrática, dignidad y derechos humanos."
   },
   {
    "code": "2.2",
    "desc": "Fomentar el ejercicio de la ciudadanía activa y democrática a través del conocimiento del movimiento asociativo y la participación respetuosa, dialogante y constructiva en actividades de grupo que impliquen tomar decisiones colectivas, planificar acciones coordinadas y resolver problemas aplicando procedimientos y principios cívicos, éticos y democráticos explícitos."
   },
   {
    "code": "2.3",
    "desc": "Contribuir a generar un compromiso activo con el bien común a través del análisis y la toma razonada y dialogante de posición en torno a cuestiones éticas de actualidad como la lucha contra la desigualdad y la pobreza, el derecho al trabajo, la salud, la educación y la justicia, así como sobre los fines y límites éticos de la investigación científica."
   },
   {
    "code": "2.4",
    "desc": "Tomar consciencia de la lucha por una efectiva igualdad de género, y del problema de la violencia y explotación sobre las mujeres, a través del análisis de las diversas olas y corrientes del feminismo y de las medidas de prevención de la desigualdad, la violencia y la discriminación por razón de género y orientación sexual, mostrando igualmente conocimiento de los derechos LGTBIQ+ y reconociendo la necesidad de respetarlos."
   },
   {
    "code": "2.5",
    "desc": "Contribuir activamente al bienestar social adoptando una posición propia, explícita, informada y éticamente fundamentada sobre el valor y pertinencia de los derechos humanos, el respeto por la diversidad etnocultural, la consideración de los bienes públicos globales y la percepción del valor social de los impuestos."
   },
   {
    "code": "2.6",
    "desc": "Contribuir a la consecución de un mundo más justo y pacífico a través del análisis y reconocimiento de la historia democrática de nuestro país y de las funciones del Estado de derecho y sus instituciones, los organismos internacionales, las asociaciones civiles y los cuerpos y fuerzas de seguridad del Estado, en su empeño por lograr la paz y la seguridad integral, atender a las víctimas de la violencia y promover la solidaridad y cooperación entre las personas y los pueblos."
   },
   {
    "code": "3.1",
    "desc": "Describir las relaciones históricas de interconexión, interdependencia y ecodependencia entre nuestras vidas y el entorno a partir del análisis de las causas y consecuencias de los más graves problemas ecosociales que nos afectan."
   },
   {
    "code": "3.2",
    "desc": "Valorar distintos planteamientos científicos, políticos y éticos con los que afrontar la emergencia climática y la crisis medioambiental a través de la exposición y el debate argumental en torno a los mismos."
   },
   {
    "code": "3.3",
    "desc": "Promover estilos de vida éticamente comprometidos con el logro de un desarrollo sostenible, contribuyendo por sí mismo y en su entorno a la prevención de los residuos, la gestión sostenible de los recursos, la movilidad segura, sostenible y saludable, el comercio justo, el consumo responsable, el cuidado del patrimonio natural, el respeto por la diversidad etnocultural, y el cuidado y protección de los animales."
   },
   {
    "code": "4.1",
    "desc": "Desarrollar una actitud de gestión equilibrada de las emociones, de estima y cuidado de sí mismo y de los otros, identificando, analizando y expresando de manera asertiva las propias emociones y sentimientos, y reconociendo y valorando los de los demás en distintos contextos y en torno a actividades creativas y de reflexión individual o dialogada sobre cuestiones éticas y cívicas."
   }
  ]
 }
];
