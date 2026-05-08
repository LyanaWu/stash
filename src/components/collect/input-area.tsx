'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface Props {
  onSubmit: (text: string) => void;
  loading: boolean;
  placeholder?: string;
  buttonText?: string;
}

export function InputArea({ onSubmit, loading, placeholder, buttonText }: Props) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (!text.trim() || loading) return;
    onSubmit(text.trim());
    setText('');
  };

  return (
    <div className="space-y-4">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder ?? '把你的经历讲给 Stash 听...可以随便说，不限格式'}
        className="min-h-[160px] text-base resize-none"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.metaKey) handleSubmit();
        }}
      />
      <div className="flex justify-between items-center">
        <span className="text-xs text-muted-foreground">⌘ + Enter 发送</span>
        <Button onClick={handleSubmit} disabled={!text.trim() || loading}>
          {loading ? '分析中...' : buttonText ?? '开始沉淀'}
        </Button>
      </div>
    </div>
  );
}
