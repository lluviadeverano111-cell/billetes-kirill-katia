interface HeaderProps {
  onJumpToSection: (sectionId: string) => void;
}

export function Header({ onJumpToSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-200/80 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-serif text-xl font-semibold tracking-tight text-blue-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Billete 1
        </button>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onJumpToSection('sec-questions')}
            className="rounded-xl bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            К вопросам
          </button>
        </div>
      </div>
    </header>
  );
}
