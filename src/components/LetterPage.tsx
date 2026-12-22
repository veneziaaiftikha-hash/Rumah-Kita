import { useEffect, useState } from 'react';
import { Feather, Heart, Send, LoaderCircle, PenLine } from 'lucide-react';
import { LETTER_PARAGRAPHS } from '@/data/content';
import { supabase, type FamilyMessage } from '@/lib/supabase';

export default function LetterPage() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [replies, setReplies] = useState<FamilyMessage[]>([]);
  const [loadingReplies, setLoadingReplies] = useState(true);

  const loadReplies = async () => {
    const { data, error } = await supabase
      .from('family_messages')
      .select('id, sender_name, message, created_at, kind')
      .eq('kind', 'reply')
      .order('created_at', { ascending: false })
      .limit(20);
    if (error) {
      setReplies([]);
    } else if (data) {
      setReplies(data);
    }
    setLoadingReplies(false);
  };

  useEffect(() => {
    loadReplies();
  }, []);

  const submit = async () => {
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      setFeedback({ kind: 'err', text: 'Tuliskan dulu namamu dan balasannya ya.' });
      return;
    }
    setSending(true);
    setFeedback(null);
    const { error } = await supabase
      .from('family_messages')
      .insert({ sender_name: trimmedName, message: trimmedMessage, kind: 'reply' });
    if (error) {
      setFeedback({
        kind: 'err',
        text: 'Maaf, balasanmu gagal tersimpan. Coba tekan kirim sekali lagi.',
      });
    } else {
      setMessage('');
      setFeedback({ kind: 'ok', text: 'Balasanmu sudah tersimpan. Terima kasih, sayang.' });
      await loadReplies();
    }
    setSending(false);
  };

  return (
    <div className="animate-fade-up">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold text-terracotta-600 sm:text-4xl">
          Surat Untuk Ayah dan Mama
        </h2>
        <p className="mt-2 text-lg text-ink-soft">
          Dari anak kalian, dengan semua kata yang selama ini tersimpan di hati.
        </p>
      </div>

      <div className="paper-lines relative mx-auto mt-8 max-w-2xl rounded-sm border border-terracotta-200 bg-cream-50 px-6 py-10 shadow-lg sm:px-12">
        <Feather className="absolute -top-5 left-6 rounded-full bg-terracotta-400 p-2 text-cream-50 shadow" size={36} />
        <div className="space-y-5">
          {LETTER_PARAGRAPHS.map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? 'font-hand text-3xl text-terracotta-600'
                  : i === LETTER_PARAGRAPHS.length - 1
                    ? 'pt-2 text-right font-hand text-2xl text-ink'
                    : 'text-[1.05rem] leading-[2.1rem] text-ink'
              }
            >
              {p}
            </p>
          ))}
        </div>
        <Heart className="mx-auto mt-6 text-terracotta-300" size={30} fill="currentColor" />
      </div>

      <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-sage-50 p-6 shadow sm:p-8">
        <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-sage-600">
          <PenLine size={24} /> Balasan & Doa dari Ayah/Mama
        </h3>
        <p className="mt-2 text-ink-soft">
          Tuliskan doa atau balasanmu di sini — pesanmu akan tersimpan dan bisa dibaca lagi kapan saja.
        </p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Namamu (Ayah / Mama)"
          maxLength={40}
          className="mt-4 w-full rounded-2xl border-2 border-sage-200 bg-cream-50 px-4 py-3 text-lg text-ink placeholder:text-ink-soft/60 focus:border-sage-400 focus:outline-none"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Balasan untuk anakmu..."
          rows={4}
          maxLength={600}
          className="mt-3 w-full resize-none rounded-2xl border-2 border-sage-200 bg-cream-50 px-4 py-3 text-lg leading-relaxed text-ink placeholder:text-ink-soft/60 focus:border-sage-400 focus:outline-none"
        />
        {feedback && (
          <p
            className={`mt-3 rounded-xl px-4 py-2 text-base font-semibold ${
              feedback.kind === 'ok'
                ? 'bg-sage-100 text-sage-600'
                : 'bg-terracotta-100 text-terracotta-600'
            }`}
          >
            {feedback.text}
          </p>
        )}
        <button
          onClick={submit}
          disabled={sending}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-sage-500 px-6 py-4 text-xl font-bold text-cream-50 shadow-lg transition hover:bg-sage-600 active:scale-[0.98] disabled:opacity-70"
        >
          {sending ? <LoaderCircle className="animate-spin" size={24} /> : <Send size={24} />}
          {sending ? 'Menyimpan balasan...' : 'Kirim Balasan'}
        </button>

        <div className="mt-8">
          <h4 className="text-lg font-bold text-sage-600">Balasan yang sudah dikirim</h4>
          {loadingReplies ? (
            <p className="mt-3 text-ink-soft">Memuat doa-doa...</p>
          ) : replies.length === 0 ? (
            <p className="mt-3 rounded-2xl bg-cream-100 px-4 py-3 text-ink-soft">
              Belum ada balasan. Pesan pertama Ayah atau Mama akan menjadi yang pertama di sini.
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {replies.map((r) => (
                <li key={r.id} className="rounded-2xl bg-cream-100 p-4">
                  <p className="font-hand text-2xl leading-snug text-ink">{r.message}</p>
                  <p className="mt-2 text-sm font-bold text-terracotta-500">
                    — {r.sender_name}{' '}
                    <span className="font-normal text-ink-soft/80">
                      ·{' '}
                      {new Date(r.created_at).toLocaleDateString('id-ID', {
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
