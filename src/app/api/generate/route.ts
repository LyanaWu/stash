import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { buildGeneratePrompt } from '@/lib/prompts';
import type { Experience } from '@/lib/types';
import { DIMENSION_LABELS } from '@/lib/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
  baseURL: process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com',
});

function experienceToText(exp: Experience): string {
  const parts: string[] = [`Title: ${exp.title}`, `Type: ${exp.type}`];
  if (exp.timeStart || exp.timeEnd) parts.push(`Period: ${exp.timeStart} - ${exp.timeEnd}`);
  if (exp.tags.length) parts.push(`Skills/Tags: ${exp.tags.join(', ')}`);

  const dims = ['context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'] as const;
  for (const dim of dims) {
    if (exp[dim]) {
      parts.push(`${DIMENSION_LABELS[dim]}: ${exp[dim]}`);
    }
  }
  return parts.join('\n');
}

export async function POST(req: NextRequest) {
  try {
    const { experience, sceneType } = await req.json();

    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 1500,
      system: buildGeneratePrompt(sceneType),
      messages: [{ role: 'user', content: experienceToText(experience) }],
    });

    const text = response.content[0].type === 'text' ? response.content[0].text : '';
    return NextResponse.json({ content: text });
  } catch (error) {
    console.error('Generate API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate output' },
      { status: 500 }
    );
  }
}
