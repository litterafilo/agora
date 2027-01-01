import { useEffect, useRef } from 'react';
import { ExternalLink, Heart, X } from 'lucide-react';
import { KOFI_DONATION_URL, PAYPAL_DONATION_URL } from '../config/donations';

interface DonateModalProps {
  open: boolean;
  onClose: () => void;
}

export function DonateModal({ open, onClose }: DonateModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  const hasPaypal = PAYPAL_DONATION_URL.trim().length > 0;
  const hasKofi = KOFI_DONATION_URL.trim().length > 0;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto max-h-[88vh] w-[min(92vw,520px)] overflow-y-auto rounded-xl border border-ivory-border bg-ivory p-0 text-graphite shadow-2xl backdrop:bg-black/50 dark:border-charcoal-border dark:bg-charcoal dark:text-[#F2EFE9]"
    >
      <div className="flex items-center justify-between border-b border-ivory-border px-6 py-4 dark:border-charcoal-border">
        <div className="flex items-center gap-2.5">
          <Heart className="h-4 w-4 text-bronze dark:text-bronze-light" />
          <h2 className="font-serif text-xl font-medium tracking-tight">
            Apoyo voluntario
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana de donaciones"
          className="rounded-md p-1.5 text-graphite-muted transition-colors hover:bg-ivory-soft hover:text-graphite dark:text-[#A09D95] dark:hover:bg-charcoal-surface dark:hover:text-[#F2EFE9]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-4 px-6 py-5 text-sm leading-relaxed text-graphite-muted dark:text-[#A09D95]">
        <p>
          Ágora es un proyecto independiente de Litteráfilo, gratuito, sin publicidad y sin venta de
          datos. Si te resulta útil y deseas contribuir voluntariamente a su mantenimiento, puedes
          elegir la plataforma que prefieras:
        </p>

        <div className="space-y-2.5 pt-1">
          {hasPaypal && (
            <a
              href={PAYPAL_DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-between gap-2 rounded-lg bg-[#0070BA] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#005ea6]"
            >
              <span>Continuar con PayPal</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-normal text-white/85">
                <span>en español</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          )}

          {hasKofi && (
            <a
              href={KOFI_DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-ivory-border bg-ivory-soft px-4 py-2.5 text-sm font-medium text-graphite transition-colors hover:bg-ivory-border/50 dark:border-charcoal-border dark:bg-charcoal-surface dark:text-[#F2EFE9] dark:hover:bg-charcoal-border/60"
            >
              <span>Continuar con Ko-fi</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-normal text-graphite-muted dark:text-[#A09D95]">
                <span>interfaz en inglés</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
