import { describe, it, expect, beforeEach } from 'vitest';
import { loadExperiences, saveExperience, deleteExperience, calcCompleteness } from '@/lib/store';
import type { Experience } from '@/lib/types';

const mockStore: Record<string, string> = {};
// Define window so the `typeof window === 'undefined'` guard in store.ts passes
(globalThis as unknown as Record<string, unknown>).window = globalThis;
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (key: string) => mockStore[key] ?? null,
    setItem: (key: string, value: string) => { mockStore[key] = value; },
    removeItem: (key: string) => { delete mockStore[key]; },
    clear: () => { Object.keys(mockStore).forEach(k => delete mockStore[k]); },
  },
});

const makeExperience = (overrides: Partial<Experience> = {}): Experience => ({
  id: 'test-1',
  title: 'Test Experience',
  type: 'project',
  timeStart: '2025-01',
  timeEnd: '2025-06',
  tags: ['testing'],
  context: 'some context',
  role: 'lead',
  decision: '',
  challenge: 'a challenge',
  action: 'some action',
  result: 'good result',
  reflection: '',
  rawInput: 'raw text',
  completeness: 5,
  createdAt: '2025-01-01',
  updatedAt: '2025-01-01',
  ...overrides,
});

describe('store', () => {
  beforeEach(() => {
    Object.keys(mockStore).forEach(k => delete mockStore[k]);
  });

  it('returns empty array when no data', () => {
    expect(loadExperiences()).toEqual([]);
  });

  it('saves and loads an experience', () => {
    const exp = makeExperience();
    saveExperience(exp);
    const loaded = loadExperiences();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].id).toBe('test-1');
  });

  it('updates an existing experience by id', () => {
    const exp = makeExperience();
    saveExperience(exp);
    saveExperience({ ...exp, title: 'Updated' });
    const loaded = loadExperiences();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].title).toBe('Updated');
  });

  it('deletes an experience by id', () => {
    saveExperience(makeExperience({ id: 'a' }));
    saveExperience(makeExperience({ id: 'b' }));
    deleteExperience('a');
    const loaded = loadExperiences();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].id).toBe('b');
  });
});

describe('calcCompleteness', () => {
  it('returns 0 for empty experience', () => {
    expect(calcCompleteness({})).toBe(0);
  });

  it('counts filled dimensions', () => {
    expect(calcCompleteness({ context: 'yes', role: 'yes', decision: '' })).toBe(2);
  });

  it('ignores whitespace-only values', () => {
    expect(calcCompleteness({ context: '  ', role: 'yes' })).toBe(1);
  });
});
