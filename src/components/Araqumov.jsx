const ARAQUMOV_APRANQNER = [
  {
    id: 'abb-avtomat',
    gin: '1,600 ֏',
    vernagir: 'ABB ԱԲԲ անջատիչ ավտոմատներ',
    nkar: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'air-detector',
    gin: '9,900 ֏',
    vernagir: 'Գիտեք ինչ օդ եք շնչում․ որակի չափիչ 5ը1-ում CO...',
    nkar: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'wifi-router',
    gin: '39,900 ֏',
    vernagir: 'WE2805-A-EC200TEU 4G LTE Wi-Fi Router SIM Card...',
    nkar: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'office-chair',
    gin: '740,000 ֏',
    vernagir: 'Ղեկավարի բազկաթոռ Իտալական Բնական...',
    nkar: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'tv-antenna',
    gin: '5,000 ֏',
    vernagir: 'ANTENA Feridinand F10 DVB-T2 - փոքր բայց հզոր...',
    nkar: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=400&q=80',
  },
];

export function Araqumov({
  onTesnelBolore,
  onQartClick,
  onFavoritClick,
  onZambyuxClick,
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-4">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#231438] via-[#2c1947] to-[#3a205c] px-5 pt-6 pb-10 text-white shadow-sm">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <span className="absolute top-3 left-1/2 text-xs">❄</span>
          <span className="absolute top-6 right-1/3 text-[10px]">✦</span>
          <span className="absolute top-12 left-1/3 text-[10px]">❄</span>
          <span className="absolute top-8 right-1/4 text-xs">✦</span>
          <span className="absolute bottom-14 left-12 text-xs">❄</span>
          <span className="absolute bottom-12 right-1/3 text-xs">❄</span>
        </div>

        <div className="relative z-10 mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Գնել առաքումով</h2>
            <p className="mt-1 text-sm text-white/80">
              List-ի վաճառողներից՝ առաքմամբ մինչև ձեր դուռ։
            </p>
          </div>

          <button
            type="button"
            onClick={onTesnelBolore}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/25"
          >
            <span>Տեսնել բոլորը</span>
            <span>›</span>
          </button>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {ARAQUMOV_APRANQNER.map((apranq) => (
            <article
              key={apranq.id}
              onClick={() => onQartClick?.(apranq)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
                <img
                  src={apranq.nkar}
                  alt={apranq.vernagir}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFavoritClick?.(apranq);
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

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onZambyuxClick?.(apranq);
                  }}
                  aria-label="Ավելացնել զամբյուղում"
                  className="absolute right-2.5 bottom-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#8b5cf6] shadow-md transition hover:scale-105"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M7 9V7a5 5 0 0 1 10 0v2h3a1 1 0 0 1 .99 1.14l-1.2 9A2 2 0 0 1 17.8 21H6.2a2 2 0 0 1-1.99-1.86l-1.2-9A1 1 0 0 1 4 9h3Zm2 0h6V7a3 3 0 0 0-6 0v2Z" />
                  </svg>
                </button>
              </div>

              <div className="mt-2.5 space-y-1">
                <p className="text-base font-bold text-white">{apranq.gin}</p>
                <p className="line-clamp-2 text-xs leading-snug text-white/85">
                  {apranq.vernagir}
                </p>
              </div>
            </article>
          ))}
        </div>

        <svg
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-8 w-full"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
        >
          <path
            d="M0,25 C150,55 350,0 600,30 C850,60 1050,5 1200,25 L1200,60 L0,60 Z"
            fill="#e9f2ff"
          />
          <path
            d="M0,38 C200,60 400,15 650,40 C900,65 1080,20 1200,38 L1200,60 L0,60 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}