export const DEFECT_KEYS = ['surface', 'dimensional', 'functional', 'other'] as const;
export type DefectKey = (typeof DEFECT_KEYS)[number];

export interface ShiftData {
  id: 1 | 2 | 3;
  inspected: number;
  nok: number;
  defects: Record<DefectKey, number>;
  closedAt: string;
}

export const DEMO_SHIFTS: ShiftData[] = [
  { id: 1, inspected: 1240, nok: 14, defects: { surface: 6, dimensional: 4, functional: 3, other: 1 }, closedAt: '14:00' },
  { id: 2, inspected: 1180, nok: 17, defects: { surface: 7, dimensional: 6, functional: 3, other: 1 }, closedAt: '22:00' },
  { id: 3, inspected: 1000, nok: 11, defects: { surface: 5, dimensional: 3, functional: 2, other: 1 }, closedAt: '06:00' },
];

export type ShiftFilter = 'all' | ShiftData['id'];

export function summarize(filter: ShiftFilter) {
  const shifts = filter === 'all' ? DEMO_SHIFTS : DEMO_SHIFTS.filter((s) => s.id === filter);
  const defects = DEFECT_KEYS.reduce(
    (acc, key) => ({ ...acc, [key]: shifts.reduce((sum, s) => sum + s.defects[key], 0) }),
    {} as Record<DefectKey, number>,
  );
  const inspected = shifts.reduce((sum, s) => sum + s.inspected, 0);
  const nok = shifts.reduce((sum, s) => sum + s.nok, 0);
  return { shifts, inspected, nok, ok: inspected - nok, defectRate: inspected ? nok / inspected : 0, defects };
}
