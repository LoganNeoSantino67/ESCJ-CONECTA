export interface ActivityPhoto { src: string; alt: string; caption: string }
export interface ActivityDetail { title: string; description: string }
export interface CommunityActivity {
  route: string; title: string; description: string;
  category: 'Pastoral' | 'Espacios de formación extracurricular'; audience?: string;
  href: string; image?: string; imageAlt?: string; images?: { src: string; alt: string }[]; video?: string;
  heroLead: string; presentation: string; presentationDetail: string;
  experiences: ActivityDetail[]; importance: string; objectives: string[]; photos: ActivityPhoto[];
}

export const pastoralExperiences: CommunityActivity[] = [
  {
    route: 'fratelli-tutti', title: 'Día de Fratelli Tutti',
    description: 'Una experiencia que promueve la fraternidad, la solidaridad y el cuidado de la casa común.',
    category: 'Pastoral', href: 'https://www.ue-escjcba.edu.bo/fratelli.php',
    image: '/images/fratelli-tutti.webp', imageAlt: 'Collage de actividades del Día de Fratelli Tutti',
    heroLead: 'Una jornada para vivir la fraternidad, la solidaridad y el encuentro con los demás y con la creación.',
    presentation: 'El colegio presenta el Día de Fratelli Tutti como una experiencia dirigida a estudiantes de los tres niveles y a educadores. Se inspira en la reflexión conjunta de la encíclica Fratelli Tutti y busca llevar a la vida cotidiana el lema provincial «Más fraternos, más solidarios, más humanos».',
    presentationDetail: 'La página institucional indica que la experiencia se implementa desde 2022 y que los cursos participan según un cronograma.',
    experiences: [
      { title: 'Dimensión emocional', description: 'Talleres vivenciales para trabajar el reconocimiento y manejo de las emociones.' },
      { title: 'Dimensión espiritual', description: 'Eucaristías, oración, adoración, celebraciones de la Palabra y expresiones corporales, según la descripción del colegio.' },
      { title: 'Confraternización', description: 'Juegos, dinámicas de integración, trabajo en grupo, retos y deporte, junto con el cuidado mutuo y de la casa común.' },
    ],
    importance: 'El colegio señala que esta experiencia fortalece las dimensiones emocional y espiritual, además de la confraternización entre estudiantes, educadores y la creación.',
    objectives: ['Poner en práctica el lema «Más fraternos, más solidarios, más humanos».', 'Fortalecer las dimensiones emocional y espiritual y la confraternización.', 'Promover fraternidad, solidaridad, honestidad y cuidado de la casa común.'],
    photos: [{ src: 'images/fratelli-tutti.webp', alt: 'Collage institucional del Día de Fratelli Tutti con estudiantes y actividades de encuentro', caption: 'Material fotográfico compartido para el Día de Fratelli Tutti.' }],
  },
  {
    route: 'callejeando', title: 'Callejeando',
    description: 'Experiencia de pastoral que invita a acercarse con solidaridad a personas que viven en la calle.',
    category: 'Pastoral', href: 'https://www.ue-escjcba.edu.bo/callejeando.php',
    image: '/images/callejeando.webp', imageAlt: 'Collage de la experiencia Callejeando',
    heroLead: 'Una experiencia de encuentro y solidaridad que involucra a estudiantes y familias.',
    presentation: 'Callejeando es una experiencia de Pastoral en la que estudiantes, junto con sus madres y padres, preparan desayunos para compartir con personas que viven en la calle. La información del colegio la dirige a estudiantes de sexto de primaria a tercero de secundaria, según cronograma.',
    presentationDetail: 'Antes de salir, el grupo realiza una oración de envío en la capilla. Al regresar, estudiantes y acompañantes reflexionan sobre lo vivido.',
    experiences: [
      { title: 'Preparación en familia', description: 'Estudiantes y familias preparan alimentos para compartir durante la experiencia.' },
      { title: 'Encuentro y acompañamiento', description: 'El grupo recorre lugares asignados y comparte el desayuno, acompañado por tutores, una hermana y familias.' },
      { title: 'Oración y reflexión', description: 'La jornada comienza con una oración de envío y termina con preguntas para recoger lo vivido.' },
    ],
    importance: 'La página institucional vincula Callejeando con el lema «Más fraternos, más solidarios, más humanos», la conciencia ante realidades de pobreza y el compromiso de estudiantes junto con sus familias.',
    objectives: ['Tomar conciencia de las realidades de pobreza que viven las personas en situación de calle.', 'Fomentar la fe, los valores y el compromiso ciudadano junto con las familias.', 'Poner en práctica la fraternidad y la solidaridad mediante una experiencia de encuentro.'],
    photos: [{ src: 'images/callejeando.webp', alt: 'Collage institucional de estudiantes y familias durante la experiencia Callejeando', caption: 'Material fotográfico compartido para la experiencia Callejeando.' }],
  },
  {
    route: 'sinfonia-sobre-ruedas', title: 'Sinfonía sobre ruedas',
    description: 'Actividad que promueve una vida ecológica y el uso de la bicicleta para cuidar la casa común.',
    category: 'Pastoral', href: 'https://www.ue-escjcba.edu.bo/sinfonia.php',
    video: 'https://www.ue-escjcba.edu.bo/img/sinfonia.mp4',
    image: '/images/sinfonia-sobre-ruedas.png',
    imageAlt: 'Estudiantes y educador de la comunidad ESCJ recorriendo en bicicleta durante Sinfonía sobre ruedas',
    heroLead: 'Una experiencia pastoral que recorre Cochabamba en bicicleta y comparte mensajes de cuidado de la vida y la casa común.',
    presentation: 'El colegio describe Sinfonía sobre ruedas como una experiencia nacida de la reflexión sobre el carisma institucional y el Pacto Educativo Global. Propone valorar la bicicleta como medio de transporte ecológico y practicar hábitos saludables.',
    presentationDetail: 'La información institucional señala que la actividad también da inicio a las festividades de Santa Rafaela María y al aniversario del colegio.',
    experiences: [
      { title: 'Recorrido en bicicleta', description: 'Estudiantes pastoralistas realizan un recorrido acompañados por el equipo de Pastoral, familias y otros colaboradores.' },
      { title: 'Paradas con mensajes', description: 'El colegio describe acciones como recoger residuos, expresiones corporales, danza y coreografías en distintos puntos.' },
      { title: 'Cuidado de la vida', description: 'La experiencia incluye compartir mensajes ecológicos y una acción simbólica de plantación de un árbol.' },
    ],
    importance: 'La propuesta relaciona hábitos saludables, movilidad en bicicleta, espiritualidad institucional y cuidado de la casa común.',
    objectives: ['Fomentar una vida ecológica y valorar la bicicleta como medio de transporte.', 'Promover hábitos saludables y estilos de vida más sobrios.', 'Compartir el carisma institucional mediante mensajes de cuidado de la vida.'],
    photos: [{ src: 'images/sinfonia-sobre-ruedas.png', alt: 'Estudiantes y educador de la comunidad ESCJ recorriendo en bicicleta durante Sinfonía sobre ruedas', caption: 'Fotografía de Sinfonía sobre ruedas proporcionada para ESCJ CONECTA.' }],
  },
];

