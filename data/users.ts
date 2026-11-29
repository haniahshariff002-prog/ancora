export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  email: string;
  role: 'member' | 'admin';
  credits: number;
  location: string;
  avatar: string;
  bio: string;
  rating: number;
  swapsCompleted: number;
  joinedDate: string;
  memberSince?: string;
  isVerified?: boolean;
  status?: 'active' | 'suspended';
}

export interface UserReview {
  id: string;
  reviewerName: string;
  reviewerAvatar: string;
  rating: number;
  date: string;
  comment: string;
  itemSwapped: string;
}

export const SEEDED_USERS: UserProfile[] = [
  // Primary Showcase UX Profile 1: Chiara Moretti (12 pieces)
  {
    id: 'user-chiara',
    name: 'Chiara Moretti',
    handle: '@chiara_brera',
    email: 'chiara.moretti@studenti.unimi.it',
    role: 'member',
    credits: 140,
    location: 'Brera, Milan',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    bio: 'Fashion communication student at NABA. Archival Italian tailoring, 90s Prada minimalism, and structured virgin wool blazers.',
    rating: 4.95,
    swapsCompleted: 24,
    joinedDate: 'October 2025',
    isVerified: true,
    status: 'active'
  },
  // Primary Showcase UX Profile 2: Matteo Rossi (12 pieces)
  {
    id: 'user-matteo',
    name: 'Matteo Rossi',
    handle: '@matteo_navigli',
    email: 'matteo.rossi@polimi.it',
    role: 'member',
    credits: 85,
    location: 'Navigli, Milan',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    bio: 'Product designer & researcher at Politecnico. Heavy cotton chore coats, selvedge denim, and architectural outerwear.',
    rating: 5.0,
    swapsCompleted: 18,
    joinedDate: 'December 2025',
    isVerified: true,
    status: 'active'
  },
  // Profile 3: Sofia Vismara
  {
    id: 'user-sofia',
    name: 'Sofia Vismara',
    handle: '@sofia_isola',
    email: 'sofia.vismara@studio.it',
    role: 'member',
    credits: 110,
    location: 'Isola, Milan',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    bio: 'Editorial wardrobe stylist. Mulberry silk slips, Bottega leather accessories, and tonal summer linen.',
    rating: 4.88,
    swapsCompleted: 21,
    joinedDate: 'November 2025',
    isVerified: true,
    status: 'active'
  },
  // Profile 4: Alessandro Conti
  {
    id: 'user-alessandro',
    name: 'Alessandro Conti',
    handle: '@alessandro_nuova',
    email: 'a.conti@architects.it',
    role: 'member',
    credits: 95,
    location: 'Porta Nuova, Milan',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    bio: 'Architectural director. Clean lines, Lemaire overcoats, cashmere crewnecks, and muted Scandinavian palettes.',
    rating: 4.92,
    swapsCompleted: 15,
    joinedDate: 'January 2026',
    isVerified: true,
    status: 'active'
  },
  // Profile 5: Elena Lucchese
  {
    id: 'user-elena',
    name: 'Elena Lucchese',
    handle: '@elena_romana',
    email: 'elena.lucchese@curators.art',
    role: 'member',
    credits: 120,
    location: 'Porta Romana, Milan',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    bio: 'Contemporary art gallery curator. Marni patterns, brushed mohair sweaters, Mary Jane flats, and pleated silhouettes.',
    rating: 4.97,
    swapsCompleted: 29,
    joinedDate: 'September 2025',
    isVerified: true,
    status: 'active'
  },
  // Profile 6: Marco Fontana
  {
    id: 'user-marco',
    name: 'Marco Fontana',
    handle: '@marco_tortona',
    email: 'm.fontana@designweek.it',
    role: 'member',
    credits: 70,
    location: 'Tortona, Milan',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80',
    bio: 'Milan Design Week coordinator. Technical utility jackets, Stone Island vintage, and Italian leather boots.',
    rating: 4.85,
    swapsCompleted: 14,
    joinedDate: 'November 2025',
    isVerified: true,
    status: 'active'
  },
  // Profile 7: Giulia Sartori
  {
    id: 'user-giulia',
    name: 'Giulia Sartori',
    handle: '@giulia_citylife',
    email: 'giulia.sartori@condenast.it',
    role: 'member',
    credits: 130,
    location: 'CityLife, Milan',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    bio: 'Fashion publicist & consultant. Jacquemus linen suits, vintage trench coats, and archival sunglasses.',
    rating: 5.0,
    swapsCompleted: 27,
    joinedDate: 'October 2025',
    isVerified: true,
    status: 'active'
  },
  // Profile 8: Luca Bellini
  {
    id: 'user-luca',
    name: 'Luca Bellini',
    handle: '@luca_ticinese',
    email: 'luca.bellini@vintagearchive.it',
    role: 'member',
    credits: 60,
    location: 'Ticinese, Milan',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80',
    bio: 'Independent magazine publisher & vintage hunter. 70s leather jackets, faded band tees, and western buckle belts.',
    rating: 4.89,
    swapsCompleted: 11,
    joinedDate: 'January 2026',
    isVerified: true,
    status: 'active'
  },
  // Profile 9: Valentina De Luca
  {
    id: 'user-valentina',
    name: 'Valentina De Luca',
    handle: '@valentina_spiga',
    email: 'valentina@orafa.it',
    role: 'member',
    credits: 165,
    location: 'Quadrilatero, Milan',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    bio: 'Artisanal jeweler. Fendi baguettes, silk foulards, Cartier scarves, and bespoke cashmere cardigans.',
    rating: 4.98,
    swapsCompleted: 33,
    joinedDate: 'August 2025',
    isVerified: true,
    status: 'active'
  },
  // Profile 10: Federico Piras
  {
    id: 'user-federico',
    name: 'Federico Piras',
    handle: '@federico_nolo',
    email: 'federico.piras@soundstudio.it',
    role: 'member',
    credits: 75,
    location: 'NoLo, Milan',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80',
    bio: 'Sound designer & upcycler. Yohji Yamamoto draping, deconstructed trench coats, and gender-neutral shirting.',
    rating: 4.91,
    swapsCompleted: 16,
    joinedDate: 'December 2025',
    isVerified: true,
    status: 'active'
  },
  // Platform Operations Admin
  {
    id: 'user-admin',
    name: 'Ancora Admin Studio',
    handle: '@ancora_hq',
    email: 'admin@ancora.fashion',
    role: 'admin',
    credits: 9999,
    location: 'Via Montenapoleone, Milan',
    avatar: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&auto=format&fit=crop&q=80',
    bio: 'Curator & operations studio lead at Ancora Exchange. Overseeing inventory, escrow releases, and community safety.',
    rating: 5.0,
    swapsCompleted: 280,
    joinedDate: 'August 2025',
    isVerified: true,
    status: 'active'
  }
];

