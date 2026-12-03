// All business details and service lists come from the pharmacy's previous
// website (csclinicpharmacy.com.au, November 2026). Check with Nick and Steph
// before changing fees or eligibility rules.

export const pharmacy = {
  name: "Cockburn Super Clinic Pharmacy",
  shortName: "Cockburn Super Clinic Pharmacy",
  owners: "Nick Ng and Steph Ng",
  phone: "08 9414 3851",
  phoneHref: "tel:+61894143851",
  fax: "08 9414 3061",
  email: "info@csclinicpharmacy.com.au",
  building: "Cockburn Health & Community Facility",
  unit: "Ground Floor, Unit 2",
  street: "11 Wentworth Parade",
  suburb: "Success",
  state: "WA",
  postcode: "6164",
  corner: "Cnr Wentworth Pde & Beeliar Drive",
  landmark: "Behind the BP service station and McDonald’s.",
  parking: "Underground parking in the building.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cockburn+Super+Clinic+Pharmacy+11+Wentworth+Parade+Success+WA+6164",
  mapsEmbed:
    "https://maps.google.com/maps?q=Cockburn%20Super%20Clinic%20Pharmacy%2C%2011%20Wentworth%20Parade%2C%20Success%20WA%206164&z=16&output=embed",
  bookingUrl: "https://www.medadvisor.com.au/Network/CockburnSuperClinicPharmacy1",
  facebook: "https://www.facebook.com/csclinicpharmacy/",
  instagram: "https://www.instagram.com/cockburnsuperclinic",
  twitter: "https://x.com/luvmypharmacist",
  // Opens the pharmacy's Google listing, where people can read and leave reviews.
  // For a link straight to the review form, swap in the "Ask for reviews" link
  // from the pharmacy's Google Business Profile.
  googleReviews:
    "https://www.google.com/maps/search/?api=1&query=Cockburn+Super+Clinic+Pharmacy+11+Wentworth+Parade+Success+WA+6164",
  publicHolidaysUrl:
    "https://www.wa.gov.au/service/employment/workplace-arrangements/public-holidays-western-australia",
} as const;

export const fullAddress = `${pharmacy.unit}, ${pharmacy.street}, ${pharmacy.suburb} ${pharmacy.state} ${pharmacy.postcode}`;

/** Opening hours. Day 0 is Sunday. Times are 24-hour, Perth time. */
export const hours: { day: string; short: string; open: number | null; close: number | null }[] = [
  { day: "Sunday", short: "Sun", open: null, close: null },
  { day: "Monday", short: "Mon", open: 8, close: 20 },
  { day: "Tuesday", short: "Tue", open: 8, close: 20 },
  { day: "Wednesday", short: "Wed", open: 8, close: 20 },
  { day: "Thursday", short: "Thu", open: 8, close: 20 },
  { day: "Friday", short: "Fri", open: 8, close: 20 },
  { day: "Saturday", short: "Sat", open: 9, close: 17 },
];

export const hoursSummary = [
  { label: "Monday to Friday", value: "8am to 8pm" },
  { label: "Saturday", value: "9am to 5pm" },
  { label: "Sunday", value: "Closed" },
  { label: "Public holidays", value: "Closed" },
];

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/vaccinations", label: "Vaccinations" },
  { href: "/sleep-apnoea", label: "Sleep apnoea" },
  { href: "/health-checks", label: "Health checks" },
  { href: "/faqs", label: "FAQs" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Find us" },
];

