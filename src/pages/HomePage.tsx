import Hero from '@/components/home/Hero';
import TrustStrip from '@/components/home/TrustStrip';
import Introduction from '@/components/home/Introduction';
import ServicePillars from '@/components/home/ServicePillars';
import Positioning from '@/components/home/Positioning';
import HowWeWork from '@/components/home/HowWeWork';
import Automotive from '@/components/home/Automotive';
import QualitySystem from '@/components/home/QualitySystem';
import Reporting from '@/components/home/Reporting';
import Experience from '@/components/home/Experience';
import CareersTeaser from '@/components/home/CareersTeaser';
import FinalCta from '@/components/home/FinalCta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Introduction />
      <ServicePillars />
      <Positioning />
      <HowWeWork />
      <Automotive />
      <QualitySystem />
      <Reporting />
      <Experience />
      <CareersTeaser />
      <FinalCta />
    </>
  );
}
