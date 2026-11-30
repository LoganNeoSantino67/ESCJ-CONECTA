export interface EscjmunScheduleEvent {
  time: string;
  activity: string;
}

export interface EscjmunScheduleDay {
  day: string;
  date: string;
  events: EscjmunScheduleEvent[];
}

export const escjmunPageContent = {
  title: 'ESCJMUN',
  officialLogo: 'images/escjmun-logo-oficial.png',
  officialWebsite: 'https://mun.ue-escjcba.edu.bo/',
  officialInstagram: 'https://www.instagram.com/escjmun.oficial/',
  introduction: 'ESCJMUN es la iniciativa de Modelo de Naciones Unidas de la Unidad Educativa Esclavas del Sagrado Corazón de Jesús. Es un evento que se realiza anualmente.',
  importance: 'Como espacio de participación estudiantil, ESCJMUN promueve el debate, la diplomacia, la investigación y la argumentación.',
  editionLabel: 'Edición anterior · 2026',
  editionDates: '20, 21 y 22 de agosto de 2026',
} as const;

export const escjmunSchedule: EscjmunScheduleDay[] = [
  {
    day: 'Jueves',
    date: '20 de agosto',
    events: [
      { time: '08:00–09:30', activity: 'Inauguración' },
      { time: '09:30–10:30', activity: 'Primera sesión' },
      { time: '10:30–11:00', activity: 'Refrigerio' },
      { time: '11:00–12:00', activity: 'Segunda sesión' },
      { time: '12:00–13:30', activity: 'Almuerzo' },
      { time: '13:30–14:45', activity: 'Tercera sesión' },
      { time: '14:45–15:15', activity: 'Refrigerio' },
      { time: '15:15–16:30', activity: 'Cuarta sesión' },
    ],
  },
  {
    day: 'Viernes',
    date: '21 de agosto',
    events: [
      { time: '08:30–10:00', activity: 'Quinta sesión' },
      { time: '10:00–10:30', activity: 'Refrigerio' },
      { time: '10:30–12:00', activity: 'Sexta sesión' },
      { time: '12:00–13:30', activity: 'Almuerzo' },
      { time: '13:30–14:30', activity: 'Séptima sesión' },
      { time: '14:30–15:45', activity: 'Hora cultural' },
      { time: '15:45–16:30', activity: 'Octava sesión' },
    ],
  },
  {
    day: 'Sábado',
    date: '22 de agosto',
    events: [
      { time: '08:30–10:00', activity: 'Novena sesión' },
      { time: '10:00–10:30', activity: 'Refrigerio' },
      { time: '10:30–11:30', activity: 'Décima sesión' },
      { time: '11:30–13:00', activity: 'Clausura' },
    ],
  },
];

export const escjmunGallery = {
  photos: [
    { src: 'images/escjmun/escjmun-2026-01.jpeg', alt: 'Fachada del colegio durante ESCJMUN, con un banner de bienvenida a diplomáticos.' },
    { src: 'images/escjmun/escjmun-2026-02.jpeg', alt: 'Participante durante una sesión de debate de ESCJMUN.' },
    { src: 'images/escjmun/escjmun-2026-03.jpeg', alt: 'Participantes reunidos durante una sesión de ESCJMUN.' },
    { src: 'images/escjmun/escjmun-2026-04.jpeg', alt: 'Participantes durante una presentación cultural de ESCJMUN.' },
    { src: 'images/escjmun/escjmun-2026-05.jpeg', alt: 'Participantes de ESCJMUN durante una actividad de la jornada.' },
    { src: 'images/escjmun/escjmun-2026-06.jpeg', alt: 'Participantes compartiendo alimentos durante ESCJMUN.' },
    { src: 'images/escjmun/escjmun-2026-07.jpeg', alt: 'Grupo de participantes frente al fondo de ESCJMUN 2026.' },
    { src: 'images/escjmun/escjmun-2026-08.jpeg', alt: 'Participantes trabajando juntos durante una sesión de ESCJMUN.' },
    { src: 'images/escjmun/escjmun-2026-09.jpeg', alt: 'Materiales y credenciales de ESCJMUN 2026.' },
    { src: 'images/escjmun/escjmun-2026-10.jpeg', alt: 'Vista general de una sesión de ESCJMUN en un aula.' },
    { src: 'images/escjmun/escjmun-2026-11.jpeg', alt: 'Participantes durante un momento de refrigerio de ESCJMUN.' },
    { src: 'images/escjmun/escjmun-2026-12.jpeg', alt: 'Participantes con vestimenta tradicional en una presentación cultural.' },
    { src: 'images/escjmun/escjmun-2026-13.jpeg', alt: 'Participantes reunidas en una sesión de debate de ESCJMUN.' },
  ] as { src: string; alt: string }[],
  shortVideo: null as string | null,
  plannedVideoPath: 'videos/escjmun-resumen-2026.mp4',
};
