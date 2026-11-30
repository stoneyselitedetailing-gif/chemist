// Frequently asked questions. Every answer comes from the pharmacy's own
// information (see site.ts). Check fees and eligibility with Nick and Steph
// before changing them.

import { pharmacy } from "./site";

export type Faq = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

export type FaqGroup = { id: string; title: string; faqs: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "visiting",
    title: "Visiting us",
    faqs: [
      {
        q: "What are your opening hours?",
        a: "Monday to Friday 8am to 8pm, and Saturday 9am to 5pm. We’re closed on Sundays and all WA public holidays.",
      },
      {
        q: "Where are you?",
        a: `Ground Floor, Unit 2, ${pharmacy.street}, ${pharmacy.suburb}, inside the ${pharmacy.building} on the corner of Wentworth Parade and Beeliar Drive. We’re behind the BP service station and McDonald’s.`,
        link: { href: "/contact", label: "Get the map and directions" },
      },
      {
        q: "Where do I park?",
        a: "There’s underground parking in the Cockburn Health & Community Facility building.",
      },
      {
        q: "How do I contact you?",
        a: `Call ${pharmacy.phone}, email ${pharmacy.email} or fax ${pharmacy.fax}.`,
      },
    ],
  },
  {
    id: "scripts",
    title: "Scripts and medicines",
    faqs: [
      {
        q: "Can you keep my scripts on file?",
        a: "Yes. We can keep your scripts on file and send you an SMS reminder when a repeat is due.",
      },
      {
        q: "Do you take eScripts?",
        a: "Yes. We can manage your eScripts through the Active Script List, so you don’t need to keep track of tokens.",
      },
      {
        q: "Can you pack my medicines into a Webster-pak?",
        a: "Yes. We pack medicines into Webster-paks, which makes it easier to take the right dose at the right time. We also offer staged supply.",
      },
      {
        q: "Can I get my medicines delivered?",
        a: "You can order from us for home delivery through the Medmate, Chemist2U and Hola Meds apps.",
      },
      {
        q: "I can’t see a GP. How can I get a script?",
        a: "InstantScripts offers online scripts and telehealth consultations. Medmate also has telehealth GP appointments.",
      },
      {
        q: "Can you order something you don’t stock?",
        a: "Usually, yes. Our supplier network across WA and Australia can track down hard-to-find products. We may ask for a non-refundable deposit.",
      },
      {
        q: "Do you make compounded medicines?",
        a: "Pharmacy 777 Spearwood makes them for us and delivers them here, so you can collect them from us at no extra charge.",
      },
      {
        q: "Can you review all my medicines?",
        a: "Yes. We offer MedsChecks and Diabetes MedsChecks. A Home Medicines Review is also available with a referral from your GP.",
      },
    ],
  },
  {
    id: "pharmacist-services",
    title: "Pharmacist services",
    faqs: [
      {
        q: "Can a pharmacist treat a urinary tract infection?",
        a: "Yes, we offer an uncomplicated UTI service. A fee applies. Call or come in and we’ll check whether it’s right for you.",
      },
      {
        q: "Can I get a medical certificate from you?",
        a: "Yes. A fee applies.",
      },
      {
        q: "Do you provide emergency contraception?",
        a: "Yes. A fee applies.",
      },
      {
        q: "Can you give injections, like vitamin B12?",
        a: "Yes, we can give some injections, such as vitamin B12. A fee applies.",
      },
      {
        q: "Do you witness documents?",
        a: "Yes. A fee applies.",
      },
      {
        q: "Can you help me quit smoking?",
        a: "Yes. Talk to one of our pharmacists about making a plan and the options that could suit you, including nicotine replacement therapy. Quitline also offers free support on 13 7848.",
        link: { href: "/services/quit-smoking", label: "Read about quitting smoking" },
      },
      {
        q: "Where can I get rid of used needles?",
        a: "We sell sharps packs and run a sharps disposal service.",
      },
    ],
  },
  {
    id: "vaccinations",
    title: "Vaccinations",
    faqs: [
      {
        q: "Who can you vaccinate?",
        a: "Our pharmacists can vaccinate anyone aged 5 and over, including flu, COVID-19, whooping cough, MMR and HPV vaccines.",
        link: { href: "/vaccinations", label: "Read about vaccinations" },
      },
      {
        q: "How much does a vaccination cost?",
        a: "There’s a $15 administration fee on top of the cost of the vaccine. Vaccines on the National Immunisation Program are free for those eligible.",
      },
      {
        q: "Do I need to book?",
        a: "Booking is best, but we’ll fit in walk-ins when we can. You may need to wait a little.",
        link: { href: pharmacy.bookingUrl, label: "Book a vaccination" },
      },
      {
        q: "What should I bring?",
        a: "Photo ID, such as a driver’s licence or passport, and your Medicare card. If you don’t have Medicare, we can link your record to an Individual Healthcare Identifier (IHI).",
      },
      {
        q: "How long will it take?",
        a: "Please allow time to stay in the pharmacy for 15 minutes after your vaccination, so we can check you’re feeling well.",
      },
      {
        q: "Can I get a free COVID-19 vaccine?",
        a: "Funded COVID-19 vaccines are available to people eligible for Medicare who are 75 and over, 65 to 74, Aboriginal and Torres Strait Islander people aged 50 to 74, or 18 and over with severe immunocompromise. Otherwise, a private vaccine costs $150 plus the administration fee.",
      },
      {
        q: "Which vaccines are free during pregnancy?",
        a: "Flu at any time during pregnancy, whooping cough (combined with tetanus and diphtheria) at 20 to 32 weeks, and RSV at 28 to 36 weeks.",
      },
      {
        q: "Will my vaccination be recorded?",
        a: "Yes. We record every vaccination on the Australian Immunisation Register, which you can see in Medicare on myGov. Ask us if you need a vaccination statement.",
      },
    ],
  },
  {
    id: "sleep",
    title: "Sleep apnoea and CPAP",
    faqs: [
      {
        q: "Do I need a GP referral for a sleep test?",
        a: "No. You can book a home sleep apnoea test directly with us. A sleep specialist reviews it and you get the report in about 5 days.",
        link: { href: "/sleep-apnoea", label: "Explore sleep apnoea and CPAP care" },
      },
      {
        q: "How much does CPAP servicing cost?",
        a: "$50, and it’s done the same day.",
      },
      {
        q: "Can I try a CPAP mask before I buy it?",
        a: "Yes. If you buy your machine from us, mask trials are free for a week (normally $15 a week).",
      },
      {
        q: "What if my CPAP machine needs repairing?",
        a: "If you bought it from us, we’ll help with the warranty claim and lend you a machine for free while yours is repaired (normally $85 a week). A $35 charge applies for a filter and clean.",
      },
      {
        q: "Which CPAP brands do you stock?",
        a: "All the major brands: ResMed, Philips, Fisher & Paykel, BMC and Löwenstein, including travel machines like the ResMed AirMini.",
      },
    ],
  },
  {
    id: "equipment",
    title: "Equipment hire",
    faqs: [
      {
        q: "What can I hire?",
        a: "Crutches, wheelchairs, breast pumps, toilet chairs and shower chairs. Call us to check what’s available.",
      },
      {
        q: "Do you sell mobility aids and home health equipment?",
        a: "Yes, including walking sticks, rollators, wheelchairs, blood pressure monitors, braces, pressure stockings and TENS machines.",
        link: { href: "/services#equipment", label: "See equipment and home health" },
      },
    ],
  },
  {
    id: "counter",
    title: "Parcels and other services",
    faqs: [
      {
        q: "Can I collect a parcel from you?",
        a: "Yes. We’re a collection and return point for couriers including TNT, DHL and Couriers Please. Please bring ID when you collect.",
      },
      {
        q: "Can I return my Foxtel box to you?",
        a: "Yes. Complete the online return steps first, then drop it off with us.",
      },
      {
        q: "Can I send money overseas from the pharmacy?",
        a: "Yes, with RIA Money Transfer at the counter.",
      },
    ],
  },
];
