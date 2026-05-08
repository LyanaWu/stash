import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Experience } from '@/lib/types';

interface Props {
  experiences: Experience[];
}

const TYPE_LABELS: Record<string, string> = {
  project: '项目经历',
  decision: '职业决策',
  evidence: '能力证据',
};

export function ExperienceList({ experiences }: Props) {
  if (experiences.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <p className="text-lg mb-2">还没有沉淀任何经历</p>
        <p className="text-sm">
          <Link href="/collect" className="text-primary hover:underline">去沉淀第一段经历 →</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {experiences.map((exp) => (
        <Link key={exp.id} href={`/experience/${exp.id}`}>
          <Card className="hover:border-primary/50 transition-colors cursor-pointer">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <span>{TYPE_LABELS[exp.type] ?? exp.type}</span>
                    {exp.timeStart && (
                      <>
                        <span>·</span>
                        <span>{exp.timeStart}{exp.timeEnd ? ` - ${exp.timeEnd}` : ''}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-semibold truncate">{exp.title}</h3>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {exp.tags.slice(0, 4).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-sm font-medium">{exp.completeness}/7</div>
                  <div className="text-xs text-muted-foreground">维度</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
