export interface HeroFeatureBadge {
  icon: 'corporate' | 'live' | 'brand' | 'media';
  label: string;
}

export interface HeroFormConfig {
  title: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  datePlaceholder: string;
  eventTypePlaceholder: string;
  eventTypeOptions: string[];
  requirementsPlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface HeroData {
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  headlineBottom: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  features: HeroFeatureBadge[];
  backgroundImage: string;
  backgroundImageAlt: string;
  form: HeroFormConfig;
}

export interface AboutHighlight {
  icon: 'planning' | 'execution' | 'memorable';
  label: string;
}

export interface AboutUsData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  insetImage: string;
  insetImageAlt: string;
  highlights: AboutHighlight[];
}

export interface ServiceItem {
  icon: 'corporate' | 'social' | 'live' | 'media' | 'brand';
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ServicesData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  items: ServiceItem[];
}

export interface WhyChooseUsFeature {
  icon: 'team' | 'concepts' | 'execution' | 'client';
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  subtitle: string;
  topImage: string;
  topImageAlt: string;
  bottomImage: string;
  bottomImageAlt: string;
  features: WhyChooseUsFeature[];
}

export interface AchievementItem {
  icon: 'events' | 'clients' | 'awards' | 'experience';
  value: string;
  label: string;
}

export interface AchievementsData {
  eyebrow: string;
  titleLight: string;
  titleAccent: string;
  subtitle: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  items: AchievementItem[];
}

export interface TestimonialItem {
  quote: string;
  rating: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface PartnerItem {
  name: string;
  logo: string;
  alt: string;
}

export interface PartnersData {
  eyebrow: string;
  titleLight: string;
  titleAccent: string;
  subtitle: string;
  items: PartnerItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  subtitle: string;
  topImage: string;
  topImageAlt: string;
  bottomImage: string;
  bottomImageAlt: string;
  items: FaqItem[];
}

export interface GalleryItem {
  type: 'photo' | 'video';
  src: string;
  alt: string;
  title: string;
  videoUrl?: string;
}

export interface GalleryData {
  eyebrow: string;
  titleLight: string;
  titleAccent: string;
  subtitle: string;
  photosTabLabel: string;
  videosTabLabel: string;
  items: GalleryItem[];
}

export interface LocationCity {
  name: string;
  url: string;
}

export interface LocationsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  prefix: string;
  cities: LocationCity[];
}

export interface PageComponentRef {
  key: string;
  component: string;
}

export interface EventSections {
  Hero: {
    variants: {
      EventHero2: HeroData;
    };
  };
  AboutUs: {
    variants: {
      EventAboutUs2: AboutUsData;
    };
  };
  Services: {
    variants: {
      EventServices2: ServicesData;
    };
  };
  WhyChooseUs: {
    variants: {
      EventWhyChooseUs2: WhyChooseUsData;
    };
  };
  Achievements: {
    variants: {
      EventAchievements2: AchievementsData;
    };
  };
  Testimonials: {
    variants: {
      EventTestimonials2: TestimonialsData;
    };
  };
  Partners: {
    variants: {
      EventPartners2: PartnersData;
    };
  };
  Faq: {
    variants: {
      EventFaq2: FaqData;
    };
  };
  Gallery: {
    variants: {
      EventGallery2: GalleryData;
    };
  };
  Locations: {
    variants: {
      EventLocations2: LocationsData;
    };
  };
}

export interface EventTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
  };
  categories: {
    Event: {
      sections: EventSections;
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
