import type { Experience } from './types';

const STORAGE_KEY = 'stash_experiences';

export function loadExperiences(): Experience[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveExperience(exp: Experience): void {
  const all = loadExperiences();
  const idx = all.findIndex(e => e.id === exp.id);
  if (idx >= 0) {
    all[idx] = exp;
  } else {
    all.push(exp);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function deleteExperience(id: string): void {
  const all = loadExperiences().filter(e => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function getExperience(id: string): Experience | undefined {
  return loadExperiences().find(e => e.id === id);
}

export function calcCompleteness(exp: Partial<Experience>): number {
  const dims = ['context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'] as const;
  return dims.filter(d => exp[d] && (exp[d] as string).trim().length > 0).length;
}
