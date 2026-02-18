export const clinic = {
  name: "Fontanería Antonio Cerdán",
  logo: "/images/logo.png",
  tagline: "Fontanería de confianza en Valencia - Respuesta inmediata",
  description: "Fontanería Antonio Cerdán es tu fontanero de confianza en Valencia. Con 5 estrellas y 142 reseñas en Google, ofrecemos soluciones rápidas y efectivas para todo tipo de averías: fugas de agua, desatascos, instalación de grifería y reparaciones urgentes. Profesionales con experiencia que diagnostican correctamente a la primera. Atención rápida, trabajo garantizado y trato cercano.",
  colors: {
    primary: "#a47d68",
    secondary: "#31261f",
    accent: "#d5d5ca",
    neutral: "#f8f5f3"
  },
  phone: "640 14 63 60",
  whatsapp: "+34640146360",
  whatsappMessage: "Hola, me gustaría solicitar presupuesto para un trabajo en mi domicilio.",
  email: "",
  address: {
    street: "Carrer de Leandro de Saralegui, 9, Algirós, 46021 València, Valencia, España",
    city: "Valencia",
    province: "Toledo",
    postalCode: "46021",
    country: "España"
  },
  googleMapsUrl: "https://maps.google.com/?cid=5044889535061916633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  googleMapsEmbed: "https://maps.google.com/maps?q=Fontaner%C3%ADa%20Antonio%20Cerd%C3%A1n%20%4039.4751%2C-0.3482&z=16&output=embed",
  coordinates: {
    lat: 39.4751,
    lng: -0.3482
  },
  schedule: [
    {
      days: "lunes - viernes",
      hours: "8:00–20:00"
    },
    {
      days: "sábado - domingo",
      hours: "7:00–21:00"
    }
  ],
  social: {
    instagram: null,
    facebook: null,
    linkedin: null,
    tiktok: null
  },
  reviews: {
    rating: 5,
    count: 142,
    url: "https://maps.google.com/?cid=5044889535061916633&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
    featured: [
      {
        author: "Diego Rivolta Veiga",
        rating: 5,
        text: "El vecino de abajo tenía perdida de agua por una tubería de mi casa. Llamé al seguro y mandaron a dos empresas diferentes. Las dos dijeron que era de la bañera de mi baño y que había que levantar la bañera para arreglarlo. Las dos empresas hicieron una prueba y con el grifo de la bañera abierto y no perdía agua. Esa bañera no se usa.\nDespertado llamé a José Antonio y me dijo que el problema venía del plato de ducha contiguo a la bañera, hicimos la prueba y así fue.\nSolo había que sellar la junta entre el plato de ducha y los azulejos.\nTan sencillo como eso pero solo José Antonio dio con la clave.\nUn 10 como persona y un 100 como profesional, de esos que aprendieron un oficio, de esos que ya no quedan.\nSi necesitas un fontanero de confianza no lo dudes.",
        date: "Hace 3 meses"
      },
      {
        author: "Im Lb",
        rating: 5,
        text: "Recomiendo a este fontanero con los ojos cerrados. Para todos los estudiantes y extranjeros en Valencia, es genial. Responde muy rápido, vino directamente al día siguiente para ayudarme. Además, se tomó el tiempo de explicarme cada paso e incluso me regaló un desatascador. Ha sido una experiencia 10/10. Lo recomiendo de nuevo sin ninguna duda, un gran profesional.",
        date: "Hace 3 semanas"
      },
      {
        author: "Joan Oltra",
        rating: 5,
        text: "Cinco estrellas como los hoteles de alta calidad. Nos ha atendido rápidamente, con amabilidad (utiliza a menudo la palabra \"empatia\"), y eficazmente ( consiguió subsanar el atasco que yo no había podido solucionar con anterioridad). Hasta tal punto hemos quedado satisfechos que le hemos designado FONTANERO DE CABECERA. Gracias Antonio.",
        date: "Hace 2 meses"
      },
      {
        author: "Carlos Gonzalez",
        rating: 5,
        text: "Antonio es un fontanero de los de toda la vida, un profesional con una sabiduría en el gremio suprema. Me solucionó y arregló un problema de una fuga de agua  del WC. Quedemos muy satisfecho de su servicio tanto profesional como personal.",
        date: "Hace 2 semanas"
      },
      {
        author: "Merce Bernabeu",
        rating: 5,
        text: "El fontanero Antonio ha sido muy majo, nos solucinó el problema y estamos muy agradecidas. Encima con buena actitud y eso que era la hora de comer y no había comido. Recomendable al 100 x 100",
        date: "Hace 1 mes"
      }
    ]
  },
  services: [
    {
      id: "reparacion-fugas",
      name: "Reparación de Fugas de Agua",
      description: "Detectamos y reparamos fugas de agua con diagnóstico preciso. Identificamos el origen real del problema sin trabajos innecesarios. Solución definitiva en tuberías, platos de ducha, bañeras y grifería.",
      benefits: [
        "Diagnóstico certero a la primera visita",
        "Reparación sin obras innecesarias",
        "Solución definitiva garantizada"
      ],
      icon: "Droplet"
    },
    {
      id: "desatascos",
      name: "Desatascos Urgentes",
      description: "Servicio de desatasco profesional para tuberías, WC, lavabos y desagües. Utilizamos técnicas efectivas que resuelven atascos que no se solucionan con métodos caseros. Respuesta rápida ante urgencias.",
      benefits: [
        "Intervención inmediata en urgencias",
        "Técnicas profesionales efectivas",
        "Asesoramiento para prevenir futuros atascos"
      ],
      icon: "Droplet"
    },
    {
      id: "instalacion-griferia",
      name: "Instalación de Grifería",
      description: "Instalación y sustitución de grifos, mezcladores y grifería de cocina y baño. Trabajo limpio y profesional con materiales de calidad. Asesoramiento sobre las mejores opciones para tu hogar.",
      benefits: [
        "Instalación profesional sin fugas",
        "Asesoramiento en elección de materiales",
        "Garantía en la instalación"
      ],
      icon: "Droplet"
    },
    {
      id: "reparacion-wc",
      name: "Reparación de WC y Cisternas",
      description: "Reparación de fugas en inodoros, cisternas y mecanismos de descarga. Solucionamos problemas de agua corriente, pérdidas y averías en el sistema de descarga. Intervención rápida y eficaz.",
      benefits: [
        "Ahorro en consumo de agua",
        "Reparación sin sustituir el WC completo",
        "Trabajo limpio y rápido"
      ],
      icon: "Droplet"
    },
    {
      id: "sellado-sanitarios",
      name: "Sellado de Platos de Ducha y Bañeras",
      description: "Sellado profesional de juntas en platos de ducha, bañeras y mamparas. Evitamos filtraciones de agua que pueden causar humedades y daños a vecinos. Soluciones sencillas y efectivas.",
      benefits: [
        "Prevención de filtraciones",
        "Evita daños mayores y reclamaciones",
        "Materiales de calidad duraderos"
      ],
      icon: "Droplet"
    },
    {
      id: "instalacion-calentadores",
      name: "Instalación y Reparación de Calentadores",
      description: "Instalación, mantenimiento y reparación de calentadores de gas y eléctricos. Servicio técnico especializado con todas las garantías. Asesoramiento sobre el mejor equipo según tus necesidades.",
      benefits: [
        "Instalación certificada y segura",
        "Mantenimiento preventivo",
        "Reparación con piezas originales"
      ],
      icon: "Zap"
    },
    {
      id: "urgencias-24h",
      name: "Urgencias de Fontanería",
      description: "Servicio de urgencias para averías que no pueden esperar. Atendemos fugas importantes, roturas de tuberías y problemas graves que requieren intervención inmediata. Disponibilidad para resolver tu emergencia.",
      benefits: [
        "Respuesta rápida ante urgencias",
        "Disponibilidad inmediata",
        "Solución efectiva el mismo día"
      ],
      icon: "Hammer"
    },
    {
      id: "mantenimiento-fontaneria",
      name: "Mantenimiento Preventivo",
      description: "Revisión y mantenimiento de instalaciones de fontanería para prevenir averías. Revisamos tuberías, grifería, desagües y sistemas de agua. Evita problemas futuros con un mantenimiento profesional.",
      benefits: [
        "Prevención de averías costosas",
        "Detección temprana de problemas",
        "Tranquilidad y ahorro a largo plazo"
      ],
      icon: "Hammer"
    }
  ],
  process: [
    {
      step: 1,
      title: "Contacta por Teléfono",
      description: "Llámanos al 640 14 63 60 y explícanos tu problema de fontanería. Te atendemos rápidamente y te damos una primera orientación. Si es urgente, nos desplazamos de inmediato."
    },
    {
      step: 2,
      title: "Diagnóstico Preciso",
      description: "Nos desplazamos a tu domicilio en Valencia y diagnosticamos correctamente el origen del problema. Hacemos las pruebas necesarias para identificar la causa real, sin trabajos innecesarios."
    },
    {
      step: 3,
      title: "Presupuesto y Reparación",
      description: "Te explicamos la solución paso a paso y te damos un presupuesto claro. Una vez aceptado, realizamos la reparación con profesionalidad, limpieza y materiales de calidad."
    },
    {
      step: 4,
      title: "Trabajo Garantizado",
      description: "Verificamos que todo funciona correctamente y te entregamos el trabajo terminado con garantía. Recogemos y dejamos todo limpio. Factura detallada y asesoramiento para el mantenimiento."
    }
  ],
  whyUs: [
    {
      title: "5 Estrellas en Google con 142 Reseñas",
      description: "Nuestros clientes nos avalan con una valoración perfecta de 5 estrellas en Google. Más de 142 personas satisfechas recomiendan nuestro trabajo por el diagnóstico preciso, la rapidez de respuesta y el trato profesional y cercano.",
      icon: "Star"
    },
    {
      title: "Diagnóstico Certero a la Primera",
      description: "Identificamos correctamente el origen del problema sin trabajos innecesarios. Nuestra experiencia como fontaneros de toda la vida nos permite diagnosticar con precisión donde otros fallan, ahorrándote tiempo y dinero en reparaciones innecesarias.",
      icon: "Target"
    },
    {
      title: "Respuesta Rápida y Disponibilidad Inmediata",
      description: "Atendemos tus llamadas con rapidez y nos desplazamos el mismo día o al día siguiente según la urgencia. Priorizamos las emergencias y las situaciones que no pueden esperar, incluso en horarios complicados.",
      icon: "Clock"
    },
    {
      title: "Trato Cercano y Profesional",
      description: "Trabajamos con empatía, explicándote cada paso y dándote consejos útiles. Nos tomamos el tiempo necesario para que entiendas el problema y la solución. Nuestros clientes nos eligen como su fontanero de cabecera por la confianza y cercanía.",
      icon: "Users"
    }
  ],
  team: [
    {
      name: "Antonio Cerdán",
      role: "Fontanero Profesional",
      image: "/images/team/placeholder.jpg",
      bio: "Profesionales del hogar comprometidos con la calidad. En Fontanería Antonio Cerdán resolvemos cualquier problema de tu casa con rapidez, garantía y precios justos."
    }
  ],
  gallery: [
    {
      src: "/images/gallery/1.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 1"
    },
    {
      src: "/images/gallery/2.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 2"
    },
    {
      src: "/images/hero.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 3"
    },
    {
      src: "/images/gallery/4.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 4"
    },
    {
      src: "/images/gallery/5.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 5"
    },
    {
      src: "/images/gallery/6.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 6"
    },
    {
      src: "/images/gallery/8.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 8"
    },
    {
      src: "/images/gallery/9.webp",
      alt: "Fontanería Antonio Cerdán - Imagen 9"
    }
  ],
  faq: [
    {
      question: "¿Cuánto tarda Fontanería Antonio Cerdán en atender una urgencia?",
      answer: "En Fontanería Antonio Cerdán respondemos muy rápido a las llamadas urgentes. Dependiendo de la disponibilidad y la zona de Valencia, podemos desplazarnos el mismo día o al día siguiente. Para urgencias graves como fugas importantes, priorizamos la intervención inmediata. Llámanos al 640 14 63 60 y te indicamos el tiempo estimado."
    },
    {
      question: "¿Qué zona de Valencia cubre el servicio de fontanería?",
      answer: "Fontanería Antonio Cerdán ofrece servicio de fontanería en Valencia y alrededores. Atendemos tanto el centro de la ciudad como zonas periféricas. Si tienes dudas sobre si llegamos a tu ubicación, llámanos y te confirmamos la disponibilidad para tu zona."
    },
    {
      question: "¿Cómo sé si el problema viene de la bañera o del plato de ducha?",
      answer: "En Fontanería Antonio Cerdán realizamos un diagnóstico profesional con pruebas específicas para identificar el origen exacto de las fugas. Como demuestran nuestros clientes, diagnosticamos correctamente a la primera, evitándote trabajos innecesarios y costosos. Hacemos las pruebas necesarias hasta encontrar la causa real del problema."
    },
    {
      question: "¿Dan presupuesto antes de realizar el trabajo?",
      answer: "Sí, siempre. Nos desplazamos a tu domicilio, valoramos el trabajo necesario y te damos un presupuesto claro antes de empezar. Te explicamos paso a paso lo que hay que hacer y por qué. No realizamos ninguna intervención sin tu aprobación previa del presupuesto."
    },
    {
      question: "¿Qué hago si tengo una fuga y el vecino se está quejando?",
      answer: "Llámanos inmediatamente al 640 14 63 60. Las fugas que afectan a vecinos son urgencias que atendemos con prioridad. Nos desplazamos rápidamente, identificamos el origen de la fuga y la reparamos de forma definitiva. Muchos clientes nos han llamado después de que otras empresas no diagnosticaran bien el problema."
    },
    {
      question: "¿Trabajan también con estudiantes y extranjeros en Valencia?",
      answer: "Por supuesto. En Fontanería Antonio Cerdán atendemos a todo tipo de clientes con el mismo profesionalismo y cercanía. Nos tomamos el tiempo de explicar cada paso del trabajo y damos consejos útiles. Nuestros clientes extranjeros y estudiantes destacan nuestra rapidez de respuesta y trato amable."
    },
    {
      question: "¿Qué garantía ofrecen en las reparaciones de fontanería?",
      answer: "Todos los trabajos de Fontanería Antonio Cerdán se entregan con garantía sobre la reparación realizada. Utilizamos materiales de calidad y técnicas profesionales contrastadas. Te entregamos factura detallada del trabajo realizado. Si surge cualquier problema relacionado con nuestra intervención, lo solucionamos sin coste adicional."
    },
    {
      question: "¿Por qué elegir Fontanería Antonio Cerdán frente a otras empresas?",
      answer: "Nuestros 142 clientes nos han valorado con 5 estrellas en Google por nuestro diagnóstico certero, rapidez de respuesta y profesionalidad. Somos fontaneros de los de toda la vida, con experiencia real que marca la diferencia. Diagnosticamos correctamente a la primera, te ahorramos trabajos innecesarios y te tratamos con empatía y cercanía. Muchos clientes nos eligen como su fontanero de cabecera."
    }
  ],
  seo: {
    titleTemplate: "%s | Fontanería Antonio Cerdán",
    defaultTitle: "Fontanero en Valencia - Fontanería Antonio Cerdán",
    defaultDescription: "Fontanero profesional en Valencia con 5★ y 142 reseñas. Reparación de fugas, desatascos urgentes e instalaciones. Respuesta inmediata. Llama al 640 14 63 60",
    keywords: [
      "fontanero Valencia",
      "fontanería Valencia",
      "Fontanería Antonio Cerdán",
      "reparación fugas Valencia",
      "desatascos Valencia",
      "fontanero urgente Valencia",
      "instalación grifería Valencia",
      "reparación WC Valencia",
      "fontanero 24 horas Valencia",
      "fontanero de confianza Valencia",
      "urgencias fontanería Valencia",
      "fontanero Valencia Toledo"
    ],
    ogImage: "/og-image.jpg"
  },
  legal: {
    companyName: "Fontanería Antonio Cerdán",
    cif: "",
    registeredAddress: "Carrer de Leandro de Saralegui, 9, Algirós, 46021 València, Valencia, España, Valencia, Toledo"
  },
  heroHeadline: [
    "Tu Profesional del",
    "Hogar",
    "en Valencia"
  ],
  heroDescription: "Fontanero profesional en Valencia con más de 142 clientes satisfechos. Diagnosticamos correctamente tu avería a la primera, sin complicaciones innecesarias. Disponibilidad inmediata para urgencias de fontanería, desatascos y fugas de agua.",
  specialty: "Reparación de fugas",
  ctaLabel: "Tu Hogar",
  ctaHeadline: "¿Tienes una urgencia de fontanería en Valencia?",
  ctaDescription: "Llámanos ahora al 640 14 63 60 y te atendemos de inmediato. Diagnóstico preciso, solución rápida y trabajo garantizado. Tu fontanero de cabecera en Valencia.",
  statsLabel: "Trabajos",
  schemaType: "HomeAndConstructionBusiness",
  sectionCopy: {
    servicesLabel: "Nuestros Servicios",
    servicesTitle: "Lo que hacemos por ti",
    servicesDescription: "Soluciones profesionales para tu vehículo y hogar con garantía y precios transparentes.",
    processLabel: "Cómo Trabajamos",
    processTitle: "Tu presupuesto en 4 pasos",
    processDescription: "Un proceso claro y transparente para tu tranquilidad.",
    whyUsLabel: "Por Qué Elegirnos",
    whyUsTitle: "Confianza y profesionalidad",
    whyUsDescription: "Profesionales certificados, precios sin sorpresas y garantía en todos nuestros trabajos.",
    reviewsLabel: "Opiniones",
    reviewsTitle: "Lo que dicen nuestros clientes",
    galleryLabel: "Trabajos",
    galleryTitle: "Nuestros trabajos realizados",
    galleryDescription: "Ejemplos de trabajos que hemos realizado para nuestros clientes",
    faqLabel: "FAQ",
    faqTitle: "Preguntas frecuentes",
    faqDescription: "Resolvemos las dudas más comunes de nuestros clientes.",
    locationLabel: "Ubicación",
    locationTitle: "Cómo llegar",
    teamLabel: "Nuestro Equipo",
    teamTitle: "Profesionales cualificados",
    teamDescription: "Experiencia y compromiso al servicio de nuestros clientes"
  }
}

export type Clinic = typeof clinic
