export function Steps() {
  const steps = [
    {
      number: '①',
      title: '讲述',
      description: '把经历随便讲给 Stash，不限格式，随便说',
    },
    {
      number: '②',
      title: 'AI 补全',
      description: 'AI 只追问 2-3 个关键问题，帮你补全判断、困难和反思',
    },
    {
      number: '③',
      title: '多场景输出',
      description: '一键生成述职材料、面试故事、专业内容帖、AI 上下文包',
    },
  ];

  return (
    <section className="py-24 px-6">
      <h2 className="text-3xl font-bold text-center mb-16">三步，把经历变成资产</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        {steps.map((step) => (
          <div key={step.number} className="text-center">
            <div className="text-4xl mb-4">{step.number}</div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-muted-foreground">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
