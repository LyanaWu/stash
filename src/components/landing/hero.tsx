import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
        AI 驱动的职业经历沉淀工具
      </div>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl leading-tight">
        别等到写简历时，
        <br />
        才开始回忆自己做过什么。
      </h1>
      <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
        Stash 把刚发生的经历，存成未来可调用的职业资产。
      </p>
      <div className="mt-10 flex gap-4">
        <Link href="/collect">
          <Button size="lg" className="text-base px-8">
            免费开始 →
          </Button>
        </Link>
        <Link href="/library">
          <Button size="lg" variant="outline" className="text-base px-8">
            查看经历库
          </Button>
        </Link>
      </div>
    </section>
  );
}
