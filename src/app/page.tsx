import type { ReactNode } from 'react';
import { AboutIntro } from '@/components/home/AboutIntro';
import { FinalCta } from '@/components/home/FinalCta';
import { HeroSection } from '@/components/home/HeroSection';
import { IntelligenceExplorer } from '@/components/home/IntelligenceExplorer';
import { PricingConfigurator } from '@/components/home/PricingConfigurator';
import { Projects } from '@/components/home/Projects';
import { ResourcesBlock } from '@/components/home/ResourcesBlock';
import { ServicesCarousel } from '@/components/home/ServicesCarousel';
import { Testimonials } from '@/components/home/Testimonials';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  intelligenceTabs,
  intelligenceVersion,
  services,
  testimonials,
} from '@/data/home';

function Section({
  id,
  labelId,
  children,
}: {
  id: string;
  labelId: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelId} className='border-t border-line py-24'>
      <div className='container-page'>{children}</div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutIntro />

      <Section id='intelligence-layer' labelId='intelligence-title'>
        <SectionHeading
          id='intelligence-title'
          eyebrow='Intelligence Layer'
          title='ساختن لایهٔ هوشمندی (Building the Intelligence Layer)'
          description='متدولوژی فنی ما بر یک رویکرد ماژولار و چندلایه استوار است.'
        />
        <IntelligenceExplorer tabs={intelligenceTabs} version={intelligenceVersion} />
      </Section>

      <Section id='services' labelId='services-title'>
        <SectionHeading
          id='services-title'
          eyebrow='Services'
          title='طیف گسترده‌ای از خدمات را پوشش می‌دهیم'
        />
        <ServicesCarousel items={services} />
      </Section>

      <Section id='project-section' labelId='projects-title'>
        <SectionHeading id='projects-title' eyebrow='Projects' title='پروژه‌ها' />
        <Projects />
      </Section>

      <Section id='testimonials' labelId='testimonials-title'>
        <SectionHeading
          id='testimonials-title'
          eyebrow='Testimonials'
          title='دیدگاه مشتریان'
        />
        <Testimonials items={testimonials} />
      </Section>

      <ResourcesBlock />

      <Section id='pricing' labelId='pricing-title'>
        <SectionHeading
          id='pricing-title'
          eyebrow='Pricing'
          title='راهکاری را بسازید که مناسب شماست'
          description='امکاناتی را که با اهدافتان می‌خواند انتخاب کنید و قیمت را زنده ببینید.'
        />
        <PricingConfigurator />
      </Section>

      <FinalCta />
    </>
  );
}
