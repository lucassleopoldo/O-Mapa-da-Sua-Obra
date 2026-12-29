import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {BrandMark} from './BrandMark';
import {CheckoutButton} from './CheckoutButton';

const NAV_ITEMS = [
  {label: 'Como funciona', href: '#como-funciona'},
  {label: 'O que você recebe', href: '#o-que-voce-recebe'},
  {label: 'Quem faz a análise', href: '#quem-analisa'},
  {label: 'Perguntas frequentes', href: '#perguntas-frequentes'},
] as const;

interface HeaderProps {
  onUnconfiguredCheckout: () => void;
}

export function Header({onUnconfiguredCheckout}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-steel-border bg-obsidian">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Identificação da empresa */}
        <a
          href="#topo"
          className="inline-flex items-center shrink-0 rounded-sm focus-visible:outline-offset-4"
          aria-label="LL Engenharia — Projetos Industriais"
        >
          <BrandMark compact />
        </a>

        {/* Navegação principal (desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-steel-light"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-steel-light transition-colors duration-150 hover:text-white hover:underline hover:decoration-gold hover:underline-offset-8"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Ação principal e botão de menu mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <CheckoutButton
              label="Quero analisar minha obra"
              size="sm"
              showArrow={false}
              onUnconfiguredClick={onUnconfiguredCheckout}
            />
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-steel-border bg-surface text-white transition-colors hover:border-steel-strong lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-steel-border bg-surface lg:hidden"
        >
          <nav
            aria-label="Navegação móvel"
            className="mx-auto flex max-w-[1200px] flex-col px-4 py-4 sm:px-6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-steel-border/60 text-[15px] font-medium text-steel-light transition-colors hover:text-white last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 sm:hidden">
              <CheckoutButton
                label="Quero analisar minha obra"
                size="md"
                fullWidth
                onUnconfiguredClick={() => {
                  setMobileMenuOpen(false);
                  onUnconfiguredCheckout();
                }}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
