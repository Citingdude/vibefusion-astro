/**
 * Site content — the single place to edit business details, packages,
 * prices, projects and FAQ. Anything marked TODO is a placeholder that
 * still needs real information before going live.
 */

import type { IconName } from '@/components/app/icon/icons'

export const site = {
  name: 'Vibefusion',
  /** Person behind the brand — only mentioned on the about page. */
  founder: 'Glenn', // TODO: confirm how you want to be named (first name / full name)
  tagline: 'Websites voor lokale zaken',
  region: 'Halen, Diest en omgeving',
  email: 'hallo@vibefusion.be', // TODO: confirm email address
  phone: '+32 400 00 00 00', // TODO: real phone number
  vat: 'BE 0000.000.000', // TODO: real VAT/company number
  description:
    'Vibefusion bouwt snelle, professionele websites voor restaurants, winkels en zelfstandigen in Halen, Diest en omgeving. Vanaf €1.000.',
}

export const navigation = [
  { label: 'Aanbod', href: '/aanbod' },
  { label: 'Werk', href: '/werk' },
  { label: 'Over ons', href: '/over-ons' },
  { label: 'Contact', href: '/contact' },
]

export const audiences: { icon: IconName; title: string; description: string; examples: string }[] = [
  {
    icon: 'utensils',
    title: 'Horeca',
    description: 'Je kaart, openingsuren en een reservatieknop, mooi gepresenteerd en altijd up-to-date.',
    examples: "Restaurants · cafés · bakkers · foodtrucks",
  },
  {
    icon: 'bag',
    title: 'Winkels',
    description: 'Laat zien wat je verkoopt en waarom mensen bij jou moeten langskomen in plaats van online te bestellen.',
    examples: 'Boetieks · bloemisten · speciaalzaken',
  },
  {
    icon: 'briefcase',
    title: 'Zelfstandigen',
    description: 'Een professionele eerste indruk die vertrouwen wekt en nieuwe klanten makkelijk laat contact opnemen.',
    examples: 'Kappers · therapeuten · vakmensen',
  },
]

export interface Package {
  id: string
  name: string
  price: number
  summary: string
  idealFor: string
  tech: string
  features: string[]
  highlighted?: boolean
}

export const packages: Package[] = [
  {
    id: 'essentieel',
    name: 'Essentieel',
    price: 1000,
    summary: 'Een snelle, professionele website. Wij zorgen voor de inhoud en passen aan wanneer nodig.',
    idealFor: 'Zaken waarvan de info zelden verandert.',
    tech: 'Gebouwd met Astro',
    features: [
      'Ontwerp op maat van je zaak',
      'Perfect op gsm, tablet en computer',
      'Razendsnel en veilig',
      'Vindbaar in Google (basis-SEO)',
      'Contactgegevens, route en klik-om-te-bellen',
      'Aanpassingen door ons, op aanvraag',
    ],
  },
  {
    id: 'flexibel',
    name: 'Flexibel',
    price: 2500,
    summary: 'Alles van Essentieel, plus een eigen beheeromgeving om zelf je inhoud aan te passen.',
    idealFor: 'Wisselende kaart, acties of nieuws.',
    tech: 'Gebouwd met Astro + Payload CMS',
    highlighted: true,
    features: [
      'Alles uit Essentieel',
      'Eigen, eenvoudig beheerpaneel (CMS)',
      "Zelf menu, openingsuren en foto's bijwerken",
      'Nieuws, acties of evenementen publiceren',
      'Uitbreidbaar wanneer je zaak groeit',
      'Persoonlijke uitleg bij oplevering',
    ],
  },
]

export const comparison: { label: string; values: [boolean | string, boolean | string] }[] = [
  { label: 'Ontwerp op maat', values: [true, true] },
  { label: 'Mobielvriendelijk & snel', values: [true, true] },
  { label: 'Basis-SEO', values: [true, true] },
  { label: 'Zelf teksten en foto’s aanpassen', values: [false, true] },
  { label: 'Menu & openingsuren zelf bijwerken', values: [false, true] },
  { label: 'Nieuws, acties of evenementen', values: [false, true] },
  { label: 'Aanpassingen door ons', values: ['Op aanvraag', 'Optioneel'] },
  { label: 'Technologie', values: ['Astro', 'Astro + Payload CMS'] },
]

export const extras: { icon: IconName; title: string; description: string; price: string }[] = [
  {
    icon: 'server',
    title: 'Hosting & onderhoud',
    description: 'Wij hosten je website, houden alles up-to-date en maken regelmatig back-ups. Jij hoeft niets te doen.',
    price: 'Maandelijks', // TODO: add price, e.g. "vanaf €15 / maand"
  },
  {
    icon: 'pencil',
    title: 'Aanpassingen op aanvraag',
    description: 'Nieuwe foto’s, een gewijzigde kaart of een extra pagina? Stuur een berichtje en wij regelen het.',
    price: 'Per aanpassing', // TODO: add price, e.g. "vanaf €40"
  },
  {
    icon: 'search',
    title: 'Lokale SEO & Google',
    description: 'Je Google Bedrijfsprofiel correct ingesteld en je website geoptimaliseerd voor zoekopdrachten in jouw regio.',
    price: 'Eenmalig', // TODO: add price
  },
]

