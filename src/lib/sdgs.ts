// UN Sustainable Development Goals used on Work (hand-drawn badges, not the UN icons).
// Colours and short names from BUILD_BRIEF.md > Work.
export interface Sdg {
  n: number;
  name: string;
  bg: string;
  fg: string;
}

const table: Record<number, [string, string, string]> = {
  2: ['Zero hunger', '#DDA63A', '#111111'],
  3: ['Good health', '#4C9F38', '#111111'],
  6: ['Clean water', '#26BDE2', '#111111'],
  7: ['Clean energy', '#FCC30B', '#111111'],
  9: ['Industry and innovation', '#FD6925', '#111111'],
  12: ['Responsible production', '#BF8B2E', '#111111'],
  13: ['Climate action', '#3F7E44', '#FFFFFF'],
  14: ['Life below water', '#0A97D9', '#111111'],
  15: ['Life on land', '#56C02B', '#111111'],
};

export function sdg(n: number): Sdg {
  const row = table[n];
  if (!row) return { n, name: `SDG ${n}`, bg: '#E2E2DE', fg: '#111111' };
  return { n, name: row[0], bg: row[1], fg: row[2] };
}
