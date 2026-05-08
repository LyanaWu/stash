import { describe, it, expect } from 'vitest';
import { COLLECT_SYSTEM_PROMPT, EXTRACT_SYSTEM_PROMPT, buildGeneratePrompt } from '@/lib/prompts';

describe('prompts', () => {
  it('collect prompt mentions all 7 dimensions', () => {
    const dims = ['context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'];
    for (const dim of dims) {
      expect(COLLECT_SYSTEM_PROMPT).toContain(dim);
    }
  });

  it('collect prompt requires JSON response', () => {
    expect(COLLECT_SYSTEM_PROMPT).toContain('valid JSON');
  });

  it('extract prompt requires all fields', () => {
    const fields = ['title', 'type', 'tags', 'context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'];
    for (const field of fields) {
      expect(EXTRACT_SYSTEM_PROMPT).toContain(field);
    }
  });

  it('buildGeneratePrompt returns different prompts per scene', () => {
    const review = buildGeneratePrompt('review');
    const star = buildGeneratePrompt('star');
    const post = buildGeneratePrompt('post');
    const context = buildGeneratePrompt('context');
    expect(review).toContain('述职');
    expect(star).toContain('STAR');
    expect(post).toContain('小红书');
    expect(context).toContain('JSON');
    expect(review).not.toBe(star);
  });

  it('buildGeneratePrompt falls back to review for unknown scene', () => {
    const result = buildGeneratePrompt('unknown');
    expect(result).toContain('述职');
  });
});
