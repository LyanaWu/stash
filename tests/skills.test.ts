import { describe, it, expect } from 'vitest';
import { aggregateSkills } from '@/lib/skills';
import type { Experience } from '@/lib/types';

const make = (tags: string[]): Experience => ({
  id: crypto.randomUUID(),
  title: '',
  type: 'project',
  timeStart: '',
  timeEnd: '',
  tags,
  context: '',
  role: '',
  decision: '',
  challenge: '',
  action: '',
  result: '',
  reflection: '',
  rawInput: '',
  completeness: 0,
  createdAt: '',
  updatedAt: '',
});

describe('aggregateSkills', () => {
  it('returns empty array for no experiences', () => {
    expect(aggregateSkills([])).toEqual([]);
  });

  it('counts tag occurrences across experiences', () => {
    const exps = [
      make(['Python', 'Data Analysis']),
      make(['Python', 'SQL']),
      make(['Data Analysis']),
    ];
    const skills = aggregateSkills(exps);
    expect(skills.find(s => s.name === 'Python')?.count).toBe(2);
    expect(skills.find(s => s.name === 'Data Analysis')?.count).toBe(2);
    expect(skills.find(s => s.name === 'SQL')?.count).toBe(1);
  });

  it('sorts by count descending', () => {
    const exps = [
      make(['A', 'B', 'C']),
      make(['A', 'B']),
      make(['A']),
    ];
    const skills = aggregateSkills(exps);
    expect(skills[0].name).toBe('A');
    expect(skills[1].name).toBe('B');
    expect(skills[2].name).toBe('C');
  });
});
