import { useEffect, useState } from 'react';
import { BookHeart, Heart, LoaderCircle, Send, UserRound, X } from 'lucide-react';
import { supabase, type FamilyMessage } from '@/lib/supabase';

interface Props {
  onClose: () => void;
}

type ParentName = 'Ayah' | 'Mama';

export default function GratitudeJar({ onClose }: Props) {
  const [author, setAuthor] = useState<ParentName>('Ayah');
  const [story, setStory] = useState('');
  const [stories, setStories] = useState<FamilyMessage[]>([]);
  const [loadingStories, setLoadingStories] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const loadStories = async () => {
    const { data, error } = await supabase
      .from('family_messages')
      .select('id, sender_name, message, created_at, kind')
      .eq('kind', 'love_story')
      .order('created_at', { ascending: false })
      .limit(20);
    if (error) {
      setStories([]);
    } else if (data) {
      setStories(data);
    }
    setLoadingStories(false);
  };

  useEffect(() => {
    loadStories();
  }, []);

  const submitStory = async () => {
    const trimmedStory = story.trim();
    if (!trimmedStory) {
      setFeedback({ kind: 'err', text: 'Tuliskan dulu cerita cinta Ayah dan Mama.' });
      return;
    }

    setSaving(true);
    setFeedback(null);
    const { error } = await supabase.from('family_messages').insert({
      sender_name: author,
      message: trimmedStory,
      kind: 'love_story',
    });

    if (error) {
      setFeedback({ kind: 'err', text: 'Cerita belum tersimpan. Silakan coba lagi.' });
    } else {
      setStory('');
      setFeedback({ kind: 'ok', text: 'Cerita cinta Ayah dan Mama sudah tersimpan.' });
      await loadStories();
    }
    setSaving(false);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-lg animate-pop-in overflow-y-auto rounded-3xl bg-cream-50 p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="absolute right-4 top-4 rounded-full bg-cream-200 p-2 text-ink-soft transition hover:bg-terracotta-100 active:scale-90"
        >
          <X size={22} />
        </button>

        <div className="flex items-start gap-4 pr-8">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-terracotta-100 text-terracotta-600">
            <BookHeart size={30} />
          </span>
          <div>
            <h2 className="font-display text-2xl font-bold leading-tight text-terracotta-600 sm:text-3xl">
              Tulis Alasan Ayah dan Mama saling mencintai
            </h2>
            <p className="mt-2 text-base leading-relaxed text-ink-soft">
              Ceritakan satu kenangan, kebiasaan, atau alasan kecil yang membuat Ayah dan Mama saling mencintai.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-terracotta-50 p-4">
          <p className="text-base font-bold text-terracotta-600">Cerita ini ditulis oleh</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(['Ayah', 'Mama'] as ParentName[]).map((parent) => (
              <button
                key={parent}
                onClick={() => setAuthor(parent)}
                className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-lg font-bold transition active:scale-95 ${
                  author === parent
                    ? 'border-terracotta-500 bg-terracotta-500 text-cream-50'
                    : 'border-terracotta-200 bg-cream-50 text-terracotta-600 hover:border-terracotta-400'
                }`}
              >
                <UserRound size={20} /> {parent}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={story}
          onChange={(event) => setStory(event.target.value)}
          placeholder="Dahulu, Ayah dan Mama saling mencintai karena..."
          rows={6}
          maxLength={1000}
          className="mt-4 w-full resize-none rounded-2xl border-2 border-terracotta-200 bg-cream-50 px-4 py-3 text-lg leading-relaxed text-ink placeholder:text-ink-soft/60 focus:border-terracotta-400 focus:outline-none"
        />
        <p className="mt-1 text-right text-sm text-ink-soft">{story.length} / 1000</p>

        {feedback && (
          <p
            className={`mt-2 rounded-xl px-4 py-2 text-base font-semibold ${
              feedback.kind === 'ok'
                ? 'bg-sage-100 text-sage-600'
                : 'bg-terracotta-100 text-terracotta-600'
            }`}
          >
            {feedback.text}
          </p>
        )}

        <button
          onClick={submitStory}
          disabled={saving}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta-500 px-6 py-4 text-xl font-bold text-cream-50 shadow-lg transition hover:bg-terracotta-600 active:scale-[0.98] disabled:opacity-70"
        >
          {saving ? <LoaderCircle className="animate-spin" size={24} /> : <Send size={24} />}
          {saving ? 'Menyimpan cerita...' : 'Simpan Cerita Cinta'}
        </button>

        <div className="mt-8 border-t border-terracotta-200 pt-6">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold text-terracotta-600">
            <Heart size={22} fill="currentColor" /> Cerita dari Ayah dan Mama
          </h3>
          {loadingStories ? (
            <p className="mt-3 text-ink-soft">Memuat cerita...</p>
          ) : stories.length === 0 ? (
            <p className="mt-3 rounded-2xl bg-cream-100 px-4 py-3 text-ink-soft">
              Belum ada cerita. Cerita pertama Ayah atau Mama akan tersimpan di sini.
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {stories.map((item) => (
                <li key={item.id} className="rounded-2xl bg-cream-100 p-4">
                  <p className="font-hand text-2xl leading-snug text-ink">{item.message}</p>
                  <p className="mt-2 text-sm font-bold text-terracotta-500">
                    — {item.sender_name}{' '}
                    <span className="font-normal text-ink-soft/80">
                      ·{' '}
                      {new Date(item.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
