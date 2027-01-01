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
            Transparencia de datos (RGPD), condiciones de uso y aviso legal · Litteráfilo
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
                1. Procesamiento exclusivamente local en tu navegador
              </h3>
              <p>
                Ágora es una aplicación estática que funciona íntegramente en tu navegador. Ninguna
                respuesta, puntuación ni perfil filosófico, político, religioso o artístico se envía,
                recopila ni almacena en servidores propios de Litteráfilo.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                2. Protección reforzada en Pensamiento Político (art. 9 RGPD)
              </h3>
              <p>
                Las opiniones políticas constituyen datos especialmente protegidos conforme al
                Reglamento General de Protección de Datos (RGPD). Por ello, las respuestas
                individuales del test de <strong>Pensamiento Político</strong> se procesan
                únicamente en memoria durante la sesión y <strong>no se guardan</strong> en{' '}
                <span className="font-mono text-xs">localStorage</span>.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                3. Uso de almacenamiento local (<span className="font-mono text-xs">localStorage</span>)
              </h3>
              <p>
                Para mejorar tu experiencia sin depender de servidores, tu navegador guarda
                únicamente de forma local:
              </p>
              <ul className="list-disc space-y-1 pl-5 text-xs">
                <li>
                  El progreso en curso de los tests de Filosófico (
                  <span className="font-mono">agora_progress_v2_philosophy</span>), Religioso (
                  <span className="font-mono">agora_progress_v2_religion_v3</span>) y Artístico (
                  <span className="font-mono">agora_progress_v2_art_v3</span>).
                </li>
                <li>
                  Los resultados calculados localmente (<span className="font-mono">agora_result_v2_*</span>)
                  para que puedas consultarlos y generar la síntesis transversal entre pilares.
                </li>
                <li>
                  Tu preferencia de tema claro u oscuro (<span className="font-mono">agora_theme</span>).
                </li>
              </ul>
              <p className="text-xs">
                Puedes borrar individualmente los datos de cada test desde su tarjeta o eliminar
                todo tu historial desde la pantalla principal o con el botón inferior.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                4. Alojamiento, tipografías y enlaces a terceros
              </h3>
              <p>
                No utilizamos cookies publicitarias, analítica de terceros ni píxeles de
                seguimiento. Las exportaciones en PNG o PDF se generan en tu propio dispositivo. Ten
                en cuenta únicamente estos servicios externos:
              </p>
              <ul className="list-disc space-y-1 pl-5 text-xs">
                <li>
                  <strong>GitHub Pages:</strong> aloja los archivos estáticos de la web y puede
                  registrar logs técnicos estándar de conexión HTTP conforme a la política de
                  privacidad de GitHub.
                </li>
                <li>
                  <strong>Google Fonts:</strong> sirve las fuentes tipográficas empleadas en el
                  diseño de la interfaz.
                </li>
                <li>
                  <strong>Instagram y Ko-fi:</strong> si pulsas voluntariamente en el enlace a{' '}
                  <span className="font-mono">@litterafilo</span> o en el botón de apoyo vía{' '}
                  <strong>Ko-fi</strong>, accederás a plataformas externas sujetas a sus propias
                  políticas de privacidad. Ágora no recibe ni trata datos bancarios ni personales de
                  dichas plataformas.
                </li>
              </ul>
            </section>

            <section className="rounded-lg border border-ivory-border bg-ivory-soft p-4 dark:border-charcoal-border dark:bg-charcoal-surface">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="space-y-0.5 text-xs">
                  <p className="font-semibold text-graphite dark:text-[#F2EFE9]">
                    Control total sobre tus datos locales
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
                1. Finalidad informativa, cultural y educativa
              </h3>
              <p>
                Ágora es una herramienta comparada de análisis <strong>filosófico, político,
                religioso y artístico</strong> con fines exclusivamente educativos, culturales y de
                autorreflexión. No constituye asesoramiento político, electoral, psicológico, médico
                ni jurídico.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                2. Naturaleza orientativa de las afinidades
              </h3>
              <p>
                Las coordenadas asignadas a escuelas, corrientes, tradiciones, pensadores, figuras
                históricas y partidos políticos representan modelos analíticos orientativos en 9
                ejes (Filosófico y Político) y 7 ejes (Religioso y Artístico), calculados mediante
                distancia euclidiana ponderada sobre 60 preguntas (niveles de 20, 40 y 60). En
                partidos europeos contemporáneos se toma como referencia orientativa la encuesta de
                expertos Chapel Hill (CHES), complementada en los ejes restantes. Ningún modelo
                matemático agota los matices de un autor o tradición.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                3. Acceso gratuito y apoyo voluntario
              </h3>
              <p>
                El acceso a todos los tests y resultados de Ágora es gratuito, sin suscripciones ni
                publicidad. Las eventuales aportaciones voluntarias realizadas a través de{' '}
                <strong>Ko-fi</strong> son puramente discrecionales, no constituyen compra de bienes
                ni servicios y no condicionan el acceso a ninguna función de la web.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                4. Uso permitido y propiedad intelectual
              </h3>
              <p>
                Puedes utilizar la aplicación libremente para uso personal, docente o divulgativo y
                exportar o compartir tus propios resultados. Queda prohibido presentar los resultados
                de Ágora como diagnósticos clínicos o certificaciones oficiales, así como alterar su
                contenido para atribuir citas o posturas falsas a autores reales.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                5. Limitación de responsabilidad
              </h3>
              <p>
                La plataforma se ofrece «tal cual», sin garantías de disponibilidad ininterrumpida
                ni responsabilidad sobre decisiones personales tomadas a partir de sus resultados.
              </p>
            </section>
          </>
        )}

        {activeTab === 'legal' && (
          <>
            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                1. Titularidad y propósito del proyecto
              </h3>
              <p>
                Ágora es un proyecto cultural independiente creado por <strong>Litteráfilo</strong>,
                dedicado al estudio comparado de la filosofía, la política, la religión y el arte,
                sin vinculación partidista, institucional ni confesional.
              </p>
              <p className="text-xs">
                Contacto y canales públicos: Instagram (
                <a
                  href="https://www.instagram.com/litterafilo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-graphite/30 underline-offset-4 hover:text-graphite dark:decoration-white/30 dark:hover:text-[#F2EFE9]"
                >
                  @litterafilo
                </a>
                ) y repositorio en GitHub (
                <a
                  href="https://github.com/litterafilo/agora"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-graphite/30 underline-offset-4 hover:text-graphite dark:decoration-white/30 dark:hover:text-[#F2EFE9]"
                >
                  litterafilo/agora
                </a>
                ).
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                2. Política de Cookies
              </h3>
              <p>
                Esta web <strong>no instala cookies de seguimiento, publicidad ni perfilado</strong>.
                Únicamente utiliza almacenamiento local técnico del navegador (
                <span className="font-mono text-xs">localStorage</span>) estrictamente necesario
                para conservar tu progreso en Filosófico, Religioso y Artístico, los resultados
                calculados localmente y el tema visual elegido.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-serif text-lg font-medium text-graphite dark:text-[#F2EFE9]">
                3. Referencias a fuentes, autores y terceros
              </h3>
              <p>
                La mención a filósofos, estadistas, teólogos, artistas, tradiciones o partidos
                políticos responde estrictamente a su estudio histórico, comparativo e intelectual en
                el ámbito divulgativo, sin implicar respaldo ni afiliación alguna.
              </p>
            </section>
          </>
        )}
      </div>
    </dialog>
  );
}
