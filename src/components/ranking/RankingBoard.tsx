import { useRef, useState } from 'react';
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { toPng } from 'html-to-image';

export interface RankingAnime {
  id: string;
  title: string;
  image: string;
}

interface Props {
  anime: RankingAnime[];
  season: string;
  mascotUrl: string;
}

export default function RankingBoard({ anime, season, mascotUrl }: Props) {
  const [order, setOrder] = useState(anime);
  const [name, setName] = useState('');
  const [exporting, setExporting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    setOrder((items) => {
      const from = items.findIndex((item) => item.id === active.id);
      const to = items.findIndex((item) => item.id === over.id);
      return arrayMove(items, from, to);
    });
  }

  function move(index: number, offset: number) {
    const target = index + offset;
    if (target < 0 || target >= order.length) return;
    setOrder((items) => arrayMove(items, index, target));
  }

  async function downloadCard() {
    if (!cardRef.current) return;
    setExporting(true);
    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement('a');
      link.download = `mi-top-${season.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="flex flex-wrap items-start gap-10">
      <div className="min-w-0 flex-[999_1_520px]">
        <DndContext id="ranking" sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={order.map((item) => item.id)} strategy={verticalListSortingStrategy}>
            <ol className="flex flex-col gap-3">
              {order.map((item, index) => (
                <RankingRow key={item.id} item={item} position={index + 1} onMove={(offset) => move(index, offset)} isFirst={index === 0} isLast={index === order.length - 1} />
              ))}
            </ol>
          </SortableContext>
        </DndContext>
        <p className="mt-4 text-sm text-tenue">Arrastra las filas o usa las flechas. También funciona con el teclado: Espacio para coger y soltar.</p>
      </div>
      <div className="max-w-[300px] flex-[1_1_280px]">
        <label className="mb-4 flex flex-col gap-2 text-sm text-tenue">
          Tu nombre en la imagen
          <input
            value={name}
            onChange={(event) => setName(event.target.value.slice(0, 24))}
            className="rounded-[10px] border border-linea bg-panel px-4 py-3 text-base text-texto placeholder:text-apagado"
            placeholder="Opcional"
          />
        </label>
        <div ref={cardRef} className="relative flex aspect-[9/16] flex-col overflow-hidden rounded-[18px] border border-linea bg-gradient-to-b from-[#1a0f2e] from-55% to-[#4a1640] p-6">
          <div className="flex items-center gap-3">
            <span className="size-12 shrink-0 overflow-hidden rounded-full bg-magenta">
              <img src={mascotUrl} alt="" className="size-full object-cover object-top" />
            </span>
            <span>
              <span className="block font-display text-base">{name ? `TOP DE ${name.toUpperCase()}` : 'MI TOP'}</span>
              <span className="block font-mono text-[11px] text-tenue">{season}</span>
            </span>
          </div>
          <ol className="relative mt-6 flex flex-col gap-3">
            {order.slice(0, 10).map((item, index) => (
              <li key={item.id} className="flex items-baseline gap-3">
                <span className={`subtitulo text-[26px] [-webkit-text-stroke-width:5px] ${index === 0 ? 'text-nota' : ''}`}>{index + 1}</span>
                <span className="text-[14px] font-bold leading-snug">{item.title}</span>
              </li>
            ))}
          </ol>
          <p className="relative mt-auto self-start rounded bg-magenta px-2 py-1 font-mono text-[11px] text-noche">shironexus.vercel.app/ranking</p>
        </div>
        <button
          type="button"
          onClick={downloadCard}
          disabled={exporting}
          className="mt-4 w-full cursor-pointer rounded-[10px] bg-magenta px-5 py-3.5 font-bold text-noche disabled:opacity-60"
        >
          {exporting ? 'Preparando imagen…' : 'Descargar imagen'}
        </button>
      </div>
    </div>
  );
}

interface RowProps {
  item: RankingAnime;
  position: number;
  isFirst: boolean;
  isLast: boolean;
  onMove: (offset: number) => void;
}

function RankingRow({ item, position, isFirst, isLast, onMove }: RowProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex items-center gap-4 rounded-[14px] border bg-panel px-4 py-3 sm:gap-5 sm:px-5 ${isDragging ? 'z-10 border-magenta shadow-2xl' : 'border-linea'}`}
    >
      <span className={`subtitulo w-12 shrink-0 text-center text-[44px] ${position === 1 ? 'text-nota' : ''}`}>{position}</span>
      <img src={item.image} alt="" className="hidden h-[52px] w-[92px] shrink-0 rounded-lg bg-panel-alto object-cover sm:block" loading="lazy" />
      <span className="min-w-0 flex-1 font-bold sm:text-lg">{item.title}</span>
      <span className="flex shrink-0 gap-1">
        <button type="button" onClick={() => onMove(-1)} disabled={isFirst} aria-label={`Subir ${item.title}`} className="grid size-9 cursor-pointer place-items-center rounded-lg border border-linea text-tenue disabled:opacity-30">
          ↑
        </button>
        <button type="button" onClick={() => onMove(1)} disabled={isLast} aria-label={`Bajar ${item.title}`} className="grid size-9 cursor-pointer place-items-center rounded-lg border border-linea text-tenue disabled:opacity-30">
          ↓
        </button>
        <button type="button" {...attributes} {...listeners} aria-label={`Arrastrar ${item.title}`} className="grid size-9 cursor-grab touch-none place-items-center rounded-lg text-apagado">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <circle cx="7" cy="5" r="1.6" /><circle cx="13" cy="5" r="1.6" /><circle cx="7" cy="10" r="1.6" /><circle cx="13" cy="10" r="1.6" /><circle cx="7" cy="15" r="1.6" /><circle cx="13" cy="15" r="1.6" />
          </svg>
        </button>
      </span>
    </li>
  );
}
