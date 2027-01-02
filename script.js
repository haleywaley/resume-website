// Language pop-up, translations, and the photo wink.
// English lives in the HTML itself. Spanish and Italian are below,
// matched to each element by its data-i18n name.

const translations = {
  es: {
    "title.home": "Haley Johnson | Sistemas de Información y Analítica",
    "title.resume": "Haley Johnson | Currículum",
    "nav.profile": "Perfil",
    "nav.skills": "Habilidades",
    "nav.experience": "Experiencia",
    "nav.contact": "Contacto",
    "nav.resume": "Currículum",
    "nav.project": "Proyectos",
    "nav.certs": "Certificaciones",
    "title.certs": "Haley Johnson | Certificaciones",
    "certs.title": "Certificaciones",
    "certs.intro": "Credenciales que he obtenido, qué cubre cada una y las habilidades que las respaldan.",
    "certs.verify": "Ver credencial en Credly →",
    "certs.skills": "Habilidades",
    "certs.aws.h": "AWS Certified Cloud Practitioner",
    "certs.aws.m": "Amazon Web Services",
    "certs.aws.desc": "Quienes obtienen esta credencial tienen una comprensión básica de los servicios de TI y sus usos en la nube de AWS. Demostraron fluidez en la nube y conocimientos fundamentales de AWS, y saben identificar los servicios esenciales de AWS para poner en marcha proyectos basados en AWS.",
    "certs.scrum.h": "SAFe® Scrum Master",
    "certs.scrum.m": "SAFe by Scaled Agile, Inc.",
    "certs.scrum.desc": "Un Certified AI-Empowered SAFe® Scrum Master es un profesional de Scrum responsable de integrar las prácticas de Scrum en una organización SAFe. Entre las áreas clave de competencia están el uso de Scrum y Kanban para facilitar los eventos del equipo, apoyar la ejecución del programa y guiar a los equipos ágiles.",
    "certs.pending": "<span class=\"cert-pending-star\" aria-hidden=\"true\">✦</span> <span><b>CompTIA Security+</b>: en curso, con meta para finales de 2026.</span>",

    "home.hi": "Hola, soy Haley.",
    "home.cta": "Contáctame",
    "home.p1": "Soy graduada en Sistemas de Información y Analítica de LSU (diciembre de 2026). Estoy en mi mejor momento en el lado técnico de los negocios, sobre todo en ingeniería de datos, automatización con IA, ciberseguridad y diseño de aplicaciones.",
    "home.p2": "De abril de 2024 a diciembre de 2026 fui Analista de Operaciones de TI en LSU, donde mantuve los sistemas y las redes en funcionamiento, actualicé computadoras en distintos departamentos y ayudé a la gente a resolver problemas técnicos rápido. Desde junio de 2025 también fui practicante de Analítica/Marketing en Ford Gum. Allí construí un dashboard de Power BI que sigue a la competencia en Amazon cada semana, un flujo de trabajo con IA que busca pedidos y redacta respuestas a correos de clientes, y plantillas de correo personalizadas en HTML y CSS, y dirigí una sesión de concienciación sobre ciberseguridad para toda la empresa. En el verano de 2024 hice prácticas en Wet Sounds, donde usé SEO, IA y pruebas A/B en una campaña de interacción con clientes que aumentó la tasa de apertura de correos en un 20%.",
    "home.p3": "Lo que más disfruto es la variedad en mi trabajo, ver una idea cobrar vida y ser creativa con soluciones poco convencionales. Busco una empresa que valore los retos, el aprendizaje continuo y la creatividad: un lugar donde pueda seguir encontrando las partes desordenadas de un proceso y construir algo mejor.",
    "home.p4": "Echa un vistazo a mi <a href=\"resume.html\">currículum</a> y al <a href=\"project.html\">proyecto</a> del que estoy más orgullosa. ¡Me encantaría conectar!",
    "home.skills": "Habilidades",
    "home.experience": "Experiencia",
    "home.details": "Consulta los detalles en mi <a href=\"resume.html\">página de currículum</a>.",
    "home.contact": "Contacto",
    "home.based": "Con base en Houston, TX y Baton Rouge, LA",

    "skill.lang": "<strong>Lenguajes:</strong> Python (básico), SQL, HTML, CSS",
    "skill.tools": "<strong>Herramientas:</strong> n8n, Tableau, GitHub, MySQL, Google Analytics",
    "skill.systems": "<strong>Sistemas:</strong> Windows, Linux, macOS, Azure Cloud, seguridad de redes",
    "skill.certs": "<strong>Certificaciones:</strong> AWS Cloud Practitioner, SAFe Scrum Master, Network+ (pendiente)",
    "exp.ford": "<strong>Pasante de Analítica/Marketing</strong>, Ford Gum (2025 – 2026)",
    "exp.lsu": "<strong>Analista de Operaciones de TI</strong>, Louisiana State University (2024 – 2026)",
    "exp.wet": "<strong>Pasante de Marketing Digital/Tecnología</strong>, Wet Sounds (verano de 2024)",

    "res.title": "Currículum",
    "res.education": "Educación",
    "res.degree": "Licenciatura (B.S.) en Sistemas de Información y Analítica, diciembre de 2026",
    "res.certs": "<strong>Certificaciones:</strong> AWS Cloud Practitioner, SAFe Scrum Master, Security+ (pendiente)",
    "res.orgs": "<strong>Organizaciones:</strong> Association of IT Professionals (AITP), Security Society, LSU Mentor Program",
    "res.experience": "Experiencia",
    "res.ford.h": "Pasante de Analítica/Marketing, Ford Gum",
    "res.ford.d": "Junio de 2025 – diciembre de 2026, remoto",
    "res.ford.1": "Programé plantillas de correo personalizadas en HTML y CSS que mejoraron la experiencia del usuario y ayudaron a impulsar el tráfico web y las ventas",
    "res.ford.2": "Construí un dashboard de 3 páginas en Power BI que monitorea a la competencia en Amazon semanalmente (ranking, precio, ofertas, stock, reseñas) con un modelo de esquema en estrella y medidas DAX",
    "res.ford.3": "Construí un flujo de trabajo con IA que analiza correos de clientes, busca pedidos y redacta respuestas con la API de Claude, probado de principio a fin con datos de pedidos de ejemplo",
    "res.ford.4": "Desarrollé y presenté a toda la empresa una sesión de concientización sobre BEC (compromiso de correo empresarial) sobre las vías de robo de credenciales, el descifrado de hashes y los flujos de verificación seguros",
    "res.lsu.h": "Analista de Operaciones de TI, Louisiana State University",
    "res.lsu.d": "Abril de 2024 – diciembre de 2026, Baton Rouge, LA",
    "res.lsu.1": "Configuré y actualicé directivas de grupo de Windows, ajustes de sistema en Linux y perfiles de configuración de macOS para optimizar la seguridad y el rendimiento",
    "res.lsu.2": "Diagnostiqué y resolví problemas de conectividad de red, asegurando una configuración TCP/IP y un funcionamiento HTTP/S óptimos en los sistemas de cada departamento",
    "res.lsu.3": "Lideré la renovación de hardware, reemplazando y configurando más de 100 computadoras en varios departamentos",
    "res.lsu.4": "Guié a los usuarios en la resolución de problemas técnicos, con un 98% de satisfacción",
    "res.wet.h": "Pasante de Marketing Digital/Tecnología, Wet Sounds",
    "res.wet.d": "Mayo de 2024 – agosto de 2024, Rosenberg, TX",
    "res.wet.1": "Diseñé, implementé y gestioné 3 proyectos simultáneos en Asana, con el 100% entregado a tiempo",
    "res.wet.2": "Usé SEO, IA y pruebas A/B para desarrollar y ejecutar una campaña de interacción con clientes que aumentó la tasa de apertura de correos en un 20%",
    "res.wet.3": "Analicé datos del sitio web y métricas de interacción de los usuarios, generando conclusiones que mejoraron la tasa de conversión en un 15%",
    "res.wet.4": "Demostré comunicación y liderazgo al presentar nuevas estrategias en reuniones semanales, lo que llevó a 2 mejoras de procesos en toda la empresa",
    "res.skills": "Habilidades",
    "res.course.h": "Cursos relevantes:",
    "res.course.1": "<strong>Seguridad de Redes y Riesgo Cibernético</strong> (Kali, Nmap, Metasploit)",
    "res.course.2": "<strong>Gestión de Datos</strong> (MySQL, estructuras de datos)",
    "res.course.3": "<strong>Diseño de Sistemas</strong> (Python, VS Code)",
    "res.course.4": "<strong>Arquitectura Empresarial</strong> (AWS)",
    "res.tools": "<strong>Software:</strong> Power BI, Power Query, DAX, Claude, n8n, AWS, GitHub, MySQL, Excel, VS Code",
    "res.tech": "<strong>Conocimientos técnicos:</strong> diseño de bases de datos, integración de APIs, seguridad de redes, modelado de datos, automatización de flujos de trabajo, ingeniería de prompts, nube (AWS)",
    "title.project": "Haley Johnson | Automatización de correo con IA",
    "proj.demo.h": "Pruébalo tú",
    "proj.demo.p": "Tú eres el flujo. Arrastra la flecha desde el correo hasta el nodo al que debería ir. (Una demo simplificada con datos de ejemplo. También puedes tocar un nodo.)",
    "proj.title": "Automatización de correo con IA",
    "proj.intro": "Un flujo de trabajo en n8n que lee correos de clientes, busca los detalles de sus pedidos y redacta respuestas con IA. Lo construí durante mi pasantía en Ford Gum para mostrar que las respuestas a clientes se podían automatizar, con datos ficticios de una tienda de dulces inventada llamada Sparkle Sweets.",
    "proj.problem.h": "El problema",
    "proj.problem": "Parte de mi pasantía de marketing consistía en revisar una bandeja de entrada compartida y responder a mano las mismas preguntas de los clientes, el tipo de trabajo repetitivo de una recepción. El trabajo en sí no me entusiasmaba, pero el problema detrás sí. Así que en lugar de solo hacer la tarea, la convertí en algo que quería construir: un asistente automatizado que lee cada mensaje, entiende lo que necesita el cliente y le responde.",
    "proj.video.h": "Míralo en acción",
    "proj.video.p": "Esta es una grabación real de mi flujo de trabajo funcionando en n8n, seguida de una captura de la respuesta que envió. El pedido es ficticio.",
    "proj.look.h": "Un vistazo al proyecto",
    "proj.look": "Cada recuadro es un nodo: un disparador, una decisión, una llamada a una API o una acción. El recorrido de arriba sigue el camino exacto de un correo: entra por Outlook, se revisa y se consulta contra nuestro sistema de pedidos, Claude redacta la respuesta y luego se envía o se pasa a una persona. Los íconos de advertencia marcan los nodos que todavía necesitan credenciales o configuración mientras lo construyo.",
    "tour.overview": "⤢ Vista general",
    "tour.prev": "‹ Anterior",
    "tour.next": "Siguiente ›",
    "tour.hint": "👆 Avanza por el flujo con Anterior / Siguiente.",
    "tour.warn": "✅ El camino verde es una prueba real: un correo de prueba que recorre todo el flujo. Los pedidos son datos de ejemplo ficticios.",
    "tour.start": "▶ Iniciar recorrido",
    "proj.how.h": "Cómo funciona",
    "proj.how.1": "<strong>Disparador:</strong> Un disparador de correo (IMAP) inicia el flujo cada vez que llega un correo nuevo y lo pone en un formato uniforme.",
    "proj.how.2": "<strong>Clasificación:</strong> La lógica condicional revisa si el correo trata sobre un pedido o es una pregunta general.",
    "proj.how.3": "<strong>Búsqueda:</strong> Para preguntas sobre pedidos, el flujo extrae el número y encuentra el pedido en los datos de ejemplo. Si no hay número de pedido, le escribe al cliente para pedírselo.",
    "proj.how.4": "<strong>Coincidencia:</strong> Las preguntas generales se comparan con una guía de respuestas que escribí, un documento con preguntas comunes y respuestas aprobadas.",
    "proj.how.5": "<strong>Redacción:</strong> Claude, el modelo de IA de Anthropic, escribe una respuesta personalizada con los detalles del pedido o la respuesta correspondiente.",
    "proj.how.6": "<strong>Verificación:</strong> Un control de confianza envía directamente al cliente las respuestas con 95% o más. Si la confianza es menor, se avisa al equipo para una revisión manual.",
    "proj.impact.h": "Para qué está diseñado",
    "proj.impact.1": "Responder preguntas rutinarias sin que nadie tenga que vigilar la bandeja de entrada",
    "proj.impact.2": "Consultar el estado de un pedido en segundos en lugar de buscarlo a mano",
    "proj.impact.3": "Mantener respuestas consistentes, porque todas salen de la misma guía aprobada",
    "proj.impact.4": "Mantener a una persona en el proceso: las respuestas de baja confianza van al equipo y no al cliente",
    "proj.role.h": "Mi rol",
    "proj.role": "Nadie me pidió automatizar la bandeja de entrada. Diseñé el flujo, construí cada nodo en n8n, escribí la guía de respuestas que usa la IA, configuré la búsqueda de pedidos con datos ficticios y probé un correo de principio a fin.",
    "proj.tools.h": "Herramientas y habilidades",
    "proj.tools": "n8n, correo IMAP, API de Claude (Anthropic), JSON, lógica condicional, diseño de prompts, diseño de flujos de trabajo",
    "res.projects": "Proyectos",
    "res.p1.h": "Automatización de correo con IA",
    "res.p1.1": "Diseñé un control de confianza del 95% que envía automáticamente las respuestas sólidas y marca el resto para que una persona las revise (en curso)",
    "res.p1.2": "Diseñando un agente en Python con el SDK de Claude que devuelve JSON estructurado con una puntuación de confianza, con pruebas en pytest y un conjunto de evaluación de 20 correos planeado para verificar la precisión del enrutamiento",
    "res.p1.link": "Mira cómo funciona en mi <a href=\"project.html\">página de proyecto</a>.",
    "res.p2.h": "Dashboard de productos competitivos",
    "res.p2.t": "<span>Power BI</span><span>DAX</span><span>Power Query</span><span>Esquema en estrella</span><span>Excel</span>",
    "res.p2.1": "Construí un dashboard de 3 páginas en Power BI que monitorea 39 productos de Amazon en 5 enfrentamientos de competidores para ver el movimiento semanal en ranking, precio, ofertas, stock y reseñas",
    "res.p2.2": "Lo modelé como un esquema en estrella en Power Query y escribí medidas DAX para señalar dónde los productos ganan o pierden semana a semana",
    "res.p3.h": "Presentación de concientización en ciberseguridad",
    "res.p3.t": "<span>John the Ripper</span><span>Simulación de phishing</span>",
    "res.p3.1": "Diseñé y presenté a toda la empresa una demostración en vivo de robo de credenciales, con una herramienta de simulación de phishing de código abierto que mostraba una página de inicio de sesión de Microsoft clonada y capturaba credenciales de prueba en una hoja de Excel que configuré",
    "res.p3.2": "Descifré hashes de contraseñas MD5 con John the Ripper y una lista de palabras personalizada generada con IA, y presenté la metodología de interceptación de MFA y los conceptos de proxy de phishing en tiempo real a un público no técnico",
    "res.p4.h": "RecipME",
    "res.p4.t": "<span>Claude</span><span>Cloudflare Workers AI</span><span>D1</span><span>JavaScript</span><span>1.º lugar</span>",
    "res.p4.1": "Añadí las funciones clave de una app de recetas con IA creada en equipo dirigiendo a Claude: un escáner de tarjetas con IA (visión de Cloudflare Workers AI), un ajustador de porciones, un modo de cocina y un inicio de sesión con solo el nombre",
    "res.p4.2": "Diseñé cada función, la probé en móvil y la publiqué en GitHub; ganó el 1.º lugar en el Demo Day del Capstone ISDS 4125 de LSU",
    "title.projects": "Haley Johnson | Proyectos",
    "projs.title": "Proyectos",
    "projs.ai": "Automatización con IA",
    "projs.ai.p": "Un flujo de trabajo en n8n que lee los correos de clientes, busca pedidos y redacta respuestas con Claude.",
    "projs.view": "Ver proyecto →",
    "projs.de": "Ingeniería de datos",
    "projs.cy": "Ciberseguridad",
    "projs.soon": "Próximamente",
    "title.cyber": "Haley Johnson | Concientización en ciberseguridad",
    "cy.title": "El manual de un hacker",
    "cy.intro": "“El manual de un hacker: cómo una contraseña robada se convierte en una brecha”, una sesión de concientización que creé y presenté a toda la empresa durante mi pasantía en Ford Gum.",
    "cy.problem.h": "El problema",
    "cy.problem": "La mayoría de las brechas no empiezan con un hackeo sofisticado, sino con una persona que hace clic en un correo convincente. Nuestro equipo usaba a diario herramientas compartidas como el correo, sistemas de pago y Google Analytics, y la mayoría no tenía perfil técnico, así que consejos como “usa contraseñas seguras” se ignoraban fácilmente. Quise mostrar, no solo explicar, cómo una sola contraseña robada puede convertirse en una brecha en toda la empresa.",
    "cy.look.h": "Un vistazo a la presentación",
    "cy.look": "Para mantener la atención de un público no técnico, conté la historia a través de un atacante ficticio llamado “Shadow” y recorrí su ataque en tres fases, para cerrar con pasos sencillos que todos podían aplicar ese mismo día.",
    "cy.how.h": "Cómo se desarrolla la historia",
    "cy.how.1": "<strong>Fase 1 – El correo:</strong> Shadow envía una falsa alerta de “inicio de sesión inusual” que parece de Microsoft. Un empleado se asusta, escribe su contraseña en una página imitación y nunca se da cuenta del robo (robo de credenciales).",
    "cy.how.2": "<strong>Fase 2 – Descifrado:</strong> Con una sola cuenta, Shadow encuentra hashes de contraseñas almacenados. Como la gente elige contraseñas parecidas, adivinar y comparar convierte cadenas ilegibles en contraseñas reales en segundos (descifrado de hashes).",
    "cy.how.3": "<strong>Fase 3 – El impacto duradero:</strong> Shadow reúne correos de empleados de fuentes públicas y prueba poco a poco las contraseñas descifradas en todos los sistemas, sin activar los bloqueos (password spraying).",
    "cy.how.4": "<strong>Cómo nos protegemos:</strong> La sesión terminó con defensas claras para cada fase.",
    "cy.taught.h": "Lo que se llevaron mis compañeros",
    "cy.taught.1": "Revisar el dominio del remitente y pasar el cursor sobre los enlaces antes de hacer clic para ver a dónde llevan realmente",
    "cy.taught.2": "Usar contraseñas largas y aleatorias, porque la longitud vale más que la complejidad, y evitar el nombre de la empresa, el propio nombre o el año actual",
    "cy.taught.3": "Usar un gestor de contraseñas y una contraseña distinta para cada plataforma, para que una brecha no lo abra todo",
    "cy.taught.4": "Nunca aprobar una solicitud inesperada de autenticación multifactor (MFA)",
    "cy.role.h": "Mi rol",
    "cy.role": "Investigué los métodos de ataque, escribí la historia, diseñé las diapositivas y la presenté a toda la empresa. Para que el riesgo se sintiera real, hice una demostración en vivo, controlada y autorizada, de cómo una página de inicio de sesión falsa puede capturar una contraseña, y mostré cómo se descifran contraseñas débiles con John the Ripper y una lista de palabras personalizada, convirtiendo cada paso en una defensa práctica.",
    "cy.tools.h": "Herramientas y habilidades",
    "cy.tools": "microsoftlogin-phishing · John the Ripper · Excel · simulación de phishing · capacitación en concienciación",
    "projs.cy.p": "Una contraseña robada, de un correo falso a una brecha total, con una demo interactiva del ataque.",
    "cy.try.h": "Pruébalo: ¿qué tan rápido se descifra?",
    "cy.try.p": "Elige una contraseña y ejecuta un intento de descifrado simulado. (Solo concienciación: nada se cifra ni se descifra de verdad.)",
    "cy.try.idle": "$ elige una contraseña arriba y pulsa Ejecutar",
    "cy.try.run": "Ejecutar intento",
    "cy.sub": "Durante mis prácticas en Ford Gum, mostré a distintos departamentos de la empresa exactamente cómo los atacantes roban credenciales — con una demostración práctica y segura que construí yo misma. Usando una herramienta de simulación de phishing de código abierto (microsoftlogin-phishing), ejecuté un inicio de sesión falso de Microsoft, capturé las credenciales de prueba en un entorno de Excel que configuré, generé una lista de contraseñas comunes con Claude y descifré los archivos protegidos con contraseña usando John the Ripper.",
    "cy.recap": "<span class=\"cy-recap-star\" aria-hidden=\"true\">✦</span> <span>Este es un <b>resumen</b> corto e interactivo de esa sesión: recórrelo abajo.</span>",
    "cy.demo.cta": "Prueba la demo en vivo ↓",
    "cy.m1": "<strong>Robar</strong>: un correo falso de Microsoft te lleva a un inicio de sesión imitación. Escribes tu contraseña. Ya no es tuya.",
    "cy.m2": "<strong>Descifrar</strong>: las contraseñas débiles caen en segundos. Basta un nombre, una palabra o el año.",
    "cy.m3": "<strong>Propagar</strong>: esa única contraseña, probada en silencio en el correo, los sistemas de pago y todas las demás cuentas.",
    "cy.def.h": "Protégete",
    "cy.sim.lead": "Lo presenté en vivo en una llamada de Teams. Mientras el grupo miraba, envié un correo de phishing falso, luego abrí mi hoja de cálculo y les mostré que acababa de capturar las «contraseñas» que escribieron. La demo de abajo es una recreación segura de ese momento.",
    "cy.sim.h": "Prueba la demo en vivo",
    "cy.deck.h": "La presentación que di",
    "cy.d1": "Revisa el remitente y pasa el cursor sobre los enlaces antes de hacer clic",
    "cy.d2": "Usa contraseñas largas y aleatorias: la longitud gana a la complejidad",
    "cy.d3": "Una contraseña distinta para cada cuenta",
    "cy.d4": "Nunca apruebes una solicitud de MFA que no iniciaste tú",
    "cy.tools.lbl": "Herramientas",
    "cy.sim.badge": "SIMULACIÓN",
    "cy.sim.note": "El inicio de sesión es falso. Nada de lo que ves es real, se escribe ni se guarda.",
    "cy.sim.cap1": "Paso 1 · Eres el empleado. Un correo falso te trajo aquí. Pulsa Iniciar sesión.",
    "cy.sim.signin": "Iniciar sesión",
    "cy.sim.cap2": "Paso 2 · Ahora eres el atacante. Todo lo que escribieron aparece al instante en tu hoja.",
    "cy.sim.crack": "Descifrar la contraseña →",
    "cy.sim.cap3": "Paso 3 · Una contraseña descifrada se vuelve una llave maestra para los demás accesos.",
    "cy.sim.run": "Ejecutar comando",
    "cy.sim.restart": "↺ Empezar de nuevo",
    "cy.sim.hint": "Escribe el nombre del archivo y pulsa Enter ↵",
    "cy.sim.flash": "¡Te atraparon! Acaban de robar tu contraseña.",
    "cy.sim.cue": "👉 Pulsa Iniciar sesión",
    "title.website": "Haley Johnson | Este sitio web",
    "projs.web": "RecipME",
    "projs.web.p": "Un cuaderno de recetas con IA: crea y guarda tus propias recetas, y convierte las físicas en digitales, todo en un solo lugar.",
    "web.tag": "Desarrollo web y diseño de UX / interacción",
    "web.intro": "Este proyecto es un poco distinto a los demás. No entras en él para verlo: ya estás dentro. Es el sitio que estás leyendo ahora mismo.",
    "web.f.h": "Qué hace",
    "web.f.1": "Saluda a cada visitante en su idioma —inglés, español o italiano— y traduce cada página al instante",
    "web.f.2": "Añade personalidad: elige un idioma y mi foto se acerca para un guiño con brillo en el ojo",
    "web.f.3": "Convierte cada proyecto en algo que puedes probar: una demo de automatización de arrastrar y soltar y una simulación de hacker para hacer clic",
    "web.f.4": "Funciona igual de bien en un teléfono que en una laptop, y se carga desde la web sin instalar nada",
    "web.build.h": "Cómo lo construí",
    "web.build": "Lo construí desde cero en HTML, CSS y JavaScript en VS Code: el diseño y la identidad rosa, las animaciones y el sistema de tres idiomas están escritos en los archivos. Uso Git para registrar mis cambios y subirlos a GitHub, y el sitio en vivo está alojado gratis en GitHub Pages, así que cada vez que subo cambios, el sitio que estás leyendo se actualiza.",
    "web.learn.h": "Lo que aprendí",
    "web.learn": "Lo que por fin entendí es que mi código no vive dentro de VS Code: vive en archivos en una carpeta de mi computadora, y VS Code, el navegador y Git leen todos de esa misma carpeta. Por eso una carpeta debe corresponder a un repositorio de GitHub, y por eso <code>styles.css</code> es la columna vertebral de cada página mientras que el JavaScript de <code>script.js</code> hace que las animaciones se muevan.",
    "web.honest.h": "Una nota honesta",
    "web.honest": "Construí esto con Claude, un asistente de IA, como mi compañero de programación, y ser honesta sobre eso me importa. Yo tomé las decisiones de diseño, dirigí cada cambio, probé y depuré cada versión, y aprendí cómo encajan las piezas lo suficiente como para explicarlas. La IA me ayudó a escribir y corregir el código más rápido; las decisiones, la voz y el sitio terminado son míos.",
    "web.tools.h": "Herramientas y tecnologías",
    "web.tools": "HTML, CSS, JavaScript, diseño adaptable, UX multilingüe (i18n), diseño de interacción, Git, GitHub, GitHub Pages, VS Code, desarrollo asistido por IA",
    "web.title": "Este sitio web",
    "web.prob.h": "El problema",
    "web.prob": "Todo lo que mostraba quién soy y qué sé hacer estaba disperso: un PDF del currículum por un lado, un enlace de GitHub por otro, proyectos de clase enterrados en carpetas. Un reclutador no tenía un único lugar para ver mi trabajo, mi experiencia y algo de mi personalidad, ni nada que pudiera explorar con un clic.",
    "web.sol.h": "La solución",
    "web.sol": "Así que diseñé y construí este sitio: un hogar para mi currículum, mis proyectos y para mí, que puedo compartir con un solo enlace. Saluda a cada visitante en su idioma, deja que prueben mis proyectos en vez de solo leer sobre ellos, y funciona igual de bien en un teléfono que en una laptop.",
    "web.t1": "<strong>Hecho con:</strong> HTML, CSS, JavaScript",
    "web.t2": "<strong>Diseño:</strong> diseño adaptable, tres idiomas (EN/ES/IT), diseño de interacción",
    "web.t3": "<strong>Publicado con:</strong> Git y GitHub Pages",
    "web.t4": "<strong>Creado en:</strong> VS Code, con desarrollo asistido por IA",
    "web.meta": "Aquí está lo divertido: no hay un proyecto aparte que abrir. Todo este sitio <em>es</em> el proyecto: un sitio web, sobre un sitio web, viviendo en un sitio web.",
    "web.cta": "Explora el sitio →",
    "title.recipme": "Haley Johnson | RecipME",
    "rp.title": "RecipME",
    "rp.tag": "Desarrollo web y diseño interactivo",
    "rp.badge": "🏆 1.er lugar · Capstone LSU ISDS 4125",
    "rp.intro": "RecipME es un cuaderno de recetas personal para cocineros caseros. Lo construí con mi equipo para nuestro proyecto final en LSU, y ganó el primer lugar en el Demo Day.",
    "rp.prob.h": "El problema",
    "rp.prob": "Las recetas se pierden. Una idea rápida nunca sale de tu cabeza, y las recetas familiares que más importan quedan en tarjetas desgastadas que nadie ha respaldado. No había un lugar sencillo para guardar ambas, sobre todo para alguien que no es muy técnico.",
    "rp.sol.h": "La solución",
    "rp.sol": "RecipME es un cuaderno personal que mantiene tus recetas en un solo lugar. Toma una foto de una tarjeta escrita a mano y la IA la convierte en una receta estructurada que puedes editar, anota una idea rápida y desarróllala después, ajusta las porciones y cocina paso a paso. No necesitas cuenta: escribes tu nombre y tu cuaderno es tuyo.",
    "rp.feat.h": "Qué hace",
    "rp.f1": "Escanea una tarjeta de receta escrita a mano y deja que la IA complete el título, los ingredientes y los pasos, luego revisa y edita",
    "rp.f2": "Guarda ideas rápidas y conviértelas en recetas completas con ingredientes, pasos, tiempos, porciones y etiquetas",
    "rp.f3": "Ajusta las porciones hacia arriba o abajo, con las cantidades mostradas como fracciones limpias",
    "rp.f4": "Modo cocina: una lista de ingredientes y luego un paso grande a la vez, con la pantalla encendida",
    "rp.f5": "Elige traducir una tarjeta o mantener su idioma original",
    "rp.f6": "Escribe tu nombre para un cuaderno privado, sin registro ni contraseña",
    "rp.tools.h": "Herramientas y tecnologías",
    "rp.t1": "<strong>Hecho con:</strong> HTML, CSS (Tailwind), JavaScript",
    "rp.t2": "<strong>Backend:</strong> API de Cloudflare Workers y Cloudflare D1 (SQLite), un esquema de 8 tablas",
    "rp.t3": "<strong>IA:</strong> Cloudflare Workers AI, un modelo de visión Llama 4 Scout que lee tarjetas escritas a mano",
    "rp.t4": "<strong>Publicado en:</strong> Cloudflare, con el código en GitHub",
    "rp.role.h": "Mi papel",
    "rp.role": "Mis compañeras, Abby Myers, Mackenzie Stevens y Molly Buras, construyeron la base. A partir de ahí, agregué todas las funciones clave, diseñé cómo se veía y funcionaba cada una, y uní todo para nuestro primer lugar en el Demo Day.",
    "rp.cta.meta": "Escribe tu nombre y obtendrás tu propio cuaderno de recetas privado durante 24 horas.",
    "rp.cta": "Haz clic aquí para visitar el sitio →",
    "rp.code": "Ver código",
    "rp.visit.lead": "¿Quieres probarla tú mismo?",
    "rp.visit.sub": "Abre la app RecipME en una pestaña nueva.",
    "rp.r1": "Agregué el escáner de recetas con IA, conectando el modelo de visión de Cloudflare Workers AI a la app para que una foto de una tarjeta escrita a mano se convierta en una receta estructurada",
    "rp.r2": "Construí el ajustador de porciones, el modo cocina, las líneas de ingredientes editables, la elección de idioma y el inicio de sesión con solo el nombre",
    "rp.r3": "Diseñé el aspecto y el flujo de cada función, además de la animación de introducción del tazón y el batidor y la animación de “guardando tu receta”",
    "rp.r4": "Probé en mi teléfono y depuré: corregí un error donde todos compartían un mismo cuaderno, cantidades en fracción que se guardaban mal y fotos demasiado grandes",
    "rp.r5": "Configuré mi propio entorno de prueba en Cloudflare y luego subí los cambios terminados a GitHub",
    "rp.role2": "Dirigí a un asistente de IA (Claude) para escribir el código mientras yo tomaba las decisiones de diseño y de producto y revisaba cada cambio, así que las decisiones, el diseño y el resultado final son míos.",
    "projs.web.badge": "🏆 1.er lugar · Capstone de LSU"
  },

  it: {
    "title.home": "Haley Johnson | Information Systems and Analytics",
    "title.resume": "Haley Johnson | Curriculum",
    "nav.profile": "Profilo",
    "nav.skills": "Competenze",
    "nav.experience": "Esperienza",
    "nav.contact": "Contatti",
    "nav.resume": "Curriculum",
    "nav.project": "Progetti",
    "nav.certs": "Certificazioni",
    "title.certs": "Haley Johnson | Certificazioni",
    "certs.title": "Certificazioni",
    "certs.intro": "Le credenziali che ho ottenuto, cosa copre ciascuna e le competenze che le sostengono.",
    "certs.verify": "Vedi la credenziale su Credly →",
    "certs.skills": "Competenze",
    "certs.aws.h": "AWS Certified Cloud Practitioner",
    "certs.aws.m": "Amazon Web Services",
    "certs.aws.desc": "Chi ottiene questa credenziale ha una comprensione di base dei servizi IT e dei loro usi nel cloud AWS. Ha dimostrato dimestichezza con il cloud e conoscenze fondamentali di AWS, ed è in grado di individuare i servizi AWS essenziali per avviare progetti basati su AWS.",
    "certs.scrum.h": "SAFe® Scrum Master",
    "certs.scrum.m": "SAFe by Scaled Agile, Inc.",
    "certs.scrum.desc": "Un Certified AI-Empowered SAFe® Scrum Master è un professionista Scrum responsabile dell'integrazione delle pratiche Scrum in un'organizzazione SAFe. Tra le aree chiave di competenza ci sono l'uso di Scrum e Kanban per facilitare gli eventi del team, il supporto all'esecuzione del programma e il coaching dei team Agile.",
    "certs.pending": "<span class=\"cert-pending-star\" aria-hidden=\"true\">✦</span> <span><b>CompTIA Security+</b>: in corso, con obiettivo entro la fine del 2026.</span>",

    "home.hi": "Ciao, sono Haley.",
    "home.cta": "Contattami",
    "home.p1": "Sono laureata in Sistemi Informativi e Analytics alla LSU (dicembre 2026). Do il meglio sul lato tecnico del business, soprattutto in ingegneria dei dati, automazione con l'IA, cybersecurity e design di app.",
    "home.p2": "Da aprile 2024 a dicembre 2026 sono stata IT Operations Analyst alla LSU, dove ho tenuto in funzione sistemi e reti, aggiornato i computer di vari dipartimenti e aiutato le persone a risolvere in fretta i problemi tecnici. Da giugno 2025 sono stata anche stagista di Analytics/Marketing alla Ford Gum. Lì ho costruito una dashboard Power BI che monitora la concorrenza su Amazon ogni settimana, un flusso di lavoro con IA che cerca gli ordini e scrive risposte alle email dei clienti e template email personalizzati in HTML e CSS, e ho tenuto una sessione di sensibilizzazione sulla cybersecurity per tutta l'azienda. Nell'estate 2024 ho fatto uno stage alla Wet Sounds, dove ho usato SEO, IA e test A/B in una campagna di coinvolgimento dei clienti che ha aumentato del 20% il tasso di apertura delle email.",
    "home.p3": "Ciò che mi piace di più è la varietà nel lavoro, vedere un'idea prendere vita ed essere creativa con soluzioni non convenzionali. Cerco un'azienda che valorizzi le sfide, l'apprendimento continuo e la creatività: un posto dove poter continuare a trovare le parti disordinate di un processo e costruire qualcosa di meglio.",
    "home.p4": "Dai un'occhiata al mio <a href=\"resume.html\">curriculum</a> e al <a href=\"project.html\">progetto</a> di cui vado più fiera. Mi farebbe piacere entrare in contatto!",
    "home.skills": "Competenze",
    "home.experience": "Esperienza",
    "home.details": "Trovi i dettagli nella mia <a href=\"resume.html\">pagina del curriculum</a>.",
    "home.contact": "Contatti",
    "home.based": "Vivo tra Houston, TX e Baton Rouge, LA",

    "skill.lang": "<strong>Linguaggi:</strong> Python (base), SQL, HTML, CSS",
    "skill.tools": "<strong>Strumenti:</strong> n8n, Tableau, GitHub, MySQL, Google Analytics",
    "skill.systems": "<strong>Sistemi:</strong> Windows, Linux, macOS, Azure Cloud, sicurezza di rete",
    "skill.certs": "<strong>Certificazioni:</strong> AWS Cloud Practitioner, SAFe Scrum Master, Network+ (in attesa)",
    "exp.ford": "<strong>Stagista Analytics/Marketing</strong>, Ford Gum (2025 – 2026)",
    "exp.lsu": "<strong>IT Operations Analyst</strong>, Louisiana State University (2024 – 2026)",
    "exp.wet": "<strong>Stagista Digital Marketing/Tecnologia</strong>, Wet Sounds (estate 2024)",

    "res.title": "Curriculum",
    "res.education": "Istruzione",
    "res.degree": "Laurea (Bachelor of Science) in Information Systems and Analytics, dicembre 2026",
    "res.certs": "<strong>Certificazioni:</strong> AWS Cloud Practitioner, SAFe Scrum Master, Security+ (in attesa)",
    "res.orgs": "<strong>Associazioni:</strong> Association of IT Professionals (AITP), Security Society, LSU Mentor Program",
    "res.experience": "Esperienza",
    "res.ford.h": "Stagista Analytics/Marketing, Ford Gum",
    "res.ford.d": "Giugno 2025 – dicembre 2026, da remoto",
    "res.ford.1": "Ho programmato template email personalizzati in HTML e CSS che hanno migliorato l'esperienza utente e contribuito ad aumentare traffico e vendite",
    "res.ford.2": "Ho creato una dashboard di 3 pagine in Power BI che monitora la concorrenza su Amazon ogni settimana (posizione, prezzo, offerte, disponibilità, recensioni) con un modello a schema a stella e misure DAX",
    "res.ford.3": "Ho costruito un flusso di lavoro con IA che analizza le email dei clienti, cerca gli ordini e redige risposte con l'API di Claude, testato dall'inizio alla fine con dati di ordini di esempio",
    "res.ford.4": "Ho sviluppato e presentato a tutta l'azienda una sessione di sensibilizzazione sul BEC (compromissione delle email aziendali): vettori di furto di credenziali, cracking degli hash e procedure di verifica sicure",
    "res.lsu.h": "IT Operations Analyst, Louisiana State University",
    "res.lsu.d": "Aprile 2024 – dicembre 2026, Baton Rouge, LA",
    "res.lsu.1": "Ho configurato e aggiornato criteri di gruppo di Windows, impostazioni di sistema Linux e profili di configurazione macOS per ottimizzare sicurezza e prestazioni",
    "res.lsu.2": "Ho diagnosticato e risolto problemi di connettività di rete, garantendo una configurazione TCP/IP e un funzionamento HTTP/S ottimali nei sistemi dei vari dipartimenti",
    "res.lsu.3": "Ho coordinato il rinnovo dell'hardware, sostituendo e configurando oltre 100 computer in più dipartimenti",
    "res.lsu.4": "Ho assistito gli utenti nella risoluzione dei problemi tecnici, con un tasso di soddisfazione del 98%",
    "res.wet.h": "Stagista Digital Marketing/Tecnologia, Wet Sounds",
    "res.wet.d": "Maggio 2024 – agosto 2024, Rosenberg, TX",
    "res.wet.1": "Ho progettato, realizzato e gestito 3 progetti in parallelo su Asana, consegnati al 100% nei tempi",
    "res.wet.2": "Ho usato SEO, IA e A/B test per sviluppare e realizzare una campagna di coinvolgimento clienti che ha aumentato il tasso di apertura delle email del 20%",
    "res.wet.3": "Ho analizzato i dati del sito e le metriche di coinvolgimento degli utenti, ricavando indicazioni che hanno migliorato il tasso di conversione del 15%",
    "res.wet.4": "Ho dimostrato capacità di comunicazione e leadership presentando nuove strategie nelle riunioni settimanali, portando a 2 miglioramenti dei processi a livello aziendale",
    "res.skills": "Competenze",
    "res.course.h": "Corsi rilevanti:",
    "res.course.1": "<strong>Sicurezza di Rete e Rischio Informatico</strong> (Kali, Nmap, Metasploit)",
    "res.course.2": "<strong>Gestione dei Dati</strong> (MySQL, strutture dati)",
    "res.course.3": "<strong>Progettazione di Sistemi</strong> (Python, VS Code)",
    "res.course.4": "<strong>Architettura Aziendale</strong> (AWS)",
    "res.tools": "<strong>Software:</strong> Power BI, Power Query, DAX, Claude, n8n, AWS, GitHub, MySQL, Excel, VS Code",
    "res.tech": "<strong>Conoscenze tecniche:</strong> progettazione di database, integrazione di API, sicurezza di rete, modellazione dei dati, automazione dei flussi di lavoro, prompt engineering, cloud (AWS)",
    "title.project": "Haley Johnson | Automazione email con IA",
    "proj.demo.h": "Provalo tu",
    "proj.demo.p": "Il flusso sei tu. Trascina la freccia dall'email al nodo dove dovrebbe andare. (Una demo semplificata con dati di esempio. Puoi anche toccare un nodo.)",
    "proj.title": "Automazione email con IA",
    "proj.intro": "Un flusso di lavoro in n8n che legge le email dei clienti, cerca i dettagli degli ordini e scrive le risposte con l'IA. L'ho costruito durante il mio tirocinio alla Ford Gum per mostrare che le risposte ai clienti si potevano automatizzare, con dati inventati per un negozio di dolci immaginario chiamato Sparkle Sweets.",
    "proj.problem.h": "Il problema",
    "proj.problem": "Parte del mio tirocinio di marketing consisteva nel controllare una casella email condivisa e rispondere a mano sempre alle stesse domande dei clienti, il tipo di lavoro ripetitivo da reception. Il lavoro in sé non mi entusiasmava, ma il problema dietro sì. Così, invece di limitarmi a svolgere il compito, l'ho trasformato in qualcosa che volevo costruire: un assistente automatico che legge ogni messaggio, capisce di cosa ha bisogno il cliente e gli risponde.",
    "proj.video.h": "Guardalo in azione",
    "proj.video.p": "Questa è una registrazione reale del mio flusso di lavoro in funzione su n8n, seguita da uno screenshot della risposta che ha inviato. L'ordine è inventato.",
    "proj.look.h": "Uno sguardo al progetto",
    "proj.look": "Ogni riquadro è un nodo: un trigger, una decisione, una chiamata API o un'azione. Il percorso qui sopra segue la strada esatta di un'email: entra da Outlook, viene controllata e cercata nel nostro sistema ordini, Claude redige la risposta e poi viene inviata o passata a una persona. Le icone di avviso indicano i nodi che hanno ancora bisogno di credenziali o configurazione mentre lo costruisco.",
    "tour.overview": "⤢ Panoramica",
    "tour.prev": "‹ Precedente",
    "tour.next": "Successivo ›",
    "tour.hint": "👆 Scorri il flusso con Precedente / Successivo.",
    "tour.warn": "✅ Il percorso verde è un test reale: un'email di prova che attraversa tutto il flusso. Gli ordini sono dati di esempio inventati.",
    "tour.start": "▶ Avvia il tour",
    "proj.how.h": "Come funziona",
    "proj.how.1": "<strong>Trigger:</strong> Un trigger email (IMAP) avvia il flusso ogni volta che arriva una nuova email e la mette in un formato uniforme.",
    "proj.how.2": "<strong>Smistamento:</strong> La logica condizionale verifica se l'email riguarda un ordine o è una domanda generale.",
    "proj.how.3": "<strong>Ricerca:</strong> Per le domande sugli ordini, il flusso estrae il numero e trova l'ordine nei dati di esempio. Se manca il numero, scrive al cliente per chiederlo.",
    "proj.how.4": "<strong>Abbinamento:</strong> Le domande generali vengono confrontate con una guida di risposte che ho scritto, un documento con le domande più comuni e le risposte approvate.",
    "proj.how.5": "<strong>Bozza:</strong> Claude, il modello di IA di Anthropic, scrive una risposta personalizzata usando i dettagli dell'ordine o la risposta abbinata.",
    "proj.how.6": "<strong>Controllo:</strong> Un controllo di affidabilità invia direttamente al cliente le risposte con un punteggio del 95% o più. Sotto questa soglia, il team riceve un avviso per una revisione manuale.",
    "proj.impact.h": "A cosa serve",
    "proj.impact.1": "Rispondere alle domande di routine senza che nessuno debba tenere d'occhio la casella",
    "proj.impact.2": "Verificare lo stato di un ordine in pochi secondi invece di cercarlo a mano",
    "proj.impact.3": "Mantenere risposte coerenti, perché ognuna viene dalla stessa guida approvata",
    "proj.impact.4": "Tenere una persona nel processo: le risposte poco affidabili vanno al team e non al cliente",
    "proj.role.h": "Il mio ruolo",
    "proj.role": "Nessuno mi aveva chiesto di automatizzare la casella email. Ho progettato il flusso, costruito ogni nodo in n8n, scritto la guida di risposte usata dall'IA, impostato la ricerca degli ordini con dati inventati e provato un'email dall'inizio alla fine.",
    "proj.tools.h": "Strumenti e competenze",
    "proj.tools": "n8n, email IMAP, API di Claude (Anthropic), JSON, logica condizionale, progettazione di prompt, progettazione di flussi di lavoro",
    "res.projects": "Progetti",
    "res.p1.h": "Automazione email con IA",
    "res.p1.1": "Ho progettato un controllo di affidabilità al 95% che invia automaticamente le risposte solide e segnala le altre per la revisione di una persona (in corso)",
    "res.p1.2": "Sto progettando un agente Python con l'SDK di Claude che restituisce JSON strutturato con un punteggio di affidabilità, con test in pytest e un set di valutazione di 20 email previsto per verificare l'accuratezza dell'instradamento",
    "res.p1.link": "Guarda come funziona nella mia <a href=\"project.html\">pagina del progetto</a>.",
    "res.p2.h": "Dashboard dei prodotti competitivi",
    "res.p2.t": "<span>Power BI</span><span>DAX</span><span>Power Query</span><span>Schema a stella</span><span>Excel</span>",
    "res.p2.1": "Ho creato una dashboard di 3 pagine in Power BI che monitora 39 prodotti Amazon in 5 confronti tra concorrenti per il movimento settimanale di posizione, prezzo, offerte, disponibilità e recensioni",
    "res.p2.2": "L'ho modellato come schema a stella in Power Query e ho scritto misure DAX per evidenziare dove i prodotti vincono o perdono settimana dopo settimana",
    "res.p3.h": "Presentazione sulla sicurezza informatica",
    "res.p3.t": "<span>John the Ripper</span><span>Simulazione di phishing</span>",
    "res.p3.1": "Ho progettato e presentato a tutta l'azienda una dimostrazione dal vivo di furto di credenziali, con uno strumento open source di simulazione di phishing che mostrava una pagina di accesso Microsoft clonata e registrava credenziali di prova in un foglio Excel che ho configurato",
    "res.p3.2": "Ho craccato hash di password MD5 con John the Ripper e una wordlist personalizzata generata con l'IA, e ho presentato la metodologia di intercettazione dell'MFA e i concetti di phishing-proxy in tempo reale a un pubblico non tecnico",
    "res.p4.h": "RecipME",
    "res.p4.t": "<span>Claude</span><span>Cloudflare Workers AI</span><span>D1</span><span>JavaScript</span><span>1° posto</span>",
    "res.p4.1": "Ho aggiunto le funzioni chiave di un'app di ricette con IA creata in team dirigendo Claude: uno scanner di schede con IA (visione di Cloudflare Workers AI), un regolatore delle porzioni, una modalità cucina e un accesso con il solo nome",
    "res.p4.2": "Ho progettato ogni funzione, l'ho testata su mobile e l'ho pubblicata su GitHub; ha vinto il 1° posto al Demo Day del Capstone ISDS 4125 della LSU",
    "title.projects": "Haley Johnson | Progetti",
    "projs.title": "Progetti",
    "projs.ai": "Automazione con IA",
    "projs.ai.p": "Un flusso di lavoro in n8n che legge le email dei clienti, cerca gli ordini e scrive le risposte con Claude.",
    "projs.view": "Vedi il progetto →",
    "projs.de": "Data engineering",
    "projs.cy": "Sicurezza informatica",
    "projs.soon": "Prossimamente",
    "title.cyber": "Haley Johnson | Sensibilizzazione sulla sicurezza",
    "cy.title": "Il manuale di un hacker",
    "cy.intro": "“Dentro il manuale di un hacker: come una password rubata diventa una violazione”, una sessione di sensibilizzazione che ho creato e presentato a tutta l’azienda durante il mio tirocinio da Ford Gum.",
    "cy.problem.h": "Il problema",
    "cy.problem": "La maggior parte delle violazioni non inizia con un attacco sofisticato, ma con una persona che clicca su un’email convincente. Il nostro team usava ogni giorno strumenti condivisi come email, sistemi di pagamento e Google Analytics, e quasi nessuno aveva un profilo tecnico, quindi consigli come “usa password sicure” venivano facilmente ignorati. Volevo mostrare, non solo spiegare, come una sola password rubata possa trasformarsi in una violazione di tutta l’azienda.",
    "cy.look.h": "Uno sguardo alla presentazione",
    "cy.look": "Per coinvolgere un pubblico non tecnico, ho raccontato la storia attraverso un attaccante immaginario chiamato “Shadow”, seguendo il suo attacco in tre fasi, e ho chiuso con passi semplici che tutti potevano mettere in pratica quel giorno stesso.",
    "cy.how.h": "Come si sviluppa la storia",
    "cy.how.1": "<strong>Fase 1 – L’email:</strong> Shadow invia un falso avviso di “accesso insolito” che sembra di Microsoft. Un dipendente si allarma, inserisce la password su una pagina imitazione e non si accorge mai del furto (furto di credenziali).",
    "cy.how.2": "<strong>Fase 2 – Craccato:</strong> Con un solo account, Shadow trova gli hash delle password salvati. Poiché le persone scelgono password simili, indovinare e confrontare trasforma stringhe illeggibili in password reali in pochi secondi (cracking degli hash).",
    "cy.how.3": "<strong>Fase 3 – L’impatto duraturo:</strong> Shadow raccoglie le email dei dipendenti da fonti pubbliche e prova lentamente le password craccate su tutti i sistemi, senza far scattare i blocchi (password spraying).",
    "cy.how.4": "<strong>Come ci proteggiamo:</strong> La sessione si è chiusa con difese chiare per ogni fase.",
    "cy.taught.h": "Cosa hanno imparato i colleghi",
    "cy.taught.1": "Controllare il dominio del mittente e passare il mouse sui link prima di cliccare per vedere dove portano davvero",
    "cy.taught.2": "Usare password lunghe e casuali, perché la lunghezza conta più della complessità, evitando il nome dell’azienda, il proprio nome o l’anno in corso",
    "cy.taught.3": "Usare un password manager e una password diversa per ogni piattaforma, così una violazione non apre tutto",
    "cy.taught.4": "Non approvare mai una richiesta inattesa di autenticazione a più fattori (MFA)",
    "cy.role.h": "Il mio ruolo",
    "cy.role": "Ho studiato i metodi di attacco, scritto la storia, progettato le slide e presentato a tutta l’azienda. Per rendere il rischio concreto, ho svolto una dimostrazione dal vivo, controllata e autorizzata, di come una falsa pagina di accesso possa catturare una password, e ho mostrato come le password deboli si possano craccare con John the Ripper e una wordlist personalizzata, trasformando ogni passaggio in una difesa pratica.",
    "cy.tools.h": "Strumenti e competenze",
    "cy.tools": "microsoftlogin-phishing · John the Ripper · Excel · simulazione di phishing · formazione sulla sicurezza",
    "projs.cy.p": "Una password rubata, da un'email falsa a una violazione totale, con una demo interattiva dell'attacco.",
    "cy.try.h": "Provalo: quanto in fretta si cracca?",
    "cy.try.p": "Scegli una password ed esegui un tentativo di cracking simulato. (Solo sensibilizzazione: nulla viene davvero hashato o craccato.)",
    "cy.try.idle": "$ scegli una password sopra e premi Esegui",
    "cy.try.run": "Esegui tentativo",
    "cy.sub": "Durante il mio tirocinio alla Ford Gum, ho mostrato a diversi reparti dell'azienda esattamente come gli aggressori rubano le credenziali — con una dimostrazione pratica e sicura che ho costruito io stessa. Usando uno strumento di simulazione di phishing open source (microsoftlogin-phishing), ho eseguito un finto login Microsoft, ho catturato le credenziali di prova in un ambiente Excel che ho configurato, ho generato un elenco di password comuni con Claude e ho decifrato i file protetti da password con John the Ripper.",
    "cy.recap": "<span class=\"cy-recap-star\" aria-hidden=\"true\">✦</span> <span>Questo è un <b>riepilogo</b> breve e interattivo di quella sessione: scorrilo qui sotto.</span>",
    "cy.demo.cta": "Prova la demo dal vivo ↓",
    "cy.m1": "<strong>Rubare</strong>: una falsa email di Microsoft ti porta a un login imitazione. Scrivi la password. È persa.",
    "cy.m2": "<strong>Craccare</strong>: le password deboli cadono in pochi secondi. Basta un nome, una parola o l'anno.",
    "cy.m3": "<strong>Diffondere</strong>: quella singola password, provata in silenzio su email, sistemi di pagamento e ogni altro account.",
    "cy.def.h": "Proteggiti",
    "cy.sim.lead": "L'ho presentato dal vivo in una chiamata Teams. Mentre il gruppo guardava, ho inviato una finta email di phishing, poi ho aperto il mio foglio di calcolo e ho mostrato che avevo appena catturato le «password» che avevano digitato. La demo qui sotto è una ricreazione sicura di quel momento.",
    "cy.sim.h": "Prova la demo dal vivo",
    "cy.deck.h": "La presentazione che ho tenuto",
    "cy.d1": "Controlla il mittente e passa il mouse sui link prima di cliccare",
    "cy.d2": "Usa password lunghe e casuali: la lunghezza batte la complessità",
    "cy.d3": "Una password diversa per ogni account",
    "cy.d4": "Non approvare mai una richiesta MFA che non hai avviato tu",
    "cy.tools.lbl": "Strumenti",
    "cy.sim.badge": "SIMULAZIONE",
    "cy.sim.note": "Il login è finto. Nulla di ciò che vedi è reale, inserito o salvato.",
    "cy.sim.cap1": "Passo 1 · Sei il dipendente. Un'email falsa ti ha portato qui. Premi Accedi.",
    "cy.sim.signin": "Accedi",
    "cy.sim.cap2": "Passo 2 · Ora sei l'attaccante. Tutto ciò che hanno scritto finisce subito nel tuo foglio.",
    "cy.sim.crack": "Cracca la password →",
    "cy.sim.cap3": "Passo 3 · Una password craccata diventa una chiave universale per ogni altro accesso.",
    "cy.sim.run": "Esegui comando",
    "cy.sim.restart": "↺ Ricomincia",
    "cy.sim.hint": "Scrivi il nome del file e premi Invio ↵",
    "cy.sim.flash": "Fregato! La tua password è appena stata rubata.",
    "cy.sim.cue": "👉 Premi Accedi",
    "title.website": "Haley Johnson | Questo sito web",
    "projs.web": "RecipME",
    "projs.web.p": "Un quaderno di ricette con IA: crea e salva le tue ricette e trasforma quelle cartacee in digitali, tutto in un unico posto.",
    "web.tag": "Sviluppo web e design UX / interazione",
    "web.intro": "Questo progetto è un po' diverso dagli altri. Non ci clicchi dentro per vederlo: ci sei già dentro. È il sito che stai leggendo proprio ora.",
    "web.f.h": "Cosa fa",
    "web.f.1": "Accoglie ogni visitatore nella sua lingua —inglese, spagnolo o italiano— e traduce ogni pagina all'istante",
    "web.f.2": "Aggiunge personalità: scegli una lingua e la mia foto si avvicina per un occhiolino scintillante",
    "web.f.3": "Trasforma ogni progetto in qualcosa che puoi provare: una demo di automazione da trascinare e una simulazione di hacker da cliccare",
    "web.f.4": "Funziona bene sia su telefono che su laptop, e si carica dal web senza installare nulla",
    "web.build.h": "Come l'ho costruito",
    "web.build": "L'ho costruito da zero in HTML, CSS e JavaScript in VS Code: il layout e l'identità rosa, le animazioni e il sistema a tre lingue sono scritti nei file. Uso Git per tracciare le mie modifiche e inviarle a GitHub, e il sito dal vivo è ospitato gratis su GitHub Pages, così ogni volta che invio le modifiche, il sito che stai leggendo si aggiorna.",
    "web.learn.h": "Cosa ho imparato",
    "web.learn": "La cosa che alla fine ho capito è che il mio codice non vive dentro VS Code: vive in file in una cartella sul mio computer, e VS Code, il browser e Git leggono tutti dalla stessa cartella. Ecco perché una cartella deve corrispondere a un repository GitHub, e perché <code>styles.css</code> è la spina dorsale di ogni pagina mentre il JavaScript in <code>script.js</code> fa muovere le animazioni.",
    "web.honest.h": "Una nota sincera",
    "web.honest": "Ho costruito questo con Claude, un assistente IA, come mio compagno di programmazione, ed essere sincera su questo è importante per me. Ho preso le decisioni di design, diretto ogni modifica, testato ed eseguito il debug di ogni versione, e imparato come si incastrano i pezzi abbastanza bene da spiegarli. L'IA mi ha aiutato a scrivere e correggere il codice più in fretta; le scelte, la voce e il sito finito sono miei.",
    "web.tools.h": "Strumenti e tecnologie",
    "web.tools": "HTML, CSS, JavaScript, design responsive, UX multilingue (i18n), design dell'interazione, Git, GitHub, GitHub Pages, VS Code, sviluppo assistito dall'IA",
    "web.title": "Questo sito web",
    "web.prob.h": "Il problema",
    "web.prob": "Tutto ciò che mostrava chi sono e cosa so fare era sparso: un PDF del curriculum da una parte, un link GitHub dall'altra, progetti universitari sepolti nelle cartelle. Un selezionatore non aveva un unico posto per vedere il mio lavoro, la mia esperienza e un po' della mia personalità, né qualcosa da esplorare con un clic.",
    "web.sol.h": "La soluzione",
    "web.sol": "Così ho progettato e costruito questo sito: una casa per il mio curriculum, i miei progetti e per me, che posso condividere con un solo link. Accoglie ogni visitatore nella sua lingua, gli permette di provare i miei progetti invece di limitarsi a leggerne, e funziona bene sia su telefono che su laptop.",
    "web.t1": "<strong>Costruito con:</strong> HTML, CSS, JavaScript",
    "web.t2": "<strong>Design:</strong> layout responsive, tre lingue (EN/ES/IT), design dell'interazione",
    "web.t3": "<strong>Pubblicato con:</strong> Git e GitHub Pages",
    "web.t4": "<strong>Creato in:</strong> VS Code, con sviluppo assistito dall'IA",
    "web.meta": "Ecco la parte divertente: non c'è un progetto separato da aprire. Tutto questo sito <em>è</em> il progetto: un sito web, su un sito web, che vive su un sito web.",
    "web.cta": "Esplora il sito →",
    "title.recipme": "Haley Johnson | RecipME",
    "rp.title": "RecipME",
    "rp.tag": "Sviluppo web e design interattivo",
    "rp.badge": "🏆 1° posto · Capstone LSU ISDS 4125",
    "rp.intro": "RecipME è un quaderno di ricette personale per chi cucina a casa. L'ho costruito con il mio team per il progetto finale alla LSU, e ha vinto il primo posto al Demo Day.",
    "rp.prob.h": "Il problema",
    "rp.prob": "Le ricette si perdono. Un'idea veloce non esce mai dalla testa, e le ricette di famiglia che contano di più restano su schede sbiadite che nessuno ha salvato. Non c'era un posto semplice per tenere entrambe, soprattutto per chi non è pratico di tecnologia.",
    "rp.sol.h": "La soluzione",
    "rp.sol": "RecipME è un quaderno personale che tiene le tue ricette in un unico posto. Scatta una foto di una scheda scritta a mano e l'IA la trasforma in una ricetta strutturata che puoi modificare, annota un'idea veloce e sviluppala dopo, regola le porzioni e cucina passo dopo passo. Non serve un account: scrivi il tuo nome e il quaderno è tuo.",
    "rp.feat.h": "Cosa fa",
    "rp.f1": "Scansiona una scheda di ricetta scritta a mano e lascia che l'IA compili titolo, ingredienti e passaggi, poi rivedi e modifica",
    "rp.f2": "Salva idee veloci e trasformale in ricette complete con ingredienti, passaggi, tempi, porzioni ed etichette",
    "rp.f3": "Regola le porzioni verso l'alto o il basso, con le quantità mostrate come frazioni pulite",
    "rp.f4": "Modalità cucina: una lista di ingredienti e poi un passaggio grande alla volta, con lo schermo acceso",
    "rp.f5": "Scegli se tradurre una scheda o mantenere la lingua originale",
    "rp.f6": "Scrivi il tuo nome per un quaderno privato, senza registrazione né password",
    "rp.tools.h": "Strumenti e tecnologie",
    "rp.t1": "<strong>Costruito con:</strong> HTML, CSS (Tailwind), JavaScript",
    "rp.t2": "<strong>Backend:</strong> API Cloudflare Workers e Cloudflare D1 (SQLite), uno schema di 8 tabelle",
    "rp.t3": "<strong>IA:</strong> Cloudflare Workers AI, un modello di visione Llama 4 Scout che legge le schede scritte a mano",
    "rp.t4": "<strong>Pubblicato su:</strong> Cloudflare, con il codice su GitHub",
    "rp.role.h": "Il mio ruolo",
    "rp.role": "Le mie compagne, Abby Myers, Mackenzie Stevens e Molly Buras, hanno costruito le fondamenta. Da lì, ho aggiunto tutte le funzioni chiave, progettato l'aspetto e il funzionamento di ognuna, e messo insieme il tutto per il nostro primo posto al Demo Day.",
    "rp.cta.meta": "Scrivi il tuo nome e otterrai il tuo quaderno di ricette privato per 24 ore.",
    "rp.cta": "Clicca qui per visitare il sito →",
    "rp.code": "Vedi il codice",
    "rp.visit.lead": "Vuoi provarla tu stesso?",
    "rp.visit.sub": "Apre l'app RecipME in una nuova scheda.",
    "rp.r1": "Ho aggiunto lo scanner di ricette con IA, collegando il modello di visione di Cloudflare Workers AI all'app così che una foto di una scheda scritta a mano diventi una ricetta strutturata",
    "rp.r2": "Ho costruito il regolatore delle porzioni, la modalità cucina, le righe degli ingredienti modificabili, la scelta della lingua e l'accesso con il solo nome",
    "rp.r3": "Ho progettato l'aspetto e il flusso di ogni funzione, oltre all'animazione introduttiva della ciotola e della frusta e all'animazione “salvataggio della ricetta”",
    "rp.r4": "Ho testato sul mio telefono e fatto il debug: ho corretto un bug in cui tutti condividevano un unico quaderno, quantità in frazione salvate male e foto troppo grandi",
    "rp.r5": "Ho configurato il mio ambiente di prova su Cloudflare e poi ho caricato le modifiche finite su GitHub",
    "rp.role2": "Ho guidato un assistente IA (Claude) a scrivere il codice mentre io prendevo le decisioni di design e di prodotto e rivedevo ogni modifica, quindi le decisioni, il design e il risultato finale sono miei.",
    "projs.web.badge": "🏆 1° posto · Capstone LSU"
  }
};

