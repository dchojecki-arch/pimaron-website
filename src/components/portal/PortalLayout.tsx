import type { ReactNode } from 'react';

import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/figtree/wght.css';
import './portal.css';
import PortalBackdrop from './PortalBackdrop';

interface PortalLayoutProps {
  children: ReactNode;
}

export default function PortalLayout({ children }: PortalLayoutProps) {
  return (
    <div className="portal flex flex-col">
      <PortalBackdrop />
      <main id="main-content" className="flex-1 flex flex-col" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
