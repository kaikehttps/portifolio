import type { Fact, Profile, StackGroup } from './types'

/*
  VERSÃO EM INGLÊS
  ────────────────────────────────────────────────────────────────
  Só o que muda de idioma. O resto (imagens, links, tecnologias, cores) vem dos arquivos
  em português e é mantido. Chaves = o `slug` do projeto / o rótulo do grupo em português.
  Falta uma tradução? O item aparece em português até você adicioná-la.
*/

export interface ProjectEn {
  subtitle?: string
  summary: string
  role?: string[]
  coverAlt?: string
  coverCaption?: string
  /** Por nome da imagem (`src`). */
  gallery?: Record<string, { alt: string; caption?: string }>
  details?: { intro?: string; facts?: Fact[]; notes?: string[] }
}

export const projectsEn: Record<string, ProjectEn> = {
  apexvet: {
    subtitle: 'More time caring. Less time filling in forms.',
    summary:
      'A veterinary management platform with artificial intelligence: patients, medical records and appointments in one place, with the AI organizing each visit into a draft for the veterinarian to review.',
    role: ['Founder', 'Tech lead'],
    coverAlt:
      'ApexVet official website home page: "A new way to take care of your veterinary clinic", with an illustration of the platform dashboard.',
    coverCaption: 'Official website',
    gallery: {
      problema: {
        alt: 'The "Your time is for caring. Not for filling in paperwork." section of the official website.',
        caption: 'Your time is for caring',
      },
      'mobile-inicio': { alt: 'ApexVet website home page on mobile.', caption: 'Home, on mobile' },
      ia: {
        alt: 'Artificial intelligence section: appointment, ApexVet understands the information, structured medical record.',
        caption: 'The AI that understands what matters',
      },
      'mobile-ia': { alt: 'The artificial intelligence section on mobile.', caption: 'The AI, on mobile' },
      recursos: {
        alt: 'The "Everything your routine needs. In one place." section with the platform features.',
        caption: 'Features',
      },
      passos: {
        alt: 'The "Get started in three steps" section: register your clinic, record your appointments, organize your routine.',
        caption: 'Get started in three steps',
      },
    },
  },

  'projeto-celeste': {
    subtitle: 'Fan-made Brazilian Portuguese dub of Deadlock',
    summary:
      'The website for the fan-made Brazilian Portuguese dub of Deadlock: the cast, who voices each character and the lines in Portuguese.',
    role: ['Interface', 'Front-end development'],
    coverAlt:
      'Projeto Celeste home page: the Deadlock logo, the tagline "They already have a story. Now, they have a voice." and a moving wall of character cards from the cast.',
    gallery: {
      elenco: {
        alt: 'The "The city\'s cast" section with the character Celeste highlighted, number 01 of 31 and the voice actor.',
        caption: "The city's cast",
      },
      'mobile-inicio': { alt: 'Projeto Celeste home page on mobile.', caption: 'Home, on mobile' },
      'mobile-elenco': {
        alt: 'The cast section on mobile, with the newspaper frame and the character Celeste.',
        caption: 'Cast, on mobile',
      },
      expediente: {
        alt: 'Credits with the list of characters, voices and acknowledgements, next to a torn-paper notice.',
        caption: 'Credits',
      },
      redes: {
        alt: 'Lilac "Follow the project" section with the official YouTube and X channels.',
        caption: 'Follow the project',
      },
      'mobile-expediente': {
        alt: 'Credits on mobile, with dotted lines linking characters and voices.',
        caption: 'Credits, on mobile',
      },
      'mobile-redes': { alt: 'The project social links section on mobile.', caption: 'Social links, on mobile' },
      download: {
        alt: 'Download card for the dub package, marked as "coming soon".',
        caption: 'Download',
      },
    },
    details: {
      intro:
        'Projeto Celeste is a fan initiative that gives Brazilian voices to the characters of Deadlock. The website brings together the cast, who voices each character, voice samples and the project’s official channels.',
      facts: [
        { label: 'Format', value: 'Official project website' },
        { label: 'Cast', value: '31 characters' },
      ],
      notes: [
        'Independent, non-profit fan project with no affiliation with Valve. Deadlock, its characters and artwork belong to Valve Corporation.',
      ],
    },
  },

  'deadlock-fa-dublado': {
    subtitle: 'Two voices. A universe that never sleeps.',
    summary:
      'An independent Brazilian Portuguese fan-dub demo: the Shopkeeper and the Soul Urn, in an interactive experience that feels like a game.',
    role: ['Voice', 'Interface', 'Front-end development'],
    coverAlt:
      'Title screen: the city of Deadlock at dusk, among buildings with lit windows, and the title "Deadlock fan dub in PT-BR".',
    gallery: {
      menu: {
        alt: 'Main menu with the options Enter the city, Listen to the demos, About the project and About me.',
        caption: 'Title menu',
      },
      urna: {
        alt: 'The "Soul Urn" section: the Soul Urn illustrated next to a list of seven recordings with an audio player.',
        caption: 'The Soul Urn',
      },
      'mobile-inicio': { alt: 'Title screen on mobile.', caption: 'Title screen, on mobile' },
      'mobile-urna': { alt: 'The Soul Urn player on mobile.', caption: 'Player, on mobile' },
      'mobile-shopkeeper': {
        alt: 'The "The Shopkeeper" title and the Shopkeeper’s shop window on mobile.',
        caption: 'The Shopkeeper, on mobile',
      },
      'por-tras': {
        alt: 'Paper dossier "Behind these voices", with an introduction text and a player.',
        caption: 'Behind these voices',
      },
      shopkeeper: {
        alt: 'Monumental "The Shopkeeper" title over the shop front.',
        caption: 'Voice record no. 001',
      },
      vendedor: {
        alt: 'The Shopkeeper’s lit shop and the player with chapters by hero.',
        caption: 'The Shopkeeper',
      },
      epilogo: {
        alt: 'Epilogue: "The city never sleeps. Neither do I." with the final recording.',
        caption: 'Epilogue',
      },
    },
    details: {
      intro:
        'A Brazilian Portuguese fan-dub demo with two Deadlock voices that aren’t heroes but always steal the scene. The experience opens like a game — title screen, menu, chapters — and each recording has its own player, with jumps between interactions.',
      facts: [
        { label: 'Format', value: 'Independent fan dub' },
        { label: 'Characters', value: 'The Shopkeeper · The Soul Urn' },
        { label: 'Recordings', value: '8 performances — 1 Shopkeeper, 7 Urn' },
        { label: 'Voice time', value: '4 min 28 s' },
      ],
      notes: [
        'Independent fan project with no affiliation with Valve. Deadlock and its characters belong to Valve Corporation.',
      ],
    },
  },

  'ottolog-express': {
    subtitle: 'Website and customer app',
    summary:
      'Website and customer app for the freight company: shipment tracking, freight quotes and contact, with the experience designed to be accessible to everyone.',
    role: ['Front-end development', 'UX and accessibility'],
    coverAlt:
      'Ottolog Express website home page: "Logistics solutions that drive your business", with shipment tracking and the truck fleet.',
    gallery: {
      'mobile-inicio': {
        alt: 'Ottolog Express home page on mobile, with the tracking field.',
        caption: 'Home, on mobile',
      },
      plataforma: {
        alt: 'The "More than a carrier, a logistics platform" section.',
        caption: 'The platform',
      },
      app: {
        alt: 'The customer app section, with tracking and a link to Google Play.',
        caption: 'Customer app',
      },
    },
  },

  'concurso-publico-ia': {
    subtitle: 'AI that explains the questions',
    summary:
      'AI that explains exam questions to students, for right and wrong answers, to support their understanding of the reasoning. Well-rated explanations are stored per question and reused, speeding up later lookups. Built in 3 days.',
    role: ['AI question explanations'],
    coverAlt: 'Icon of the Concurso Público: Simulados app',
  },

  'aura-clicker': {
    subtitle: 'Pixel-art rhythm + clicker game',
    summary:
      'Pixel-art game for web and Android: notes fall down 4 lanes in time with the music, with combo, multiplier and a clicker mode to farm aura. It has 4 stages, 4 chiptune songs generated by code (no audio files) and a customizable character with saved progress. Built with AI assistance and presented at EEEP de Quixadá (ADS course), where I taught the class how to build the project.',
    role: ['Development', 'Instructor for the ADS class'],
    coverAlt: 'Aura Clicker icon, a pixel-art rhythm game',
  },

  'cartaz-pro': {
    subtitle: 'Promotional posters',
    summary:
      'SaaS platform for creating promotional posters: paste the list, pick the template and print. Worked on UX/UI and QA — prototyping in Figma, functional testing, flow validation and bug reporting.',
    role: ['UX/UI', 'QA'],
    coverAlt: 'Cartaz.Pro logo: a printer in a red square',
  },
}