const labels = { en: "EN", es: "ES", it: "IT" };

function saveLanguage(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

function loadLanguage() {
  try { return localStorage.getItem("lang"); } catch (e) { return null; }
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    const text = lang === "en" ? null : translations[lang][el.dataset.i18n];
    el.innerHTML = text || el.dataset.en;
  });
  document.querySelectorAll("[data-set-lang]").forEach(function (b) {
    b.classList.toggle("active", b.dataset.setLang === lang);
    b.setAttribute("aria-pressed", b.dataset.setLang === lang);
  });
}

function playWink() {
  const photo = document.querySelector(".photo-wrap");
  if (!photo) return; // only the home page has the photo
  photo.classList.remove("wink");
  void photo.offsetWidth; // restart the animation
  photo.classList.add("wink");
  photo.addEventListener("animationend", function () {
    photo.classList.remove("wink");
  }, { once: true });
}

function showLanguagePopup() {
  const overlay = document.createElement("div");
  overlay.className = "lang-overlay";
  overlay.innerHTML =
    '<div class="lang-card" role="dialog" aria-modal="true" aria-labelledby="lang-title">' +
      '<h2 id="lang-title">Welcome!</h2>' +
      '<p>What language would you like?</p>' +
      '<p class="lang-sub">¿Qué idioma prefieres? · Che lingua preferisci?</p>' +
      '<div class="lang-options">' +
        '<button type="button" data-lang="en">English</button>' +
        '<button type="button" data-lang="es">Español</button>' +
        '<button type="button" data-lang="it">Italiano</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(overlay);

  overlay.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const lang = btn.dataset.lang;
      saveLanguage(lang);
      applyLanguage(lang);
      overlay.classList.add("closing");
      setTimeout(function () {
        overlay.remove();
        playWink();
      }, 350);
    });
  });
}

