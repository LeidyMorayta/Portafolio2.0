/* ============================================================
   CONTENIDO DEL PORTAFOLIO
   Aquí editas todo el texto. El diseño no se toca.
   - media: lista de imágenes del proyecto (carrusel si hay más de una).
       fit: "contain" muestra la imagen completa; pixel: true para pixel art.
   - frame: si existe, la imagen se muestra dentro de una ventana de navegador
       y al hacer clic abre el sitio (link.url).
   - downloads: botones de descarga.
   - links: si url es null, ese enlace no se muestra.
   ============================================================ */

const SITE = {
  name: "Leidy Miriam Morayta Pérez",
  shortName: "Leidy Morayta",
  role: "Full Stack",
  degree: "Ingeniería en Tecnologías de Software",
  location: "Campeche, México",
  email: "leidymorayta15@gmail.com",

  // Si tienes tu CV en PDF, guárdalo en /assets y escribe aquí la ruta
  // (ej. "assets/CV_Leidy_Morayta.pdf"). Mientras sea null, el botón no aparece.
  cv: "assets/CV_Leidy_Morayta.pdf",

  quote:
    "Una mente curiosa, un corazón noble y una ambición enorme: de las que sueñan en grande, aprenden de todo y encuentran la manera de convertir sus ideas en algo extraordinario.",

  // Tu foto para "Sobre mí" (null = se muestra el espacio vacío)
  photo: { src: "assets/leidy.webp", alt: "Retrato de Leidy Miriam Morayta Pérez" },

  // Galería "Momentos" (sección Eventos). pos = qué parte de la foto se ve al recortar.
  moments: [
    { src: "assets/oncolab-stand.webp", title: "Oncolab en su stand", sub: "Infomatrix 2026 · con el equipo", alt: "Equipo de Oncolab junto a su cartel en Infomatrix", pos: "50% 30%", big: true },
    { src: "assets/infomatrix-asesor.webp", title: "Medallas de plata", sub: "Infomatrix 2026 · con nuestro asesor", alt: "Equipo con sus medallas de plata y su asesor", pos: "50% 35%" },
    { src: "assets/nasa.webp", title: "NASA Space Apps", sub: "2026", alt: "Participantes de NASA Space Apps en la Facultad de Ingeniería", pos: "50% 100%" },
  ],

  bio: [
    "Soy estudiante de Ingeniería en Tecnologías de Software. Soy una persona curiosa, creativa y apasionada por aprender cosas nuevas. Me gustan los retos, trabajar en equipo y convertir ideas en proyectos que puedan generar un impacto positivo.",
    "Disfruto la tecnología, la programación y la innovación, pero también valoro mucho a las personas y la empatía. Además de desarrollar, me encargo de que cada proyecto quede bien documentado.",
    "Creo que siempre hay algo nuevo por descubrir y una oportunidad para crecer.",
  ],

  stats: [
    { value: 5, label: "semestres como alumna destacada" },
    { value: 3, label: "eventos en 2026" },
    { value: 2, label: "podios en competencias" },
    { value: 5, label: "proyectos" },
  ],

  // Pétalos interactivos del rosetón (12). Pasar el cursor muestra el texto; clic lleva a la sección.
  rose: [
    // kind: proyecto | habilidad | formacion | liderazgo | contacto (define el color de la punta)
    { kind: "proyecto", label: "Proyectos", text: "5 proyectos construidos", target: "#proyectos" },
    { kind: "proyecto", label: "Oncolab", text: "Plata en Infomatrix 2026", target: "#p-oncolab" },
    { kind: "proyecto", label: "Scarlett Kiss", text: "1.er lugar · videojuego 2D", target: "#p-scarlett-kiss" },
    { kind: "proyecto", label: "Neek'", text: "NASA Space Apps 2026", target: "#p-neek" },
    { kind: "habilidad", label: "Skills", text: "Java, Python, C++, SQL y más", target: "#skills" },
    { kind: "formacion", label: "Técnico en RR. HH.", text: "Cédula profesional 15535351", target: "#formacion" },
    { kind: "formacion", label: "CCNA · Cisco", text: "Certificada en redes", target: "#formacion" },
    { kind: "formacion", label: "Santander Academy", text: "Uso de la inteligencia artificial", target: "#formacion" },
    { kind: "liderazgo", label: "IEEE", text: "Próxima presidenta del capítulo", target: "#eventos" },
    { kind: "liderazgo", label: "Consejo Técnico", text: "Representando a mi carrera", target: "#eventos" },
    { kind: "liderazgo", label: "Infomatrix", text: "Plata 2026 · Nacional en Oaxaca 2027", target: "#eventos" },
    { kind: "contacto", label: "Contacto", text: "Hablemos", target: "#contacto" },
  ],

  // Formación y certificaciones
  credentials: [
    {
      icon: "❖",
      kind: "Formación técnica",
      title: "Técnico en Administración de Recursos Humanos",
      detail: "Título técnico con cédula profesional.",
      meta: { label: "Cédula profesional", value: "15535351" },
    },
    {
      icon: "◈",
      kind: "Certificación",
      title: "CCNA · Redes",
      org: "Cisco",
      detail: "Certificado de Cisco en redes.",
      url: null, // pon aquí el enlace de verificación (Credly / Cisco) si lo tienes
    },
    {
      icon: "✦",
      kind: "Certificado",
      title: "Uso de la inteligencia artificial",
      org: "Santander Academy",
      detail: "Certificado de Santander Academy.",
      url: null,
    },
  ],

  projects: [
    {
      title: "Oncolab",
      kicker: "Simulador · Educación médica",
      summary:
        "Simulador de crecimiento de tumores cancerígenos basado en ecuaciones diferenciales, orientado a estudiantes de medicina para mejorar su aprendizaje.",
      role: "Desarrolladora y encargada de documentación técnica",
      badge: "Plata · Infomatrix 2026",
      tags: ["Ecuaciones diferenciales", "Simulación", "Educación médica"],
      link: { label: "Abrir Oncolab", url: "https://oncolab.vercel.app/" },
      frame: "oncolab.vercel.app",
      media: [{ src: "assets/oncolab.png", alt: "Página de inicio de Oncolab" }],
      featured: true,
    },
    {
      title: "Scarlett Kiss",
      kicker: "Videojuego 2D",
      summary:
        "Videojuego 2D desarrollado en Greenfoot para una competencia escolar. Es una novela visual con juegos de plataformas, con arte hecho a mano.",
      role: "Líder y desarrolladora principal",
      badge: "1.er lugar",
      tags: ["Greenfoot", "Java", "Arte a mano"],
      link: null,
      media: [
        { src: "assets/scarlett-sala.png", alt: "Escenario gótico de Scarlett Kiss con candelabro y vitrales" },
        { src: "assets/scarlett-personaje.gif", alt: "Personaje de Scarlett Kiss en pixel art", fit: "contain", pixel: true, bg: "#241a22" },
        { src: "assets/scarlett-controles.png", alt: "Pantalla de controles de Scarlett Kiss" },
      ],
      featured: true,
      flip: true,
    },
    {
      title: "Neek'",
      kicker: "Agrotecnología",
      summary:
        "Software administrador de cultivos para que los agricultores tomen mejores decisiones sobre la rotación de cultivos, considerando clima, suelo y las necesidades de la región.",
      role: "Desarrolladora · parte del equipo de desarrollo",
      badge: "NASA Space Apps 2026",
      tags: ["Rotación de cultivos", "Clima y suelo"],
      link: { label: "Abrir Neek'", url: "https://neek-integrado.onrender.com/" },
      frame: "neek-integrado.onrender.com",
      media: [{ src: "assets/neek.png", alt: "Página principal de Neek'" }],
      featured: true,
    },
    {
      title: "BochiX",
      kicker: "Reproductor de música",
      summary:
        "Reproductor de música para crear jams locales: permite intercambiar la música de la jam, busca las letras mediante una API y ayuda a administrar la música del dispositivo. Para Android y PC.",
      role: "Proyecto de Programación Avanzada",
      badge: null,
      tags: ["Android", "PC", "API de letras"],
      link: null,
      media: [
        { src: "assets/bochix-pc-2.png", alt: "Sala Jam de BochiX en Windows", fit: "contain", bg: "#111119" },
        { src: "assets/bochix-pc-1.png", alt: "Búsqueda de letras en BochiX", fit: "contain", bg: "#111119" },
        { src: "assets/bochix-movil.jpg", alt: "Biblioteca de BochiX en Android", fit: "contain", bg: "#111119" },
        { src: "assets/bochix-movil-2.jpg", alt: "Pantalla de bienvenida de BochiX en Android", fit: "contain", bg: "#111119" },
      ],
      downloads: [
        { label: "Android · APK", note: "≈ 40 MB", url: "assets/downloads/BochiX.apk", primary: true },
        { label: "Windows · ZIP", note: "≈ 20 MB", url: "assets/downloads/BochiX-Windows.zip" },
      ],
      dlNote: "En Windows: descomprime el ZIP y abre BochiX.exe.",
    },
    {
      title: "GeoTrack",
      kicker: "Monitoreo de flotas",
      summary:
        "App para monitorear vehículos de renta y administrar varios vehículos con sus parámetros básicos.",
      role: "Desarrolladora · parte del equipo de desarrollo",
      badge: "En desarrollo",
      tone: "live",
      tags: ["Monitoreo", "Flotas de renta"],
      link: null,
      media: [{ src: "assets/geotrack-logo.webp", alt: "Logo de GeoTrack", fit: "contain", bg: "#000" }],
    },
  ],

  // Niveles del 1 al 10 (se muestran como medidor, sin porcentajes)
  languages: [
    { name: "Java", level: 8 },
    { name: "Python", level: 8 },
    { name: "C++", level: 7 },
    { name: "SQL", level: 7, note: "Consultas y mantenimiento de bases de datos" },
    { name: "JavaScript", level: 7 },
    { name: "Dart", level: 7 },
    { name: "HTML", level: 6 },
  ],

  spoken: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Intermedio" },
  ],

  // Habilidades blandas, siempre con evidencia concreta
  softSkills: [
    {
      icon: "◈",
      title: "Liderazgo",
      text: "Lideré el desarrollo de Scarlett Kiss y estaré al frente de un capítulo estudiantil de IEEE.",
    },
    {
      icon: "✦",
      title: "Representación",
      text: "Parte del Consejo Técnico de mi facultad, el órgano que toma decisiones por encima de la dirección, en representación de mi carrera.",
    },
    {
      icon: "❖",
      title: "Enseñanza",
      text: "Instructora en Tecnolochicas, compartiendo lo que aprendo.",
    },
    {
      icon: "◇",
      title: "Documentación técnica",
      text: "Encargada de la documentación de Oncolab, proyecto con plata en Infomatrix 2026.",
    },
    {
      icon: "⌘",
      title: "Trabajo en equipo",
      text: "NASA Space Apps, GeoTrack y el equipo del rover de NASA: los mejores resultados salen en grupo.",
    },
    {
      icon: "☾",
      title: "Constancia",
      text: "Cinco semestres con un promedio que me ha convertido en alumna destacada.",
    },
  ],

  // Eventos y competencias
  events: [
    {
      when: "2027",
      title: "Infomatrix Nacional · Oaxaca",
      text: "Clasificada al nacional tras la plata de 2026.",
      badge: "Próximamente",
      tone: "next",
    },
    {
      when: "2026",
      title: "Infomatrix",
      text: "Plata con Oncolab.",
      badge: "Plata",
      tone: "win",
    },
    {
      when: "2026",
      title: "NASA Space Apps Challenge",
      text: "Participación con Neek', el administrador de cultivos.",
    },
    {
      when: "2026",
      title: "Talent Land",
      text: "Participación en uno de los eventos de tecnología más grandes de México.",
    },
    {
      when: "Local",
      title: "Concurso de videojuegos en Greenfoot",
      text: "Con Scarlett Kiss, como líder y desarrolladora principal.",
      badge: "1.er lugar",
      tone: "win",
    },
    {
      when: "En curso",
      title: "Concurso de rover de NASA",
      text: "Integrante del equipo.",
      badge: "En curso",
      tone: "live",
    },
  ],

  // Liderazgo y comunidad
  leadership: [
    {
      when: "Próximamente",
      title: "Presidenta · Capítulo estudiantil IEEE",
      text: "Próxima presidenta del capítulo estudiantil.",
      badge: "Próximamente",
      tone: "next",
    },
    {
      when: "Actual",
      title: "Consejo Técnico de la facultad",
      text: "Representante de la carrera ante el órgano de mayor decisión de la facultad.",
      badge: "Representante",
      tone: "live",
    },
    {
      when: "Actual",
      title: "Instructora · Tecnolochicas",
      text: "Instructora del programa Tecnolochicas.",
    },
    {
      when: "5 semestres",
      title: "Alumna destacada",
      text: "Promedio sobresaliente de forma constante.",
    },
  ],

  // Si la url es null, el enlace no se muestra
  links: [
    { label: "GitHub personal", handle: "LeidyMorayta", url: "https://github.com/LeidyMorayta" },
    { label: "GitHub escolar", handle: "LeidyMiriam", url: "https://github.com/LeidyMiriam" },
    // TODO: reemplazar por tu URL real de LinkedIn (https://www.linkedin.com/in/tu-usuario)
    { label: "LinkedIn", handle: "Leidy Morayta", url: "https://www.linkedin.com/search/results/all/?keywords=Leidy%20Morayta" },
  ],
};
