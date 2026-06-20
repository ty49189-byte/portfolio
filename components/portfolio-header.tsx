import Link from 'next/link';

export function PortfolioHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold font-mono text-primary hover:text-accent transition-colors">
          {'<'}TarunYadav{' />'}
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            About
          </a>
          <a href="#projects" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            Projects
          </a>
          <a href="#skills" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            Skills
          </a>
          <a href="#contact" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
