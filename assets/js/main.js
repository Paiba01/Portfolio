/* ----- NAVIGATION BAR FUNCTION ----- */
    function myMenuFunction(){
      var menuBtn = document.getElementById("myNavMenu");

      if(menuBtn.className === "nav-menu"){
        menuBtn.className += " responsive";
      } else {
        menuBtn.className = "nav-menu";
      }
    }
    
    function closeMenuOnNavigate() {
      // Obtener el elemento sidebar
      var sidebar = document.querySelector(".sidebar");
      
      // Verificar si estamos en modo móvil (si el sidebar tiene la clase active)
      if(sidebar && sidebar.classList.contains("active")) {
        // Quitar la clase active para cerrar el sidebar
        sidebar.classList.remove("active");
      }
    }
    
    // Agregar event listeners a todos los enlaces de navegación cuando la página se carga
    document.addEventListener("DOMContentLoaded", function() {
      // Seleccionar todos los enlaces de navegación en el sidebar
      var navLinks = document.querySelectorAll(".sidebar-link");
      
      // Agregar el evento click a cada enlace
      navLinks.forEach(function(link) {
        link.addEventListener("click", closeMenuOnNavigate);
      });
    });

/* ----- ADD SHADOW ON NAVIGATION BAR WHILE SCROLLING ----- */
    window.onscroll = function() {headerShadow()};

    function headerShadow() {
      const navHeader =document.getElementById("header");

      if (document.body.scrollTop > 50 || document.documentElement.scrollTop >  50) {

        navHeader.style.boxShadow = "0 1px 6px rgba(0, 0, 0, 0.1)";
        navHeader.style.height = "70px";
        navHeader.style.lineHeight = "70px";

      } else {

        navHeader.style.boxShadow = "none";
        navHeader.style.height = "90px";
        navHeader.style.lineHeight = "90px";

      }
    }


/* ----- TYPING EFFECT ----- */
   var typingEffect = new Typed(".typedText",{
      strings : ["Ingeniero de Software","Desarrollador Full-Stack"],
      loop : true,
      typeSpeed : 100, 
      backSpeed : 80,
      backDelay : 2000
   })


/* ----- ## -- SCROLL REVEAL ANIMATION -- ## ----- */
   const sr = ScrollReveal({
          origin: 'bottom',
          distance: '24px',
          duration: 700,
          reset: false
   })

  /* -- HOME -- */
  sr.reveal('.featured-name',{delay: 100})
  sr.reveal('.featured-text-info',{delay: 200})
  sr.reveal('.featured-stats',{delay: 250})
  sr.reveal('.featured-text-btn',{delay: 300})
  sr.reveal('.social_icons',{delay: 350})
  sr.reveal('.featured-image',{delay: 300})


  /* -- PROJECT / WORK CARDS -- */
  sr.reveal('.work-card',{interval: 120})

  /* -- HEADINGS -- */
  sr.reveal('.top-header',{})

/* ----- ## -- SCROLL REVEAL LEFT_RIGHT ANIMATION -- ## ----- */

  /* -- ABOUT INFO & CONTACT INFO -- */
  const srLeft = ScrollReveal({
    origin: 'bottom',
    distance: '24px',
    duration: 700,
    reset: false
  })

  srLeft.reveal('.about-info',{delay: 100})
  srLeft.reveal('.contact-info',{delay: 100})

  /* -- ABOUT SKILLS & FORM BOX -- */
  const srRight = ScrollReveal({
    origin: 'bottom',
    distance: '24px',
    duration: 700,
    reset: false
  })
  
  srRight.reveal('.skills-box',{delay: 100})
  srRight.reveal('.form-control',{delay: 100})
  
/* ----- TOGGLE SIDEBAR IN SMARTPHONE -----*/

function toggleSidebar() {
  const sidebar = document.querySelector(".sidebar");
  const toggleButton = document.querySelector(".sidebar-toggle");

  sidebar.classList.toggle("active"); // Alterna la clase para mostrar u ocultar la barra

  // Opcional: Mover el botón de menú cuando la barra está visible

}


