'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from '@/components/app-header';
import { InputArea } from '@/components/collect/input-area';
import { QuestionCard } from '@/components/collect/question-card';
import { DimensionProgress } from '@/components/collect/dimension-progress';
import { CardPreview } from '@/components/collect/card-preview';
import { Button } from '@/components/ui/button';
import { saveExperience, calcCompleteness } from '@/lib/store';
import type { Experience, CollectResponse, ExtractResponse } from '@/lib/types';

type Phase =
  | { step: 'input' }
  | { step: 'analyzing' }
  | { step: 'question'; question: string; round: number }
  | { step: 'extracting' }
  | { step: 'preview'; experience: Experience }
  | { step: 'saved'; id: string };

export default function CollectPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>({ step: 'input' });
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [coveredDims, setCoveredDims] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function callCollect(newMessages: typeof messages) {
    const res = await fetch('/api/collect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: newMessages }),
    });
    if (!res.ok) throw new Error('AI request failed');
    return (await res.json()) as CollectResponse;
  }

  async function callExtract(allMessages: typeof messages) {
    const res = await fetch('/api/extract', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: allMessages }),
    });
    if (!res.ok) throw new Error('Extract request failed');
    return (await res.json()) as ExtractResponse;
  }

  async function handleInitialInput(text: string) {
    setError(null);
    const newMessages = [{ role: 'user' as const, content: text }];
    setMessages(newMessages);
    setPhase({ step: 'analyzing' });

    try {
      const result = await callCollect(newMessages);
      setCoveredDims(result.coveredDimensions);
      if (result.type === 'complete') {
        await extractAndPreview(newMessages, result.coveredDimensions);
      } else {
        setPhase({ step: 'question', question: result.question, round: 1 });
      }
    } catch {
      setError('分析失败，请重试');
      setPhase({ step: 'input' });
    }
  }

  async function handleAnswer(text: string) {
    setError(null);
    const currentRound = phase.step === 'question' ? phase.round : 1;
    const assistantMsg = { role: 'assistant' as const, content: phase.step === 'question' ? phase.question : '' };
    const userMsg = { role: 'user' as const, content: text };
    const newMessages = [...messages, assistantMsg, userMsg];
    setMessages(newMessages);
    setPhase({ step: 'analyzing' });

    try {
      const result = await callCollect(newMessages);
      setCoveredDims(result.coveredDimensions);
      if (result.type === 'complete' || currentRound >= 3) {
        await extractAndPreview(newMessages, result.coveredDimensions);
      } else {
        setPhase({ step: 'question', question: result.question, round: currentRound + 1 });
      }
    } catch {
      setError('分析失败，请重试');
      setPhase({ step: 'question', question: phase.step === 'question' ? phase.question : '', round: currentRound });
    }
  }

  async function extractAndPreview(allMessages: typeof messages, dims: string[]) {
    setPhase({ step: 'extracting' });
    try {
      const extracted = await callExtract(allMessages);
      const exp: Experience = {
        id: crypto.randomUUID(),
        title: extracted.title,
        type: extracted.type,
        timeStart: extracted.timeStart,
        timeEnd: extracted.timeEnd,
        tags: extracted.tags,
        context: extracted.context,
        role: extracted.role,
        decision: extracted.decision,
        challenge: extracted.challenge,
        action: extracted.action,
        result: extracted.result,
        reflection: extracted.reflection,
        rawInput: allMessages.filter(m => m.role === 'user').map(m => m.content).join('\n'),
        completeness: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      exp.completeness = calcCompleteness(exp);
      setPhase({ step: 'preview', experience: exp });
    } catch {
      setError('提取失败，请重试');
      setPhase({ step: 'input' });
    }
  }

  function handleSave() {
    if (phase.step !== 'preview') return;
    saveExperience(phase.experience);
    setPhase({ step: 'saved', id: phase.experience.id });
  }

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold mb-2">沉淀一段经历</h1>
        <p className="text-muted-foreground mb-8">
          把你的项目、决策或成长经历讲给 Stash，AI 会帮你补全关键细节。
        </p>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-sm">
            {error}
          </div>
        )}

        {coveredDims.length > 0 && phase.step !== 'saved' && (
          <div className="mb-8">
            <DimensionProgress covered={coveredDims} />
          </div>
        )}

        {phase.step === 'input' && (
          <InputArea onSubmit={handleInitialInput} loading={false} />
        )}

        {phase.step === 'analyzing' && (
          <div className="text-center py-12 text-muted-foreground">
            <div className="animate-pulse">AI 正在分析你的经历...</div>
          </div>
        )}

        {phase.step === 'question' && (
          <div className="space-y-6">
            <QuestionCard question={phase.question} round={phase.round} />
            <InputArea
              onSubmit={handleAnswer}
              loading={false}
              placeholder="回答这个问题..."
              buttonText={phase.round >= 3 ? '完成' : '回答'}
            />
          </div>
        )}

        {phase.step === 'extracting' && (
          <div className="text-center py-12 text-muted-foreground">
            <div className="animate-pulse">正在生成经历卡片...</div>
          </div>
        )}

        {phase.step === 'preview' && (
          <div className="space-y-6">
            <p className="text-sm text-muted-foreground">请确认以下经历卡片是否准确：</p>
            <CardPreview experience={phase.experience} />
            <div className="flex gap-4 justify-end">
              <Button variant="outline" onClick={() => setPhase({ step: 'input' })}>
                重新开始
              </Button>
              <Button onClick={handleSave}>保存到经历库</Button>
            </div>
          </div>
        )}

        {phase.step === 'saved' && (
          <div className="text-center py-12 space-y-6">
            <div className="text-4xl">✓</div>
            <h2 className="text-xl font-semibold">经历已保存！</h2>
            <p className="text-muted-foreground">你可以在经历库中查看，或继续沉淀下一段经历。</p>
            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={() => {
                setPhase({ step: 'input' });
                setMessages([]);
                setCoveredDims([]);
              }}>
                继续沉淀
              </Button>
              <Button onClick={() => router.push(`/experience/${phase.id}`)}>
                查看并生成输出 →
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