// Start: use the saved language, or ask on the first visit
const saved = loadLanguage();
if (saved && labels[saved]) {
  applyLanguage(saved);
  setTimeout(playWink, 600); // play the wink on every home-page load, not just the first visit
} else {
  showLanguagePopup();
}

document.querySelectorAll("[data-set-lang]").forEach(function (b) {
  b.addEventListener("click", function () {
    saveLanguage(b.dataset.setLang);
    applyLanguage(b.dataset.setLang);
    playWink(); // replay the wink when a language button is clicked
  });
});

// Contact me button: scroll down, then make the contact box glow
const contactButton = document.querySelector(".contact-cta");
if (contactButton) {
  contactButton.addEventListener("click", function () {
    const contact = document.getElementById("contact");
    contact.classList.remove("highlight");
    setTimeout(function () {
      contact.classList.add("highlight");
    }, 600);
    contact.addEventListener("animationend", function () {
      contact.classList.remove("highlight");
    }, { once: true });
  });
}

// Apple-style reveal: sections and list items fade up as they scroll into view
(function () {
  if (!("IntersectionObserver" in window)) return;
  const targets = document.querySelectorAll("main section, main > h1, main > p, main li, main h3");
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach(function (el) {
    if (el.tagName === "LI") {
      const index = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(index * 90, 450) + "ms";
    }
    el.classList.add("reveal");
    observer.observe(el);
  });
})();

