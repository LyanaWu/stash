import { DIMENSION_LABELS, type Dimension, type Experience } from '@/lib/types';

interface Props {
  experience: Experience;
}

export function DimensionDisplay({ experience }: Props) {
  const dims: Dimension[] = ['context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'];
  const highlight: Dimension[] = ['decision', 'challenge'];

  return (
    <div className="space-y-5">
      {dims.map((dim) => {
        const value = experience[dim];
        if (!value) return null;
        const isHighlight = highlight.includes(dim);
        return (
          <div key={dim} className={isHighlight ? 'pl-4 border-l-2 border-primary' : ''}>
            <h4 className="text-sm font-medium text-muted-foreground mb-1">
              {DIMENSION_LABELS[dim]}
              {isHighlight && ' ⭐'}
            </h4>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{value}</p>
          </div>
        );
      })}
    </div>
  );
}
