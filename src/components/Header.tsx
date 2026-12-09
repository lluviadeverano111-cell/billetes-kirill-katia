export type TrackId = 'kirill-katia' | 'aisun' | 'tulya';

interface HeaderProps {
  activeTrack: TrackId;
  onSelectTrack: (track: TrackId) => void;
  onJumpToSection: (sectionId: string) => void;
}

export function Header({ activeTrack, onSelectTrack, onJumpToSection }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-sky-200/80 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-5 sm:gap-8 min-w-0">
          <button
            type="button"
            onClick={() => {
              onSelectTrack('kirill-katia');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`font-serif text-lg sm:text-xl font-semibold tracking-tight pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
              activeTrack === 'kirill-katia'
                ? 'text-blue-950 border-b-2 border-blue-600'
                : 'text-slate-500 hover:text-blue-950'
            }`}
          >
            Для Кирилла и Кати
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectTrack('aisun');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`font-serif text-lg sm:text-xl font-semibold tracking-tight pb-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
              activeTrack === 'aisun'
                ? 'text-blue-950 border-b-2 border-blue-600'
                : 'text-slate-500 hover:text-blue-950'
            }`}
          >
            Для Айсун
          </button>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
          <button
            type="button"
            onClick={() => onJumpToSection('sec-questions')}
            className="rounded-xl bg-blue-600 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            К вопросам
          </button>
        </div>
      </div>
    </header>
  );
}