// Glitter sparkles around the menu tabs on hover
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;
  const star = '<svg viewBox="0 0 24 24"><path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#fff"/></svg>';
  document.querySelectorAll(".site-header nav a").forEach(function (link) {
    let timer = null;
    function sparkle() {
      const s = document.createElement("span");
      s.className = "nav-sparkle";
      s.innerHTML = star;
      const size = 5 + Math.random() * 7;
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = (Math.random() * 110 - 5) + "%";
      s.style.top = (Math.random() * 140 - 30) + "%";
      link.appendChild(s);
      setTimeout(function () { s.remove(); }, 700);
    }
    link.addEventListener("mouseenter", function () {
      sparkle();
      timer = setInterval(sparkle, 120);
    });
    link.addEventListener("mouseleave", function () {
      clearInterval(timer);
    });
  });
})();

// Click the project screenshot to see it bigger; click again or press Esc to close
(function () {
  document.querySelectorAll(".window-image").forEach(function (trigger) {
  trigger.addEventListener("click", function () {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<img src="' + trigger.querySelector("img").src + '" alt="Enlarged workflow screenshot">';
    document.body.appendChild(box);
    function close() {
      box.remove();
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    box.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
  });
  });
})();

// Try It Yourself: drag the arrow from the email to the right node
(function () {
  const demo = document.querySelector(".demo");
  if (!demo) return;

  const text = {
    en: {
      label: "New email", next: "Next email", again: "Play again",
      targets: { lookup: "Look up order", ask: "Ask for order #", answer: "Answer key" },
      claude: "Claude drafts", sent: "Sent ✓", review: "Team review",
      done: "Nice! You routed all three emails exactly like the workflow does.",
      rounds: [
        { email: "Where's my order #1042?", route: "lookup", review: false,
          hint: "Close! This email includes an order number, so the workflow can look it up.",
          win: "Correct! The order is found, Claude drafts a reply at 97% confidence, and it's sent automatically." },
        { email: "Where is my order?", route: "ask",
          hint: "Close! It's about an order, but there's no order number to look up yet.",
          win: "Correct! No order number, so the workflow emails the customer to ask for one. No AI needed." },
        { email: "Can I change my shipping address?", route: "answer", review: true,
          hint: "Close! This isn't about a specific order, so the workflow checks the answer key.",
          win: "Correct! Claude drafts a reply from the answer key, but confidence is 82%, so the team reviews it first." }
      ]
    },
    es: {
      label: "Correo nuevo", next: "Siguiente correo", again: "Jugar de nuevo",
      targets: { lookup: "Buscar pedido", ask: "Pedir n.º de pedido", answer: "Guía de respuestas" },
      claude: "Claude redacta", sent: "Enviado ✓", review: "Revisión del equipo",
      done: "¡Muy bien! Enviaste los tres correos exactamente como lo hace el flujo.",
      rounds: [
        { email: "¿Dónde está mi pedido #1042?", route: "lookup", review: false,
          hint: "¡Casi! Este correo incluye un número de pedido, así que el flujo puede buscarlo.",
          win: "¡Correcto! Se encuentra el pedido, Claude redacta una respuesta con 97% de confianza y se envía automáticamente." },
        { email: "¿Dónde está mi pedido?", route: "ask",
          hint: "¡Casi! Es sobre un pedido, pero todavía no hay número para buscar.",
          win: "¡Correcto! Sin número de pedido, el flujo le escribe al cliente para pedírselo. No hace falta IA." },
        { email: "¿Puedo cambiar mi dirección de envío?", route: "answer", review: true,
          hint: "¡Casi! No es sobre un pedido específico, así que el flujo revisa la guía de respuestas.",
          win: "¡Correcto! Claude redacta una respuesta con la guía, pero la confianza es del 82%, así que el equipo la revisa primero." }
      ]
    },
    it: {
      label: "Nuova email", next: "Email successiva", again: "Gioca ancora",
      targets: { lookup: "Cerca ordine", ask: "Chiedi n. ordine", answer: "Guida risposte" },
      claude: "Claude scrive", sent: "Inviata ✓", review: "Revisione del team",
      done: "Brava! Hai smistato tutte e tre le email esattamente come fa il flusso.",
      rounds: [
        { email: "Dov'è il mio ordine #1042?", route: "lookup", review: false,
          hint: "Quasi! Questa email contiene un numero d'ordine, quindi il flusso può cercarlo.",
          win: "Giusto! L'ordine viene trovato, Claude scrive una risposta con affidabilità del 97% e viene inviata in automatico." },
        { email: "Dov'è il mio ordine?", route: "ask",
          hint: "Quasi! Riguarda un ordine, ma non c'è ancora un numero da cercare.",
          win: "Giusto! Senza numero d'ordine, il flusso scrive al cliente per chiederlo. Nessuna IA necessaria." },
        { email: "Posso cambiare l'indirizzo di spedizione?", route: "answer", review: true,
          hint: "Quasi! Non riguarda un ordine specifico, quindi il flusso controlla la guida risposte.",
          win: "Giusto! Claude scrive una risposta dalla guida, ma l'affidabilità è dell'82%, quindi il team la controlla prima." }
      ]
    }
  };

  const board = demo.querySelector(".demo-board");
  const line = demo.querySelector(".demo-line");
  const handle = demo.querySelector(".demo-handle");
  const emailLabel = demo.querySelector(".demo-email-label");
  const emailText = demo.querySelector(".demo-email-text");
  const targets = demo.querySelectorAll(".demo-target");
  const after = demo.querySelector(".demo-after");
  const status = demo.querySelector(".demo-status");
  const nextBtn = demo.querySelector(".demo-next");
  let round = 0, solved = false, lockedTarget = null, dragging = false;

  function t() {
    const lang = document.documentElement.lang;
    return text[lang] || text.en;
  }

  function point(el, side) {
    const b = board.getBoundingClientRect(), r = el.getBoundingClientRect();
    if (side === "handle") return { x: r.left + r.width / 2 - b.left, y: r.top + r.height / 2 - b.top };
    const stacked = window.matchMedia("(max-width: 640px)").matches;
    return stacked ? { x: r.left + r.width / 2 - b.left, y: r.top - b.top }
                   : { x: r.left - b.left, y: r.top + r.height / 2 - b.top };
  }

  function draw(to) {
    const from = point(handle, "handle");
    const stacked = window.matchMedia("(max-width: 640px)").matches;
    const d = stacked
      ? "M" + from.x + "," + from.y + " C" + from.x + "," + (from.y + 40) + " " + to.x + "," + (to.y - 40) + " " + to.x + "," + to.y
      : "M" + from.x + "," + from.y + " C" + (from.x + 60) + "," + from.y + " " + (to.x - 60) + "," + to.y + " " + to.x + "," + to.y;
    line.setAttribute("d", d);
  }

  function render() {
    const tx = t(), r = tx.rounds[round];
    emailLabel.textContent = tx.label;
    emailText.textContent = "\u201C" + r.email + "\u201D";
    targets.forEach(function (b) { b.textContent = tx.targets[b.dataset.route]; });
    nextBtn.textContent = round === tx.rounds.length - 1 ? tx.again : tx.next;
  }

  function reset() {
    solved = false; lockedTarget = null;
    line.setAttribute("d", ""); line.classList.remove("locked");
    targets.forEach(function (b) { b.classList.remove("correct", "dim", "wrong", "hover"); });
    after.innerHTML = ""; status.textContent = ""; nextBtn.classList.remove("show");
    render();
  }

  function choose(target) {
    if (solved) return;
    const tx = t(), r = tx.rounds[round];
    if (target.dataset.route === r.route) {
      solved = true; lockedTarget = target;
      draw(point(target)); line.classList.add("locked");
      target.classList.add("correct");
      targets.forEach(function (b) { if (b !== target) b.classList.add("dim"); });
      const steps = r.route === "ask" ? [tx.sent] : [tx.claude, r.review ? tx.review : tx.sent];
      after.innerHTML = "";
      steps.forEach(function (s, i) {
        if (i > 0) { const a = document.createElement("span"); a.className = "arrow"; a.textContent = "→"; after.appendChild(a); }
        const el = document.createElement("span"); el.textContent = s;
        if (i === steps.length - 1) el.classList.add("final");
        after.appendChild(el);
      });
      after.querySelectorAll("span").forEach(function (el, i) {
        setTimeout(function () { el.classList.add("show"); }, 250 + i * 300);
      });
      setTimeout(function () {
        status.textContent = r.win + (round === tx.rounds.length - 1 ? " " + tx.done : "");
        nextBtn.classList.add("show");
      }, 250 + steps.length * 600);
    } else {
      line.setAttribute("d", "");
      target.classList.remove("wrong"); void target.offsetWidth; target.classList.add("wrong");
      status.textContent = r.hint;
    }
  }

  handle.addEventListener("pointerdown", function (e) {
    if (solved) return;
    dragging = true;
    handle.setPointerCapture(e.pointerId);
    e.preventDefault();
  });

  handle.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    const b = board.getBoundingClientRect();
    draw({ x: e.clientX - b.left, y: e.clientY - b.top });
    const over = document.elementFromPoint(e.clientX, e.clientY);
    targets.forEach(function (tgt) { tgt.classList.toggle("hover", tgt === (over && over.closest(".demo-target"))); });
  });

  handle.addEventListener("pointerup", function (e) {
    if (!dragging) return;
    dragging = false;
    targets.forEach(function (tgt) { tgt.classList.remove("hover"); });
    const over = document.elementFromPoint(e.clientX, e.clientY);
    const target = over && over.closest(".demo-target");
    if (target) choose(target); else line.setAttribute("d", "");
  });

  targets.forEach(function (b) { b.addEventListener("click", function () { choose(b); }); });

  nextBtn.addEventListener("click", function () {
    round = (round + 1) % t().rounds.length;
    reset();
  });

  window.addEventListener("resize", function () { if (lockedTarget) draw(point(lockedTarget)); });
  document.querySelectorAll("[data-set-lang], .lang-options button").forEach(function (b) {
    b.addEventListener("click", function () { setTimeout(reset, 0); });
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest(".lang-options button")) setTimeout(reset, 0);
  });

  reset();
})();

