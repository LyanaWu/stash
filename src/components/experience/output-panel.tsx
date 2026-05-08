'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import type { Experience, SceneType } from '@/lib/types';

interface Props {
  experience: Experience;
}

const SCENES: { value: SceneType; label: string }[] = [
  { value: 'review', label: '述职材料' },
  { value: 'star', label: '面试 STAR' },
  { value: 'post', label: '内容帖' },
  { value: 'context', label: 'AI 上下文包' },
];

export function OutputPanel({ experience }: Props) {
  const [outputs, setOutputs] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function generateOutput(sceneType: SceneType) {
    if (outputs[sceneType]) return;
    setLoading(sceneType);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ experience, sceneType }),
      });
      if (!res.ok) throw new Error('Generate failed');
      const { content } = await res.json();
      setOutputs((prev) => ({ ...prev, [sceneType]: content }));
    } catch {
      setOutputs((prev) => ({ ...prev, [sceneType]: '生成失败，请重试。' }));
    } finally {
      setLoading(null);
    }
  }

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">生成输出</h2>
      <Tabs defaultValue="review" onValueChange={(v) => generateOutput(v as SceneType)}>
        <TabsList className="w-full grid grid-cols-4">
          {SCENES.map((s) => (
            <TabsTrigger key={s.value} value={s.value}>{s.label}</TabsTrigger>
          ))}
        </TabsList>
        {SCENES.map((s) => (
          <TabsContent key={s.value} value={s.value} className="mt-4">
            {loading === s.value ? (
              <div className="py-12 text-center text-muted-foreground animate-pulse">
                正在生成{s.label}...
              </div>
            ) : outputs[s.value] ? (
              <div className="space-y-3">
                <div className="p-4 rounded-lg bg-muted/50 border">
                  <pre className="text-sm whitespace-pre-wrap font-sans leading-relaxed">
                    {outputs[s.value]}
                  </pre>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(outputs[s.value])}
                  >
                    {copied ? '已复制 ✓' : '复制'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setOutputs((prev) => {
                        const next = { ...prev };
                        delete next[s.value];
                        return next;
                      });
                      generateOutput(s.value);
                    }}
                  >
                    重新生成
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center">
                <Button variant="outline" onClick={() => generateOutput(s.value)}>
                  生成{s.label}
                </Button>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
