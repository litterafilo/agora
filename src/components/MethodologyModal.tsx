import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { PILLAR_ACCENTS } from '../lib/accentTheme';
import { PillarDataset, PillarId } from '../types/worldview';

interface MethodologyModalProps {
  open: boolean;
  onClose: () => void;
  pillars: PillarDataset[];
  initialPillar?: PillarId;
}

export function MethodologyModal({
  open,
  onClose,
  pillars,
  initialPillar = 'philosophy',
}: MethodologyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedPillar, setSelectedPillar] = useState<PillarId>(initialPillar);

  useEffect(() => {
    setSelectedPillar(initialPillar);
  }, [initialPillar]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  if (!open) return null;

  const activeDataset = pillars.find((p) => p.id === selectedPillar) ?? pillars[0];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[88vh] w-[min(92vw,780px)] overflow-y-auto rounded-xl border border-ivory-border bg-ivory p-0 text-graphite shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:border-charcoal-border dark:bg-charcoal dark:text-[#F2EFE9]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory-border bg-ivory/95 px-6 py-4 backdrop-blur-sm dark:border-charcoal-border dark:bg-charcoal/95">
        <div>
          <h2 className="font-serif text-2xl font-medium tracking-tight">
            Nota Metodológica y Modelo Vectorial
          </h2>
          <p className="text-xs text-graphite-muted dark:text-[#A09D95]">
            Cuatro pilares independientes (240 preguntas en total · niveles 20 / 40 / 60)
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar metodología"
          className="rounded-md p-1.5 text-graphite-muted transition-colors hover:bg-ivory-soft hover:text-graphite dark:text-[#A09D95] dark:hover:bg-charcoal-surface dark:hover:text-[#F2EFE9]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-6 px-6 py-6 text-sm leading-relaxed">
        <section className="space-y-2">
          <h3 className="font-serif text-lg font-medium">
            1. Arquitectura en cuatro pilares
          </h3>
          <p className="text-graphite-muted dark:text-[#A09D95]">
            Ágora evalúa de forma autónoma cuatro dimensiones —<strong>1. Pensamiento Filosófico</strong> (9 ejes),{' '}
            <strong>2. Pensamiento Político</strong> (9 ejes), <strong>3. Pensamiento Religioso</strong> (7 ejes) y{' '}
            <strong>4. Pensamiento Artístico</strong> (7 ejes)— con coordenadas en{' '}
            <span className="font-mono">[-100, +100]</span>.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-serif text-lg font-medium">
            2. Principio de caridad intelectual (Steel-manning)
          </h3>
          <p className="text-graphite-muted dark:text-[#A09D95]">
            Cada proposición y dilema se redacta en su versión filosófica o teológica más sólida,
            evitando caricaturas partidistas, confesionales o antirreligiosas. Se alternan
            proposiciones de 5 grados (con polaridad balanceada y peso opcional de relevancia) con
            dilemas de 4 cosmovisiones irreductibles entre sí.
          </p>
        </section>

        <section className="space-y-2">
          <h3 className="font-serif text-lg font-medium">
            3. Distancia Euclidiana Ponderada
          </h3>
          <div className="rounded-lg border border-ivory-border bg-ivory-soft p-4 text-xs text-graphite-muted dark:border-charcoal-border dark:bg-charcoal-surface dark:text-[#A09D95]">
            Cada perfil se compara contra escuelas/corrientes, pensadores/teólogos, personajes
            históricos y movimientos mediante la <strong>distancia euclidiana ponderada</strong>{' '}
            según la importancia asignada por el usuario a cada pregunta, excluyendo los ejes
            marcados sin respuesta («No lo sé»). Además, se identifica la <strong>Antítesis</strong>{' '}
            (menor afinidad) para iluminar los polos opuestos del perfil.
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-serif text-lg font-medium">4. Los ejes por pilar</h3>
            <div className="inline-flex rounded-md border border-ivory-border bg-ivory-soft p-0.5 dark:border-charcoal-border dark:bg-charcoal-surface">
              {pillars.map((p) => {
                const active = p.id === selectedPillar;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPillar(p.id)}
                    className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? `bg-ivory shadow-sm dark:bg-charcoal ${PILLAR_ACCENTS[p.id].text}`
                        : 'text-graphite-muted hover:text-graphite dark:text-[#A09D95] dark:hover:text-[#F2EFE9]'
                    }`}
                  >
                    {p.order}. {p.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {activeDataset && (
            <div className="divide-y divide-ivory-border rounded-lg border border-ivory-border dark:divide-charcoal-border dark:border-charcoal-border">
              {activeDataset.axes.map((axis) => (
                <div key={axis.id} className="p-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium text-graphite dark:text-[#F2EFE9]">
                      {axis.order}. {axis.name}
                    </span>
                    <span className="text-xs text-graphite-muted dark:text-[#B5B2AA]">
                      {axis.negativePole.shortLabel}
                      {axis.middlePole ? ` ↔ ${axis.middlePole.shortLabel}` : ''} ↔{' '}
                      {axis.positivePole.shortLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-graphite-muted dark:text-[#A09D95]">
                    {axis.academicDescription}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="border-t border-ivory-border pt-4 text-xs text-graphite-muted dark:border-charcoal-border dark:text-[#A09D95]">
          Privacidad: todo el procesamiento y guardado automático se realiza exclusivamente en tu
          navegador mediante <span className="font-mono">localStorage</span>.
        </section>
      </div>
    </dialog>
  );
}
