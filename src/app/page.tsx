import Link from 'next/link';
import { Hero } from '@/components/landing/hero';
import { Steps } from '@/components/landing/steps';
import { Comparison } from '@/components/landing/comparison';
import { SkillPreview } from '@/components/landing/skill-preview';

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">Stash</Link>
          <div className="flex items-center gap-4">
            <Link href="/library" className="text-sm text-muted-foreground hover:text-foreground">
              经历库
            </Link>
            <Link href="/collect" className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90">
              开始沉淀
            </Link>
          </div>
        </div>
      </header>
      <main className="pt-16">
        <Hero />
        <Steps />
        <Comparison />
        <SkillPreview />
      </main>
      <footer className="py-12 text-center text-sm text-muted-foreground border-t">
        Stash — 把刚发生的经历，存成未来可调用的职业资产
      </footer>
    </div>
  );
}
