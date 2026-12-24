export function Footer() {
  return (
    <footer className="mt-10 w-full border-t border-slate-200 bg-[#f5f5f5]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-sm text-slate-700">
        <p>© 2005-2026 List.am</p>

        <nav className="flex flex-wrap items-center gap-6">
          <a href="#texekanq" className="transition hover:text-[#1677ff]">
            Տեղեկանք
          </a>
          <a href="#hetadardz-kap" className="transition hover:text-[#1677ff]">
            Հետադարձ կապ
          </a>
          <a href="#hamadzaynagir" className="transition hover:text-[#1677ff]">
            Օգտագործման համաձայնագիր
          </a>
        </nav>
      </div>
    </footer>
  );
}