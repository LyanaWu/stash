'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AppHeader } from '@/components/app-header';
import { CompletenessBar } from '@/components/experience/completeness-bar';
import { DimensionDisplay } from '@/components/experience/dimension-display';
import { OutputPanel } from '@/components/experience/output-panel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getExperience } from '@/lib/store';
import { DIMENSIONS, type Dimension, type Experience } from '@/lib/types';

const TYPE_LABELS: Record<string, string> = {
  project: '项目经历',
  decision: '职业决策',
  evidence: '能力证据',
};

export default function ExperienceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const id = params.id as string;
    const exp = getExperience(id);
    setExperience(exp ?? null);
    setLoaded(true);
  }, [params.id]);

  if (!loaded) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <main className="max-w-2xl mx-auto px-6 py-12">
          <div className="animate-pulse text-muted-foreground">加载中...</div>
        </main>
      </div>
    );
  }

  if (!experience) {
    return (
      <div className="min-h-screen bg-background">
        <AppHeader />
        <main className="max-w-2xl mx-auto px-6 py-12 text-center">
          <p className="text-muted-foreground mb-4">经历未找到</p>
          <Button variant="outline" onClick={() => router.push('/library')}>
            返回经历库
          </Button>
        </main>
      </div>
    );
  }

  const filledDims = DIMENSIONS.filter(
    (d) => experience[d] && experience[d].trim().length > 0
  ) as Dimension[];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
        <div>
          <Button
            variant="ghost"
            size="sm"
            className="mb-4 -ml-2"
            onClick={() => router.push('/library')}
          >
            ← 返回经历库
          </Button>

          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <span>{TYPE_LABELS[experience.type] ?? experience.type}</span>
            {experience.timeStart && (
              <>
                <span>·</span>
                <span>{experience.timeStart}{experience.timeEnd ? ` - ${experience.timeEnd}` : ''}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-bold mb-3">{experience.title}</h1>
          <div className="flex flex-wrap gap-1.5 mb-6">
            {experience.tags.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
          <CompletenessBar completeness={experience.completeness} filledDimensions={filledDims} />
        </div>

        <div className="border rounded-lg p-6 bg-card">
          <DimensionDisplay experience={experience} />
        </div>

        <div className="border rounded-lg p-6 bg-card">
          <OutputPanel experience={experience} />
        </div>
      </main>
    </div>
  );
}
