export function Header({ voronum, poxelVoronum, onBajinnerClick, onNkarVoronumClick }) {
  return (
    <header className="w-full border-b border-slate-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center gap-2 text-3xl font-extrabold tracking-tight text-slate-900"
            aria-label="List.am գլխավոր"
          >
            <img
              src="https://www.list.am/img/redesign/icons/christmas/logo_ornament.svg?v=2"
              alt="List.am"
              width={40}
              height={40}
              referrerPolicy="no-referrer"
              className="h-10 w-10 shrink-0 object-contain"
            />
            <span>list</span>
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Զամբյուղ"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-800 transition hover:bg-slate-100"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
              >
                <path d="M6 7h12l-1 12H7L6 7Z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>
            </button>

            <button
              type="button"
              className="rounded-full border border-[#1677ff] px-5 py-2 text-sm font-medium text-[#1677ff] transition hover:bg-blue-50 active:scale-[0.99]"
            >
              Մուտք
            </button>

            <button
              type="button"
              className="rounded-full bg-[#1677ff] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#0f65e0] active:scale-[0.99]"
            >
              Տեղադրել հայտարարություն
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={onBajinnerClick}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-[#e6f1ff] px-5 py-3 text-sm font-semibold text-[#1677ff] transition hover:bg-[#d6e8ff]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M4 6h16M4 12h11M4 18h16" strokeLinecap="round" />
            </svg>
            <span>Բաժիններ</span>
          </button>

          <div className="flex flex-1 items-center gap-3 rounded-xl bg-[#f3f4f6] py-1.5 pr-1.5 pl-4 focus-within:ring-2 focus-within:ring-[#1677ff]/30">
            <svg
              className="h-5 w-5 shrink-0 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>

            <input
              type="text"
              value={voronum}
              onChange={(e) => poxelVoronum(e.target.value)}
              placeholder="Որոնում"
              className="w-full bg-transparent py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />

            <button
              type="button"
              onClick={onNkarVoronumClick}
              aria-label="Որոնում ըստ նկարի"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1677ff] text-white transition hover:bg-[#0f65e0]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
              >
                <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
                <circle cx="12" cy="13.5" r="3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}