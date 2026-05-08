import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function SkillPreview() {
  const skills = [
    { name: '数据分析', count: 3, width: 'w-4/5' },
    { name: '项目管理', count: 2, width: 'w-3/5' },
    { name: '跨团队协调', count: 2, width: 'w-3/5' },
    { name: '用户研究', count: 1, width: 'w-2/5' },
    { name: 'Python', count: 1, width: 'w-2/5' },
  ];

  return (
    <section className="py-24 px-6">
      <h2 className="text-3xl font-bold text-center mb-4">你的能力画像会越来越清晰</h2>
      <p className="text-center text-muted-foreground mb-16">
        每沉淀一段经历，Stash 自动提取技能标签，构建你的成长证据
      </p>
      <div className="max-w-lg mx-auto space-y-4">
        {skills.map((skill) => (
          <div key={skill.name} className="flex items-center gap-4">
            <span className="w-24 text-sm text-right shrink-0">{skill.name}</span>
            <div className="flex-1 bg-muted rounded-full h-8 overflow-hidden">
              <div className={`${skill.width} h-full bg-primary/80 rounded-full flex items-center justify-end pr-3`}>
                <span className="text-xs text-primary-foreground font-medium">{skill.count} 段经历</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-16">
        <Link href="/collect">
          <Button size="lg" className="text-base px-8">
            开始沉淀你的第一段经历 →
          </Button>
        </Link>
      </div>
    </section>
  );
}
