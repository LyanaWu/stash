import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DIMENSION_LABELS, type Dimension, type Experience } from '@/lib/types';

interface Props {
  experience: Experience;
}

const TYPE_LABELS: Record<string, string> = {
  project: '项目经历',
  decision: '职业决策',
  evidence: '能力证据',
};

export function CardPreview({ experience }: Props) {
  const dims: Dimension[] = ['context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
          <span>{TYPE_LABELS[experience.type] ?? experience.type}</span>
          {experience.timeStart && (
            <>
              <span>·</span>
              <span>{experience.timeStart}{experience.timeEnd ? ` - ${experience.timeEnd}` : ''}</span>
            </>
          )}
        </div>
        <CardTitle className="text-xl">{experience.title}</CardTitle>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {experience.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {dims.map((dim) =>
          experience[dim] ? (
            <div key={dim}>
              <h4 className="text-sm font-medium text-muted-foreground mb-1">
                {DIMENSION_LABELS[dim]}
                {(dim === 'decision' || dim === 'challenge') && ' ⭐'}
              </h4>
              <p className="text-sm leading-relaxed">{experience[dim]}</p>
            </div>
          ) : null
        )}
      </CardContent>
    </Card>
  );
}
