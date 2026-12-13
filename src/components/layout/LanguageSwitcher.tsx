import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useLanguageSwitch } from '@/hooks/useLanguageSwitch';
import { supportedLanguages, languageFlags, languageNativeNames } from '@/config/routes';
import type { LanguageCode } from '@/types/routes';

const languageCodes: Record<LanguageCode, string> = {
  pl: 'PL',
  en: 'EN',
  de: 'DE',
};

interface LanguageSwitcherProps {
  compact?: boolean;
  dark?: boolean;
}

export default function LanguageSwitcher({ compact = false, dark = true }: LanguageSwitcherProps) {
  const { t } = useTranslation('navigation');
  const { currentLanguage, changeLanguage } = useLanguageSwitch();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (lang: LanguageCode) => {
    setIsOpen(false);
    if (lang !== currentLanguage) {
      changeLanguage(lang);
    }
    buttonRef.current?.focus();
  };

  const triggerColor = dark
    ? 'text-ink-500 hover:text-ink hover:bg-sand-200/60'
    : 'text-porcelain/80 hover:text-porcelain';
  const iconColor = dark ? 'text-ink-400' : 'text-porcelain/70';

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 min-h-[40px] px-2.5 py-2 rounded-md text-[0.875rem] transition-colors duration-150 ${triggerColor}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t('languageSwitcher.select')}
      >
        <Globe className={`w-4 h-4 ${iconColor}`} aria-hidden="true" />
        {compact ? (
          <span className="font-medium">{languageCodes[currentLanguage]}</span>
        ) : (
          <>
            <span className="text-base leading-none" aria-hidden="true">{languageFlags[currentLanguage]}</span>
            <span className="font-medium">{languageNativeNames[currentLanguage]}</span>
          </>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 ${iconColor} transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label={t('languageSwitcher.select')}
          className="absolute right-0 top-full mt-2 min-w-[160px] bg-porcelain-100 border border-sand-300 rounded-lg shadow-lg overflow-hidden z-[110] py-1"
        >
          {supportedLanguages.map((lang) => {
            const isActive = lang === currentLanguage;
            return (
              <li key={lang} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => handleSelect(lang)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-[0.875rem] transition-colors duration-150 text-left ${
                    isActive
                      ? 'text-ink font-semibold bg-sand-200/50'
                      : 'text-ink-500 hover:text-ink hover:bg-sand-200/40'
                  }`}
                >
                  <span className="text-base leading-none" aria-hidden="true">{languageFlags[lang]}</span>
                  <span className="flex-1">{languageNativeNames[lang]}</span>
                  {isActive && <Check className="w-4 h-4 text-steel" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
