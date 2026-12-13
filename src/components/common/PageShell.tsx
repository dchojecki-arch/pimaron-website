import type { ReactNode } from 'react';

import Container from '@/components/common/Container';
import Section from '@/components/common/Section';
import SectionHeading from '@/components/common/SectionHeading';
import Breadcrumbs from '@/components/common/Breadcrumbs';
import type { BreadcrumbItem } from '@/types/routes';

interface PageShellProps {
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  children?: ReactNode;
}

export default function PageShell({ title, description, breadcrumbs, children }: PageShellProps) {
  return (
    <>
      <Section background="porcelain" spacing="sm" className="border-b border-sand-300">
        <Container>
          <Breadcrumbs items={breadcrumbs} className="mb-6" />
          <SectionHeading title={title} description={description} className="mt-2" />
        </Container>
      </Section>
      <Section background="porcelain">
        <Container>
          {children || (
            <p className="text-body-lg text-ink-500">
              {description}
            </p>
          )}
        </Container>
      </Section>
    </>
  );
}
