import { Card, CardContent } from '@/components/ui/card';

interface Props {
  question: string;
  round: number;
}

export function QuestionCard({ question, round }: Props) {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="pt-6">
        <div className="flex items-start gap-3">
          <span className="shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium">
            {round}
          </span>
          <p className="text-base leading-relaxed">{question}</p>
        </div>
      </CardContent>
    </Card>
  );
}