export const extracurricularPrograms: CommunityActivity[] = [
  {
    route: 'exploradores-de-cristo', title: 'Exploradores de Cristo',
    description: 'Grupo prejuvenil de seguimiento con identidad ACI para niños y adolescentes.',
    category: 'Espacios de formación extracurricular', audience: 'Para niños',
    href: 'https://www.ue-escjcba.edu.bo/exploradores.php',
    image: '/images/exploradores-cristo.webp', imageAlt: 'Estudiantes en el inicio de Pastoral de Exploradores de Cristo',
    heroLead: 'Un grupo prejuvenil de seguimiento con identidad ACI para niños y adolescentes.',
    presentation: 'El colegio presenta a Exploradores de Cristo como un grupo para estudiantes que ya hicieron su Primera Comunión y desean continuar conociendo a Jesús y su formación. La página institucional indica que está dirigido a estudiantes de quinto de primaria a tercero de secundaria.',
    presentationDetail: 'Su lema, publicado por el colegio, es «Cristo nos llama… para servir».',
    experiences: [
      { title: 'Pandas y Delfines', description: 'Pandas agrupa a niños y niñas de 9 y 10 años; Delfines, a quienes tienen 11 y 12, según la página institucional.' },
      { title: 'Lobos y Águilas', description: 'Lobos corresponde a adolescentes de 13 y 14 años; Águilas, al grupo de 15 años.' },
      { title: 'Acompañamiento', description: 'El colegio menciona hermana asesora, coordinadores, guías y preguías. Las reuniones se realizan los sábados en instalaciones del colegio.' },
    ],
    importance: 'El propósito descrito por el colegio es dar continuidad a la formación en la fe después de la Primera Comunión, acompañando a niños y adolescentes.',
    objectives: ['Continuar conociendo y amando a Jesús después de la Primera Comunión.', 'Mantener un espacio de seguimiento y formación con identidad ACI.', 'Invitar al servicio, de acuerdo con el lema publicado por el colegio.'],
    photos: [{ src: 'images/exploradores-cristo.webp', alt: 'Grupo de Exploradores de Cristo reunido frente a instalaciones del colegio', caption: 'Imagen institucional de Exploradores de Cristo compartida para ESCJ CONECTA.' }],
  },
  {
    route: 'confirmacion', title: 'Confirmación',
    description: 'Camino de preparación para recibir el sacramento de la Confirmación.',
    category: 'Espacios de formación extracurricular', audience: 'Para jóvenes',
    href: 'https://www.ue-escjcba.edu.bo/confirmacion.php',
    images: [
      { src: '/images/confirmacion-foto-1.webp', alt: 'Grupo de estudiantes de Confirmación reunido en la capilla' },
      { src: '/images/confirmacion-foto-2.webp', alt: 'Estudiantes de Confirmación en una celebración en la iglesia' },
    ],
    heroLead: 'Un camino de preparación para recibir el sacramento de la Confirmación.',
    presentation: 'La catequesis de Confirmación es el camino de preparación para recibir un sacramento que, según el colegio, marca una etapa fundamental de madurez de la fe en Jesús. La información institucional la dirige a estudiantes de tercero y cuarto de secundaria.',
    presentationDetail: 'El colegio describe esta preparación desde el Carisma Eucarístico Reparador y el acompañamiento de la fuerza del Espíritu Santo.',
    experiences: [
      { title: 'Preparación compartida', description: 'La página institucional señala encuentros los sábados en instalaciones del colegio.' },
      { title: 'Acompañamiento pastoral', description: 'El espacio está conformado, según el colegio, por hermana asesora, coordinadores y catequistas.' },
      { title: 'Un proceso de un año', description: 'La información publicada indica que la preparación para la Confirmación dura un año.' },
    ],
    importance: 'La propuesta busca acompañar a los jóvenes en una etapa de madurez de la fe y en su preparación para recibir el sacramento.',
    objectives: ['Prepararse para recibir el sacramento de la Confirmación.', 'Profundizar la unión con Jesucristo desde el Carisma Eucarístico Reparador.', 'Vivir este camino con el acompañamiento del Espíritu Santo, como expresa la descripción institucional.'],
    photos: [
      { src: 'images/confirmacion-foto-1.webp', alt: 'Estudiantes de Confirmación reunidos en la capilla', caption: 'Fotografía de Confirmación compartida para ESCJ CONECTA.' },
      { src: 'images/confirmacion-foto-2.webp', alt: 'Grupo de estudiantes durante una celebración en la iglesia', caption: 'Fotografía de Confirmación compartida para ESCJ CONECTA.' },
    ],
  },
  {
    route: 'catequesis-familiar', title: 'Catequesis Familiar',
    description: 'Preparación en familia que acompaña a madres, padres e hijos en la fe.',
    category: 'Espacios de formación extracurricular', audience: 'Para padres y niños',
    href: 'https://www.ue-escjcba.edu.bo/catequesisfamiliar.php',
    image: '/images/catequesis-familiar.webp', imageAlt: 'Familias reunidas en el inicio de Catequesis Familiar',
    heroLead: 'Una experiencia de formación en la fe que involucra a madres, padres e hijos.',
    presentation: 'El colegio define la Catequesis Familiar como una acción evangelizadora y educadora en la fe que se desarrolla en el ámbito familiar: madres y padres acompañan la formación de sus hijos e hijas, con Jesús Eucaristía como centro.',
    presentationDetail: 'La información institucional señala que participan estudiantes de cuarto, quinto y sexto de primaria junto con sus familias, y que el proceso dura un año.',
    experiences: [
      { title: 'Familias que participan juntas', description: 'Madres, padres e hijos forman parte de la preparación descrita por el colegio.' },
      { title: 'Acompañamiento comunitario', description: 'La página institucional menciona hermana asesora, coordinadores, parejas guía y animadores.' },
      { title: 'Encuentros en el colegio', description: 'El colegio informa que las sesiones se realizan los sábados en sus instalaciones.' },
    ],
    importance: 'La propuesta sitúa la formación en la fe dentro de la vida familiar y busca construir comunidades cristianas con Jesús Eucaristía como centro.',
    objectives: ['Acompañar la formación en la fe de madres, padres e hijos.', 'Vivir la catequesis en el ámbito familiar.', 'Contribuir a la construcción de comunidades cristianas centradas en Jesús Eucaristía.'],
    photos: [{ src: 'images/catequesis-familiar.webp', alt: 'Familias y estudiantes reunidos durante la Catequesis Familiar', caption: 'Imagen institucional de Catequesis Familiar compartida para ESCJ CONECTA.' }],
  },
];