export const profileEn: Pick<Profile, 'role' | 'intro' | 'disciplines'> & {
  about: { body: string[]; quote: { text: string; source: string } }
} = {
  role: 'Full stack developer',
  intro:
    'Developer and Information Systems student, I build systems, applications and digital products. I am the founder of ApexVet and work as a developer at Ottolog Express, always looking to turn ideas into real solutions.',
  disciplines: ['Apps', 'Websites', 'Products', 'Experiments', 'AI agents'],
  about: {
    body: [
      'I am a developer and Information Systems student. I like creating solutions, sharing what I learn and learning from the people around me. Recently, I also had the experience of teaching, which reinforced how much I enjoy teaching and communicating.',
    ],
    quote: { text: 'One must imagine Sisyphus [happy].', source: 'The Myth of Sisyphus' },
  },
}

export const stackEn: Record<string, { label: string; note?: string }> = {
  'Interface & Mobile': { label: 'Interface & Mobile', note: 'Web interfaces in React and apps in Flutter' },
  'Backend & APIs': { label: 'Backend & APIs', note: 'REST APIs, authentication and business rules' },
  'Dados & Cloud': { label: 'Data & Cloud', note: 'Relational databases, ORM and deployment' },
  'IA aplicada': { label: 'Applied AI', note: 'Exploring AI — e.g. audio transcription with Whisper' },
  'Qualidade & Workflow': { label: 'Quality & Workflow', note: 'Testing, documentation, CI and containers' },
  'No radar': { label: 'On the radar', note: 'Familiar with them, but not yet in my public repositories' },
}