export const SEEDED_REVIEWS: Record<string, UserReview[]> = {
  'user-chiara': [
    {
      id: 'rev-1',
      reviewerName: 'Matteo Rossi',
      reviewerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '2 days ago',
      comment: 'The oversized Max Mara blazer arrived freshly dry-cleaned and packaged like a luxury order. Beautiful exchange!',
      itemSwapped: 'The Oversized Wool Blazer'
    },
    {
      id: 'rev-2',
      reviewerName: 'Sofia Vismara',
      reviewerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '1 week ago',
      comment: 'Quick and graceful meetup near Pinacoteca di Brera. The piece was in mint condition.',
      itemSwapped: 'Pleated Palazzo Trousers'
    },
    {
      id: 'rev-3',
      reviewerName: 'Elena Lucchese',
      reviewerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '3 weeks ago',
      comment: 'Chiara is the quintessential Milanese swapper. Impeccable communication and garment care.',
      itemSwapped: 'Cashmere Mockneck Knit'
    }
  ],
  'user-matteo': [
    {
      id: 'rev-4',
      reviewerName: 'Chiara Moretti',
      reviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '4 days ago',
      comment: 'Structured chore jacket fit true to measurements. A genuine pleasure swapping with Matteo in Navigli!',
      itemSwapped: 'Structured Canvas Chore Jacket'
    },
    {
      id: 'rev-5',
      reviewerName: 'Alessandro Conti',
      reviewerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Selvedge denim was in pristine condition. Matteo even included denim care tips.',
      itemSwapped: 'Japanese Selvedge Denim'
    }
  ],
  'user-sofia': [
    {
      id: 'rev-6',
      reviewerName: 'Giulia Sartori',
      reviewerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '5 days ago',
      comment: 'Mulberry silk dress was breathtaking. Wrapped in delicate recycled tissue paper with a lovely note.',
      itemSwapped: 'Silk Bias Slip Dress'
    }
  ],
  'user-alessandro': [
    {
      id: 'rev-7',
      reviewerName: 'Marco Fontana',
      reviewerAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
      rating: 5,
      date: '1 week ago',
      comment: 'Pristine Lemaire tailored coat. Alessandro dropped it off at our Tortona design studio within hours.',
      itemSwapped: 'Minimalist Virgin Wool Coat'
    }
  ]
};
