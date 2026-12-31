import { useEffect, useRef, useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';

export type LegalTab = 'privacy' | 'terms' | 'legal';

interface LegalModalProps {
  open: boolean;
  initialTab: LegalTab;
  onClose: () => void;
  onClearLocalData: () => void;
}

export function LegalModal({
  open,
  initialTab,
  onClose,
  onClearLocalData,
}: LegalModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
    setCleared(false);
  }, [initialTab, open]);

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

  const handleClear = () => {
    onClearLocalData();
    setCleared(true);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[88vh] w-[min(92vw,760px)] overflow-y-auto rounded-xl border border-ivory-border bg-ivory p-0 text-graphite shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:border-charcoal-border dark:bg-charcoal dark:text-[#F2EFE9]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory-border bg-ivory/95 px-6 py-4 backdrop-blur-sm dark:border-charcoal-border dark:bg-charcoal/95">
        <div>
          <h2 className="font-serif text-2xl font-medium tracking-tight">
            Información Legal y Privacidad
          </h2>
          <p className="text-xs text-graphite-muted dark:text-[#A09D95]">
            Transparencia de datos, condiciones de uso y alcance académico
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana legal"
          className="rounded-md p-1.5 text-graphite-muted transition-colors hover:bg-ivory-soft hover:text-graphite dark:text-[#A09D95] dark:hover:bg-charcoal-surface dark:hover:text-[#F2EFE9]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="border-b border-ivory-border px-6 py-3 dark:border-charcoal-border">
        <div className="inline-flex flex-wrap gap-1 rounded-lg border border-ivory-border bg-ivory-soft p-1 dark:border-charcoal-border dark:bg-charcoal-surface">
          {(
            [
              ['privacy', 'Política de Privacidad'],
              ['terms', 'Términos de Uso'],
              ['legal', 'Aviso Legal y Cookies'],
            ] as [LegalTab, string][]
          ).map(([tabId, label]) => (
            <button
              key={tabId}
              type="button"
              onClick={() => setActiveTab(tabId)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === tabId
                  ? 'bg-ivory text-graphite shadow-sm dark:bg-charcoal dark:text-[#F2EFE9]'
                  : 'text-graphite-muted hover:text-graphite dark:text-[#A09D95] dark:hover:text-[#F2EFE9]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5 px-6 py-6 text-sm leading-relaxed text-graphite-muted dark:text-[#A09D95]">
        {activeTab === 'privacy' && (
          <>
            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                1. Procesamiento exclusivamente local
              </h3>
              <p>
                Ágora funciona íntegramente en tu navegador. Ninguna respuesta, puntuación, perfil
                ideológico, filosófico o religioso se envía, almacena ni procesa en servidores
                externos.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                2. Uso de almacenamiento local (<span className="font-mono text-xs">localStorage</span>)
              </h3>
              <p>
                Para que no pierdas el avance si recargas o cierras la pestaña, la aplicación guarda
                localmente en tu dispositivo:
              </p>
              <ul className="list-disc space-y-1 pl-5 text-xs">
                <li>Tu progreso parcial en cada pilar (<span className="font-mono">agora_progress_v2_*</span>).</li>
                <li>Tus últimos informes calculados para habilitar la síntesis cruzada (<span className="font-mono">agora_result_v2_*</span>).</li>
                <li>Tu preferencia de modo claro u oscuro (<span className="font-mono">agora_theme</span>).</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                3. Ausencia de rastreo y terceros
              </h3>
              <p>
                No utilizamos cookies publicitarias, píxeles de seguimiento, analítica de terceros ni
                perfiles comerciales. Las exportaciones en PNG, PDF o JSON se generan directamente en
                tu propio equipo.
              </p>
            </section>

            <section className="rounded-lg border border-ivory-border bg-ivory-soft p-4 dark:border-charcoal-border dark:bg-charcoal-surface">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="space-y-0.5 text-xs">
                  <p className="font-semibold text-graphite dark:text-[#F2EFE9]">
                    Control total sobre tus datos
                  </p>
                  <p>Puedes eliminar en cualquier momento todo tu historial y progreso guardado.</p>
                </div>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-burgundy/40 bg-ivory px-3.5 py-2 text-xs font-medium text-burgundy transition-colors hover:bg-burgundy/10 dark:border-burgundy-light/40 dark:bg-charcoal dark:text-burgundy-light"
                >
                  {cleared ? <Check className="h-3.5 w-3.5" /> : <Trash2 className="h-3.5 w-3.5" />}
                  <span>{cleared ? 'Datos locales borrados' : 'Borrar mis datos locales'}</span>
                </button>
              </div>
            </section>
          </>
        )}

        {activeTab === 'terms' && (
          <>
            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                1. Finalidad informativa y educativa
              </h3>
              <p>
                Ágora es una herramienta comparada de análisis filosófico, político y religioso con
                fines exclusivamente educativos, culturales y de autorreflexión. No constituye
                asesoramiento político, electoral, psicológico ni jurídico.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                2. Naturaleza aproximada de las afinidades
              </h3>
              <p>
                Las coordenadas asignadas a corrientes, pensadores, figuras históricas y partidos
                representan modelos analíticos orientativos en siete ejes con fines comparativos.
                Cualquier corriente o autor histórico posee matices que exceden una síntesis
                matemática.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                3. Uso permitido y propiedad intelectual
              </h3>
              <p>
                Puedes utilizar la aplicación libremente para uso personal, docente o divulgativo y
                exportar tus propios informes. Queda prohibido presentar los resultados de Ágora como
                certificaciones psicológicas oficiales o manipularlos atribuyendo citas ficticias a
                autores reales.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                4. Limitación de responsabilidad
              </h3>
              <p>
                La plataforma se ofrece «tal cual», sin garantías de disponibilidad continua ni
                responsabilidad sobre decisiones personales tomadas a partir de sus resultados.
              </p>
            </section>
          </>
        )}

        {activeTab === 'legal' && (
          <>
            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                1. Titularidad y propósito de la plataforma
              </h3>
              <p>
                Ágora es un proyecto independiente de cartografía conceptual dedicado al estudio
                comparado de la filosofía, la ciencia política y el pensamiento religioso sin
                vinculación partidista ni confesional.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                2. Política de Cookies
              </h3>
              <p>
                Esta web <strong>no instala cookies de seguimiento, publicidad ni perfilado</strong>.
                Únicamente utiliza el almacenamiento local técnico del navegador (
                <span className="font-mono text-xs">localStorage</span>) para conservar tu sesión de
                preguntas y el tema visual elegido.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                3. Referencias a fuentes y terceros
              </h3>
              <p>
                La mención a filósofos, estadistas, teólogos, tradiciones o partidos políticos
                responde estrictamente a su estudio histórico e intelectual en dominio público, sin
                implicar respaldo ni afiliación alguna.
              </p>
            </section>
          </>
        )}
      </div>
    </dialog>
  );
}
