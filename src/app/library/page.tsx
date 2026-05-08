'use client';

import { AppHeader } from '@/components/app-header';
import { ExperienceList } from '@/components/library/experience-list';
import { SkillChart } from '@/components/library/skill-chart';
import { useExperiences } from '@/lib/use-experiences';
import { aggregateSkills } from '@/lib/skills';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function LibraryPage() {
  const { experiences, loaded } = useExperiences();
  const skills = aggregateSkills(experiences);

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

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">经历库</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {experiences.length > 0
                ? `${experiences.length} 段经历已沉淀`
                : '开始沉淀你的第一段经历'
              }
            </p>
          </div>
          <Link href="/collect">
            <Button>+ 沉淀经历</Button>
          </Link>
        </div>

        {skills.length > 0 && (
          <div className="mb-12 p-6 rounded-lg border bg-card">
            <SkillChart skills={skills} />
          </div>
        )}

        <ExperienceList experiences={experiences} />
      </main>
    </div>
  );
}
