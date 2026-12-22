import type { Lesson } from '../types';
import { LESSONS_UNIT_1_TO_2 } from './lessonsUnit1to2';
import { LESSONS_UNIT_3_TO_4 } from './lessonsUnit3to4';
import { LESSONS_UNIT_5_TO_6 } from './lessonsUnit5to6';

export const ALL_LESSONS: Lesson[] = [
  ...LESSONS_UNIT_1_TO_2,
  ...LESSONS_UNIT_3_TO_4,
  ...LESSONS_UNIT_5_TO_6,
];

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getLessonsByUnit(unitId: number): Lesson[] {
  return ALL_LESSONS.filter((l) => l.unitId === unitId);
}
