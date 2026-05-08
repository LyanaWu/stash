'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import type { Skill } from '@/lib/types';

interface Props {
  skills: Skill[];
}

export function SkillChart({ skills }: Props) {
  if (skills.length === 0) return null;

  const data = skills.slice(0, 8).map((s) => ({
    name: s.name,
    count: s.count,
  }));

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">你的能力画像</h2>
      <p className="text-sm text-muted-foreground">
        基于 {skills.reduce((sum, s) => sum + s.count, 0) / skills.length > 1 ? '多' : ''}段经历自动提取
      </p>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 60, right: 12, top: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" allowDecimals={false} />
            <YAxis type="category" dataKey="name" width={55} tick={{ fontSize: 12 }} />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={28}>
              {data.map((_, i) => (
                <Cell key={i} fill={`hsl(var(--primary) / ${0.5 + (i === 0 ? 0.4 : 0.4 * (1 - i / data.length))})`} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.slice(0, 8).map((s) => (
          <span key={s.name} className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
            {s.name} · {s.count}段经历
          </span>
        ))}
      </div>
    </div>
  );
}
