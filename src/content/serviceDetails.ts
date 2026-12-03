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
  /** Practical tips, general health information. */
  tips?: string[];
  /** When to see a doctor or call for help. */
  getHelp?: string[];
  /** Trusted outside services. Phone numbers become tap-to-call links. */
  contacts?: Contact[];
};

export type Contact = { name: string; detail: string; phone?: string; href?: string };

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
    tips: [
      "Bring a list of any medicines you take, including vitamins and over-the-counter ones, so we can check what’s safe for you.",
      "Tell us if you’re pregnant, breastfeeding or have any allergies.",
      "Some services take a few minutes in private. If you’re short on time, call ahead.",
    ],
    getHelp: [
      "Some problems need a doctor. If we think yours does, we’ll tell you and suggest where to go.",
      "For health advice after hours, call the healthdirect helpline on 1800 022 222.",
      "In an emergency, call 000.",
    ],
    contacts: [
      { name: "healthdirect helpline", detail: "Free health advice from a registered nurse, 24 hours a day", phone: "1800 022 222" },
      { name: "Poisons Information Centre", detail: "If someone may have taken too much of a medicine, 24 hours a day", phone: "13 11 26" },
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
    tips: [
      "Keep an up-to-date list of your medicines and bring it to appointments.",
      "Bring all your medicines to a MedsCheck, including vitamins, creams and anything you buy without a script.",
      "Don’t stop or change a medicine without talking to your doctor or pharmacist first.",
      "Store medicines as the label says, and out of reach of children.",
      "Return out-of-date or unwanted medicines to us rather than putting them in the bin.",
    ],
    getHelp: [
      "If someone may have taken too much of a medicine, call the Poisons Information Centre on 13 11 26.",
      "If they are unwell, unconscious or having trouble breathing, call 000.",
    ],
    contacts: [
      { name: "Poisons Information Centre", detail: "Advice if a medicine has been taken by mistake or in the wrong dose, 24 hours a day", phone: "13 11 26" },
      { name: "Medicines A to Z", detail: "Information about medicines from healthdirect", href: "https://www.healthdirect.gov.au/medicines" },
    ],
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
    tips: [
      "Bring the person who’ll use the equipment if you can, so we can check the size and fit.",
      "Call ahead to check what’s available to hire.",
      "Ask us how to adjust crutches or a walking stick to the right height.",
    ],
    getHelp: [
      "If an injury isn’t improving, or you can’t put weight on it, see a GP.",
    ],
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
    tips: [
      "Bring your NDSS card or registration number when you collect supplies.",
      "Check your feet every day for cuts, blisters or changes, and tell your doctor about anything new.",
      "Put used needles and lancets in an approved sharps container. We sell them and run a disposal service.",
      "Keep a hypo kit with you if you use insulin or medicines that can cause low blood sugar.",
    ],
    getHelp: [
      "If someone with diabetes is drowsy, confused or unconscious, call 000.",
      "Talk to your GP or diabetes educator if your readings are often outside your target range.",
    ],
    contacts: [
      { name: "NDSS Helpline", detail: "National Diabetes Services Scheme information and support", phone: "1800 637 700", href: "https://www.ndss.com.au/" },
      { name: "Diabetes WA", detail: "Support and education for people in WA", href: "https://www.diabeteswa.com.au/" },
    ],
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
    tips: [
      "If you have a preventer, take it every day as prescribed, even when you feel well.",
      "Rinse your mouth after using a steroid preventer.",
      "Ask your GP for a written asthma action plan, and keep it somewhere easy to find.",
      "Carry your reliever with you, and check it hasn’t expired.",
      "Have your inhaler technique checked whenever you get a new device.",
    ],
    getHelp: [
      "Call 000 if someone can’t speak in full sentences, their lips are turning blue, or their reliever isn’t helping. Start asthma first aid while you wait.",
      "See your GP if you’re using your reliever more than twice a week.",
    ],
    contacts: [
      { name: "Asthma Australia", detail: "Free information and support from asthma educators", phone: "1800 278 462", href: "https://asthma.org.au/" },
    ],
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
    tips: [
      "Hiring a breast pump is a good way to try one before you buy.",
      "Weigh your baby at a similar time of day, in similar clothing, so the numbers are easy to compare.",
      "Ask us before giving any medicine to a baby, including ones you can buy without a script.",
    ],
    getHelp: [
      "For a baby who is very unwell, floppy, struggling to breathe or not feeding, see a doctor straight away or call 000.",
    ],
    contacts: [
      { name: "Pregnancy, Birth and Baby", detail: "Free advice from maternal child health nurses", phone: "1800 882 436", href: "https://www.pregnancybirthbaby.org.au/" },
      { name: "Australian Breastfeeding Association", detail: "Breastfeeding helpline", phone: "1800 686 268", href: "https://www.breastfeeding.asn.au/" },
    ],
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
    tips: [
      "Plantar fasciitis pain is often worst with the first steps in the morning or after resting.",
      "Supportive shoes, and not going barefoot on hard floors, can help.",
      "Gentle calf and foot stretches, done regularly, can ease tightness.",
    ],
    getHelp: [
      "See a GP or podiatrist if the pain lasts more than a few weeks, there’s swelling or numbness, or you can’t put weight on your foot.",
    ],
    contacts: [
      { name: "healthdirect: plantar fasciitis", detail: "Causes, treatment and when to see a doctor", href: "https://www.healthdirect.gov.au/plantar-fasciitis" },
    ],
  },
  {
    id: "wholistic",
    summary:
      "Practitioner-only vitamins, medicinal cannabis and referrals to practitioners who take a whole-person approach to health.",
    explainers: [
      {
        title: "Practitioner vitamins",
        text: "Ranges from BioCeuticals, Designs for Health and Herbs of Gold, which are usually only sold through health practitioners.",
      },
      {
        title: "Medicinal cannabis",
        text: "A doctor may prescribe medicinal cannabis for conditions such as chronic pain (including cancer pain), arthritis, back pain, nerve pain, fibromyalgia, anxiety and insomnia. We have access to all the major approved suppliers in Australia.",
      },
      {
        title: "Holistica Health",
        text: "We can connect you with a GP at Holistica Health who takes a whole-person approach to chronic pain, anxiety, sleep problems and quitting smoking.",
      },
      {
        title: "Gut health clinic",
        text: "Support and advice for your gut health. Ask us about the clinic.",
      },
      {
        title: "Naturopath",
        text: "Appointments with a naturopath from The Wellness Avenue.",
      },
    ],
    tips: [
      "Tell us about any vitamins, herbs or supplements you take. Some can interact with prescription medicines.",
      "Practitioner vitamins can be stronger than supermarket ranges, so ask us about the right product and dose.",
      "Medicinal cannabis needs a prescription. Don’t drive or operate machinery until you know how it affects you.",
    ],
    related: [{ href: "/services/quit-smoking", label: "Get help to quit smoking" }],
    contacts: [
      { name: "Holistica Health", detail: "GPs who take a whole-person approach", href: "https://holistica.au/" },
      { name: "NPS MedicineWise: medicinal cannabis explained", detail: "What it is and how it’s prescribed", href: "https://www.nps.org.au/consumers/medicinal-cannabis-explained" },
    ],
  },
  {
    id: "quit-smoking",
    summary:
      "Quitting is one of the best things you can do for your health, and support makes it more likely to stick. Talk to us whenever you’re ready.",
    explainers: [
      {
        title: "Talk to a pharmacist",
        text: "We can talk through what’s worked for you before, what you’re worried about, and help you make a plan.",
      },
      {
        title: "Nicotine replacement therapy",
        text: "Patches, gum, lozenges, inhalers and mouth sprays can ease cravings and withdrawal. Using a patch together with a faster-acting form often works better than either alone. Ask us which could suit you.",
      },
      {
        title: "Prescription options",
        text: "Some quit-smoking medicines need a prescription. Your GP can talk you through them.",
      },
      {
        title: "Prescription nicotine vapes",
        text: "In Western Australia you need a valid prescription for nicotine vapes to help you quit. We stock prefilled pods, refillable pods, liquids and compatible devices, and recommend TGO 110 compliant products. Quitting both smoking and vaping completely is the safest choice, and using both at once should be avoided.",
      },
      {
        title: "Quitline",
        text: "Free, confidential phone support on 13 7848 (13 QUIT). A counsellor can also call you back at times that suit you.",
      },
    ],
    tips: [
      "Set a quit date and tell friends and family, so they can support you.",
      "Work out your triggers, such as coffee or stress, and plan what you’ll do instead.",
      "Cravings usually pass within a few minutes. Delay, breathe deeply and keep busy until they do.",
      "Withdrawal symptoms like irritability and trouble sleeping usually ease within a few weeks.",
      "Many people take a few tries to quit for good. Each attempt teaches you something for next time.",
    ],
    faqQuestions: ["Can you help me quit smoking?"],
    getHelp: [
      "Talk to a pharmacist or GP before using nicotine replacement therapy if you’re pregnant or breastfeeding, have a heart condition, or take other medicines.",
    ],
    contacts: [
      { name: "Quitline", detail: "Free, confidential support to quit smoking", phone: "13 7848", href: "https://www.quit.org.au/" },
      { name: "healthdirect: quitting smoking", detail: "Tips, support and what to expect", href: "https://www.healthdirect.gov.au/quitting-smoking" },
      { name: "Holistica Health", detail: "GPs who take a whole-person approach to quitting", href: "https://holistica.au/" },
      { name: "TGA: vapes information", detail: "Rules for nicotine vapes for patients", href: "https://www.tga.gov.au/products/unapproved-therapeutic-goods/therapeutic-vaping-goods/vaping-hub/vapes-information-individuals-and-patients" },
    ],
  },
];