export type StackGroupEn = Pick<StackGroup, 'label' | 'note'>

/** Capítulos do case da ApexVet, na mesma ordem do arquivo em português. */
export const casesEn: Record<
  string,
  {
    hero: { tagline: string; intro: string; meta: { label: string; value: string }[] }
    story: {
      kicker: string
      title: string
      text: string[]
      stat?: { labels: string[]; note: string }
      photos?: string[]
    }[]
    closing: { line: string }
  }
> = {
  apexvet: {
    hero: {
      tagline: 'More time caring. Less time filling in forms.',
      intro: 'Veterinary management with artificial intelligence, born in Quixadá, in the Sertão Central of Ceará, Brazil.',
      meta: [
        { label: 'Category', value: 'Healthtech / Vettech' },
        { label: 'Type', value: 'SaaS' },
        { label: 'Based in', value: 'Quixadá, CE' },
        { label: 'Role', value: 'Founder / Tech lead' },
      ],
    },
    story: [
      {
        kicker: 'The beginning',
        title: 'It started as a final-year project',
        text: [
          'ApexVet was born as my graduation project — the wish to take what I was learning to a real problem, outside the classroom.',
          'Along the way, the idea changed its name a few times until it found its own.',
        ],
      },
      {
        kicker: 'The problem',
        title: 'A conversation with Dr. Cláudio',
        text: [
          'Talking to Professor Cláudio, from the Veterinary Medicine program at UniCatólica, the problem became clear: a veterinarian’s work doesn’t end when the appointment does. Then come the records, the medical chart, the prescriptions.',
        ],
        stat: {
          labels: ['of appointment', 'of paperwork afterwards'],
          note: 'What we heard in that conversation — the context that sparked the idea, not an average across all clinics.',
        },
      },
      {
        kicker: 'The idea',
        title: 'That’s how a SaaS was born',
        text: [
          'A veterinary management platform where the vet speaks and artificial intelligence organizes the medical record — they only review and decide. Patients, history and schedule in one place, by subscription.',
        ],
      },
      {
        kicker: 'Today',
        title: 'And now it only grows',
        text: [
          'On March 12, 2026, at the opening of the Quixadá Technology Station, ApexVet joined the innovation residency program — and there I started leading the team, alongside Igor Holanda, João Victor and Guilherme.',
          'Since then, ApexVet has not stopped growing.',
        ],
        photos: ['Part of the ApexVet team with the project', 'Presenting ApexVet'],
      },
    ],
    closing: { line: 'Technology to transform the routine. More room to care.' },
  },
}

export const kindLabelEn = {
  app: 'App',
  site: 'Website',
  produto: 'Product',
  experimento: 'Experiment',
} as const

export const kindLabelPluralEn = {
  app: 'Apps',
  site: 'Websites',
  produto: 'Products',
  experimento: 'Experiments',
} as const

export const linkLabelEn = {
  site: 'Visit website',
  appstore: 'App Store',
  googleplay: 'Google Play',
  repo: 'Code',
  video: 'Video',
  outro: 'Link',
} as const

export const sectionLabelEn: Record<string, string> = {
  projetos: 'Projects',
  ferramentas: 'Tools',
  curriculo: 'Résumé',
  sobre: 'About',
  contato: 'Contact',
}
