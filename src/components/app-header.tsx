import Link from 'next/link';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold">Stash</Link>
        <nav className="flex items-center gap-6">
          <Link href="/collect" className="text-sm text-muted-foreground hover:text-foreground">
            沉淀经历
          </Link>
          <Link href="/library" className="text-sm text-muted-foreground hover:text-foreground">
            经历库
          </Link>
        </nav>
      </div>
    </header>
  );
}
