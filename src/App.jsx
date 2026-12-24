import { useState } from 'react';
import { Header } from './components/header.jsx';

export default function App() {
  const [voronum, setVoronum] = useState('');
  const [bajinnerBacE, setBajinnerBacE] = useState(false);

  const handleNkarVoronum = () => {
    console.log('Նկարով որոնման մոդալը բացվում է');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        voronum={voronum}
        poxelVoronum={setVoronum}
        onBajinnerClick={() => setBajinnerBacE((prev) => !prev)}
        onNkarVoronumClick={handleNkarVoronum}
      />

      <main className="mx-auto max-w-6xl px-4 py-6">
        {bajinnerBacE && (
          <div className="mb-6 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm">
            <p className="text-sm font-medium text-[#1677ff]">
              Բաժինների ցանկը բաց է (հաջորդ քայլում կդնենք իրական կատեգորիաները)
            </p>
          </div>
        )}

        {voronum.trim() && (
          <p className="mb-4 text-sm text-slate-600">
            Որոնման հարցում՝ <span className="font-semibold text-slate-900">{voronum}</span>
          </p>
        )}

        {/* Այստեղ կավելացնենք քարտերի ցանցը և հետո՝ Zustand-ով ֆավորիտների էջը */}
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          Հաջորդ մասը՝ հայտարարությունների բլոկը կամ կատեգորիաները
        </section>
      </main>
    </div>
  );
}