export const values: { icon: IconName; title: string; description: string }[] = [
  {
    icon: 'user',
    title: 'Eén vast aanspreekpunt',
    description: 'Van het eerste gesprek tot onderhoud: je spreekt altijd met wie je website ook echt bouwt.',
  },
  {
    icon: 'map-pin',
    title: 'Lokaal & persoonlijk',
    description: `We komen gerust langs op je zaak in ${site.region}.`,
  },
  {
    icon: 'message',
    title: 'Eerlijk advies',
    description: 'We vertellen je wat je echt nodig hebt, en ook wat niet. Heldere taal, geen jargon.',
  },
  {
    icon: 'zap',
    title: 'Moderne techniek',
    description: 'Gebouwd met Astro en Payload: snel, veilig en klaar voor de toekomst.',
  },
]

export const steps = [
  {
    title: 'Kennismaken',
    description: 'Een gratis, vrijblijvend gesprek bij jou op de zaak, online of aan de telefoon. We luisteren naar wat je nodig hebt.',
  },
  {
    title: 'Voorstel & vaste prijs',
    description: 'Je krijgt een helder voorstel met een vaste prijs. Geen verrassingen achteraf.',
  },
  {
    title: 'Ontwerp & bouw',
    description: 'We ontwerpen en bouwen je website. Je kijkt mee en geeft feedback op vaste momenten.',
  },
  {
    title: 'Lancering & nazorg',
    description: 'Je website gaat live. We blijven je vaste aanspreekpunt voor vragen, aanpassingen en onderhoud.',
  },
]

export interface Project {
  title: string
  category: string
  description: string
  package: 'Essentieel' | 'Flexibel'
  url?: string
  /** Path to a screenshot in /public, e.g. '/projects/bistro.jpg'. */
  image?: string
}

// TODO: replace with your real projects (name, sector, short description, URL and a screenshot).
export const projects: Project[] = [
  {
    title: 'Projectnaam 1',
    category: 'Restaurant',
    description: 'Korte omschrijving van het project en wat de website oplevert voor de klant.',
    package: 'Flexibel',
  },
  {
    title: 'Projectnaam 2',
    category: 'Winkel',
    description: 'Korte omschrijving van het project en wat de website oplevert voor de klant.',
    package: 'Essentieel',
  },
  {
    title: 'Projectnaam 3',
    category: 'Zelfstandige',
    description: 'Korte omschrijving van het project en wat de website oplevert voor de klant.',
    package: 'Essentieel',
  },
]

export const faq = [
  {
    question: 'Wat is het verschil tussen Essentieel en Flexibel?',
    answer:
      'Bij Essentieel zorgen wij voor de inhoud: wil je iets aanpassen, dan stuur je ons een berichtje. Bij Flexibel krijg je een eigen beheerpaneel waarmee je zelf teksten, foto’s, je menu of openingsuren bijwerkt, zonder technische kennis.',
  },
  {
    question: 'Wat betekent “vanaf”?',
    answer:
      'De vanaf-prijs geldt voor een compacte website. Na ons kennismakingsgesprek krijg je een voorstel met een vaste prijs, afgestemd op wat jij nodig hebt.',
  },
  {
    question: 'Kan ik later overstappen van Essentieel naar Flexibel?',
    answer:
      'Ja. Je website groeit mee met je zaak. Wil je later toch zelf aanpassingen doen, dan voegen we een beheerpaneel toe zonder dat je opnieuw moet beginnen.',
  },
  {
    question: 'Zorg jij voor domeinnaam en hosting?',
    answer:
      'Dat kan. Met hosting & onderhoud regelen wij alles: je domeinnaam, hosting, updates en back-ups. Heb je al een domeinnaam, dan verhuizen we die gewoon.',
  },
  {
    question: 'Moet ik zelf teksten en foto’s aanleveren?',
    answer:
      'Jij kent je zaak het best, dus de basisinformatie komt van jou. Wij helpen je die om te zetten in duidelijke teksten en een structuur die bezoekers snel de weg wijst.',
  },
  {
    question: 'Word ik gevonden in Google?',
    answer:
      'Elke website is technisch geoptimaliseerd voor zoekmachines en razendsnel, wat Google beloont. Wil je extra zichtbaarheid in je regio, dan verzorgen we je Google Bedrijfsprofiel en lokale SEO.',
  },
]

export const euro = (value: number) =>
  new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
