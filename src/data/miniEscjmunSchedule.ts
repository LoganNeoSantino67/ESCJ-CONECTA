export interface MiniEscjmunEvent {
  time: string;
  activity: string;
}

export interface MiniEscjmunDay {
  day: string;
  date: string;
  label: string;
  events: MiniEscjmunEvent[];
}

export const miniEscjmunEdition = {
  year: '2026',
  dates: '5, 6 y 7 de octubre de 2026',
  officialInstagram: 'https://www.instagram.com/mini_escjmun/',
} as const;

export const miniEscjmunSchedule: MiniEscjmunDay[] = [
  {
    day: 'Lunes',
    date: '5 de octubre',
    label: 'Día 1',
    events: [
      { time: '07:40–08:40', activity: 'Inauguración' },
      { time: '08:50–10:30', activity: 'Primera sesión' },
      { time: '10:30–11:00', activity: 'Refrigerio' },
      { time: '11:00–12:30', activity: 'Segunda sesión' },
    ],
  },
  {
    day: 'Martes',
    date: '6 de octubre',
    label: 'Día 2',
    events: [
      { time: '08:00–10:30', activity: 'Tercera sesión' },
      { time: '10:30–11:00', activity: 'Refrigerio' },
      { time: '11:00–12:30', activity: 'Cuarta sesión' },
    ],
  },
  {
    day: 'Miércoles',
    date: '7 de octubre',
    label: 'Día 3',
    events: [
      { time: '08:00–10:30', activity: 'Quinta sesión' },
      { time: '10:30–11:00', activity: 'Refrigerio' },
      { time: '11:00–12:00', activity: 'Hora cultural' },
      { time: '12:00–13:00', activity: 'Clausura y premiación' },
    ],
  },
];