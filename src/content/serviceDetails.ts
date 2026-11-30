// Longer explanations for each service group's "Learn more" page.
// Service lists, fees and partner names come from the pharmacy's own site
// (see site.ts). The explanations describe what each service is in general
// terms; they make no promises about price, eligibility or availability, so
// people are pointed to call or ask in store for those. Check with Nick and
// Steph before adding anything more specific.

export type Explainer = { title: string; text: string };

export type ServiceDetail = {
  /** Matches the id of a group in serviceGroups (site.ts). */
  id: string;
  /** One or two sentences under the page title. */
  summary: string;
  /** Short explanations of the main services in the group. */
  explainers: Explainer[];
  /** Ids of FAQ groups whose answers are shown on the page (faqs.ts). */
  faqGroups?: string[];
  /** Specific FAQ questions to show, matched by exact question text. */
  faqQuestions?: string[];
  related?: { href: string; label: string }[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "pharmacist-services",
    summary:
      "Our pharmacists can help with a range of everyday health needs in store, without a GP visit. Some services have a fee, which we’ll tell you about before we start.",
    explainers: [
      {
        title: "Urinary tract infections",
        text: "We offer an uncomplicated UTI service. A pharmacist asks you some questions to check it’s safe to treat in the pharmacy. If it isn’t, we’ll tell you and point you to a GP. A fee applies.",
      },
      {
        title: "Medical certificates",
        text: "If you’re unwell and need a certificate for work or study, a pharmacist can assess you and issue one where appropriate. A fee applies.",
      },
      {
        title: "Emergency contraception",
        text: "Available from a pharmacist without a prescription. Ask at the counter and we’ll talk with you discreetly. A fee applies.",
      },
      {
        title: "Injections",
        text: "Our pharmacists can give some injections, such as vitamin B12, as well as vaccinations. A fee applies.",
      },
      {
        title: "Compounded medicines",
        text: "When you need a medicine made up specially, Pharmacy 777 Spearwood prepares it and delivers it here, so you can collect it from us at no extra charge.",
      },
      {
        title: "Take-home naloxone",
        text: "Naloxone can temporarily reverse an opioid overdose. Ask us about take-home naloxone for yourself or someone you care for.",
      },
      {
        title: "Claims and paperwork",
        text: "We work with workers’ compensation and MVIT claims, mental health vouchers and document witnessing (fee applies).",
      },
    ],
    faqGroups: ["pharmacist-services"],
    related: [
      { href: "/vaccinations", label: "See vaccination costs and booking" },
      { href: "/health-checks", label: "Check your health online" },
    ],
  },
  {
    id: "medication-management",
    summary:
      "Help keeping on top of regular medicines, whether they’re yours or for someone you care for.",
    explainers: [
      {
        title: "Webster-paks",
        text: "We sort your medicines into a sealed pack, set out by day and time. It’s easy to see what to take and whether you’ve taken it.",
      },
      {
        title: "Scripts on file and SMS reminders",
        text: "We can keep your scripts on file and send you a text when a repeat is due, so you don’t run out.",
      },
      {
        title: "Active Script List for eScripts",
        text: "Instead of keeping track of eScript tokens, ask us to hold your eScripts on an Active Script List. We’ll have them ready when you need them.",
      },
      {
        title: "Staged supply",
        text: "Some medicines can be supplied in smaller amounts at set times, when your doctor asks for it.",
      },
      {
        title: "MedsChecks",
        text: "Sit down with a pharmacist to go through all your medicines, so you know what each one is for and how to take it. We also offer Diabetes MedsChecks.",
      },
      {
        title: "Home Medicines Review",
        text: "A pharmacist reviews your medicines with you at home. You’ll need a referral from your GP.",
      },
    ],
    faqGroups: ["scripts"],
    related: [{ href: "/faqs#scripts", label: "Read more about scripts and medicines" }],
  },
  {
    id: "equipment",
    summary:
      "Hire or buy what you need to get around and recover at home, from crutches for a few weeks to a shower chair for good.",
    explainers: [
      {
        title: "Equipment to hire",
        text: "Crutches, wheelchairs, breast pumps, toilet chairs and shower chairs. Call us to check what’s available before you come in.",
      },
      {
        title: "Mobility aids",
        text: "Walking sticks, crutches, wheelchairs and rollators. We can help you choose the right type and size.",
      },
      {
        title: "Home health devices",
        text: "Blood pressure monitors, thermometers, pulse oximeters, TENS machines, air purifiers, vaporisers and humidifiers.",
      },
      {
        title: "Braces and supports",
        text: "Support braces from Futuro, IncrediWear, DJO Global and Thuasne, RE3 ice compression therapy, pressure stockings, moonboots and insoles.",
      },
      {
        title: "Daily living",
        text: "Toilet commodes, shower chairs and stools, MoliCare incontinence aids and other daily living products.",
      },
    ],
    faqGroups: ["equipment"],
  },
  {
    id: "diabetes",
    summary: "Supplies and support for living with diabetes, all in one place.",
    explainers: [
      {
        title: "NDSS",
        text: "The National Diabetes Services Scheme gives people with diabetes access to subsidised products. We can help you register and get your supplies.",
      },
      {
        title: "Testing supplies",
        text: "Test strips, lancets, sharps containers and glucose monitors.",
      },
      {
        title: "Pump and CGM consumables",
        text: "Consumables for insulin pumps and continuous glucose monitors (CGMs).",
      },
      {
        title: "Diabetes MedsChecks",
        text: "Go through your diabetes medicines with a pharmacist, to understand what each one does and how to take it.",
      },
    ],
    faqQuestions: ["Where can I get rid of used needles?", "Can you review all my medicines?"],
    related: [{ href: "/health-checks", label: "Check your type 2 diabetes risk" }],
  },
  {
    id: "asthma",
    summary: "Help getting the most from your asthma medicines.",
    explainers: [
      {
        title: "Inhaler technique",
        text: "Many people don’t get the full dose from their inhaler. Bring yours in and a pharmacist will check how you use it.",
      },
      {
        title: "Spacers and nebulisers",
        text: "A spacer can help more of the medicine reach your lungs. We stock spacers and nebulisers.",
      },
      {
        title: "Asthma first aid",
        text: "Ask us about asthma first aid, so you and your family know what to do in an attack. In an emergency, call 000.",
      },
    ],
    related: [{ href: "/health-checks", label: "Take the asthma control test" }],
  },
  {
    id: "babies",
    summary: "Products and equipment for babies and new parents.",
    explainers: [
      {
        title: "Baby weighing scales",
        text: "Use our scales to keep track of your baby’s weight.",
      },
      {
        title: "Breast pumps",
        text: "Buy a breast pump, such as Unimom, or hire one. Call us to check what’s available.",
      },
      {
        title: "Feeding and comfort",
        text: "Dr Brown’s and Pigeon bottles, Rockit, natural rubber soothers and Toshi hats.",
      },
    ],
    faqQuestions: ["Which vaccines are free during pregnancy?", "What can I hire?"],
    related: [{ href: "/vaccinations", label: "See pregnancy vaccines" }],
  },
  {
    id: "feet",
    summary: "Products to help with plantar fasciitis, a common cause of heel pain.",
    explainers: [
      {
        title: "Insoles",
        text: "Shoe insoles such as Foot Logics, which support the arch of your foot.",
      },
      {
        title: "Night splints and the Strassburg Sock",
        text: "Worn overnight to gently stretch the foot while you sleep.",
      },
      {
        title: "Massage balls",
        text: "For rolling under the foot to ease tightness.",
      },
    ],
    related: [{ href: "/services/equipment", label: "See braces, supports and moonboots" }],
  },
  {
    id: "wholistic",
    summary:
      "Practitioner-only vitamins and referrals to practitioners who take a whole-person approach to health.",
    explainers: [
      {
        title: "Practitioner vitamins",
        text: "Ranges from BioCeuticals, Designs for Health and Herbs of Gold, which are usually only sold through health practitioners.",
      },
      {
        title: "Gut health clinic",
        text: "Support for gut repair and detox.",
      },
      {
        title: "Naturopath",
        text: "Appointments with a naturopath from The Wellness Avenue.",
      },
      {
        title: "Medicinal cannabis",
        text: "We can source most medicinal cannabis products available in Australia. Holistica Health has GPs who take a whole-person approach to chronic pain, anxiety and sleep.",
      },
      {
        title: "Quitting smoking",
        text: "Quitting smoking and vaping completely is safest for your health. In WA, nicotine vaping products for quitting need a valid prescription. We stock prescribed products and can help you find a GP through Holistica Health.",
      },
    ],
  },
];