// Cybersecurity: 3-step "walk the attack" simulation (educational reenactment — all data fake, nothing captured)
(function () {
  var sim = document.querySelector(".cy-sim");
  if (!sim) return;
  var steps = sim.querySelectorAll(".sim-step");
  var cap = sim.querySelector(".sim-cap");
  var dots = sim.querySelectorAll(".sim-dots i");
  var restart = sim.querySelector(".sim-restart");
  var flBtn = sim.querySelector(".fl-btn");
  var flEmail = sim.querySelectorAll(".fl-in")[0];
  var flPw = sim.querySelectorAll(".fl-in")[1];
  var crackBtn = sim.querySelector(".sim-crack");
  var flash = sim.querySelector(".sim-flash");
  var term = sim.querySelector(".term-out");
  var termForm = sim.querySelector(".term-live");
  var termIn = sim.querySelector(".term-in");
  var termCaret = sim.querySelector(".term-caret");
  var boom = sim.querySelector(".crack-boom");
  var COMBOS = ["Summer2026","summer2026!","Summer2027","S*mmer2026","Summer26!","Summ3r2026!"];
  var timers = [];
  var CAP = { en:["Step 1 · You're the employee. A fake email sent you here. Press Sign in — it autofills your username and password.","Step 2 · Now you're the attacker. The stolen login lands in your sheet — the password is scrambled into a hash.","Step 3 · One cracked password becomes a master key for every other login."],
              es:["Paso 1 · Eres el empleado. Un correo falso te trajo aquí. Pulsa Iniciar sesión — rellena solo tu usuario y contraseña.","Paso 2 · Ahora eres el atacante. El acceso robado aparece en tu hoja — la contraseña está convertida en un hash.","Paso 3 · Una contraseña descifrada se vuelve una llave maestra para los demás accesos."],
              it:["Passo 1 · Sei il dipendente. Un'email falsa ti ha portato qui. Premi Accedi — compila da solo utente e password.","Passo 2 · Ora sei l'attaccante. L'accesso rubato finisce nel tuo foglio — la password è trasformata in un hash.","Passo 3 · Una password craccata diventa una chiave universale per ogni altro accesso."] };
  function lang(){ return CAP[document.documentElement.lang] ? document.documentElement.lang : "en"; }
  function clear(){ timers.forEach(clearTimeout); timers=[]; }

  function show(n){
    steps.forEach(function(s){ s.hidden = (+s.dataset.step !== n); });
    dots.forEach(function(d,i){ d.className = i < n ? "on" : ""; });
    cap.textContent = CAP[lang()][n-1];
    restart.hidden = (n === 1);
  }

  function typeInto(el, val, done){
    var i=0; el.value="";
    (function tick(){
      if(i<=val.length){ el.value = val.slice(0,i); i++; timers.push(setTimeout(tick,45)); }
      else if(done) done();
    })();
  }

  function reset(){
    clear();
    flEmail.value=""; flPw.value=""; flBtn.disabled=false;
    term.textContent="";
    if (flash){ flash.hidden=true; flash.classList.remove("on"); }
    if (termIn){ termIn.value=""; termIn.readOnly=false; }
    if (termCaret) termCaret.hidden=false;
    if (boom){ boom.hidden=true; boom.innerHTML=""; }
    show(1);
  }

  flBtn.addEventListener("click", function(){
    flBtn.disabled=true;
    typeInto(flEmail, "h.john@hireme.com", function(){
      typeInto(flPw, "Summer2026!", function(){
        // Obvious "you got hacked" flash, then reveal the attacker's sheet
        timers.push(setTimeout(function(){
          if (flash){ flash.hidden=false; void flash.offsetWidth; flash.classList.add("on"); }
          timers.push(setTimeout(function(){
            if (flash){ flash.classList.remove("on"); flash.hidden=true; }
            show(2);
          }, 1500));
        }, 400));
      });
    });
  });

  if (crackBtn) crackBtn.addEventListener("click", function(){
    show(3);
    if (termIn) timers.push(setTimeout(function(){ try { termIn.focus(); } catch(e){} }, 80));
  });

  function burstCombos(){
    if (!boom) return;
    boom.innerHTML = "";
    COMBOS.forEach(function(c){
      var s = document.createElement("span");
      s.className = "combo"; s.textContent = c;
      s.style.animationDelay = (Math.random()*0.35).toFixed(2) + "s";
      boom.appendChild(s);
    });
    boom.hidden = false;
  }

  function runCrack(){
    if (!termIn || termIn.readOnly) return;
    clear();
    termIn.readOnly = true;
    if (termCaret) termCaret.hidden = true;
    var lines=[
      "Loaded 1 hash (raw-MD5):",
      "  e56f3bb5392369b6468e744ab1da078b",
      "  trying  password1",
      "  trying  Welcome1",
      "  trying  Summer2025",
      '  [+] CRACKED:  "Summer2026!"   (3s)',
      "",
      "$ generating password variations for other logins…"
    ];
    var out=[], i=0;
    (function tick(){
      if(i<lines.length){
        var warn = lines[i].indexOf("[+]")>-1;
        out.push("<span"+(warn?' class="warn"':"")+">"+lines[i].replace(/</g,"&lt;")+"</span>");
        term.innerHTML = out.join("\n"); i++;
        timers.push(setTimeout(tick, 280));
      } else {
        // BOOM — the whole grid of guesses pops up at once
        timers.push(setTimeout(function(){
          burstCombos();
          timers.push(setTimeout(function(){
            var note = document.createElement("p");
            note.className = "boom-note";
            note.textContent = "One password → keys to email, bank, and social media.";
            boom.appendChild(note);
          }, 700));
        }, 250));
      }
    })();
  }

  if (termForm) termForm.addEventListener("submit", function(e){ e.preventDefault(); runCrack(); });
  if (termIn) termIn.addEventListener("keydown", function(e){ if (e.key === "Enter"){ e.preventDefault(); runCrack(); } });

  restart.addEventListener("click", reset);
  document.querySelectorAll("[data-set-lang], .lang-options button").forEach(function(b){
    b.addEventListener("click", function(){ setTimeout(function(){ cap.textContent = CAP[lang()][[].indexOf.call(steps, [].find.call(steps,function(s){return !s.hidden;}))]; },0); });
  });
  reset();
})();