export type ServiceGroup = {
  id: string;
  title: string;
  intro?: string;
  items: string[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "pharmacist-services",
    title: "Pharmacist services",
    intro: "Services our pharmacists provide in store. Some have a fee, marked below.",
    items: [
      "Uncomplicated UTI treatment (fee applies)",
      "Medical certificates (fee applies)",
      "Emergency contraception (fee applies)",
      "Injections such as vitamin B12 (fee applies)",
      "Document witnessing (fee applies)",
      "Vaccinations: flu, COVID-19, whooping cough, MMR, HPV and more",
      "Mental health vouchers",
      "Workers’ compensation and MVIT claims",
      "IVF and fertility medicines",
      "Losec and Zoton children’s suspensions",
      "Compounded medicines, made by Pharmacy 777 Spearwood and delivered here for collection at no extra charge",
      "Take-home naloxone",
      "Sharps packs and sharps disposal",
    ],
  },
  {
    id: "medication-management",
    title: "Managing your medicines",
    intro: "Help keeping track of regular scripts, for you or someone you care for.",
    items: [
      "Webster-pak medication packing",
      "Scripts kept on file",
      "SMS reminders when a script is due",
      "Active Script List for eScripts",
      "Staged supply",
      "MedsChecks and Diabetes MedsChecks",
      "Home Medicines Review (needs a GP referral)",
    ],
  },
  {
    id: "equipment",
    title: "Equipment hire and home health",
    intro: "Hire or buy what you need to recover at home.",
    items: [
      "Hire crutches, wheelchairs, breast pumps, toilet chairs and shower chairs",
      "Walking sticks, crutches, wheelchairs and rollators",
      "Toilet commodes and shower chairs or stools",
      "Blood pressure monitors, thermometers and pulse oximeters",
      "TENS machines, air purifiers, vaporisers and humidifiers",
      "Support braces: Futuro, IncrediWear, DJO Global and Thuasne",
      "RE3 ice compression therapy",
      "Pressure stockings, moonboots and insoles",
      "Incontinence aids (MoliCare) and daily living products",
    ],
  },
  {
    id: "diabetes",
    title: "Diabetes",
    items: [
      "NDSS registration and supplies",
      "Test strips, lancets and sharps containers",
      "Glucose monitors",
      "Insulin pump and CGM consumables",
    ],
  },
  {
    id: "asthma",
    title: "Asthma",
    items: [
      "Checking your inhaler technique",
      "Spacers and nebulisers",
      "Asthma first aid advice",
    ],
  },
  {
    id: "babies",
    title: "Babies and new parents",
    items: [
      "Baby weighing scales",
      "Breast pumps to buy or hire, such as Unimom",
      "Dr Brown’s and Pigeon bottles",
      "Rockit, natural rubber soothers and Toshi hats",
    ],
  },
  {
    id: "feet",
    title: "Plantar fasciitis",
    items: [
      "Massage balls",
      "Shoe insoles such as Foot Logics",
      "Night splints and the Strassburg Sock",
    ],
  },
  {
    id: "wholistic",
    title: "Wholistic health",
    intro:
      "Practitioner-only vitamins, medicinal cannabis and referrals to practitioners who take a whole-person approach.",
    items: [
      "Practitioner vitamins: BioCeuticals, Designs for Health and Herbs of Gold",
      "Medicinal cannabis, with access to all the major approved suppliers in Australia",
      "Referrals to GPs at Holistica Health for chronic pain, anxiety and sleep",
      "Gut health clinic",
      "Naturopath appointments with The Wellness Avenue",
    ],
  },
  {
    id: "quit-smoking",
    title: "Quit smoking",
    intro: "Help to make a plan and stick with it, whenever you’re ready.",
    items: [
      "A chat with a pharmacist about quitting",
      "Advice on nicotine replacement therapy, such as patches, gum and lozenges",
      "Tips for handling cravings and withdrawal",
      "Help to find out about prescription options from your GP",
      "Prescription nicotine vapes: prefilled pods, refillable pods, liquids and compatible devices",
    ],
  },
];

export const sleep = {
  services: [
    "Sleep apnoea testing at home. No GP referral needed, with a sleep specialist’s report in about 5 days",
    "CPAP trials, troubleshooting and data downloads",
    "CPAP machine servicing: $50, same day",
    "Try CPAP masks before you buy",
    "Home and travel CPAP machines, such as Transcend Micro, BMC M1 Mini and ResMed AirMini",
    "CPAP alternatives: Night Shift positional device, mouth guards such as myTAP, and nasal EPAP",
    "Snoring solutions such as Optipillows and Bongo",
    "All major brands: ResMed, Philips, Fisher & Paykel, BMC and Löwenstein",
    "Spare parts and filters",
  ],
  aftercare: [
    "A genuine manufacturer’s machine, set up to your prescription and preferences",
    "One clean, service and pressure test each year (normally $50; parts such as filters extra)",
    "Data downloads, reports and pressure changes whenever you need them",
    "Free week-long mask trials (normally $15 a week)",
    "Help with warranty and service claims",
    "A free loan machine while yours is being repaired (normally $85 a week; $35 for filter and clean)",
    "10% off consumables and parts such as filters, wipes, hoses, power packs and masks (not machines)",
    "Ongoing monitoring of your therapy through cloud platforms",
  ],
};

export const vaccinations = {
  general: [
    "WA pharmacists can vaccinate anyone aged 5 and over, following the WA Immunisation Schedule and the Australian Immunisation Handbook.",
    "A $15 administration fee applies on top of the cost of the vaccine. Vaccines on the National Immunisation Program are free for those eligible.",
  ],
  covid: {
    intro:
      "Under the NIPVIP program, funded COVID-19 vaccines are available to people eligible for Medicare who are:",
    groups: [
      "aged 75 and over (one dose every 6 months)",
      "aged 65 to 74 (one dose every 12 months)",
      "Aboriginal and Torres Strait Islander people aged 50 to 74 (one dose every 12 months)",
      "aged 18 and over with severe immunocompromise (one dose every 12 months)",
    ],
    privatePrice:
      "If you don’t meet these criteria, a private COVID-19 vaccine costs $150 plus the administration fee.",
  },
  pregnancy: [
    { when: "Any time during pregnancy", what: "Influenza (flu)" },
    { when: "20 to 32 weeks", what: "Whooping cough (pertussis), combined with tetanus and diphtheria" },
    { when: "28 to 36 weeks", what: "RSV (respiratory syncytial virus)" },
  ],
  bring: [
    "Photo ID, such as a driver’s licence or passport",
    "Your Medicare card. No Medicare? We can link your record to an Individual Healthcare Identifier (IHI).",
  ],
  notes: [
    "Booking is best, but we’ll fit in walk-ins when we can. You may need to wait a little.",
    "Please stay in the pharmacy for 15 minutes afterwards so we can check you’re feeling well.",
    "We record every vaccination on the Australian Immunisation Register, which you can see in Medicare on myGov. Ask us if you need a vaccination statement.",
  ],
};

