import { useState } from 'react';
import { Header } from './components/header.jsx';
import { Hero } from './components/Hero';
import { Araqumov } from './components/Araqumov';
import { Cars } from './components/Cars';
import { Footer } from './components/Footer';

export default function App() {
  const [voronum, setVoronum] = useState('');
  const [bajinnerBacE, setBajinnerBacE] = useState(false);
  const [yntrvacBajin, setYntrvacBajin] = useState(null);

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

        <Hero
          yntrvacBajin={yntrvacBajin}
          onBajinClick={(bajin) => setYntrvacBajin(bajin.id)}
          onBiznesClick={(ej) => console.log('Բիզնես էջ՝', ej)}
          onBannerClick={(qart) => console.log('Բաններ՝', qart)}
        />

        <Araqumov
          onTesnelBolore={() => console.log('Բոլոր առաքումով ապրանքները')}
          onQartClick={(apranq) => console.log('Ապրանք՝', apranq)}
          onFavoritClick={(apranq) => console.log('Ֆավորիտ՝', apranq)}
          onZambyuxClick={(apranq) => console.log('Զամբյուղ՝', apranq)}
        />

        <Cars
          onTesnelBolore={() => console.log('Բոլոր մեքենաները')}
          onQartClick={(meqena) => console.log('Մեքենա՝', meqena)}
          onFavoritClick={(meqena) => console.log('Ֆավորիտ՝', meqena)}
        />
      </main>

      <Footer />
    </div>
  );
}