import { useEffect, useRef } from 'react';
import { ExternalLink, Heart, X } from 'lucide-react';
import { PAYPAL_DONATION_URL } from '../config/donations';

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

  const hasUrl = PAYPAL_DONATION_URL.trim().length > 0;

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
            Apoyo voluntario vía PayPal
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
          Ágora es un proyecto independiente, gratuito, sin publicidad y sin venta de datos. Si te
          resulta útil y deseas contribuir voluntariamente a su mantenimiento, puedes hacerlo a
          través de PayPal.
        </p>

        {hasUrl ? (
          <div className="pt-2">
            <a
              href={PAYPAL_DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0070BA] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#005ea6]"
            >
              <span>Continuar a PayPal</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="rounded-lg border border-ivory-border bg-ivory-soft p-4 text-xs dark:border-charcoal-border dark:bg-charcoal-surface">
            <p className="font-medium text-graphite dark:text-[#F2EFE9]">
              Enlace de PayPal pendiente de configurar
            </p>
            <p className="mt-1">
              Añade tu enlace personal de PayPal (<span className="font-mono">paypal.me</span> o
              botón de donación) en <span className="font-mono">src/config/donations.ts</span>{' '}
              para activar la redirección directa a PayPal.
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}
