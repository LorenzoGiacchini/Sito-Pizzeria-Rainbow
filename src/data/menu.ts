export type MenuCategoryId =
  | 'pizze'
  | 'pizze-special'
  | 'piadizze'
  | 'fritti'
  | 'panini'
  | 'bevande';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  icon: string;
  subtitle?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  categoryLabel: string;
  description?: string;
  price: string;
  /**
   * 'frozen' = ** Prodotto surgelato
   * 'mayBeFrozen' = * In mancanza di fresco il prodotto potrebbe essere surgelato
   */
  frozenNote?: 'frozen' | 'mayBeFrozen';
  /**
   * Allergeni alimentari certificati ai sensi del Reg. UE 1169/2011.
   * NOTA DI CONFORMITÀ: Non vengono inseriti allergeni inventati o presunti.
   */
  allergens?: string[];
}

export const menuNotes = {
  frozenLegend: '** Prodotto surgelato',
  mayBeFrozenLegend: '* In mancanza di fresco il prodotto potrebbe essere surgelato',
  pizzaBaseIngredients:
    'Ingredienti base pizza: farina 00, acqua, sale, lievito di birra, olio di girasolo, olio extravergine di oliva.',
  pizzaBaseAllergens: 'Può contenere tracce di frutta a guscio, soia. Contiene glutine.',
} as const;

export const menuCategories: readonly MenuCategory[] = [
  {
    id: 'pizze',
    label: 'Le Pizze',
    icon: '🍕',
    subtitle: 'Le nostre pizze classiche e tradizionali cotte al forno.',
  },
  {
    id: 'pizze-special',
    label: 'Pizze Special',
    icon: '⭐',
    subtitle: 'Le ricette speciali della casa e i calzoni fritti o al forno.',
  },
  {
    id: 'piadizze',
    label: 'Le Piadizze',
    icon: '🥙',
    subtitle:
      "Le nostre piadine realizzate con l'impasto della pizza: una pizza fragrante chiusa a metà e farcita al momento.",
  },
  {
    id: 'fritti',
    label: 'I Fritti',
    icon: '🍟',
    subtitle: 'Sfizi croccanti e fritti caldi per iniziare o accompagnare la serata.',
  },
  {
    id: 'panini',
    label: 'Panini',
    icon: '🍔',
    subtitle: 'Hamburger, ciabatte e panini ricchi, tutti serviti con contorno di patate.',
  },
  {
    id: 'bevande',
    label: 'Bevande',
    icon: '🥤',
    subtitle: 'Bibite in lattina (33cl) e birre in bottiglia (66cl).',
  },
] as const;

