const BAJINNER = [
  {
    id: 'real-estate',
    anvanum: 'Անշարժ գույք',
    nkar: 'https://i.pinimg.com/1200x/2d/7c/0a/2d7c0a0fa9f485e9d3ca619349097cbb.jpg',
  },
  {
    id: 'transport',
    anvanum: 'Տրանսպորտ',
    nkar: 'https://i.pinimg.com/1200x/2c/5f/c8/2c5fc8674717fef1ea07107edc348a42.jpg',
  },
  {
    id: 'parts',
    anvanum: 'Պահեստամասեր և աքսեսուարներ',
    nkar: 'https://i.pinimg.com/1200x/80/72/27/80722728a2da2bc51bb2bbf161b4fb76.jpg',
  },
  {
    id: 'electronics',
    anvanum: 'Էլեկտրոնիկա',
    nkar: 'https://i.pinimg.com/736x/84/d1/f3/84d1f31a6dc6ffdc995b521dfe1c7db7.jpg',
  },
  {
    id: 'jobs',
    anvanum: 'Աշխատանք',
    nkar: 'https://i.pinimg.com/736x/03/8e/23/038e2314a88a681a2e9b95643568e14c.jpg',
  },
  {
    id: 'services',
    anvanum: 'Ծառայություններ',
    nkar: 'https://i.pinimg.com/1200x/30/b4/f5/30b4f5b35d35e4869aac7ffdee03a4ba.jpg',
  },
];

const BIZNES_EJER = [
  {
    id: 'darakashar',
    anvanum: 'Darakashar',
    nkar: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'cars',
    anvanum: 'CARS',
    nkar: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'aea',
    anvanum: 'AEA Motors',
    nkar: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'everest',
    anvanum: 'Everest',
    nkar: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'mi',
    anvanum: 'Mi',
    nkar: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'autocomplex',
    anvanum: 'Autocomplex',
    nkar: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'pm',
    anvanum: 'PM',
    nkar: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'kugoo',
    anvanum: 'Kugoo',
    nkar: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=200&q=80',
  },
];

const XORHURD_QARTER = [
  {
    id: 'security',
    vernagir: 'Ձեր անվտանգու...',
    nkar: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'new-year',
    vernagir: 'Որտեղ նշել Ամանորը',
    nkar: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'verify',
    vernagir: 'Նույնականա...',
    nkar: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'bonus',
    vernagir: 'Ամանորյա բոնուս',
    nkar: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'items',
    vernagir: 'Ամանորյա ապրանքներ',
    nkar: 'https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'sell',
    vernagir: 'Ինչպես վաճառել List...',
    nkar: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=300&q=80',
  },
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