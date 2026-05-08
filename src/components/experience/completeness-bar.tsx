import { DIMENSION_LABELS, type Dimension } from '@/lib/types';

interface Props {
  completeness: number;
  filledDimensions: Dimension[];
}

export function CompletenessBar({ completeness, filledDimensions }: Props) {
  const allDims: Dimension[] = ['context', 'role', 'decision', 'challenge', 'action', 'result', 'reflection'];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-muted rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(completeness / 7) * 100}%` }}
          />
        </div>
        <span className="text-sm font-medium">{completeness}/7 维度</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {allDims.map((dim) => {
          const filled = filledDimensions.includes(dim);
          return (
            <span
              key={dim}
              className={`text-xs px-2.5 py-1 rounded-full ${
                filled
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {filled ? '✓' : '○'} {DIMENSION_LABELS[dim]}
            </span>
          );
        })}
      </div>
    </div>
  );
}
