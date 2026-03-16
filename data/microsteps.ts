import { MicroStep } from '../types';

export const MICROSTEPS: MicroStep[] = [
  {
    id: 'water-morning',
    title: 'Стакан воды утром',
    description: 'Выпей один стакан воды сразу после пробуждения',
    category: 'water',
    icon: '💧',
  },
  {
    id: 'walk-5min',
    title: 'Прогулка 5 минут',
    description: 'Просто выйди на улицу и пройдись 5 минут. Не больше.',
    category: 'walk',
    icon: '🚶',
  },
  {
    id: 'breath-3',
    title: '3 глубоких вдоха',
    description: 'Остановись и сделай 3 медленных глубоких вдоха',
    category: 'breath',
    icon: '🌬️',
  },
  {
    id: 'read-1page',
    title: 'Прочитать 1 страницу',
    description: 'Открой любую книгу и прочитай всего одну страницу',
    category: 'read',
    icon: '📖',
  },
  {
    id: 'sleep-10min',
    title: 'Лечь на 10 минут раньше',
    description: 'Сегодня ляг спать всего на 10 минут раньше обычного',
    category: 'sleep',
    icon: '🌙',
  },
  {
    id: 'water-before-meal',
    title: 'Вода перед едой',
    description: 'Выпей стакан воды за 15 минут до еды',
    category: 'water',
    icon: '💧',
  },
  {
    id: 'walk-stairs',
    title: 'Одна лестница пешком',
    description: 'Один раз за день поднимись по лестнице вместо лифта',
    category: 'walk',
    icon: '🪜',
  },
  {
    id: 'breath-evening',
    title: 'Вечернее дыхание',
    description: 'Перед сном сделай 5 медленных выдохов',
    category: 'breath',
    icon: '🌬️',
  },
];

export const GAMBARU_STEPS: MicroStep[] = [
  {
    id: 'gambaru-breath',
    title: 'Один вдох',
    description: 'Сделай всего один глубокий вдох. Этого достаточно.',
    category: 'breath',
    icon: '🌬️',
  },
  {
    id: 'gambaru-water',
    title: 'Один глоток воды',
    description: 'Выпей один глоток воды. Ты уже сделал шаг.',
    category: 'water',
    icon: '💧',
  },
  {
    id: 'gambaru-stand',
    title: 'Просто встань',
    description: 'Встань с места на 10 секунд. Это уже движение.',
    category: 'walk',
    icon: '🧍',
  },
];
