const SITE = {
  name: "Mussa Uwitonze",
  tagline: "Photography",
  email: "uwimussa12@yahoo.fr",
  phone: "+250 784 760 442",
  phoneHref: "+250784760442",
  location: "Kigali, Rwanda",
  nav: [
    { label: "Home", href: "index.html" },
    { label: "Work", href: "work.html" },
    { label: "Testimonials", href: "testimonials.html" },
    { label: "About", href: "about.html" },
    { label: "Contact", href: "contact.html" },
  ],
  socials: {
    instagram: "https://www.instagram.com/mussa.photography/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    whatsapp: "https://wa.me/250784760442",
  },
};

const HERO_SLIDES = [
  { src: "images/hero/rice-fields.jpg", caption: "Working the rice fields" },
  { src: "images/hero/paddies.jpg", caption: "Life on the paddies" },
  { src: "images/hero/women-farmers.jpg", caption: "Women farmers at work" },
  { src: "images/hero/children.jpg", caption: "Children at play" },
];

// Replace these placeholders with real words from the organisations Mussa has worked with.
const TESTIMONIALS = [
  {
    quote:
      "Mussa has an extraordinary ability to put people at ease. The images he delivered for our field programme told our story with dignity and honesty, and they transformed our fundraising campaign.",
    name: "Full Name",
    role: "Communications Director",
    org: "Organisation Name",
  },
  {
    quote:
      "From storyboarding to final edits, Mussa was a true partner. He understood our mission immediately and captured moments we could never have planned for.",
    name: "Full Name",
    role: "Programme Manager",
    org: "Organisation Name",
  },
  {
    quote:
      "Reliable, respectful and deeply talented. Our donors still talk about the photographs from Mussa's assignment with us. We would not hesitate to work with him again.",
    name: "Full Name",
    role: "Country Director",
    org: "Organisation Name",
  },
  {
    quote:
      "Watching Mussa teach young people photography is inspiring. He gives them more than a skill; he gives them a voice and the confidence to share their own stories.",
    name: "Full Name",
    role: "Workshop Coordinator",
    org: "Organisation Name",
  },
];

// Homepage quotes, shown with the organisation's logo.
// Only add words an organisation has actually written or approved.
// name, role, logo and source are optional. Copy this template for each new quote:
// {
//   quote: "What they said about working with Mussa.",
//   name: "Full Name",
//   role: "Communications Manager",
//   org: "UNICEF",
//   logo: "images/logos/unicef.svg",
//   source: "https://link-to-where-it-was-published",
// },
const TESTIMONIALS = [
  {
    quote:
      "Driven by a commitment to portray people with dignity and depth, Rwanda-based photographer and videographer Mussa Uwitonze focuses on the emotion held within everyday moments.",
    org: "Arete Stories",
    role: "On his assignment for the World Food Programme in Burundi",
    logo: "images/logos/arete.png",
    source: "https://aretegazette.com/2026/02/02/through-a-lens-of-dignity-documenting-community-resilience-in-burundi/",
  },
];

// Organisations without a logo file are shown as text.
const PARTNERS = [
  { name: "UNICEF", logo: "images/logos/unicef.svg" },
  { name: "World Food Programme", logo: "images/logos/wfp.svg" },
  { name: "World Health Organization", logo: "images/logos/who.svg" },
  { name: "Concern Worldwide", logo: "images/logos/concern.png" },
  { name: "Catholic Relief Services", logo: "images/logos/crs.png" },
  { name: "CARE International", logo: "images/logos/care.svg" },
  { name: "Solidarités International", logo: "images/logos/solidarites.svg" },
  { name: "VSO", logo: "images/logos/vso.png" },
  { name: "Jhpiego", logo: "images/logos/jhpiego.png" },
  { name: "Cherie Blair Foundation for Women", logo: "images/logos/cherie-blair.svg" },
  { name: "Opportunity International", logo: "images/logos/opportunity.png" },
  { name: "Taking Pictures, Changing Lives", logo: "images/logos/tpcl.png" },
  { name: "The GroundTruth Project", logo: "images/logos/groundtruth.png" },
  { name: "Majority World", logo: "images/logos/majority-world.svg" },
  { name: "Arete", logo: "images/logos/arete.png" },
  { name: "FAWE", logo: "images/logos/FAWE_logo.jpg" },
  { name: "Random Good" },
];
