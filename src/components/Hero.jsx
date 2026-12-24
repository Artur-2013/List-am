const BAJINNER = [
  { id: 'real-estate', anvanum: 'Անշարժ գույք', nkar: 'https://placehold.co/180x96/f3f4f6/1e293b?text=Real+Estate' },
  { id: 'transport', anvanum: 'Տրանսպորտ', nkar: 'https://placehold.co/180x96/f3f4f6/1e293b?text=Transport' },
  { id: 'parts', anvanum: 'Պահեստամասեր և աքսեսուարներ', nkar: 'https://placehold.co/180x96/f3f4f6/1e293b?text=Parts' },
  { id: 'electronics', anvanum: 'Էլեկտրոնիկա', nkar: 'https://placehold.co/180x96/f3f4f6/1e293b?text=Electronics' },
  { id: 'jobs', anvanum: 'Աշխատանք', nkar: 'https://placehold.co/180x96/f3f4f6/1e293b?text=Jobs' },
  { id: 'services', anvanum: 'Ծառայություններ', nkar: 'https://placehold.co/180x96/f3f4f6/1e293b?text=Services' },
];

const BIZNES_EJER = [
  { id: 'darakashar', anvanum: 'Darakashar', nkar: 'https://placehold.co/96x96/ffffff/1677ff?text=D' },
  { id: 'cars', anvanum: 'CARS', nkar: 'https://placehold.co/96x96/0f172a/ffffff?text=CARS' },
  { id: 'aea', anvanum: 'AEA Motors', nkar: 'https://placehold.co/96x96/111827/ffffff?text=AEA' },
  { id: 'everest', anvanum: 'Everest', nkar: 'https://placehold.co/96x96/ffffff/0f172a?text=E' },
  { id: 'mi', anvanum: 'Mi', nkar: 'https://placehold.co/96x96/fef2f2/ea580c?text=MI' },
  { id: 'autocomplex', anvanum: 'Autocomplex', nkar: 'https://placehold.co/96x96/111827/facc15?text=AUTO' },
  { id: 'pm', anvanum: 'PM', nkar: 'https://placehold.co/96x96/09090b/ffffff?text=PM' },
  { id: 'kugoo', anvanum: 'Kugoo', nkar: 'https://placehold.co/96x96/ffffff/f97316?text=G' },
];

const XORHURD_QARTER = [
  { id: 'security', vernagir: 'Ձեր անվտանգու...', nkar: 'https://placehold.co/140x120/ffedd5/9a3412?text=Safe' },
  { id: 'new-year', vernagir: 'Որտեղ նշել Ամանորը', nkar: 'https://placehold.co/140x120/e0f2fe/0369a1?text=NY' },
  { id: 'verify', vernagir: 'Նույնականա...', nkar: 'https://placehold.co/140x120/ecfeff/0e7490?text=ID' },
  { id: 'bonus', vernagir: 'Ամանորյա բոնուս', nkar: 'https://placehold.co/140x120/dbeafe/1d4ed8?text=Bonus' },
  { id: 'items', vernagir: 'Ամանորյա ապրանքներ', nkar: 'https://placehold.co/140x120/dcfce7/15803d?text=Tree' },
  { id: 'sell', vernagir: 'Ինչպես վաճառել List...', nkar: 'https://placehold.co/140x120/fef9c3/a16207?text=Sell' },
];

export function Hero({
  yntrvacBajin,
  onBajinClick,
  onBiznesClick,
  onBannerClick,
}) {
  return (
    <section className="mx-auto max-w-6xl space-y-5 px-4 py-5">
      <div className="relative">
        <div className="flex gap-3 overflow-x-auto pb-1">
          {BAJINNER.map((bajin) => {
            const aktiv = yntrvacBajin === bajin.id;
            return (
              <button
                key={bajin.id}
                type="button"
                onClick={() => onBajinClick?.(bajin)}
                className={`group flex h-28 w-44 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border p-3 text-left transition ${
                  aktiv
                    ? 'border-[#1677ff] bg-blue-50/60 ring-2 ring-[#1677ff]/20'
                    : 'border-slate-200 bg-slate-100/80 hover:border-slate-300'
                }`}
              >
                <span className="line-clamp-2 text-xs font-semibold text-slate-900">
                  {bajin.anvanum}
                </span>
                <img
                  src={bajin.nkar}
                  alt={bajin.anvanum}
                  className="ml-auto h-12 w-24 rounded-lg object-cover"
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Հաջորդ բաժինները"
          className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-9">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <button
              type="button"
              onClick={() => onBiznesClick?.('all')}
              className="mb-4 inline-flex items-center gap-1.5 text-lg font-bold text-slate-900 transition hover:text-[#1677ff]"
            >
              <span>Բիզնես էջեր</span>
              <span className="text-slate-400">›</span>
            </button>

            <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
              {BIZNES_EJER.map((ej) => (
                <button
                  key={ej.id}
                  type="button"
                  onClick={() => onBiznesClick?.(ej)}
                  className="aspect-square overflow-hidden rounded-xl border border-sky-400/70 bg-white transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <img
                    src={ej.nkar}
                    alt={ej.anvanum}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {XORHURD_QARTER.map((qart) => (
              <button
                key={qart.id}
                type="button"
                onClick={() => onBannerClick?.(qart)}
                className="flex h-44 flex-col justify-between overflow-hidden rounded-2xl border-2 border-sky-400/80 bg-gradient-to-b from-amber-50/70 to-sky-50/70 p-2.5 text-left transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="line-clamp-2 text-xs font-bold leading-snug text-slate-900">
                  {qart.vernagir}
                </span>
                <img
                  src={qart.nkar}
                  alt={qart.vernagir}
                  className="h-24 w-full rounded-xl object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-3">
          <button
            type="button"
            onClick={() => onBannerClick?.({ id: 'fastbank', vernagir: 'FastBank' })}
            className="relative flex h-full min-h-[290px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-blue-800 to-sky-600 p-5 text-left text-white shadow-sm transition hover:brightness-105"
          >
            <div className="text-sm font-extrabold tracking-wide">FASTBANK</div>

            <div className="space-y-1.5">
              <div className="inline-block rounded-md bg-blue-500/80 px-2.5 py-1 text-lg font-black">
                փոխանցիր
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-100">
                Անվճար դեպի արտերկիր
              </p>
              <p className="text-sm font-extrabold leading-tight">
                Կամ ռուբլով հաշվից հաշիվ
              </p>
            </div>

            <p className="text-[10px] leading-tight text-white/70">
              www.fastbank.am | 010 51 00 00
            </p>
          </button>
        </aside>
      </div>
    </section>
  );
}