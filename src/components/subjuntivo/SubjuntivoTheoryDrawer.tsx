import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, AlertTriangle, Sparkles } from 'lucide-react';
import type { SubjuntivoTheoryBlock } from '../../data/subjuntivoTrainer';

interface SubjuntivoTheoryDrawerProps {
  theory: SubjuntivoTheoryBlock;
  buttonLabel?: string;
}

export function SubjuntivoTheoryDrawer({
  theory,
  buttonLabel = 'Открыть теорию',
}: SubjuntivoTheoryDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-600 ${
          open
            ? 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100/80'
            : 'border-sky-200 bg-white text-blue-900 hover:border-blue-300 hover:bg-sky-50'
        }`}
      >
        <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-600" />
        <span>{open ? 'Скрыть теорию' : buttonLabel}</span>
        {open ? (
          <ChevronUp className="h-3.5 w-3.5 shrink-0" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 shrink-0" />
        )}
      </button>

      {open && (
        <div className="rounded-2xl border border-amber-200/90 bg-white p-5 sm:p-6 shadow-xs space-y-6">
          <div className="space-y-2 border-b border-amber-100 pb-4">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900">
              {theory.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">{theory.summary}</p>
            <div className="mt-3 rounded-xl border border-sky-200/80 bg-sky-50/70 px-4 py-3 text-sm text-blue-950">
              <span className="font-semibold text-blue-900">Как образовать за 3 секунды: </span>
              {theory.quickRule}
            </div>
          </div>

          <div className="space-y-5">
            {theory.tables.map((table) => (
              <div key={table.title} className="space-y-2">
                <h4 className="text-sm font-semibold text-slate-900">{table.title}</h4>
                <div className="overflow-x-auto rounded-xl border border-slate-200/90">
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/90 text-slate-700">
                        {table.columns.map((col) => (
                          <th key={col} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 tabular-nums">
                      {table.rows.map((row, rowIdx) => (
                        <tr key={rowIdx} className="hover:bg-sky-50/40">
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`px-3.5 py-2.5 align-top ${
                                cellIdx === 0
                                  ? 'font-semibold text-slate-900 whitespace-nowrap'
                                  : cellIdx === row.length - 1
                                    ? 'font-medium text-blue-950'
                                    : 'text-slate-700'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {theory.irregulars && theory.irregulars.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-sm font-semibold text-slate-900">
                {theory.irregularsTitle ?? 'Исключения'}
              </h4>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {theory.irregulars.map((irr) => (
                  <div
                    key={irr.infinitive}
                    className="rounded-xl border border-amber-200/75 bg-amber-50/40 px-3.5 py-2.5"
                  >
                    <p className="text-sm font-semibold text-slate-900">{irr.infinitive}</p>
                    <p className="mt-0.5 text-xs sm:text-sm font-medium text-blue-900">
                      {irr.form}
                    </p>
                    {irr.note && <p className="mt-1 text-xs text-slate-600">{irr.note}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="space-y-2">
              <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <Sparkles className="h-4 w-4 text-blue-600 shrink-0" />
                Слова-маяки в предложении
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {theory.triggers.map((trigger) => (
                  <li
                    key={trigger}
                    className="rounded-lg border border-sky-100 bg-sky-50/50 px-3 py-2"
                  >
                    {trigger}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" />
                Ловушки экзамена (НЕ путать!)
              </h4>
              <div className="space-y-2">
                {theory.traps.map((trap) => (
                  <div
                    key={trap.notSubj}
                    className="rounded-xl border border-rose-200/70 bg-rose-50/35 px-3.5 py-2.5 text-xs sm:text-sm space-y-1"
                  >
                    <p className="font-medium text-slate-900">
                      <span className="text-rose-700 line-through">{trap.notSubj}</span>
                      <span className="mx-2 text-slate-400">vs</span>
                      <span className="font-semibold text-emerald-800 underline decoration-emerald-500 decoration-2 underline-offset-2">
                        {trap.subj}
                      </span>
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">{trap.why}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
