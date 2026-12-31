import { Heart, Moon, Sun } from 'lucide-react';
import { PAYPAL_DONATION_URL } from '../config/donations';
import { PillarId } from '../types/worldview';
import { AgoraLogo } from './AgoraLogo';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenDonate: () => void;
  onGoHome: () => void;
  onOpenSynthesis?: () => void;
  completedCount: number;
  activePillar?: PillarId;
  showHomeAction: boolean;
}

export function Navbar({
  theme,
  onToggleTheme,
  onOpenDonate,
  onGoHome,
  showHomeAction,
}: NavbarProps) {
  const hasDirectPayPal = PAYPAL_DONATION_URL.trim().length > 0;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-ivory-border bg-ivory dark:border-charcoal-border dark:bg-charcoal">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-2.5 text-left transition-transform active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze dark:focus-visible:ring-bronze-light"
          aria-label="Volver al inicio de Ágora"
        >
          <AgoraLogo className="h-8 w-8 shrink-0 text-graphite transition-transform duration-200 group-hover:scale-[1.04] dark:text-[#F2EFE9]" />
          <span className="translate-y-[1.5px] font-serif text-[1.45rem] font-normal leading-none tracking-tight text-graphite dark:text-[#F2EFE9]">
            Ágora
          </span>
        </button>

        <nav className="flex items-center gap-2 sm:gap-2.5" aria-label="Navegación principal">
          {showHomeAction && (
            <button
              type="button"
              onClick={onGoHome}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-graphite-muted transition-colors hover:bg-graphite/5 hover:text-graphite dark:text-[#A09D95] dark:hover:bg-white/10 dark:hover:text-[#F2EFE9]"
            >
              Inicio
            </button>
          )}

          {hasDirectPayPal ? (
            <a
              href={PAYPAL_DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-graphite/20 bg-ivory/80 px-3.5 py-1.5 text-xs font-medium text-graphite transition-colors hover:border-graphite/40 hover:bg-ivory-soft dark:border-white/20 dark:bg-charcoal-surface dark:text-[#F2EFE9] dark:hover:border-white/35"
            >
              <Heart className="h-3.5 w-3.5 fill-red-600 text-red-600 dark:fill-red-500 dark:text-red-500" />
              <span>Donar</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenDonate}
              className="inline-flex items-center gap-1.5 rounded-full border border-graphite/20 bg-ivory/80 px-3.5 py-1.5 text-xs font-medium text-graphite transition-colors hover:border-graphite/40 hover:bg-ivory-soft dark:border-white/20 dark:bg-charcoal-surface dark:text-[#F2EFE9] dark:hover:border-white/35"
            >
              <Heart className="h-3.5 w-3.5 fill-red-600 text-red-600 dark:fill-red-500 dark:text-red-500" />
              <span>Donar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-graphite/15 bg-ivory/80 text-graphite transition-colors hover:bg-ivory-soft dark:border-white/15 dark:bg-charcoal-surface dark:text-[#F2EFE9] dark:hover:bg-charcoal"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-bronze-light" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-slateaccent" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
