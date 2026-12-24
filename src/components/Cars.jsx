const MEQENANER = [
  {
    id: 'bmw-i7-2024',
    gin: '$83,000',
    vernagir: 'BMW i7, էլեկտրական, լիաքարշ, 2024 թ.',
    manramasner: '2024 թ., 12,000 մղոն, էլեկտրական',
    tex: 'Էջմիածին',
    nkar: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'chevrolet-cruze-2017',
    gin: '$9,000',
    vernagir: 'Chevrolet Cruze, 1.4 լ, 2017 թ.',
    manramasner: '2017 թ., 126,000 կմ, Բենզին',
    tex: 'Վանաձոր',
    nkar: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'mazda-3-2020',
    gin: '$13,500',
    vernagir: 'Mazda 3 հետչբեք, 2.5 լ, 2020 թ.',
    manramasner: '2020 թ., 78,000 մղոն, Բենզին, S Select Package',
    tex: 'Նոր Նորք',
    nkar: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'mercedes-gle-2022',
    gin: '$51,000',
    vernagir: 'Mercedes-Benz GLE-Class, 2.0 լ, լիաքարշ, 2022 թ.',
    manramasner: '2022 թ., 34,000 մղոն, Բենզին',
    tex: 'Արաբկիր',
    nkar: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'bmw-3-2019',
    gin: '$23,500',
    vernagir: 'BMW 3 Series, 2.0 լ, լիաքարշ, 2019 թ.',
    manramasner: '2019 թ., 99,000 մղոն, Բենզին',
    tex: 'Ծաղկաձոր',
    nkar: 'https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'hongqi-eqm5-2025',
    gin: '$21,700',
    vernagir: 'Hongqi E-QM5, էլեկտրական, 2025 թ.',
    manramasner: '2025 թ., 29 կմ, էլեկտրական',
    tex: 'Էրեբունի',
    nkar: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'bmw-x6-2021',
    gin: '$65,500',
    vernagir: 'BMW X6, 3.0 լ, լիաքարշ, 2021 թ.',
    manramasner: '2021 թ., 65,000 կմ, Բենզին, xDrive40i',
    tex: '',
    nkar: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'audi-q5-etron-2022',
    gin: '$35,000',
    vernagir: 'Audi Q5 e-tron, էլեկտրական, լիաքարշ,...',
    manramasner: '2022 թ., 52,500 կմ, էլեկտրական, 83.4 kWh 50 e-...',
    tex: '',
    nkar: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=500&q=80',
    shtap: true,
  },
  {
    id: 'mercedes-cls-2018',
    gin: '$55,000',
    vernagir: 'Mercedes-Benz CLS-Class AMG, 3.0 լ, լիաքարշ, 2018 թ.',
    manramasner: '2018 թ., 59,000 կմ, Բենզին',
    tex: 'Շենգավիթ',
    nkar: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
  {
    id: 'nissan-tiida-2008',
    gin: '$4,700',
    vernagir: 'Nissan Tiida, 1.5 լ, 2008 թ., գազ',
    manramasner: '2008 թ., 174,000 կմ, Բենզին',
    tex: 'Մալաթիա-Սեբաստիա',
    nkar: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=500&q=80',
    shtap: false,
  },
];

export function Cars({ onTesnelBolore, onQartClick, onFavoritClick }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <button
        type="button"
        onClick={onTesnelBolore}
        className="mb-4 inline-flex items-center gap-1.5 text-xl font-bold text-slate-900 transition hover:text-[#1677ff]"
      >
        <span>Վազքով մեքենաներ</span>
        <span className="text-slate-400">›</span>
      </button>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {MEQENANER.map((meqena) => (
          <article
            key={meqena.id}
            onClick={() => onQartClick?.(meqena)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={meqena.nkar}
                alt={meqena.vernagir}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onFavoritClick?.(meqena);
                }}
                aria-label="Ավելացնել ֆավորիտներում"
                className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 20.5s-7-4.5-9-9C1.5 8 4 5 7.5 5c2 0 3.5 1.1 4.5 2.5C13 6.1 14.5 5 16.5 5 20 5 22.5 8 21 11.5c-2 4.5-9 9-9 9Z" />
                </svg>
              </button>

              {meqena.shtap && (
                <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#ff4d6d] px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                  🔥 Շտապ
                </span>
              )}
            </div>

            <div className="mt-2.5 space-y-1">
              <p className="text-base font-bold text-slate-900">{meqena.gin}</p>
              <h3 className="line-clamp-2 text-xs font-medium leading-snug text-slate-800 group-hover:text-[#1677ff]">
                {meqena.vernagir}
              </h3>
              <p className="line-clamp-2 text-[11px] leading-snug text-slate-500">
                {meqena.manramasner}
              </p>
              {meqena.tex && (
                <p className="text-[11px] text-slate-400">{meqena.tex}</p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}