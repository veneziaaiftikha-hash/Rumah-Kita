import { MEMORIES } from '@/data/content';
import { Camera } from 'lucide-react';

function resolveAssetPath(path: string) {
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

export default function MemoryLane() {
  return (
    <div className="animate-fade-up">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold text-terracotta-600 sm:text-4xl">
          Galeri Kenangan
        </h2>
        <p className="mt-2 text-lg text-ink-soft">
          Jejaki kembali momen-momen kecil yang menyimpan cinta besar.
        </p>
      </div>

      <div className="cork-texture mt-8 rounded-3xl border border-terracotta-300/60 p-4 shadow-inner sm:p-8">
        <div className="columns-1 gap-6 space-y-6 sm:columns-2">
          {MEMORIES.map((m) => (
            <figure
              key={m.id}
              className="polaroid break-inside-avoid rounded-sm bg-cream-50 p-3 pb-5 transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]"
              style={{ transform: `rotate(${m.tilt})` }}
            >
              <div className="overflow-hidden rounded-sm bg-cream-200">
                <img
                  src={resolveAssetPath(m.image)}
                  alt={m.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 px-1">
                <h3 className="font-hand text-2xl font-semibold leading-tight text-ink">
                  {m.title}
                </h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-ink-soft">{m.story}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-bold text-sage-600">
                  <Camera size={15} /> {m.date}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <p className="mt-4 text-center text-sm text-ink-soft">
        Empat foto kecil, dan begitu banyak cerita besar tentang keluarga kita.
      </p>
    </div>
  );
}