/* ----- CHANGE ACTIVE LINK ----- */
  
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 50;
    const sectionId = current.getAttribute("id");

    // Seleccionar correctamente los enlaces en el sidebar
    const link = document.querySelector(`.sidebar-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      if (link) link.classList.add("active");
    } else {
      if (link) link.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", scrollActive);


/** Download CV */

  function downloadCV() {
      var lang = document.documentElement.lang === 'en' ? 'EN' : 'ES';
      var pathCV = 'assets/cv/CV-Pablo-Ibanez-' + lang + '.pdf';
      var linkTemp = document.createElement('a');

      linkTemp.href = pathCV;
      linkTemp.target = '_blank';
      linkTemp.download = 'CV-Pablo-Ibanez-' + lang + '.pdf';
      document.body.appendChild(linkTemp);
      linkTemp.click();

      document.body.removeChild(linkTemp);
}

/** Google Meet */

  function scheduleMeeting() {
    window.open('https://paiba.youcanbook.me/', '_blank');
  }

  // Add a click event to the button
  document.getElementById('scheduleMeetingBtn').addEventListener('click', scheduleMeeting);

/** Redirect Proyect */
function redirectProject(url) {
  window.location.href = url;
}

/** Translate */

var translations = {
  es: {
    language: "English",
    home: "Inicio",
    about: "Sobre mí",
    trajectory: "Trayectoria",
    projects: "Proyectos",
    contact: "Contacto",
    scheduleMeeting: "Programar Reunión",
    downloadCV: "Descargar CV",
    discoverMore: "Desliza!",
    name: "Pablo Ibañez Fdez-Delgado",
    developerDescription:
      "Full Stack Developer con <strong>3 años de experiencia</strong> construyendo y modernizando un SaaS de logística en producción. Desarrollo interfaces con <strong>React y TypeScript</strong> y APIs con Symfony, Laravel y PHP, y me mantengo al día de las formas más modernas de desarrollo, incluidas las herramientas de IA.",
    aboutMe:
      "Hola, soy Pablo Ibañez, un apasionado desarrollador web full stack con experiencia comprobada en el éxito de proyectos propios y en contribuciones clave al desarrollo digital de una reconocida empresa de logística y transporte. Mi habilidad para desenvolverme con soltura tanto en el front-end como en el back-end me permite adaptarme con facilidad a diferentes entornos y desafíos, siempre buscando soluciones innovadoras y eficaces.",
    footerText:
      "Todos los derechos reservados",
    paragraph1: 
      "Hola, soy Pablo Ibañez, Ingeniero Informático (mención en Ingeniería del Software) y Full Stack Developer con <strong>3 años de experiencia</strong> desarrollando y modernizando el SaaS de logística de Eurotransportcar, un producto en producción activa que usan a diario empresas del sector de la automoción.",
    paragraph2: 
      "Trabajo en todo el stack: en el frontend construyo interfaces responsive con <strong>React y TypeScript</strong>, componentes reutilizables y vistas basadas en datos que consumen nuestras propias APIs; en el backend diseño microservicios y endpoints REST con <strong>Symfony, Laravel y PHP</strong> sobre MySQL. He liderado varias integraciones B2B de principio a fin y la modernización del legacy (Symfony 2.8 → 6.4, PHP 7.1 → 8.1).",
    paragraph3: 
      "Soy pragmático y detallista: me importa la calidad del código, evitar regresiones y entregar software fiable. Por eso introduje tests de caracterización como red de seguridad para refactorizar código sin tests, y participo en todo el ciclo de vida del desarrollo: análisis, implementación, code review y despliegue.",
    databasesTitle: "Bases de datos",
    aiTitle: "Desarrollo asistido por IA",
    aiDescription: "Tengo un conocimiento profundo del proceso de desarrollo con IA y la integro en mi día a día: uso agentes de código como <strong>Claude Code</strong> y modelos de <strong>OpenAI</strong> para analizar código legacy, generar tests, refactorizar, revisar PRs y acelerar la entrega sin sacrificar calidad. Sé configurar estos agentes para cada proyecto: instrucciones de contexto (CLAUDE.md / AGENTS.md), <strong>skills</strong> personalizadas para tareas recurrentes, hooks y permisos. Así automatizo lo mecánico y dedico más tiempo a lo que aporta valor, sabiendo cuándo delegar en la IA, cómo darle buen contexto y cómo validar lo que produce.",
    aiSkillsTitle: "IA",
    aiAgents: "Configuración de agentes",
    microservices: "Microservicios",
    toolsTitle: "Herramientas",
    languagesTitle: "Idiomas",
    spanish: "Español",
    spanishLevel: "Nativo",
    english: "Inglés",
    eurotransportcarTitle: "Eurotransportcar servicios logísticos SL",
    eurotransportcarLocation: "Híbrido",
    eurotransportcarJobTitle: "Full Stack Developer",
    eurotransportcarDescription: "Desarrollo y mantenimiento del SaaS de logística principal de la empresa, en producción activa.",
    eurotransportcarStart: "Oct 2023",
    eurotransportcarDuration: "3 años",
    eurotransportcarBullet1: "Desarrollo el frontend del producto con <strong>React y TypeScript</strong>: interfaces responsive, componentes reutilizables y vistas basadas en datos que consumen nuestras propias APIs, conviviendo con vistas legacy en Twig/jQuery.",
    eurotransportcarBullet2: "Desarrollador principal en varias <strong>integraciones B2B</strong> con empresas del sector de la automoción, responsable del diseño y la entrega desde el análisis hasta producción.",
    eurotransportcarBullet3: "Diseño y construyo a diario <strong>microservicios y endpoints REST</strong> con Symfony, Laravel y PHP que dan soporte a estas integraciones y a funcionalidades internas.",
    eurotransportcarBullet4: "Sustituí flujos manuales con partners por integraciones automatizadas, mejorando la fiabilidad y reduciendo errores operativos.",
    eurotransportcarBullet5: "Estandaricé el formato de respuesta de la API REST en todos los endpoints, mejorando la consistencia y reduciendo el tiempo de integración de nuevos partners.",
    eurotransportcarBullet6: "Lideré la <strong>modernización del legacy</strong>: migración de Symfony 2.8 → 6.4 y PHP 7.1 → 8.1, introduciendo tests de caracterización como red de seguridad para refactorizar sin regresiones.",
    eurotransportcarBullet7: "Participo en todo el ciclo de desarrollo (análisis, implementación, code review y despliegue), organizando el trabajo en Jira/Monday.",
    eurotransportcarPracticesTitle: "Eurotransportcar servicios logísticos SL",
    eurotransportcarPracticesLocation: "Híbrido",
    eurotransportcarPracticesJobTitle: "Full-Stack (Prácticas)",
    eurotransportcarPracticesDescription: "Inicié mi carrera profesional realizando mi formación en la empresa líder en logística de transportes, donde tuve la oportunidad de explorar y trabajar con tecnologías más allá de lo aprendido en mi formación universitaria. Durante este período, amplié mis conocimientos prácticos y adquirí experiencia real en el desarrollo y mantenimiento de soluciones web, lo que me permitió consolidar habilidades clave y entender mejor las necesidades tecnológicas del sector.",
    universidadDeCordobaTitle: "Universidad de Córdoba",
    universidadDeCordobaLocation: "Córdoba",
    universidadDeCordobaJobTitle: "Ingeniería Informática",
    universidadDeCordobaDescription: "Grado en Ingeniería Informática con mención en Ingeniería del Software. Formación sólida en algoritmia, estructuras de datos, bases de datos y metodologías ágiles (Scrum), trabajando con Java, JavaScript, C, C++, SQL y Bash.",
    universidadDeCordobaTalk: "Nov 2026 · Volví como ponente invitado para contar a los estudiantes cómo construí <strong>Lookea</strong> con IA: del plano a producción con agentes de código.",
    universidadComplutenseDeMadridTitle: "Universidad Complutense de Madrid",
    universidadComplutenseDeMadridLocation: "Remoto",
    universidadComplutenseDeMadridJobTitle: "Desarrollo de Apps Móviles",
    universidadComplutenseDeMadridYear: "2022",
    universidadComplutenseDeMadridDescription: "En el curso, absorbiendo conocimientos y herramientas clave, exploré a fondo el desarrollo de aplicaciones móviles. Desde la creación de interfaces llamativas hasta la implementación de funciones dinámicas, adquirí habilidades esenciales que ahora me permiten dar vida a ideas innovadoras en el mundo de las apps móviles.",
    universidadDeAlicanteTitle: "Universidad de Alicante",
    universidadDeAlicanteLocation: "Remoto",
    universidadDeAlicanteJobTitle: "Introducción al Desarrollo Web",
    universidadDeAlicanteDescription: "En el curso de Introducción al Desarrollo Web, adquirí los fundamentos esenciales para construir experiencias web. Exploré conceptos clave y me sumergí en herramientas indispensables como HTML, CSS y JavaScript.",
    institutoNacionalDeCiberseguridadTitle: "Instituto Nacional de Ciberseguridad",
    institutoNacionalDeCiberseguridadLocation: "Remoto",
    institutoNacionalDeCiberseguridadJobTitle: "Ciberseguridad Teletrabajando",
    institutoNacionalDeCiberseguridadDescription: "En el curso de Ciberseguridad en el Teletrabajo, me sumergí en las estrategias esenciales para proteger la información en entornos remotos. Desde técnicas de prevención de amenazas hasta prácticas de seguridad digital, adquirí conocimientos sólidos para salvaguardar la integridad de los datos en el mundo del teletrabajo.",
    fpEyebrow: "En producción",
    lookeaTagline: "Tu armario, en tu bolsillo.",
    lookeaDescription: "PWA <em>mobile-first</em> para digitalizar tu armario, montar outfits, preparar la maleta y pedir opinión a tus amigos antes de salir de casa. La he diseñado, desarrollado y desplegado de principio a fin, y está probada con usuarios reales.",
    lookeaF1Title: "Armario",
    lookeaF1: "Una prenda en tres toques. La foto es opcional y el fondo se elimina en el propio móvil.",
    lookeaF2Title: "Outfits",
    lookeaF2: "Conjuntos deslizando filas por zona del cuerpo, o uno propuesto al azar respetando lo que fijes.",
    lookeaF3Title: "Maleta",
    lookeaF3: "Calcula volumen y peso aproximados y se prepara con un checklist que tachas deslizando.",
    lookeaF4Title: "Estilista con IA",
    lookeaF4: "Aprende tus gustos con un cuestionario y cada «me gusta» o «no me gusta», y te propone outfits con tu propia ropa.",
    lookeaProcess: "<i class=\"uil uil-sitemap\" aria-hidden=\"true\"></i> Desarrollo <em>spec-driven</em> con Claude Code: especificación viva, glosario de dominio y ADRs. Lógica de negocio aislada del framework y cubierta por tests, aislamiento de datos entre usuarios y despliegue propio en VPS con Docker, nginx y Cloudflare.",
    lookeaInstallable: "Instalable",
    lookeaCta: "Probar Lookea",
    handStarTagline: "Fantasy de balonmano: ligas federadas y clubes.",
    handStarDescription: "Eliges una liga federada, o el club de tu barrio, creas una partida con tus amigos, fichas jugadores reales, alineas un siete cada jornada y sumas puntos según lo que pasa en la pista. Antes se llamaba ProHand: lo he rehecho desde cero y ya está en producción.",
    handStarF1Title: "Ligas públicas",
    handStarF1: "Competiciones federadas senior con todos sus equipos: cualquiera crea una partida y la comparte con un código.",
    handStarF2Title: "Mercado y alineación",
    handStarF2: "Fichajes con presupuesto y precios que suben o bajan según el rendimiento de cada jugador.",
    handStarF3Title: "Actas en PDF",
    handStarF3: "Se sube el acta oficial del partido y la aplicación la lee para puntuar a cada jugador.",
    handStarF4Title: "Zona de clubes",
    handStarF4: "Un club lleva sus equipos de alevín a senior, con perfiles de menores dentro de la cuenta del tutor.",
    handStarProcess: "<i class=\"uil uil-sitemap\" aria-hidden=\"true\"></i> Especificación viva con cada decisión marcada, puntuación separada de la interfaz, tests unitarios y end-to-end con Playwright, scripts en Python para las plantillas de Excel y despliegue propio con Docker.",
    handStarCta: "Probar HandStar",
    habTagline: "De la encuesta a la liquidación.",
    habDescription: "Designaciones arbitrales de balonmano. Resuelve el ciclo de cada semana: se pregunta a los árbitros cuándo pueden, el delegado reparte los partidos y se publica el resultado. Después, cada árbitro ve lo que cobra y la delegación liquida el mes. Sustituye a los mensajes y las hojas de cálculo, y la usan árbitros y administradores.",
    habF1Title: "Disponibilidad",
    habF1: "Encuesta semanal automática por correo, que se contesta desde el móvil sin iniciar sesión.",
    habF2Title: "Designaciones",
    habF2: "Propone candidatos y avisa de incompatibilidades sin bloquear: la última palabra es del delegado.",
    habF3Title: "Liquidación",
    habF3: "Derechos, dietas y kilometraje por partido, con informe en PDF, Excel y cierre de mes.",
    habF4Title: "Comunidad",
    habF4: "Tablón, cortes de vídeo, ranking y estadísticas para que los árbitros entren cada semana.",
    habProcess: "<i class=\"uil uil-sitemap\" aria-hidden=\"true\"></i> Monorepo con API en NestJS y TypeORM sobre MySQL, y web en React con Vite, Tailwind y shadcn/ui. Las reglas de balonmano viven aparte del framework, cada una con sus tests. Desplegada con Docker y nginx, con una demo pública sin cuenta.",
    habNoAccount: "Sin cuenta",
    habCta: "Probar la demo",
    otherProjects: "Otros proyectos",
    inProduction: "En producción",
    newBadge: "Nuevo",
    privateRepo: "Repositorio privado",
    arenaAllyTitle: "ArenaAlly",
    arenaAllyDescription: "Aplicación web para la gestión de competiciones de la Federación de Balonmano",
    wordleTitle: "Wordle",
    wordleDescription: "Aplicación web del famoso juego de adivinar palabras",
    ucoDexTitle: "UcoDex",
    ucoDexDescription: "Aplicación móvil de una enciclopedia Pokémon",
    gestorDeCriticasTitle: "Gestor de críticas",
    gestorDeCriticasDescription: "Aplicación web de gestión de críticas",
    calculadoraTitle: "Calculadora",
    calculadoraDescription: "Aplicación de escritorio de una calculadora",
    editorTitle: "Editor",
    editorDescription: "Aplicación de escritorio de un editor de texto",
    adivinarRefranesTitle: "Adivinar refranes",
    adivinarRefranesDescription: "Juego de refranes mediante socket",
    tresEnRayaTitle: "Tres en Raya",
    tresEnRayaDescription: "Famoso juego del tres en raya", 
    portfolioTitle: "Portfolio Personal",
    portfolioDescription: "Proyecto de este portfolio",    
    contactSubtitle: "¿Tienes un proyecto en mente? ¡Contáctame desde aquí!",
    contactInfoTitle: "Mis datos",
    contactPhone: "Teléfono: 693 328 312",
    contactEmail: "Correo electrónico: paiba.dev@gmail.com",
    contactFormTitle: "Envíame un mensaje",
    nombrePlaceholder: "Nombre",
    correoPlaceholder: "Correo electrónico",
    mensajePlaceholder: "Mensaje",
    contactSubmitButton: "Enviar",
    qualityTitle: "Calidad",
    qualityDescription: "Trabajos de alta calidad",
    innovationTitle: "Innovación",
    innovationDescription: "Ideas frescas",
    collaborationTitle: "Colaboración",
    collaborationDescription: "Colaboramos para el éxito",
    statsProjects: "Proyectos",
    statsTech: "Tecnologías",
    statsExperience: "Años de experiencia",
    viewCode: "Ver código",
    present: "Actualidad",
    formSuccess: "¡Mensaje enviado! Te responderé pronto.",
    formError: "No se pudo enviar. Inténtalo de nuevo o escríbeme por correo.",
    formSending: "Enviando...",
  },
  en: {
    language: "Español",
    home: "Home",
    about: "About Me",
    trajectory: "Trajectory",
    projects: "Projects",
    contact: "Contact",
    scheduleMeeting: "Schedule Meeting",
    downloadCV: "Download CV",
    discoverMore: "Slide!",
    name: "Pablo Ibañez Fdez-Delgado",
    developerDescription:
      "Full Stack Developer with <strong>3 years of experience</strong> building and modernizing a production logistics SaaS. I build interfaces with <strong>React and TypeScript</strong> and APIs with Symfony, Laravel and PHP, and I keep up to date with the latest development practices, including AI tooling.",
    aboutMe:
      "Hello, I'm Pablo Ibañez, a passionate full stack web developer with proven experience in the success of my own projects and in key contributions to the digital development of a renowned logistics and transport company. My ability to be fluent in both front-end and back-end allows me to easily adapt to different environments and challenges, always looking for innovative and effective solutions.",
    footerText:
      "All rights reserved",
    paragraph1: 
      "Hi, I'm Pablo Ibañez, a Computer Engineer (Software Engineering major) and Full Stack Developer with <strong>3 years of experience</strong> building and modernizing Eurotransportcar's logistics SaaS, a product in active production used daily by companies in the automotive sector.",
    paragraph2: 
      "I work across the whole stack: on the frontend I build responsive interfaces with <strong>React and TypeScript</strong>, reusable components and data-driven views consuming our own APIs; on the backend I design microservices and REST endpoints with <strong>Symfony, Laravel and PHP</strong> on top of MySQL. I have led several end-to-end B2B integrations and the legacy modernization (Symfony 2.8 → 6.4, PHP 7.1 → 8.1).",
    paragraph3: 
      "I'm pragmatic and detail-oriented, with a strong focus on code quality, regression safety and shipping reliable software. That's why I introduced characterization tests as a safety net to refactor untested code, and I take part in the full SDLC: analysis, implementation, code review and deployment.",
    databasesTitle: "Databases",
    aiTitle: "AI-assisted development",
    aiDescription: "I have deep knowledge of the AI-assisted development process and use it every day: I work with coding agents like <strong>Claude Code</strong> and <strong>OpenAI</strong> models to analyze legacy code, generate tests, refactor, review PRs and speed up delivery without sacrificing quality. I know how to set up these agents for each project: context instructions (CLAUDE.md / AGENTS.md), custom <strong>skills</strong> for recurring tasks, hooks and permissions. That way I automate the mechanical work and spend more time where it adds value, knowing when to delegate to AI, how to give it the right context and how to validate its output.",
    aiSkillsTitle: "AI",
    aiAgents: "Agent configuration",
    microservices: "Microservices",
    toolsTitle: "Tools",
    languagesTitle: "Languages",
    spanish: "Spanish",
    spanishLevel: "Native",
    english: "English",
    eurotransportcarTitle: "Eurotransportcar servicios logísticos SL",
    eurotransportcarLocation: "Hybrid",
    eurotransportcarJobTitle: "Full Stack Developer",
    eurotransportcarDescription: 
      "Development and maintenance of the company's core logistics SaaS, in active production.",
    eurotransportcarStart: "Oct 2023",
    eurotransportcarDuration: "3 years",
    eurotransportcarBullet1: "Build the product's frontend with <strong>React and TypeScript</strong>: responsive interfaces, reusable components and data-driven views consumed from our own APIs, alongside legacy Twig/jQuery views.",
    eurotransportcarBullet2: "Lead developer on several <strong>B2B integrations</strong> with companies in the automotive sector, owning design and delivery from analysis to production.",
    eurotransportcarBullet3: "Design and build <strong>microservices and REST endpoints</strong> daily with Symfony, Laravel and PHP, powering these integrations and internal features.",
    eurotransportcarBullet4: "Replaced manual partner workflows with automated integrations, improving reliability and reducing operational errors.",
    eurotransportcarBullet5: "Standardized the REST API response format across all endpoints, improving consistency and reducing integration time for new partners.",
    eurotransportcarBullet6: "Led the <strong>legacy modernization</strong>: migration path from Symfony 2.8 → 6.4 and PHP 7.1 → 8.1, introducing characterization tests as a safety net to refactor without regressions.",
    eurotransportcarBullet7: "Take part in the full SDLC (analysis, implementation, code review and deployment), organizing daily work in Jira/Monday.",
    eurotransportcarPracticesTitle: "Eurotransportcar servicios logísticos SL",
    eurotransportcarPracticesLocation: "Hybrid",
    eurotransportcarPracticesJobTitle: "Full-Stack (Internship)",
    eurotransportcarPracticesDescription: 
      "I started my professional career training at the leading transport logistics company, where I had the opportunity to explore and work with technologies beyond what I had learnt in my university education. During this period, I broadened my practical knowledge and gained real-world experience in developing and maintaining web solutions, which allowed me to consolidate key skills and better understand the technological needs of the sector.",
    universidadDeCordobaTitle: "University of Córdoba",
    universidadDeCordobaLocation: "Córdoba",
    universidadDeCordobaJobTitle: "Computer Engineering",
    universidadDeCordobaYear: "2023",
    universidadDeCordobaDescription: 
      "Computer Engineering degree with a major in Software Engineering. Solid background in algorithms, data structures, databases and agile methodologies (Scrum), working with Java, JavaScript, C, C++, SQL and Bash.",
    universidadDeCordobaTalk: "Nov 2026 · I went back as an invited speaker to show students how I built <strong>Lookea</strong> with AI: from blueprint to production with coding agents.",
    fpEyebrow: "Live in production",
    lookeaTagline: "Your wardrobe, in your pocket.",
    lookeaDescription: "A <em>mobile-first</em> PWA to digitize your wardrobe, put outfits together, pack your suitcase and ask friends for their opinion before heading out. I designed, built and deployed it end to end, and it has been tested with real users.",
    lookeaF1Title: "Wardrobe",
    lookeaF1: "Add an item in three taps. Photos are optional and the background is removed right on the phone.",
    lookeaF2Title: "Outfits",
    lookeaF2: "Build outfits by swiping rows for each body zone, or get a random one that keeps what you pinned.",
    lookeaF3Title: "Suitcase",
    lookeaF3: "Estimates volume and weight, then you pack with a checklist you tick off by swiping.",
    lookeaF4Title: "AI Stylist",
    lookeaF4: "Learns your taste from a quiz and every like and dislike, and suggests outfits using your own clothes.",
    lookeaProcess: "<i class=\"uil uil-sitemap\" aria-hidden=\"true\"></i> <em>Spec-driven</em> development with Claude Code: living spec, domain glossary and ADRs. Business logic isolated from the framework and covered by tests, per-user data isolation and self-hosted deployment on a VPS with Docker, nginx and Cloudflare.",
    lookeaInstallable: "Installable",
    lookeaCta: "Try Lookea",
    handStarTagline: "Handball fantasy: federated leagues and clubs.",
    handStarDescription: "Pick a federated league, or your local club, start a game with your friends, sign real players, pick a starting seven every matchday and score points based on what happens on court. It used to be called ProHand: I rebuilt it from scratch and it is now in production.",
    handStarF1Title: "Public leagues",
    handStarF1: "Senior federated competitions with all their teams: anyone can start a game and share it with a code.",
    handStarF2Title: "Market and line-up",
    handStarF2: "Signings on a budget, with prices that rise or fall with each player's performance.",
    handStarF3Title: "PDF match reports",
    handStarF3: "The official match report is uploaded and the app reads it to score every player.",
    handStarF4Title: "Club area",
    handStarF4: "A club runs its teams from under-10s to seniors, with minors' profiles inside a guardian's account.",
    handStarProcess: "<i class=\"uil uil-sitemap\" aria-hidden=\"true\"></i> A living spec with every decision marked, scoring kept apart from the UI, unit and end-to-end tests with Playwright, Python scripts for the Excel templates and self-hosted deployment with Docker.",
    handStarCta: "Try HandStar",
    habTagline: "From the survey to the payout.",
    habDescription: "Handball referee assignments. It handles the weekly cycle: referees are asked when they are available, the delegate assigns the matches and the result is published. Then each referee sees what they will be paid and the delegation settles the month. It replaces messages and spreadsheets, and both referees and administrators use it.",
    habF1Title: "Availability",
    habF1: "An automatic weekly email survey, answered from the phone without logging in.",
    habF2Title: "Assignments",
    habF2: "Suggests candidates and flags conflicts without blocking: the delegate always has the final say.",
    habF3Title: "Payouts",
    habF3: "Fees, allowances and mileage per match, with a PDF report, Excel export and month-end close.",
    habF4Title: "Community",
    habF4: "Notice board, video clips, rankings and stats that bring referees back every week.",
    habProcess: "<i class=\"uil uil-sitemap\" aria-hidden=\"true\"></i> Monorepo with a NestJS and TypeORM API over MySQL, and a React web app with Vite, Tailwind and shadcn/ui. Handball rules live outside the framework, each with its own tests. Deployed with Docker and nginx, with a public demo that needs no account.",
    habNoAccount: "No account",
    habCta: "Try the demo",
    otherProjects: "Other projects",
    inProduction: "In production",
    newBadge: "New",
    privateRepo: "Private repository",
    arenaAllyTitle: "ArenaAlly",
    arenaAllyDescription: "Web application for handball Federation competitions management",
    wordleTitle: "Wordle",
    wordleDescription: "Web application of the famous word guessing game",
    ucoDexTitle: "UcoDex",
    ucoDexDescription: "Mobile application of a Pokémon encyclopedia",
    editorTitle: "Editor",
    editorDescription: "Desktop application of a text editor",
    adivinarRefranesTitle: "Guess the Proverbs",
    adivinarRefranesDescription: "Proverbs guessing game through socket",
    tresEnRayaTitle: "Tic-Tac-Toe",
    tresEnRayaDescription: "Famous game of tic-tac-toe",
    portfolioTitle: "Personal Portfolio",
    portfolioDescription: "Project of this portfolio",
    contactSubtitle: "Do you have a project in mind? Contact me from here!",
    contactInfoTitle: "My data",
    contactPhone: "Phone: 693 328 312",
    contactEmail: "Email: paiba.dev@gmail.com",
    contactFormTitle: "Send me a message",
    nombrePlaceholder: "Name",
    correoPlaceholder: "Email",
    mensajePlaceholder: "Message",
    contactSubmitButton: "Send",
    qualityTitle: "Quality",
    qualityDescription: "High-quality work",
    innovationTitle: "Innovation",
    innovationDescription: "Fresh ideas",
    collaborationTitle: "Collaboration",
    collaborationDescription: "We collaborate for success",
    statsProjects: "Projects",
    statsTech: "Technologies",
    statsExperience: "Years of experience",
    viewCode: "View code",
    present: "Present",
    formSuccess: "Message sent! I'll get back to you soon.",
    formError: "Couldn't send it. Try again or email me directly.",
    formSending: "Sending...",
  },
};

function updateTypedText(language) {
  if (typingEffect) {
    typingEffect.destroy();
  }

  var typedStrings = (language === 'es') ? ["Ingeniero de Software", "Desarrollador Full-Stack"] : ["Software Engineer", "Full-Stack Developer"];

  typingEffect = new Typed(".typedText", {
    strings: typedStrings,
    loop: true,
    typeSpeed: 100,
    backSpeed: 80,
    backDelay: 2000
  });
}

// Change language
function toggleLanguage() {
  var currentLanguage = document.documentElement.lang || "es";
  var newLanguage = currentLanguage === "es" ? "en" : "es";

  document.documentElement.lang = newLanguage;
  updateContent(newLanguage);
  updateTypedText(newLanguage);
}

function updateContent(language) {
  var elements = document.querySelectorAll("[data-i18n]");
  elements.forEach(function (element) {
    var key = element.getAttribute("data-i18n");
    if (translations[language] && translations[language][key]) {
      var translation = translations[language][key];

      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        element.setAttribute("placeholder", translation);
      } else {
        element.innerHTML = translation;
      }
    }
  });
}

/** Contact form — envío asíncrono con feedback */
(function () {
  var form = document.getElementById("contactForm");
  if (!form) return;

  var statusEl = document.getElementById("formStatus");

  function t(key) {
    var lang = document.documentElement.lang || "es";
    return (translations[lang] && translations[lang][key]) || translations.es[key];
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var submitBtn = form.querySelector('button[type="submit"]');
    statusEl.className = "form-status";
    statusEl.textContent = t("formSending");
    if (submitBtn) submitBtn.disabled = true;

    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Bad response");
        statusEl.className = "form-status form-status--ok";
        statusEl.textContent = t("formSuccess");
        form.reset();
      })
      .catch(function () {
        statusEl.className = "form-status form-status--error";
        statusEl.textContent = t("formError");
      })
      .finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
})();
