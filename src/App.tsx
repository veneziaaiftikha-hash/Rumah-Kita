import { useEffect, useRef, useState } from 'react';
import { Gift, Images, MailOpen, ArrowLeft, HeartHandshake } from 'lucide-react';
import GratitudeJar from '@/components/GratitudeJar';
import MemoryLane from '@/components/MemoryLane';
import LetterPage from '@/components/LetterPage';
import MusicToggle, { type MusicToggleHandle } from '@/components/MusicToggle';

type Screen = 'welcome' | 'menu' | 'memory' | 'letter';

function greeting(): string {
  const h = new Date().getHours();
  if (h >= 4 && h < 11) return 'Selamat Pagi';
  if (h >= 11 && h < 15) return 'Selamat Siang';
  if (h >= 15 && h < 19) return 'Selamat Sore';
  return 'Selamat Malam';
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [jarOpen, setJarOpen] = useState(false);
  const musicRef = useRef<MusicToggleHandle>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  const back = () => setScreen('menu');

  return (
    <div className="flex min-h-screen flex-col">
      <MusicToggle ref={musicRef} />

      {screen === 'welcome' && (
        <section className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-white px-6 py-16 text-center">
          <div className="animate-fade-up">
            <p className="font-hand text-3xl text-terracotta-500 sm:text-4xl">{greeting()},</p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-ink sm:text-6xl">
              Ayah dan Mama
            </h1>
            <h2 className="mt-4 font-display text-2xl font-semibold text-sage-600 sm:text-3xl">
              Rumah Hangat: Untuk Ayah dan Mama
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink-soft sm:text-xl">
              Ada hadiah kecil di dalam sini, dibuat pelan-pelan dengan penuh cinta —
              khusus untuk kalian berdua.
            </p>
            <button
              onClick={() => {
                musicRef.current?.play();
                setScreen('menu');
              }}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-terracotta-500 px-9 py-5 text-2xl font-extrabold text-cream-50 shadow-xl shadow-terracotta-500/30 transition hover:bg-terracotta-600 hover:shadow-2xl active:scale-95"
            >
              <Gift size={30} />
              Buka Hadiah Dari Anakmu
            </button>
          </div>
        </section>
      )}

      {screen === 'menu' && (
        <section className="flex-1 px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-2xl animate-fade-up text-center">
            <p className="font-hand text-3xl text-terracotta-500">{greeting()}, Ayah dan Mama</p>
            <h1 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
              Pilih Hadiahmu
            </h1>
          </div>
          <div className="mx-auto mt-8 grid max-w-2xl gap-5">
            <button
              onClick={() => setJarOpen(true)}
              className="group flex items-center gap-5 rounded-3xl bg-terracotta-100 p-6 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]"
            >
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-terracotta-400 text-cream-50 shadow-inner transition group-hover:rotate-6">
                <HeartHandshake size={40} />
              </span>
              <span>
                <span className="block font-display text-2xl font-bold text-terracotta-600">
                  Tulis Alasan Ayah dan Mama saling mencintai
                </span>
                <span className="mt-1 block text-lg text-ink-soft">
                  Tulis sebuah cerita tentang alasan Ayah dan Mama saling mencintai.
                </span>
              </span>
            </button>

            <button
              onClick={() => setScreen('memory')}
              className="group flex items-center gap-5 rounded-3xl bg-sage-100 p-6 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]"
            >
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-sage-500 text-cream-50 shadow-inner transition group-hover:-rotate-6">
                <Images size={40} />
              </span>
              <span>
                <span className="block font-display text-2xl font-bold text-sage-600">
                  Galeri Kenangan
                </span>
                <span className="mt-1 block text-lg text-ink-soft">
                  Foto-foto dan cerita kecil yang selalu ingin kuingat.
                </span>
              </span>
            </button>

            <button
              onClick={() => setScreen('letter')}
              className="group flex items-center gap-5 rounded-3xl bg-cream-200 p-6 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl active:scale-[0.98]"
            >
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-terracotta-300 text-cream-50 shadow-inner transition group-hover:rotate-6">
                <MailOpen size={40} />
              </span>
              <span>
                <span className="block font-display text-2xl font-bold text-ink">
                  Surat Untuk Ayah dan Mama
                </span>
                <span className="mt-1 block text-lg text-ink-soft">
                  Sebuah surat dari hati — dan tempat untuk membalasnya.
                </span>
              </span>
            </button>
          </div>
        </section>
      )}

      {screen === 'memory' && (
        <section className="flex-1 px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-2xl">
            <button
              onClick={back}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-cream-50 px-5 py-2.5 text-lg font-bold text-terracotta-600 shadow transition hover:bg-cream-200 active:scale-95"
            >
              <ArrowLeft size={22} /> Kembali ke Menu
            </button>
            <MemoryLane />
          </div>
        </section>
      )}

      {screen === 'letter' && (
        <section className="flex-1 px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-2xl">
            <button
              onClick={back}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-cream-50 px-5 py-2.5 text-lg font-bold text-terracotta-600 shadow transition hover:bg-cream-200 active:scale-95"
            >
              <ArrowLeft size={22} /> Kembali ke Menu
            </button>
            <LetterPage />
          </div>
        </section>
      )}

      {jarOpen && <GratitudeJar onClose={() => setJarOpen(false)} />}

      <footer className="mt-auto bg-sage-600 px-6 py-6 text-center">
        <p className="font-hand text-2xl text-cream-50">Dibuat dengan sepenuh hati oleh Nezia</p>
      </footer>
    </div>
  );
}