/* Presentation slide viewer (cyber page) */
(function(){
  var deck = document.querySelector(".cy-deck");
  if (!deck) return;
  var img = deck.querySelector(".deck-slide");
  var counter = deck.querySelector(".deck-counter");
  var total = 6, cur = 1;
  function show(n){
    cur = ((n - 1) % total + total) % total + 1;
    img.src = "slides/slide-" + cur + ".jpg";
    img.alt = "Presentation slide " + cur;
    counter.textContent = cur + " / " + total;
  }
  var prev = deck.querySelector(".deck-prev"), next = deck.querySelector(".deck-next");
  if (prev) prev.addEventListener("click", function(){ show(cur - 1); });
  if (next) next.addEventListener("click", function(){ show(cur + 1); });
  show(1);
})();

/* ===== Interactive workflow tour (project.html) ===== */
(function () {
  var tour = document.getElementById("flow-tour");
  var cap = document.getElementById("flow-caption");
  if (!tour || !cap) return;

  var IMG_W = 1515, IMG_H = 635;
  var stage = tour.querySelector(".tour-stage");
  var ring = tour.querySelector(".tour-ring");
  var frame = tour.querySelector(".tour-frame");
  var elStep = cap.querySelector(".tour-step");
  var elTitle = cap.querySelector(".tour-title");
  var elText = cap.querySelector(".tour-text");

  // Overview is index 0. Each node: center (cx,cy), box (w,h) in native image px, zoom z.
  var NODES = [
    { cx: 757, cy: 317, w: 0, h: 0, z: 1,
      t: { en: "The whole flow",
           es: "El flujo completo",
           it: "L'intero flusso" },
      d: { en: "Every box is a node: a trigger, a decision, a lookup, or an action. The green path is a test email making it all the way through.",
           es: "Cada caja es un nodo: un disparador, una decisión, una búsqueda o una acción. El camino verde es un correo de prueba que recorre todo el flujo.",
           it: "Ogni riquadro è un nodo: un trigger, una decisione, una ricerca o un'azione. Il percorso verde è un'email di prova che attraversa tutto il flusso." } },
    { cx: 79, cy: 53, w: 115, h: 95, z: 2.9,
      t: { en: "Email trigger (IMAP)",
           es: "Disparador de correo (IMAP)",
           it: "Trigger email (IMAP)" },
      d: { en: "It starts here. A new email lands in the connected inbox and kicks off the whole flow automatically, so no one has to sit there watching it.",
           es: "Todo empieza aquí. Un correo nuevo llega a la bandeja conectada y arranca el flujo automáticamente, así nadie tiene que estar vigilándola.",
           it: "Tutto parte da qui. Una nuova email arriva nella casella collegata e avvia il flusso in automatico, così nessuno deve stare lì a controllare." } },
    { cx: 412, cy: 58, w: 105, h: 100, z: 2.9,
      t: { en: "Normalize the email",
           es: "Normalizar el correo",
           it: "Normalizza l'email" },
      d: { en: "This puts every incoming email into the same simple format, so the rest of the flow always knows where to find the sender and the message.",
           es: "Pone cada correo entrante en el mismo formato simple, para que el resto del flujo siempre sepa dónde encontrar al remitente y el mensaje.",
           it: "Mette ogni email in arrivo nello stesso formato semplice, così il resto del flusso sa sempre dove trovare il mittente e il messaggio." } },
    { cx: 269, cy: 426, w: 105, h: 95, z: 2.9,
      t: { en: "Is this about an order?",
           es: "¿Es sobre un pedido?",
           it: "Riguarda un ordine?" },
      d: { en: "First decision. The flow checks what the email is actually asking. If it's not about an order, it goes to the canned responses instead.",
           es: "Primera decisión. El flujo revisa qué pide el correo. Si no es sobre un pedido, pasa a las respuestas predefinidas.",
           it: "Prima decisione. Il flusso controlla cosa chiede l'email. Se non riguarda un ordine, passa alle risposte predefinite." } },
    { cx: 403, cy: 478, w: 105, h: 105, z: 2.9,
      t: { en: "Canned responses",
           es: "Respuestas predefinidas",
           it: "Risposte predefinite" },
      d: { en: "The path for general questions. Approved answers are handed to Claude, so the reply is based on them instead of made up.",
           es: "El camino para las preguntas generales. Claude recibe respuestas aprobadas, así la respuesta se basa en ellas y no se inventa nada.",
           it: "Il percorso per le domande generali. Claude riceve risposte approvate, così la risposta si basa su quelle e non è inventata." } },
    { cx: 393, cy: 302, w: 105, h: 95, z: 2.9,
      t: { en: "Is there an order number?",
           es: "¿Hay número de pedido?",
           it: "C'è un numero d'ordine?" },
      d: { en: "If it is about an order, does the email already include an order number? That decides whether the flow can look anything up yet.",
           es: "Si es sobre un pedido, ¿el correo ya incluye el número? De eso depende si el flujo ya puede buscar algo.",
           it: "Se riguarda un ordine, l'email include già il numero? Da questo dipende se il flusso può già cercare qualcosa." } },
    { cx: 545, cy: 374, w: 105, h: 105, z: 2.9,
      t: { en: "Ask for the order number",
           es: "Pedir el número de pedido",
           it: "Chiedi il numero d'ordine" },
      d: { en: "No order number? This emails the customer back to ask for one. No AI needed.",
           es: "¿No hay número de pedido? Este nodo le escribe al cliente para pedírselo. No hace falta IA.",
           it: "Manca il numero d'ordine? Questo nodo scrive al cliente per chiederlo. Nessuna IA necessaria." } },
    { cx: 479, cy: 222, w: 115, h: 105, z: 2.9,
      t: { en: "Pull the order number",
           es: "Extraer el número de pedido",
           it: "Estrai il numero d'ordine" },
      d: { en: "Got a number? This node pulls it right out of the email text so the next step can look it up.",
           es: "¿Hay número? Este nodo lo extrae del texto del correo para que el siguiente paso pueda buscarlo.",
           it: "C'è un numero? Questo nodo lo estrae dal testo dell'email così il passo successivo può cercarlo." } },
    { cx: 593, cy: 234, w: 105, h: 95, z: 2.9,
      t: { en: "Order lookup (mock data)",
           es: "Búsqueda del pedido (datos de prueba)",
           it: "Ricerca ordine (dati di prova)" },
      d: { en: "This finds the matching order. It uses made-up orders, so the whole flow runs without touching real customer data.",
           es: "Encuentra el pedido correspondiente. Usa pedidos ficticios, así todo el flujo funciona sin tocar datos reales de clientes.",
           it: "Trova l'ordine corrispondente. Usa ordini inventati, così tutto il flusso funziona senza toccare dati reali dei clienti." } },
    { cx: 717, cy: 234, w: 105, h: 95, z: 2.9,
      t: { en: "Did we find it?",
           es: "¿Lo encontramos?",
           it: "L'abbiamo trovato?" },
      d: { en: "A quick check: did the lookup actually find that order? Two paths open up from here.",
           es: "Una comprobación rápida: ¿la búsqueda encontró el pedido? Desde aquí se abren dos caminos.",
           it: "Un controllo rapido: la ricerca ha trovato l'ordine? Da qui si aprono due strade." } },
    { cx: 869, cy: 188, w: 210, h: 230, z: 2.1,
      t: { en: "Hand Claude the facts",
           es: "Dar los hechos a Claude",
           it: "Passa i fatti a Claude" },
      d: { en: "Either way, Claude gets the real result: “found it, here are the details” or “couldn't find it.” That way the reply is grounded in facts, not guessed.",
           es: "En ambos casos, Claude recibe el resultado real: “lo encontré, estos son los datos” o “no lo encontré”. Así la respuesta se basa en hechos, no en suposiciones.",
           it: "In entrambi i casi, Claude riceve il risultato reale: “trovato, ecco i dettagli” o “non trovato”. Così la risposta si basa sui fatti, non su supposizioni." } },
    { cx: 1069, cy: 416, w: 155, h: 80, z: 2.8,
      t: { en: "Claude writes the reply",
           es: "Claude escribe la respuesta",
           it: "Claude scrive la risposta" },
      d: { en: "The AI node. Claude drafts a reply from everything gathered so far: the order details or the approved answer.",
           es: "El nodo de IA. Claude redacta una respuesta con todo lo reunido hasta ahora: los datos del pedido o la respuesta aprobada.",
           it: "Il nodo IA. Claude scrive una risposta con tutto ciò che è stato raccolto: i dettagli dell'ordine o la risposta approvata." } },
    { cx: 1173, cy: 273, w: 110, h: 95, z: 2.9,
      t: { en: "Parse Claude's answer",
           es: "Leer la respuesta de Claude",
           it: "Leggi la risposta di Claude" },
      d: { en: "Claude answers in JSON, a structured format. This code node reads it and separates the pieces so the next step can use the confidence score.",
           es: "Claude responde en JSON, un formato estructurado. Este nodo de código lo lee y separa las partes para que el siguiente paso pueda usar el nivel de confianza.",
           it: "Claude risponde in JSON, un formato strutturato. Questo nodo di codice lo legge e separa le parti così il passo successivo può usare il punteggio di affidabilità." } },
    { cx: 1250, cy: 450, w: 130, h: 105, z: 2.8,
      t: { en: "The 95% confidence gate",
           es: "El filtro de confianza del 95%",
           it: "Il filtro di affidabilità al 95%" },
      d: { en: "My safety net. A reply only sends by itself if it scores 95% or higher, so a person stays in the loop for anything shaky.",
           es: "Mi red de seguridad. Una respuesta solo se envía sola si alcanza el 95% o más; así una persona revisa cualquier caso dudoso.",
           it: "La mia rete di sicurezza. Una risposta parte da sola solo se raggiunge il 95% o più, così una persona controlla i casi incerti." } },
    { cx: 1381, cy: 422, w: 140, h: 275, z: 1.9,
      t: { en: "Send, or alert the team",
           es: "Enviar, o avisar al equipo",
           it: "Invia, o avvisa il team" },
      d: { en: "High confidence → the reply goes straight to the customer. Low confidence → the team gets an email to review it first. That's the whole loop, start to finish.",
           es: "Confianza alta → la respuesta va directa al cliente. Confianza baja → el equipo recibe un correo para revisarla antes. Ese es el ciclo completo, de principio a fin.",
           it: "Affidabilità alta → la risposta va dritta al cliente. Affidabilità bassa → il team riceve un'email per controllarla prima. Questo è l'intero ciclo, dall'inizio alla fine." } }
  ];
  var TOTAL = NODES.length - 1; // node count, excluding overview
  var cur = 0;

  function lng() {
    var l = document.documentElement.lang;
    return (l === "es" || l === "it") ? l : "en";
  }
  function ovLabel() {
    var l = lng();
    return l === "es" ? "Vista general" : l === "it" ? "Panoramica" : "Overview";
  }

  // Build numbered, clickable badges over each node (overview interaction)
  NODES.forEach(function (n, i) {
    if (i === 0) return;
    var hs = document.createElement("button");
    hs.type = "button";
    hs.className = "tour-badge";
    hs.textContent = i;
    hs.style.left = (n.cx / IMG_W * 100) + "%";
    hs.style.top = (n.cy / IMG_H * 100) + "%";
    hs.setAttribute("aria-label", "Zoom to step " + i + ": " + n.t.en);
    hs.addEventListener("click", function () { go(i); });
    stage.appendChild(hs);
  });

  function go(i) {
    cur = (i + NODES.length) % NODES.length;
    var n = NODES[cur];
    var fw = frame.clientWidth, fh = frame.clientHeight;
    var factor = fw / IMG_W;
    var z = n.z;
    var tx = fw / 2 - z * n.cx * factor;
    var ty = fh / 2 - z * n.cy * factor;
    stage.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + z + ")";
    tour.classList.toggle("is-overview", cur === 0);

    if (cur === 0) {
      ring.style.width = "0px";
      ring.style.height = "0px";
    } else {
      ring.style.width = (n.w * factor * z) + "px";
      ring.style.height = (n.h * factor * z) + "px";
    }
    render();
  }

  function render() {
    var n = NODES[cur], l = lng();
    cap.classList.toggle("is-hidden", cur === 0);
    elStep.textContent = cur === 0 ? ovLabel() : (cur + " / " + TOTAL);
    elTitle.textContent = n.t[l];
    elText.textContent = n.d[l];
    cap.classList.remove("pop"); void cap.offsetWidth; cap.classList.add("pop");
  }

  document.querySelector(".tour-prev").addEventListener("click", function () {
    go(cur <= 1 ? TOTAL : cur - 1);
  });
  document.querySelector(".tour-next").addEventListener("click", function () {
    go(cur >= TOTAL ? 1 : cur + 1);
  });

  frame.setAttribute("tabindex", "0");
  frame.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur >= TOTAL ? 1 : cur + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur <= 1 ? TOTAL : cur - 1); }
  });

  // Re-render captions + re-fit the current node when language or size changes
  new MutationObserver(function () { render(); }).observe(
    document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt); rt = setTimeout(function () {
      if (!tour.classList.contains("not-started")) go(cur);
    }, 150);
  });

  var startBtn = tour.querySelector(".tour-start");
  if (startBtn) startBtn.addEventListener("click", function () {
    tour.classList.remove("not-started");
    var top = document.querySelector(".tour-top");
    if (top) top.classList.remove("is-hidden");
    go(1);
  });
})();