export const healthChecks = [
  {
    title: "Type 2 diabetes risk",
    text: "The Australian Government’s AUSDRISK questionnaire estimates your chance of developing type 2 diabetes in the next 5 years.",
    href: "https://www1.health.gov.au/internet/main/publishing.nsf/Content/diabetesRiskAssessmentTool",
    cta: "Check your diabetes risk",
  },
  {
    title: "Heart attack and stroke risk",
    text: "Heart disease often has no symptoms. This calculator estimates your chance of heart attack or stroke over the next 5 years.",
    href: "https://www.cvdcheck.org.au/calculator/",
    cta: "Check your heart risk",
  },
  {
    title: "Sleep apnoea risk",
    text: "A short quiz about snoring, tiredness and sleep. If your risk is high, come in and talk to us about a home sleep test.",
    href: "https://www.philips.com/c-dam/b2bhc/gb/SleepApnoea/pdf/OSA-Quiz.pdf",
    cta: "Take the sleep quiz",
  },
  {
    title: "Asthma control",
    text: "Five questions from Asthma Australia that show how well your asthma is controlled. Bring your score in and we’ll review your inhaler technique.",
    href: "https://asthma.org.au/about-asthma/understanding-asthma/asthma-control-test/",
    cta: "Take the asthma test",
  },
  {
    title: "Mental fitness",
    text: "Gotcha4Life’s check-in shows your mental fitness strengths and where you could build. Register to track your results over time.",
    href: "https://www.gym.gotcha4life.org/",
    cta: "Do the mental fitness check-in",
  },
  {
    title: "Symptom checker",
    text: "Healthdirect’s symptom checker helps you decide whether to see a doctor, go to hospital or look after yourself at home.",
    href: "https://www.healthdirect.gov.au/symptom-checker/tool?symptom=GNRC",
    cta: "Check your symptoms",
  },
];

export const lookups = [
  { label: "Medicines A to Z", href: "https://www.healthdirect.gov.au/medicines" },
  { label: "Health topics A to Z", href: "https://www.healthdirect.gov.au/health-topics" },
];

export const convenience = [
  {
    title: "Parcel collection point",
    text: "Collect and return parcels for several couriers, including TNT, DHL and Couriers Please. Bring ID when you collect. We also take Foxtel returns once you’ve completed the online steps.",
  },
  {
    title: "RIA money transfer",
    text: "Send money overseas with RIA at the counter.",
  },
  {
    title: "Special orders",
    text: "Can’t find something? Our supplier network across WA and Australia can usually track it down. We may ask for a non-refundable deposit.",
  },
  {
    title: "Online scripts and delivery",
    text: "See a doctor online and get scripts through InstantScripts, or order for home delivery through Medmate, Chemist2U or Hola Meds.",
  },
];

// Google rating shown beside the reviews. Update these when the listing changes.
export const googleRating = { score: 4.8, count: 76 };

// Real Google reviews, quoted as written (lightly trimmed).
// AHPRA rules: only use reviews about service, staff, price or location,
// never ones about treatment results or clinical care.
export const testimonials = [
  {
    quote:
      "By far the best pharmacy I’ve been to! Even when I moved house further away I still prefer to use this pharmacy as they are like family, all the staff there will go above and beyond to help their customers.",
    who: "Michael H.",
  },
  {
    quote:
      "The owners Steph and Nic both work at the store themselves serving customers, and are really personable, friendly and trustworthy. They are super competitive with pricing, and their service is incredibly fast.",
    who: "Holly R.",
  },
  {
    quote:
      "These chemists are fast, professional, and super knowledgeable. They always go above and beyond with good old fashioned customer service which is why we chose to swap from our closer local chemist to these guys.",
    who: "Jodi W.",
  },
  {
    quote:
      "Both Nick and Steph remembered my name and my needs from my second visit. Such a genuine family run business.",
    who: "Condee M.",
  },
  {
    quote:
      "If they haven’t got a product they will get it in for you. They are situated in the Integrated Health Building in Cockburn, close to many amenities in the same building, parking under building.",
    who: "Averil S.",
  },
  {
    quote: "Highly recommend this pharmacy. They are happy to price match and always provide kind and welcoming service.",
    who: "Tayla M.",
  },
  {
    quote:
      "Always greeted with a smile, shown respect and provided with genuine caring advice and never pushy. Top pharmacy.",
    who: "Jenny M.",
  },
  {
    quote:
      "Steph also didn’t have what I needed in stock but said, let’s find an alternative. That is the real difference between customer sales and customer service.",
    who: "Charlie G.",
  },
  {
    quote: "Nick and Steph are amazing. Nothing is too difficult for them to manage! They are super approachable, quick and competitively priced.",
    who: "Madison",
  },
  {
    quote:
      "The best chemist south of the river. Been going there since the opening. Thank you team for your amazing effort.",
    who: "Frank & Cheryl L.",
  },
];
