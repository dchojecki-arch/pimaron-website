import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

import SkipLink from '@/components/common/SkipLink';
import Header from './Header';
import Footer from './Footer';
import CookieConsent from './CookieConsent';
import MobileStickyCta from './MobileStickyCta';
import AmbientFx from './AmbientFx';
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const lang = useCurrentLanguage();
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (navigationType === 'POP' && !hash) return;
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let frames = 0;
    let raf = 0;
    const id = decodeURIComponent(hash.slice(1));
    const find = () => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView();
      else if (frames++ < 60) raf = requestAnimationFrame(find);
    };
    find();
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash, navigationType]);

  return (
    <div className="min-h-screen flex flex-col">
      <SkipLink />
      <AmbientFx />
      <Header />
      <main id="main-content" className="flex-1 page-enter" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <CookieConsent />
      <MobileStickyCta />
    </div>
  );
}
