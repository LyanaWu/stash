import type { Experience, Skill } from './types';

export function aggregateSkills(experiences: Experience[]): Skill[] {
  const counts = new Map<string, number>();
  for (const exp of experiences) {
    for (const tag of exp.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}
