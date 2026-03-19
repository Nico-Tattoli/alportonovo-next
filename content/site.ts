export const siteMeta = {
  name: 'Al Porto Novo',
  title: 'Al Porto Novo — Dormi sul porto, vivi Bisceglie',
  description:
    'Boutique stay nel cuore di Bisceglie, tra porto, centro storico e terrazza panoramica. Camere luminose, atmosfera mediterranea e contatto diretto per prenotare.',
  phone: '+39 347 000 0000',
  whatsapp: '393470000000',
  email: 'info@alportonovo.it',
  address: 'Via Porto, Bisceglie (BT), Italia'
};

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/camere', label: 'Camere' },
  { href: '/esperienza', label: 'Esperienza' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/dove-siamo', label: 'Dove siamo' },
  { href: '/prenota', label: 'Prenota' }
] as const;

export const heroPoints = [
  'Vista porto',
  'A pochi passi dal centro storico',
  'Camere luminose e curate',
  'Contatto diretto veloce'
];

export const valueCards = [
  {
    title: 'Posizione unica',
    text: 'Sul porto, nel cuore di Bisceglie. Qui mare, vicoli e passeggiate partono appena fuori dalla porta.'
  },
  {
    title: 'Atmosfera autentica',
    text: 'Un soggiorno intimo, luminoso e rilassato, pensato per chi cerca un’esperienza semplice ma curata.'
  },
  {
    title: 'Terrazza panoramica',
    text: 'Uno spazio da vivere tra luce, quiete e scorci che trasformano il soggiorno in ricordo.'
  },
  {
    title: 'Tutto vicino',
    text: 'Centro storico, lungomare, locali e spiaggia a pochi minuti: Bisceglie si vive a piedi.'
  }
];

export const rooms = [
  {
    slug: 'porto',
    name: 'Camera Porto',
    summary: 'Luminosa, morbida nei toni, perfetta per una fuga di coppia con vista sulla vita del porto.',
    image: '/images/room-porto.svg',
    highlights: ['Wi‑Fi', 'Aria condizionata', 'Bagno privato', 'TV'],
    details:
      'Una camera dal carattere essenziale e mediterraneo, con palette chiare, arredi puliti e una sensazione di quiete pensata per rallentare.'
  },
  {
    slug: 'terrazza',
    name: 'Camera Terrazza',
    summary: 'Più intima e raccolta, con accesso privilegiato alla dimensione outdoor della struttura.',
    image: '/images/room-terrazza.svg',
    highlights: ['Terrazzino', 'Wi‑Fi', 'Bagno privato', 'Set cortesia'],
    details:
      'Pensata per chi vuole vivere la luce e l’aria del porto, con un ritmo più lento e una percezione boutique.'
  },
  {
    slug: 'centro',
    name: 'Camera Centro',
    summary: 'Atmosfera morbida e funzionale, ideale per chi vuole stare vicino a tutto senza rinunciare al comfort.',
    image: '/images/room-centro.svg',
    highlights: ['Mini frigo', 'Aria condizionata', 'Wi‑Fi', 'Bagno privato'],
    details:
      'Una soluzione versatile, con dettagli essenziali e una presenza visiva pulita che dialoga con il tono contemporaneo del sito.'
  }
];

export const experiences = [
  {
    title: 'Colazione e lentezza',
    text: 'La giornata si apre con luce naturale, calma e il ritmo del porto. Il design del nuovo sito mette questa sensazione al centro dell’esperienza.',
    image: '/images/experience-breakfast.svg'
  },
  {
    title: 'Porto e tramonto',
    text: 'Il vero lusso è uscire e sentirsi già dentro il paesaggio. Il porto diventa l’elemento narrativo che rende memorabile il brand.',
    image: '/images/experience-sunset.svg'
  },
  {
    title: 'Centro storico e movida',
    text: 'Dai vicoli ai ristoranti, dai locali al lungomare: tutto è vicino e raggiungibile senza auto. Una leva forte anche lato conversione.',
    image: '/images/experience-town.svg'
  },
  {
    title: 'Terrazza e relax',
    text: 'Uno spazio da valorizzare come icona del soggiorno, con visual, copy e call to action che amplificano la desiderabilità.',
    image: '/images/experience-terrace.svg'
  }
];

export const galleryItems = [
  {
    title: 'Vista sul porto',
    category: 'Esterni',
    image: '/images/gallery-port.svg'
  },
  {
    title: 'Dettagli materici',
    category: 'Interni',
    image: '/images/gallery-detail.svg'
  },
  {
    title: 'Terrazza panoramica',
    category: 'Relax',
    image: '/images/gallery-terrace.svg'
  },
  {
    title: 'Camera luminosa',
    category: 'Camere',
    image: '/images/gallery-room.svg'
  },
  {
    title: 'Bisceglie al tramonto',
    category: 'Lifestyle',
    image: '/images/gallery-sunset.svg'
  },
  {
    title: 'Colazione slow',
    category: 'Esperienza',
    image: '/images/gallery-breakfast.svg'
  }
];

export const nearby = [
  { place: 'Porto', time: '1 min' },
  { place: 'Centro storico', time: '3 min' },
  { place: 'Lungomare', time: '4 min' },
  { place: 'Ristoranti e locali', time: '2–5 min' },
  { place: 'Spiaggia', time: 'pochi minuti' }
];

export const testimonials = [
  {
    quote:
      'Una posizione che cambia completamente il soggiorno: esci e sei già dentro Bisceglie.',
    author: 'Ospite weekend',
    source: 'Recensione placeholder'
  },
  {
    quote:
      'L’atmosfera è rilassata, la luce bellissima e la terrazza è il dettaglio che ricordi di più.',
    author: 'Coppia in vacanza',
    source: 'Recensione placeholder'
  },
  {
    quote:
      'Perfetto per un city break sul mare, con tutto vicino e un’estetica molto più curata del previsto.',
    author: 'Traveller',
    source: 'Recensione placeholder'
  }
];

export const faqs = [
  {
    question: 'Come si prenota?',
    answer:
      'Puoi usare il modulo di richiesta, chiamare direttamente o aprire la conversazione WhatsApp per verificare disponibilità e ricevere una proposta rapida.'
  },
  {
    question: 'La struttura è vicina al centro?',
    answer:
      'Sì. Il concept del sito valorizza proprio la possibilità di vivere Bisceglie a piedi, tra porto, centro storico, lungomare e locali.'
  },
  {
    question: 'Ci sono camere con spazio esterno?',
    answer:
      'Sì. Nella proposta di redesign lo spazio esterno e la terrazza diventano due degli asset narrativi più forti del brand.'
  }
];
