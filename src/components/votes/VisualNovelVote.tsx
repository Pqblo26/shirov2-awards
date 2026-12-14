import { useEffect, useState } from 'react';
import { getVoteState, type VoteState } from '@/lib/vote-state';

interface Nominee {
  id: string;
  name: string;
  detail?: string;
}

interface Props {
  question: string;
  nominees: Nominee[];
  opensAt: string;
  closesAt: string;
  initialState: VoteState;
}

const hudLabels: Record<VoteState, string> = {
  proxima: 'PRÓXIMAMENTE',
  abierta: 'VOTACIÓN ABIERTA · 1 VOTO POR PERSONA',
  cerrada: 'VOTACIÓN CERRADA',
};

const openingDate = (iso: string) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long' }).format(new Date(iso));

export default function VisualNovelVote({ question, nominees, opensAt, closesAt, initialState }: Props) {
  const [state, setState] = useState(initialState);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const picked = nominees.find((nominee) => nominee.id === pickedId);

  useEffect(() => {
    setState(getVoteState(new Date(opensAt), new Date(closesAt)));
  }, [opensAt, closesAt]);

  const dialogue =
    state === 'proxima'
      ? `Esta votación abre el ${openingDate(opensAt)}. ¡Vuelve entonces!`
      : state === 'cerrada'
        ? 'Esta votación está cerrada. ¡Gracias a todos los que participasteis!'
        : picked
          ? `Has elegido ${picked.name}. El voto online se activa muy pronto: en cuanto esté listo, se guardará con un clic.`
          : question;

  return (
    <>
      <p className="absolute left-6 right-6 top-5 m-0 rounded-md bg-noche/70 px-3 py-2 text-center font-mono text-xs tracking-[0.12em] md:left-auto">{hudLabels[state]}</p>
      {state === 'abierta' && (
        <div className="absolute inset-x-4 top-24 flex flex-col gap-3.5 md:left-1/2 md:right-auto md:top-[18%] md:w-[520px]">
          {nominees.map((nominee) => {
            const selected = nominee.id === pickedId;
            return (
              <button
                key={nominee.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setPickedId(nominee.id)}
                className={`flex cursor-pointer items-center gap-4 rounded-xl border-[1.5px] px-[22px] py-[18px] text-left transition-colors hover:border-magenta ${
                  selected ? 'border-magenta bg-magenta/20' : 'border-texto/30 bg-[#0e0b1a]/85'
                }`}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M7 0l7 7-7 7-7-7z" fill={selected ? '#5ce1ff' : '#ff3e9a'} />
                </svg>
                <span>
                  <span className="block text-xl font-bold">{nominee.name}</span>
                  {nominee.detail && <span className="mt-1 block font-mono text-xs text-tenue">{nominee.detail}</span>}
                </span>
              </button>
            );
          })}
        </div>
      )}
      <div className="absolute inset-x-6 bottom-6 rounded-2xl border-[1.5px] border-magenta/60 bg-noche/90 px-8 pb-[26px] pt-[30px]">
        <span className="absolute -top-[18px] left-7 rounded-lg bg-magenta px-4 py-1.5 font-display text-base text-noche">Nexus</span>
        <p className="m-0 text-[22px] font-medium leading-relaxed" aria-live="polite">
          {dialogue}
        </p>
        <span className="absolute bottom-[18px] right-[26px] animate-parpadeo text-sm text-magenta" aria-hidden="true">
          ▼
        </span>
      </div>
    </>
  );
}
