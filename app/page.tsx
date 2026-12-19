import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import type { EventTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Achievements } from '@/components/sections/Achievements';
import { Testimonials } from '@/components/sections/Testimonials';
import { Partners } from '@/components/sections/Partners';
import { Faq } from '@/components/sections/Faq';
import { Gallery } from '@/components/sections/Gallery';
import { Locations } from '@/components/sections/Locations';

export default function Home() {
  const data = rawData as EventTemplateData;
  const sections = data.categories.Event.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.EventHero2} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.EventAboutUs2} />,
    Services: <Services data={sections.Services.variants.EventServices2} />,
    WhyChooseUs: (
      <WhyChooseUs data={sections.WhyChooseUs.variants.EventWhyChooseUs2} />
    ),
    Achievements: (
      <Achievements
        data={sections.Achievements.variants.EventAchievements2}
      />
    ),
    Testimonials: (
      <Testimonials
        data={sections.Testimonials.variants.EventTestimonials2}
      />
    ),
    Partners: <Partners data={sections.Partners.variants.EventPartners2} />,
    Faq: <Faq data={sections.Faq.variants.EventFaq2} />,
    Gallery: <Gallery data={sections.Gallery.variants.EventGallery2} />,
    Locations: (
      <Locations data={sections.Locations.variants.EventLocations2} />
    ),
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
