export function Comparison() {
  const rows = [
    {
      without: '面试前临时翻文档，想不起细节',
      with: '打开经历库，直接调用完整上下文',
    },
    {
      without: '述职时苦苦回忆这半年做了什么',
      with: '一键生成述职材料，带数据和判断过程',
    },
    {
      without: '每次和 AI 聊都要从零解释自己是谁',
      with: 'AI 上下文包秒级加载，接着上次聊',
    },
  ];

  return (
    <section className="py-24 px-6 bg-muted/50">
      <h2 className="text-3xl font-bold text-center mb-16">你感受过这些痛吗？</h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {rows.map((row, i) => (
          <div key={i} className="grid md:grid-cols-2 gap-4">
            <div className="p-6 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">
              <span className="text-sm font-medium text-red-600 dark:text-red-400">没有 Stash</span>
              <p className="mt-2 text-foreground">{row.without}</p>
            </div>
            <div className="p-6 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
              <span className="text-sm font-medium text-green-600 dark:text-green-400">有 Stash</span>
              <p className="mt-2 text-foreground">{row.with}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
