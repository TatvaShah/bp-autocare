import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "BP Auto Care",
  tagline: "Mobile detailing across the GTA, including ceramic coating and paint correction.",
  category: "Mobile car detailing",
  schemaType: "AutoWash",
  area: "Greater Toronto Area, ON",
  siteUrl: "https://bp-autocare-ca.vercel.app",

  theme: {
    preset: "barber-bold",
    colors: { accent: "#2a6a9c" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Mobile detailing in the GTA",
    headline: "Full details, ceramic and paint correction",
    subhead: "BP Auto Care offers mobile detailing across the GTA, including full interior and exterior details, exterior washes, ceramic coating, ceramic maintenance washes and paint correction. Call 905-872-3113 to book.",
    primaryCta: { label: "Call to book", href: "tel:9058723113" },
    images: [
      { src: "/images/post-2.jpg", alt: "A Volkswagen Jetta after a ceramic coating by BP Auto Care", width: 720, height: 1280 },
      { src: "/images/post-8.jpg", alt: "A RAM 1500 after a full interior and exterior detail by BP Auto Care", width: 1080, height: 1920 },
      { src: "/images/post-6.jpg", alt: "A white tow truck after a full detail by BP Auto Care", width: 1080, height: 1920 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Mobile detailing across the GTA",
    "Full interior and exterior details",
    "Ceramic coating and paint correction",
    "Call 905-872-3113",
  ],

  about: {
    title: "Welcome to BP Auto Care",
    body: [
      "BP Auto Care is a mobile detailing service working across the GTA. Work includes full interior and exterior details, exterior washes, ceramic coating, ceramic maintenance washes and paint correction.",
      "Recent work includes a ceramic coated Volkswagen Jetta, a BMW with a three year ceramic coating, and full details on trucks and cars, including a RAM 1500, Ford F-150, F-450 and Tesla. Call 905-872-3113 to book, or email bpautocare00@gmail.com.",
    ],
    image: { src: "/images/post-2.jpg", alt: "A Volkswagen Jetta after a ceramic coating by BP Auto Care", width: 720, height: 1280 },
  },

  menu: {
    label: "Services",
    title: "Detailing services",
    variant: "list",
    showPrices: false,
    priceNote: "Call or email for a quote on your vehicle and service. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Detailing",
        items: [
          { name: "Full interior and exterior detail", description: "A complete inside and outside detail." },
          { name: "Exterior wash", description: "A fresh exterior wash." },
          { name: "Ceramic maintenance wash", description: "A maintenance wash for ceramic coated vehicles." },
        ],
      },
      {
        title: "Protection",
        items: [
          { name: "Ceramic coating", description: "Ceramic coating, including longer term coatings." },
          { name: "Paint correction" },
        ],
      },
    ],
    footnote: "Mobile detailing across the GTA. Call 905-872-3113 to book.",
  },

  gallery: {
    title: "Recent work",
    items: [
      { src: "/images/post-2.jpg", width: 720, height: 1280, alt: "A Volkswagen Jetta after a ceramic coating by BP Auto Care", caption: "Volkswagen Jetta, ceramic coating", href: "https://www.instagram.com/reel/DfuP9O2RBzG/" },
      { src: "/images/post-8.jpg", width: 1080, height: 1920, alt: "A RAM 1500 after a full interior and exterior detail by BP Auto Care", caption: "RAM 1500, full detail", href: "https://www.instagram.com/reel/DeUuJ5xxCVy/" },
      { src: "/images/post-6.jpg", width: 1080, height: 1920, alt: "A white tow truck after a full detail by BP Auto Care", caption: "Tow truck, full detail", href: "https://www.instagram.com/reel/DeuBR1RxF6q/" },
      { src: "/images/post-11.jpg", width: 1080, height: 1920, alt: "A Ford F-450 after detailing by BP Auto Care", caption: "Ford F-450", href: "https://www.instagram.com/reel/DdtImq3xwA7/" },
      { src: "/images/post-1.jpg", width: 640, height: 1136, alt: "A Ford F-150 after an exterior wash by BP Auto Care", caption: "Ford F-150, exterior wash", href: "https://www.instagram.com/reel/DfzhEYzxwNu/" },
      { src: "/images/post-3.jpg", width: 1080, height: 1920, alt: "A bright blue coupe during a mobile wash by BP Auto Care", caption: "A mobile wash in progress", href: "https://www.instagram.com/reel/DfkMK6qRT7Z/" },
      { src: "/images/post-5.jpg", width: 1080, height: 1920, alt: "A white car during a ceramic maintenance wash by BP Auto Care", caption: "Ceramic maintenance wash", href: "https://www.instagram.com/reel/DfCd2Rpxdql/" },
      { src: "/images/post-4.jpg", width: 720, height: 1280, alt: "A BMW being washed by BP Auto Care", caption: "BMW, exterior detail", href: "https://www.instagram.com/reel/DfUYcxZRW4s/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1920, alt: "A Tesla during a full interior and exterior detail by BP Auto Care", caption: "Tesla, full detail", href: "https://www.instagram.com/reel/DeHINvxR6PR/" },
      { src: "/images/post-7.jpg", width: 1080, height: 1920, alt: "A BMW M4 after an exterior detail by BP Auto Care", caption: "BMW M4, exterior detail", href: "https://www.instagram.com/reel/DekAYbfRXaI/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "bp_autocare",
    embeds: ["https://www.instagram.com/reel/DfuP9O2RBzG/", "https://www.instagram.com/reel/DeUuJ5xxCVy/", "https://www.instagram.com/reel/DeuBR1RxF6q/"],
  },

  order: {
    label: "How to book",
    title: "Book a detail",
    intro: "Call 905-872-3113 to book mobile detailing across the GTA, or email bpautocare00@gmail.com.",
    headerCtaLabel: "Call to book",
    dmMessage: "Hi BP Auto Care! I would like to book a detail.\nPreferred day and time:\nVehicle:\nService:",
    links: [
      { label: "Call 905-872-3113", href: "tel:9058723113" },
      { label: "Email BP Auto Care", href: "mailto:bpautocare00@gmail.com" },
      { label: "Message on Instagram", href: "https://ig.me/m/bp_autocare" },
    ],
    note: "Mobile detailing across the GTA. Phone: 905-872-3113. Email: bpautocare00@gmail.com.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Call 905-872-3113, or email bpautocare00@gmail.com." },
    { q: "Do you come to me?", a: "Yes. This is a mobile detailing service across the GTA." },
    { q: "What services do you offer?", a: "Full interior and exterior details, exterior washes, ceramic coating, ceramic maintenance washes and paint correction." },
  ],

  contact: {
    title: "Contact",
    area: "Greater Toronto Area, ON",
    phone: "905-872-3113",
    email: "bpautocare00@gmail.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/bp_autocare/" },
    ],
  },

  seo: {
    title: "BP Auto Care | Mobile car detailing in the GTA",
    description: "GTA mobile car detailing with full interior and exterior details, ceramic coating, ceramic maintenance washes and paint correction. Call 905-872-3113 to book.",
    keywords: ["BP Auto Care", "GTA mobile detailing", "ceramic coating GTA", "paint correction GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