export const menuItems: MenuItem[] = [
  // LE PIZZE (33)
  {
    id: 'margherita',
    name: 'Margherita',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Pomodoro, mozzarella.',
    price: '€ 7,00',
  },
  {
    id: 'regina',
    name: 'Regina',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Crema di tartufo, mozzarella, bresaola, scaglie di grana.',
    price: '€ 10,00',
  },
  {
    id: 'funghi',
    name: 'Funghi',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Funghi, pomodoro, mozzarella.',
    price: '€ 8,00',
  },
  {
    id: 'funghi-e-prosciutto',
    name: 'Funghi e Prosciutto',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Funghi, prosciutto, pomodoro, mozzarella.',
    price: '€ 9,00',
  },
  {
    id: 'funghi-porcini',
    name: 'Funghi Porcini',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Funghi porcini, mozzarella.',
    price: '€ 10,00',
  },
  {
    id: 'napoletana',
    name: 'Napoletana',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Pomodoro, mozzarella, alici, origano.',
    price: '€ 8,00',
  },
  {
    id: 'funghi-e-salmone',
    name: 'Funghi e Salmone',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Funghi, salmone, mozzarella.',
    price: '€ 9,00',
  },
  {
    id: 'quattro-stagioni',
    name: 'Quattro Stagioni',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: "Pomodoro, mozzarella, funghi, prosciutto cotto, uovo, sott'olio, gamberi.",
    price: '€ 9,00',
  },
  {
    id: 'capricciosa',
    name: 'Capricciosa',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: "Pomodoro, mozzarella, funghi, uovo sodo, verdure sott'olio, prosciutto cotto, salame.",
    price: '€ 9,00',
  },
  {
    id: 'boscaiola',
    name: 'Boscaiola',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Pomodoro, mozzarella, funghi, salsiccia.',
    price: '€ 9,00',
  },
  {
    id: 'tirolese',
    name: 'Tirolese',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Crema di tartufo, mozzarella, crema di formaggi, speck.',
    price: '€ 9,00',
  },
  {
    id: 'giudia',
    name: 'Giudia',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Crema di carciofo, crema di tonno, mozzarella.',
    price: '€ 9,00',
  },
  {
    id: 'marinara-con-alici',
    name: 'Marinara con Alici',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Pomodoro, aglio, olio, prezzemolo, alici.',
    price: '€ 6,00',
  },
  {
    id: 'prosciutto-crudo',
    name: 'Prosciutto Crudo',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Prosciutto crudo, pomodoro, mozzarella.',
    price: '€ 8,00',
  },
  {
    id: 'prosciutto-cotto',
    name: 'Prosciutto Cotto',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Prosciutto cotto, pomodoro, mozzarella.',
    price: '€ 8,00',
  },
  {
    id: 'carpaccio',
    name: 'Carpaccio',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Mozzarella, bresaola, funghi crudi, rughetta, scaglie di grana.',
    price: '€ 10,00',
  },
  {
    id: 'ortolana',
    name: 'Ortolana',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Mozzarella, verdure grigliate.',
    price: '€ 9,00',
  },
  {
    id: 'zucchine-e-provola',
    name: 'Zucchine e Provola',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Zucchine, provola, mozzarella.',
    price: '€ 9,00',
  },
  {
    id: 'melanzane',
    name: 'Melanzane',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Melanzane, pomodoro, mozzarella.',
    price: '€ 8,00',
  },
  {
    id: 'peperoni',
    name: 'Peperoni',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Peperoni, pomodoro, mozzarella.',
    price: '€ 8,00',
  },
  {
    id: 'fiori-di-zucca',
    name: 'Fiori di Zucca',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Fiori di zucca, mozzarella, alici.',
    price: '€ 9,00',
  },
  {
    id: 'piccante',
    name: 'Piccante',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Pomodoro, mozzarella, salame piccante, peperoncino.',
    price: '€ 9,00',
  },
  {
    id: 'nettuno',
    name: 'Nettuno',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Mozzarella, salmone, gamberi.',
    price: '€ 10,00',
  },
  {
    id: 'focaccia',
    name: 'Focaccia',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Focaccia bianca.',
    price: '€ 3,00',
  },
  {
    id: 'focaccia-primavera',
    name: 'Focaccia Primavera',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Pomodoro, maionese, lattuga, olive, tonno, pachino, fior di latte.',
    price: '€ 9,00',
  },
  {
    id: 'zingara',
    name: 'Zingara',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Pomodoro, mozzarella, tonno, olive, origano, capperi.',
    price: '€ 9,00',
  },
  {
    id: 'montanara',
    name: 'Montanara',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Mozzarella, stracchino, speck.',
    price: '€ 9,00',
  },
  {
    id: 'gamberi-e-rughetta',
    name: 'Gamberi e Rughetta',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Gamberi, rughetta, pomodoro, maionese.',
    price: '€ 9,00',
  },
  {
    id: 'cipolla',
    name: 'Cipolla',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Cipolla, mozzarella.',
    price: '€ 8,00',
  },
  {
    id: 'gorgonzola',
    name: 'Gorgonzola',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Gorgonzola, mozzarella.',
    price: '€ 8,00',
  },
  {
    id: 'quattro-formaggi',
    name: 'Quattro Formaggi',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Crema di formaggi, gorgonzola, mozzarella.',
    price: '€ 9,00',
  },
  {
    id: 'puzza-e-pizzica',
    name: 'Puzza e Pizzica',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Salame piccante, gorgonzola, mozzarella.',
    price: '€ 9,00',
  },
  {
    id: 'trevigiana',
    name: 'Trevigiana',
    category: 'pizze',
    categoryLabel: 'Le Pizze',
    description: 'Mozzarella, radicchio, provolone, speck.',
    price: '€ 9,00',
  },

  // PIZZE SPECIAL (4)
  {
    id: 'special-carbonara',
    name: 'Carbonara',
    category: 'pizze-special',
    categoryLabel: 'Pizze Special',
    description: 'Mozzarella, guanciale, uovo, pecorino, parmigiano.',
    price: '€ 10,00',
  },
  {
    id: 'special-amatriciana',
    name: 'Amatriciana',
    category: 'pizze-special',
    categoryLabel: 'Pizze Special',
    description: 'Mozzarella, pomodoro, pecorino, guanciale.',
    price: '€ 10,00',
  },
  {
    id: 'calzoni-fritti-al-forno',
    name: 'Calzoni fritti/al forno',
    category: 'pizze-special',
    categoryLabel: 'Pizze Special',
    description: 'Prosciutto cotto, mozzarella, mortadella.',
    price: '€ 8,00',
  },
  {
    id: 'bufala-e-basilico',
    name: 'Bufala e Basilico',
    category: 'pizze-special',
    categoryLabel: 'Pizze Special',
    description: 'Mozzarella di bufala, pomodoro, olio evo, basilico.',
    price: '€ 9,00',
  },

  // LE PIADIZZE (8)
  {
    id: 'piadizza-italia',
    name: 'Italia',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Mozzarella, stracchino, lattuga o rucola, prosciutto crudo.',
    price: '€ 9,00',
  },
  {
    id: 'piadizza-affumicata',
    name: 'Affumicata',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Mozzarella, provola affumicata, speck, rucola.',
    price: '€ 9,00',
  },
  {
    id: 'piadizza-rozza',
    name: 'Rozza',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Mozzarella, salsicce grigliate, cicoria o broccoletti.',
    price: '€ 9,00',
  },
  {
    id: 'piadizza-hot-dog',
    name: 'Hot Dog',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Mozzarella, würstel grigliato, salse.',
    price: '€ 8,00',
  },
  {
    id: 'piadizza-hot-dog-contorno',
    name: 'Hot Dog con patate o insalata',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Mozzarella, würstel grigliato, salse, patate o insalata.',
    price: '€ 9,00',
  },
  {
    id: 'piadizza-hot-pig',
    name: 'Hot Pig',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Mozzarella, insalata, salsicce grigliate, salame piccante, salsa piccante.',
    price: '€ 10,00',
  },
  {
    id: 'piadizza-polletto',
    name: 'Polletto',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Pollo grigliato, insalata, pomodori, mozzarella, salse.',
    price: '€ 9,00',
  },
  {
    id: 'piadizza-runch',
    name: 'Runch',
    category: 'piadizze',
    categoryLabel: 'Le Piadizze',
    description: 'Hamburger grigliato, pancetta grigliata, formaggio, salsa barbecue, insalata.',
    price: '€ 11,00',
  },

  // I FRITTI (9)
  {
    id: 'nuggets-pollo',
    name: 'Nuggets pollo (4 pz)',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 4,00',
  },
  {
    id: 'nachos-al-cheddar',
    name: 'Nachos al cheddar (4 pz)',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 5,00',
  },
  {
    id: 'jalapeno-al-formaggio',
    name: 'Jalapeno al formaggio (4 pz)',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 5,00',
  },
  {
    id: 'patatine-fritte',
    name: 'Patatine Fritte **',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 4,00',
    frozenNote: 'frozen',
  },
  {
    id: 'olive-ascolane',
    name: 'Olive Ascolane **',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 4,00',
    frozenNote: 'frozen',
  },
  {
    id: 'suppli',
    name: 'Supplì (2 pz)',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 3,00',
  },
  {
    id: 'crocchette',
    name: 'Crocchette **',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 4,00',
    frozenNote: 'frozen',
  },
  {
    id: 'fiori-di-zucca-fritti',
    name: 'Fiori di Zucca ** (1 pz)',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 2,00',
    frozenNote: 'frozen',
  },
  {
    id: 'mozzarelle-fritte',
    name: 'Mozzarelle **',
    category: 'fritti',
    categoryLabel: 'I Fritti',
    price: '€ 4,00',
    frozenNote: 'frozen',
  },

  // PANINI (11)
  {
    id: 'panino-new-york',
    name: 'New York',
    category: 'panini',
    categoryLabel: 'Panini',
    description:
      '*Hamburger (200gr.), anelli cipolla fritta, salsa cheddar, pancetta, insalata, pomodoro, formaggio cheddar, uovo. + Patate',
    price: '€ 14,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'panino-classico-200',
    name: 'Classico (200gr.)',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Hamburger (200gr.), insalata, pomodoro, formaggio. + Patate',
    price: '€ 11,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'panino-classico-250',
    name: 'Classico (250gr.)',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Hamburger (250gr.), insalata, pomodoro, formaggio. + Patate',
    price: '€ 13,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'ciabatta-bbq',
    name: 'Ciabatta BBQ',
    category: 'panini',
    categoryLabel: 'Panini',
    description: 'Salsiccia, peperoni, cipolla stufata, formaggio, salsa BBQ. + Patate',
    price: '€ 10,00',
  },
  {
    id: 'ciabatta-rustica',
    name: 'Ciabatta Rustica',
    category: 'panini',
    categoryLabel: 'Panini',
    description: 'Salsiccia, cicoria o broccoletti, pancetta, maionese. + Patate',
    price: '€ 9,00',
  },
  {
    id: 'panino-toscano-200',
    name: 'Toscano (200gr.)',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Chianina (200gr.), guanciale toscano, insalata, pecorino toscano, maionese. + Patate',
    price: '€ 13,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'panino-toscano-250',
    name: 'Toscano (250gr.)',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Chianina (250gr.), guanciale toscano, insalata, pecorino toscano, maionese. + Patate',
    price: '€ 15,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'chicken-burger',
    name: 'Chicken Burger',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Hamburger di pollo (200gr.), insalata, pomodoro, formaggio, maionese. + Patate',
    price: '€ 10,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'panino-texas',
    name: 'Texas',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Hamburger bufalo (230gr.), pancetta, insalata, pomodoro, formaggio, cipolla, salsa BBQ. + Patate',
    price: '€ 13,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'panino-alpino-200',
    name: 'Alpino (200gr.)',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Scottona (200gr.), formaggio brie, speck croccante, insalata, pomodoro, salsa BBQ. + Patate',
    price: '€ 13,00',
    frozenNote: 'mayBeFrozen',
  },
  {
    id: 'panino-alpino-250',
    name: 'Alpino (250gr.)',
    category: 'panini',
    categoryLabel: 'Panini',
    description: '*Scottona (250gr.), formaggio brie, speck croccante, insalata, pomodoro, salsa BBQ. + Patate',
    price: '€ 14,00',
    frozenNote: 'mayBeFrozen',
  },

  // BEVANDE (6)
  {
    id: 'coca-cola-33',
    name: 'Coca-Cola (33cl)',
    category: 'bevande',
    categoryLabel: 'Bevande',
    price: '€ 3,00',
  },
  {
    id: 'fanta-33',
    name: 'Fanta (33cl)',
    category: 'bevande',
    categoryLabel: 'Bevande',
    price: '€ 3,00',
  },
  {
    id: 'sprite-33',
    name: 'Sprite (33cl)',
    category: 'bevande',
    categoryLabel: 'Bevande',
    price: '€ 3,00',
  },
  {
    id: 'heineken-66',
    name: 'Heineken (66cl)',
    category: 'bevande',
    categoryLabel: 'Bevande',
    price: '€ 5,00',
  },
  {
    id: 'ichnusa-66',
    name: 'Ichnusa (66cl)',
    category: 'bevande',
    categoryLabel: 'Bevande',
    price: '€ 5,00',
  },
  {
    id: 'peroni-66',
    name: 'Peroni (66cl)',
    category: 'bevande',
    categoryLabel: 'Bevande',
    price: '€ 5,00',
  },
];
