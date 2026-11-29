'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { FashionItem, SEEDED_ITEMS } from '../data/items';
import { UserProfile, UserReview, SEEDED_USERS, SEEDED_REVIEWS } from '../data/users';

export type P2POrderStatus = 'Requested' | 'Approved' | 'Dispatched' | 'Shipped' | 'Delivered' | 'Loved';

export interface SwapOrder {
  id: string;
  items: FashionItem[];
  totalCredits: number;
  date: string;
  status: P2POrderStatus;
  userId: string;
  userName: string;
  userEmail: string;
  deliveryAddress: string;
  trackingNumber?: string;
  lenderId?: string;
  lenderName?: string;
}

export interface CreditTransaction {
  id: string;
  userId: string;
  date: string;
  description: string;
  amount: number;
  type: 'earned' | 'spent';
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  timestamp: string;
  text: string;
}

export interface SwapConversation {
  id: string;
  swapId?: string;
  itemId?: string;
  itemName: string;
  itemImage: string;
  itemCredits: number;
  itemOriginalPrice?: number;
  itemResalePrice?: number;
  itemSellerPrice?: number;
  itemSize?: string;
  itemCondition?: string;
  itemBrand?: string;
  lenderId: string;
  lenderName: string;
  lenderAvatar: string;
  lenderLocation: string;
  claimerId: string;
  claimerName: string;
  claimerAvatar?: string;
  status: 'Active' | 'Unread' | 'Coordinating Meetup' | 'Courier Scheduled' | 'Handoff Completed' | 'Declined';
  orderStatus: P2POrderStatus;
  isUnread?: boolean;
  isShortlisted?: boolean;
  isArchived?: boolean;
  lastUpdated?: string;
  messages: ChatMessage[];
}

export interface ModerationReport {
  id: string;
  reporterId: string;
  reporterName: string;
  targetType: 'item' | 'user' | 'order';
  targetId: string;
  targetName: string;
  reason: 'condition_mismatch' | 'non_delivery' | 'counterfeit_suspected' | 'unresponsive_member' | 'pricing_dispute' | 'other';
  details: string;
  date: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  resolution?: string;
}

export interface LiveEvent {
  id: string;
  type: 'swap_request' | 'status_advance' | 'new_listing' | 'escrow_release' | 'user_joined' | 'flag_raised';
  title: string;
  description: string;
  timestamp: string;
  actorName: string;
  neighborhood: string;
  badge?: string;
}

interface AppContextType {
  currentUser: UserProfile | null;
  users: UserProfile[];
  items: FashionItem[];
  bag: FashionItem[];
  swaps: SwapOrder[];
  creditHistory: CreditTransaction[];
  reviews: Record<string, UserReview[]>;
  conversations: SwapConversation[];
  activeConversation: SwapConversation | null;
  savedItemIds: string[];
  activeCat: string;
  searchQuery: string;
  selectedItem: FashionItem | null;
  isBagOpen: boolean;
  isProfileOpen: boolean;
  isListItemOpen: boolean;
  isAdminOpen: boolean;
  isChatOpen: boolean;
  isAuthModalOpen: boolean;
  reports: ModerationReport[];
  liveEvents: LiveEvent[];
  setActiveCat: (cat: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedItem: (item: FashionItem | null) => void;
  setIsBagOpen: (open: boolean) => void;
  setIsProfileOpen: (open: boolean) => void;
  setIsListItemOpen: (open: boolean) => void;
  setIsAdminOpen: (open: boolean) => void;
  setIsChatOpen: (open: boolean) => void;
  setIsAuthModalOpen: (open: boolean) => void;
  setActiveConversation: (conv: SwapConversation | null) => void;
  toggleSaveItem: (itemId: string) => void;
  isItemSaved: (itemId: string) => boolean;
  toggleShortlistConversation: (convId: string) => void;
  toggleArchiveConversation: (convId: string) => void;
  markConversationRead: (convId: string) => void;
  advanceP2PStatus: (convId: string, nextStatus: P2POrderStatus, note?: string) => void;
  openChatForSwap: (item: FashionItem, swapId?: string) => void;
  sendChatMessage: (conversationId: string, text: string) => void;
  addToBag: (item: FashionItem) => { success: boolean; message: string };
  removeFromBag: (itemId: string) => void;
  clearBag: () => void;
  checkoutSwap: (address: string) => { success: boolean; message: string; swapOrder?: SwapOrder };
  addNewItem: (item: Omit<FashionItem, 'id' | 'lenderId' | 'lenderName' | 'lenderAvatar' | 'lenderLocation' | 'lenderRating' | 'status'>) => void;
  switchUser: (userId: string) => void;
  login: (userId: string) => void;
  logout: () => void;
  signUp: (data: { name: string; email: string; location: string; bio?: string; initialItem?: { name: string; category: FashionItem['category']; brand: string; size: string; condition?: string; credits: number; img?: string; originalPrice?: number; resaleValue?: number }; initialItems?: Array<{ name: string; category: FashionItem['category']; brand: string; size: string; condition?: string; credits: number; img?: string; originalPrice?: number; resaleValue?: number }> }) => UserProfile;
  flagTarget: (report: Omit<ModerationReport, 'id' | 'date' | 'status'>) => void;
  adminResolveReport: (reportId: string, status: ModerationReport['status'], resolution: string) => void;
  pushLiveEvent: (event: Omit<LiveEvent, 'id' | 'timestamp'>) => void;
  adminAdjustCredits: (userId: string, amount: number, reason: string) => void;
  adminUpdateItemStatus: (itemId: string, status: 'available' | 'reserved' | 'swapped') => void;
  adminDeleteItem: (itemId: string) => void;
  adminUpdateSwapStatus: (swapId: string, status: SwapOrder['status']) => void;
  adminToggleUserRole: (userId: string) => void;
  adminToggleUserStatus: (userId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<UserProfile[]>(SEEDED_USERS);
  // Default to null (Guest / First-Time Visitor mode) so user is NOT locked into Chiara
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [items, setItems] = useState<FashionItem[]>(SEEDED_ITEMS);
  const [bag, setBag] = useState<FashionItem[]>([]);
  const [swaps, setSwaps] = useState<SwapOrder[]>([
    {
      id: 'swap-901',
      items: [SEEDED_ITEMS[0]],
      totalCredits: 45,
      date: 'Yesterday, 18:30',
      status: 'Dispatched',
      userId: 'user-chiara',
      userName: 'Chiara Moretti',
      userEmail: 'chiara.moretti@studenti.unimi.it',
      deliveryAddress: 'Via Fiori Chiari 12, Brera, Milan',
      trackingNumber: 'INPOST-IT-98231'
    },
    {
      id: 'swap-902',
      items: [SEEDED_ITEMS[2]],
      totalCredits: 38,
      date: '2 days ago',
      status: 'Approved',
      userId: 'user-matteo',
      userName: 'Matteo Rossi',
      userEmail: 'matteo.rossi@polimi.it',
      deliveryAddress: 'Locker #412, Garibaldi FS, Milan',
      trackingNumber: 'INPOST-IT-44912'
    }
  ]);

  const [creditHistory, setCreditHistory] = useState<CreditTransaction[]>([
    {
      id: 'tx-1',
      userId: 'user-chiara',
      date: '2026-03-20',
      description: 'Lender Reward: Silk Bias Slip Dress claimed',
      amount: 42,
      type: 'earned'
    },
    {
      id: 'tx-2',
      userId: 'user-chiara',
      date: '2026-03-22',
      description: 'Lender Reward: Pleated Palazzo Trousers claimed',
      amount: 38,
      type: 'earned'
    },
    {
      id: 'tx-3',
      userId: 'user-chiara',
      date: '2026-03-24',
      description: 'Welcome Style Grant',
      amount: 60,
      type: 'earned'
    },
    {
      id: 'tx-4',
      userId: 'user-matteo',
      date: '2026-03-21',
      description: 'Welcome Style Grant',
      amount: 60,
      type: 'earned'
    }
  ]);

  const [reviews] = useState<Record<string, UserReview[]>>(SEEDED_REVIEWS);

  // Moderation Flags & Reports
  const [reports, setReports] = useState<ModerationReport[]>([
    {
      id: 'rep-1',
      reporterId: 'user-matteo',
      reporterName: 'Matteo Rossi',
      targetType: 'item',
      targetId: 'w-4',
      targetName: 'Chunky Cashmere Mockneck',
      reason: 'condition_mismatch',
      details: 'Slight fraying along collar hem not mentioned in description. Lender agreed to 5 CR adjustment.',
      date: 'Today, 11:20',
      status: 'investigating'
    },
    {
      id: 'rep-2',
      reporterId: 'user-sofia',
      reporterName: 'Sofia Vismara',
      targetType: 'user',
      targetId: 'user-luca',
      targetName: 'Luca Bellini',
      reason: 'unresponsive_member',
      details: 'No response for 48h regarding Brera locker handoff.',
      date: 'Yesterday, 16:45',
      status: 'resolved',
      resolution: 'Member contacted via SMS, pickup completed successfully.'
    }
  ]);

  // Live Activity Events Stream
  const [liveEvents, setLiveEvents] = useState<LiveEvent[]>([
    {
      id: 'ev-1',
      type: 'swap_request',
      title: 'Swap Proposed',
      description: 'Chiara Moretti requested Max Mara Wool Blazer from Matteo Rossi.',
      timestamp: '4m ago',
      actorName: 'Chiara Moretti',
      neighborhood: 'Brera',
      badge: 'Requested'
    },
    {
      id: 'ev-2',
      type: 'status_advance',
      title: 'Dispatched to Locker',
      description: 'InPost Locker #412 locker loaded for Sofia Vismara.',
      timestamp: '18m ago',
      actorName: 'Sofia Vismara',
      neighborhood: 'Isola',
      badge: 'Dispatched'
    },
    {
      id: 'ev-3',
      type: 'escrow_release',
      title: 'Swap Loved & Escrow Released',
      description: '45 CR released to Alessandro Conti after try-on confirmation.',
      timestamp: '32m ago',
      actorName: 'Alessandro Conti',
      neighborhood: 'Porta Nuova',
      badge: 'Loved ♡'
    },
    {
      id: 'ev-4',
      type: 'new_listing',
      title: 'New Archival Piece Added',
      description: 'Elena Lucchese listed Marni Mohair Cardigan (48 CR appraisal).',
      timestamp: '1h ago',
      actorName: 'Elena Lucchese',
      neighborhood: 'Porta Romana',
      badge: 'New Listing'
    }
  ]);

  // Seeded Conversations
  const [conversations, setConversations] = useState<SwapConversation[]>([
    {
      id: 'conv-swap-901',
      swapId: 'swap-901',
      itemId: 'w-1',
      itemName: 'The Oversized Wool Blazer',
      itemImage: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&auto=format&fit=crop&q=80',
      itemCredits: 45,
      itemOriginalPrice: 150,
      itemResalePrice: 70,
      itemSellerPrice: 55,
      itemSize: 'M',
      itemCondition: 'Like new',
      itemBrand: 'Max Mara Studio',
      lenderId: 'user-matteo',
      lenderName: 'Matteo Rossi',
      lenderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
      lenderLocation: 'Via Brera 12, Milan',
      claimerId: 'user-chiara',
      claimerName: 'Chiara Moretti',
      claimerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      status: 'Coordinating Meetup',
      orderStatus: 'Approved',
      isUnread: true,
      isShortlisted: true,
      isArchived: false,
      lastUpdated: 'Today, 18:40',
      messages: [
        {
          id: 'm-1',
          senderId: 'user-chiara',
          senderName: 'Chiara Moretti',
          senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
          timestamp: 'Yesterday, 18:32',
          text: 'Ciao Matteo! I just claimed the oversized blazer using my swap credits. Are you free for an in-person handoff near Piazza del Carmine in Brera?'
        },
        {
          id: 'm-2',
          senderId: 'user-matteo',
          senderName: 'Matteo Rossi',
          senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
          timestamp: 'Today, 18:40',
          text: 'Ciao Chiara! Yes, absolutely. I work near Brera until 17:30 tomorrow. We can meet outside the cafe or I can drop it in the InPost locker if you are in a rush!'
        }
      ]
    },
    {
      id: 'conv-swap-902',
      swapId: 'swap-902',
      itemId: 'w-3',
      itemName: 'Pleated Palazzo Trousers',
      itemImage: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&auto=format&fit=crop&q=80',
      itemCredits: 38,
      itemOriginalPrice: 120,
      itemResalePrice: 60,
      itemSellerPrice: 45,
      itemSize: 'IT 40',
      itemCondition: 'Like new',
      itemBrand: 'COS Archive',
      lenderId: 'user-sofia',
      lenderName: 'Sofia Vismara',
      lenderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
      lenderLocation: 'Via Isola Garibaldi 4, Milan',
      claimerId: 'user-chiara',
      claimerName: 'Chiara Moretti',
      claimerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      status: 'Courier Scheduled',
      orderStatus: 'Dispatched',
      isUnread: true,
      isShortlisted: false,
      isArchived: false,
      lastUpdated: 'Yesterday, 14:15',
      messages: [
        {
          id: 'm-3',
          senderId: 'user-chiara',
          senderName: 'Chiara Moretti',
          senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
          timestamp: '2 days ago',
          text: 'Ciao Sofia! Sent 38 credits for the palazzo trousers. Would an InPost locker work?'
        },
        {
          id: 'm-4',
          senderId: 'user-sofia',
          senderName: 'Sofia Vismara',
          senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
          timestamp: 'Yesterday, 14:15',
          text: 'The locker PIN for InPost #412 at Garibaldi has been generated! You can pick it up anytime within 48 hours.'
        }
      ]
    },
    {
      id: 'conv-swap-903',
      swapId: 'swap-903',
      itemId: 'w-2',
      itemName: 'Silk Bias Slip Dress',
      itemImage: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&auto=format&fit=crop&q=80',
      itemCredits: 42,
      itemOriginalPrice: 130,
      itemResalePrice: 65,
      itemSellerPrice: 50,
      itemSize: 'S',
      itemCondition: 'Mint condition',
      itemBrand: 'Sandro Paris',
      lenderId: 'user-alessandro',
      lenderName: 'Alessandro Conti',
      lenderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
      lenderLocation: 'Porta Nuova, Milan',
      claimerId: 'user-matteo',
      claimerName: 'Matteo Rossi',
      claimerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
      status: 'Active',
      orderStatus: 'Requested',
      isUnread: true,
      isShortlisted: false,
      isArchived: false,
      lastUpdated: 'Today, 10:15',
      messages: [
        {
          id: 'm-5',
          senderId: 'user-matteo',
          senderName: 'Matteo Rossi',
          senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
          timestamp: 'Today, 10:15',
          text: 'Ciao Alessandro! Proposing a swap for the silk slip dress for my partner. Let me know if you are open to meet near Gae Aulenti.'
        }
      ]
    }
  ]);

  const [activeConversation, setActiveConversation] = useState<SwapConversation | null>(null);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [savedItemIds, setSavedItemIds] = useState<string[]>(['w-2', 'm-1', 'a-1']);

  const [activeCat, setActiveCat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<FashionItem | null>(null);
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isListItemOpen, setIsListItemOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Load state from localStorage on browser mount
  useEffect(() => {
    try {
      const savedItems = localStorage.getItem('ancora_items');
      if (savedItems) setItems(JSON.parse(savedItems));

      const savedUsers = localStorage.getItem('ancora_users');
      if (savedUsers) {
        const parsedUsers = JSON.parse(savedUsers);
        setUsers(parsedUsers);
      }

      const activeUserId = localStorage.getItem('ancora_active_user');
      if (activeUserId) {
        const found = (savedUsers ? JSON.parse(savedUsers) : SEEDED_USERS).find(
          (u: UserProfile) => u.id === activeUserId
        );
        if (found) setCurrentUser(found);
      }

      const savedBag = localStorage.getItem('ancora_bag');
      if (savedBag) setBag(JSON.parse(savedBag));

      const savedSwaps = localStorage.getItem('ancora_swaps');
      if (savedSwaps) setSwaps(JSON.parse(savedSwaps));

      const savedHistory = localStorage.getItem('ancora_history');
      if (savedHistory) setCreditHistory(JSON.parse(savedHistory));

      const savedConvs = localStorage.getItem('ancora_conversations');
      if (savedConvs) setConversations(JSON.parse(savedConvs));

      const savedLikes = localStorage.getItem('ancora_saved');
      if (savedLikes) setSavedItemIds(JSON.parse(savedLikes));

      const savedReports = localStorage.getItem('ancora_reports');
      if (savedReports) setReports(JSON.parse(savedReports));

      const savedEvents = localStorage.getItem('ancora_events');
      if (savedEvents) setLiveEvents(JSON.parse(savedEvents));
    } catch (e) {
      console.warn('LocalStorage unavailable or empty');
    }
  }, []);

  const persistState = (
    newItems = items,
    newUsers = users,
    newBag = bag,
    newSwaps = swaps,
    newHistory = creditHistory,
    newConvs = conversations,
    newSaved = savedItemIds,
    newReports = reports,
    newEvents = liveEvents
  ) => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem('ancora_items', JSON.stringify(newItems));
      localStorage.setItem('ancora_users', JSON.stringify(newUsers));
      localStorage.setItem('ancora_bag', JSON.stringify(newBag));
      localStorage.setItem('ancora_swaps', JSON.stringify(newSwaps));
      localStorage.setItem('ancora_history', JSON.stringify(newHistory));
      localStorage.setItem('ancora_conversations', JSON.stringify(newConvs));
      localStorage.setItem('ancora_saved', JSON.stringify(newSaved));
      localStorage.setItem('ancora_reports', JSON.stringify(newReports));
      localStorage.setItem('ancora_events', JSON.stringify(newEvents));
    } catch (e) {
      // Ignore
    }
  };

  const login = (userId: string) => {
    const target = users.find((u) => u.id === userId);
    if (target) {
      setCurrentUser(target);
      if (typeof window !== 'undefined') {
        localStorage.setItem('ancora_active_user', target.id);
      }
    }
  };

  const logout = () => {
    setCurrentUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('ancora_active_user');
    }
  };

  const switchUser = (userId: string) => {
    login(userId);
  };

  const signUp = ({
    name,
    email,
    location,
    bio,
    initialItem,
    initialItems
  }: {
    name: string;
    email: string;
    location: string;
    bio?: string;
    initialItem?: {
      name: string;
      category: FashionItem['category'];
      brand: string;
      size: string;
      condition?: string;
      credits: number;
      img?: string;
      originalPrice?: number;
      resaleValue?: number;
    };
    initialItems?: Array<{
      name: string;
      category: FashionItem['category'];
      brand: string;
      size: string;
      condition?: string;
      credits: number;
      img?: string;
      originalPrice?: number;
      resaleValue?: number;
    }>;
  }): UserProfile => {
    const handle = `@${name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
    const allNewItems = [
      ...(initialItem ? [initialItem] : []),
      ...(initialItems || [])
    ];
    const listingBonus = allNewItems.reduce((sum, i) => sum + i.credits, 0);
    const welcomeCredits = 20; // Free 20 credits for new members
    const initialCredits = welcomeCredits + listingBonus;
    const newUserId = `user-${Date.now()}`;

    const newUser: UserProfile = {
      id: newUserId,
      name,
      handle,
      email,
      role: 'member',
      credits: initialCredits,
      location: location || 'Brera, Milan',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
      bio: bio?.trim() || `New Milanese swapper based in ${location || 'Milan'}. Circular wardrobe enthusiast.`,
      rating: 5.0,
      swapsCompleted: 0,
      joinedDate: 'Just now',
      isVerified: true,
      status: 'active'
    };

    let updatedItems = items;
    if (allNewItems.length > 0) {
      const createdFashionItems: FashionItem[] = allNewItems.map((it, idx) => ({
        id: `item-${Date.now()}-${idx}`,
        name: it.name,
        category: it.category,
        subCategory: 'Curated Piece',
        description: `Offered for circular exchange by ${name}.`,
        credits: it.credits,
        size: it.size || 'M',
        brand: it.brand || 'Milan Wardrobe',
        condition: it.condition || 'Like new',
        img:
          it.img ||
          'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&auto=format&fit=crop&q=80',
        lenderId: newUserId,
        lenderName: name,
        lenderAvatar: newUser.avatar,
        lenderLocation: newUser.location,
        lenderRating: 5.0,
        status: 'available',
        originalPrice: it.originalPrice || Math.round(it.credits * 3.2),
        resaleValue: it.resaleValue || Math.round(it.credits * 1.6)
      }));
      updatedItems = [...createdFashionItems, ...items];
      setItems(updatedItems);
    }

    const updatedUsers = [newUser, ...users];
    setUsers(updatedUsers);
    setCurrentUser(newUser);

    if (typeof window !== 'undefined') {
      localStorage.setItem('ancora_active_user', newUserId);
    }

    const grantTx: CreditTransaction = {
      id: `tx-welcome-${Date.now()}`,
      userId: newUserId,
      date: new Date().toISOString().split('T')[0],
      description:
        allNewItems.length > 0
          ? `Welcome Grant (+20 CR) + ${allNewItems.length} Uploaded Piece(s) (+${listingBonus} CR)`
          : 'Welcome Style Grant (+20 CR)',
      amount: initialCredits,
      type: 'earned'
    };
    const updatedHistory = [grantTx, ...creditHistory];
    setCreditHistory(updatedHistory);

    pushLiveEvent({
      type: 'user_joined',
      title: 'New Member Joined',
      description: `${name} joined Ancora from ${location || 'Milan'} (+${initialCredits} CR credited).`,
      actorName: name,
      neighborhood: location || 'Milan',
      badge: 'Welcome'
    });

    persistState(updatedItems, updatedUsers, bag, swaps, updatedHistory, conversations, savedItemIds, reports);
    return newUser;
  };

  const pushLiveEvent = (eventData: Omit<LiveEvent, 'id' | 'timestamp'>) => {
    const newEvent: LiveEvent = {
      ...eventData,
      id: `ev-${Date.now()}`,
      timestamp: 'Just now'
    };
    const updated = [newEvent, ...liveEvents.slice(0, 19)];
    setLiveEvents(updated);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ancora_events', JSON.stringify(updated));
      } catch (e) {}
    }
  };

  const flagTarget = (reportData: Omit<ModerationReport, 'id' | 'date' | 'status'>) => {
    const newReport: ModerationReport = {
      ...reportData,
      id: `rep-${Date.now()}`,
      date: 'Just now',
      status: 'pending'
    };
    const updated = [newReport, ...reports];
    setReports(updated);
    persistState(items, users, bag, swaps, creditHistory, conversations, savedItemIds, updated);
    pushLiveEvent({
      type: 'flag_raised',
      title: 'Report Flagged for Audit',
      description: `${reportData.reporterName} flagged ${reportData.targetName} (${reportData.reason}).`,
      actorName: reportData.reporterName,
      neighborhood: 'Platform Safe-House',
      badge: 'Audit Alert'
    });
  };

  const adminResolveReport = (reportId: string, status: ModerationReport['status'], resolution: string) => {
    const updated = reports.map((r) =>
      r.id === reportId ? { ...r, status, resolution } : r
    );
    setReports(updated);
    persistState(items, users, bag, swaps, creditHistory, conversations, savedItemIds, updated);
  };

  const adminToggleUserRole = (userId: string) => {
    const updated = users.map((u) => {
      if (u.id === userId) {
        const nextRole: 'member' | 'admin' = u.role === 'admin' ? 'member' : 'admin';
        return { ...u, role: nextRole };
      }
      return u;
    });
    setUsers(updated);
    if (currentUser?.id === userId) {
      setCurrentUser((prev) => (prev ? { ...prev, role: prev.role === 'admin' ? 'member' : 'admin' } : null));
    }
    persistState(items, updated, bag, swaps, creditHistory, conversations, savedItemIds, reports);
  };

  const adminToggleUserStatus = (userId: string) => {
    const updated = users.map((u) => {
      if (u.id === userId) {
        const nextStatus: 'active' | 'suspended' = u.status === 'suspended' ? 'active' : 'suspended';
        return { ...u, status: nextStatus };
      }
      return u;
    });
    setUsers(updated);
    persistState(items, updated, bag, swaps, creditHistory, conversations, savedItemIds, reports);
  };

  const toggleSaveItem = (itemId: string) => {
    setSavedItemIds((prev) => {
      const updated = prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId];
      persistState(items, users, bag, swaps, creditHistory, conversations, updated);
      return updated;
    });
  };

  const isItemSaved = (itemId: string) => savedItemIds.includes(itemId);

  const openChatForSwap = (item: FashionItem, swapId?: string) => {
    const actorId = currentUser ? currentUser.id : 'guest-visitor';
    const actorName = currentUser ? currentUser.name : 'Visiting Guest';

    let existing = conversations.find(
      (c) => (c.itemId === item.id || (swapId && c.swapId === swapId)) && c.claimerId === actorId
    );

    if (!existing) {
      existing = {
        id: `conv-${Date.now()}`,
        swapId: swapId || `swap-${Date.now().toString().slice(-4)}`,
        itemId: item.id,
        itemName: item.name,
        itemImage: item.img,
        itemCredits: item.credits,
        lenderId: item.lenderId,
        lenderName: item.lenderName,
        lenderAvatar: item.lenderAvatar,
        lenderLocation: item.lenderLocation,
        claimerId: actorId,
        claimerName: actorName,
        status: 'Coordinating Meetup',
        orderStatus: 'Requested',
        messages: [
          {
            id: `msg-${Date.now()}-intro`,
            senderId: item.lenderId,
            senderName: item.lenderName,
            senderAvatar: item.lenderAvatar,
            timestamp: 'Just now',
            text: `Ciao! Delighted to coordinate this swap with you for ${item.name}. Would you prefer an in-person handoff in ${item.lenderLocation} or an InPost locker drop?`
          }
        ]
      };
      const updatedConvs = [existing, ...conversations];
      setConversations(updatedConvs);
      setActiveConversation(existing);
      setIsChatOpen(true);
      persistState(items, users, bag, swaps, creditHistory, updatedConvs);
    } else {
      setActiveConversation(existing);
      setIsChatOpen(true);
    }
  };

  const sendChatMessage = (conversationId: string, text: string) => {
    if (!text.trim()) return;

    const senderId = currentUser ? currentUser.id : 'guest-visitor';
    const senderName = currentUser ? currentUser.name : 'Visiting Guest';
    const senderAvatar = currentUser
      ? currentUser.avatar
      : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderId,
      senderName,
      senderAvatar,
      timestamp: 'Just now',
      text
    };

    const updatedConvs = conversations.map((c) => {
      if (c.id === conversationId) {
        return {
          ...c,
          messages: [...c.messages, newMsg],
          lastUpdated: 'Just now'
        };
      }
      return c;
    });

    setConversations(updatedConvs);
    if (activeConversation?.id === conversationId) {
      setActiveConversation({
        ...activeConversation,
        messages: [...activeConversation.messages, newMsg]
      });
    }

    persistState(items, users, bag, swaps, creditHistory, updatedConvs);
  };

  const addToBag = (item: FashionItem) => {
    if (bag.some((b) => b.id === item.id)) {
      return { success: false, message: 'This piece is already in your swap bag.' };
    }
    const updatedBag = [...bag, item];
    setBag(updatedBag);
    persistState(items, users, updatedBag, swaps, creditHistory, conversations);
    return { success: true, message: `"${item.name}" added to your swap bag!` };
  };

  const removeFromBag = (itemId: string) => {
    const updatedBag = bag.filter((item) => item.id !== itemId);
    setBag(updatedBag);
    persistState(items, users, updatedBag, swaps, creditHistory, conversations);
  };

  const clearBag = () => {
    setBag([]);
    persistState(items, users, [], swaps, creditHistory, conversations);
  };

  const checkoutSwap = (address: string) => {
    if (!currentUser) {
      return { success: false, message: 'Please create an account or sign in to complete your swap.' };
    }

    const totalCredits = bag.reduce((sum, item) => sum + item.credits, 0);
    if (currentUser.credits < totalCredits) {
      return {
        success: false,
        message: `Insufficient credits. You need ${totalCredits} credits, but currently have ${currentUser.credits}. Upload a piece to earn credits!`
      };
    }

    const newSwapId = `swap-${Date.now().toString().slice(-4)}`;
    const newSwap: SwapOrder = {
      id: newSwapId,
      items: [...bag],
      totalCredits,
      date: 'Just now',
      status: 'Requested',
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      deliveryAddress: address || currentUser.location,
      trackingNumber: `ANCORA-P2P-${Math.floor(10000 + Math.random() * 90000)}`
    };

    const updatedSwaps = [newSwap, ...swaps];
    setSwaps(updatedSwaps);

    const updatedUser: UserProfile = {
      ...currentUser,
      credits: currentUser.credits - totalCredits
    };
    const updatedUsers = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
    setCurrentUser(updatedUser);

    let newConvs = [...conversations];
    bag.forEach((item) => {
      const conv: SwapConversation = {
        id: `conv-${Date.now()}-${item.id}`,
        swapId: newSwap.id,
        itemId: item.id,
        itemName: item.name,
        itemImage: item.img,
        itemCredits: item.credits,
        itemSize: item.size,
        itemCondition: item.condition,
        itemBrand: item.brand,
        lenderId: item.lenderId,
        lenderName: item.lenderName,
        lenderAvatar: item.lenderAvatar,
        lenderLocation: item.lenderLocation,
        claimerId: currentUser.id,
        claimerName: currentUser.name,
        claimerAvatar: currentUser.avatar,
        status: 'Coordinating Meetup',
        orderStatus: 'Requested',
        isUnread: true,
        isShortlisted: true,
        lastUpdated: 'Just now',
        messages: [
          {
            id: `msg-sys-${Date.now()}-${item.id}`,
            senderId: 'system',
            senderName: 'Ancora Exchange',
            senderAvatar: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&auto=format&fit=crop&q=80',
            timestamp: 'Just now',
            text: `🎉 Swap Order ${newSwap.id} Initiated! Escrowed ${item.credits} CR for "${item.name}". Swapper ${item.lenderName} will review and approve within 24 hours.`
          }
        ]
      };
      newConvs.unshift(conv);
    });
    setConversations(newConvs);

    const newTxs: CreditTransaction[] = bag.map((item) => ({
      id: `tx-${Date.now()}-${item.id}`,
      userId: currentUser.id,
      date: new Date().toISOString().split('T')[0],
      description: `Swap Claim: ${item.name}`,
      amount: item.credits,
      type: 'spent'
    }));
    const updatedHistory = [...newTxs, ...creditHistory];
    setCreditHistory(updatedHistory);

    const bagIds = bag.map((b) => b.id);
    const updatedItems: FashionItem[] = items.map((item) =>
      bagIds.includes(item.id) ? { ...item, status: 'reserved' as const } : item
    );
    setItems(updatedItems);

    pushLiveEvent({
      type: 'swap_request',
      title: 'Swap Proposed',
      description: `${currentUser.name} requested ${bag.length} piece(s) (${totalCredits} CR total).`,
      actorName: currentUser.name,
      neighborhood: currentUser.location,
      badge: 'Order Placed'
    });

    setBag([]);
    persistState(updatedItems, updatedUsers, [], updatedSwaps, updatedHistory, newConvs);

    return {
      success: true,
      message: `Swap confirmed! ${totalCredits} credits escrowed. Coordinate delivery in your Inbox.`,
      swapOrder: newSwap
    };
  };

  const addNewItem = (
    itemData: Omit<FashionItem, 'id' | 'lenderId' | 'lenderName' | 'lenderAvatar' | 'lenderLocation' | 'lenderRating' | 'status'>
  ) => {
    const actor = currentUser || users[0];
    const newItem: FashionItem = {
      ...itemData,
      id: `item-${Date.now()}`,
      lenderId: actor.id,
      lenderName: actor.name,
      lenderAvatar: actor.avatar,
      lenderLocation: actor.location,
      lenderRating: actor.rating,
      status: 'available'
    };

    const updatedItems = [newItem, ...items];
    setItems(updatedItems);

    const bonusCredits = 10;
    const updatedUser = {
      ...actor,
      credits: actor.credits + bonusCredits,
      swapsCompleted: actor.swapsCompleted + 1
    };
    const updatedUsers = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
    if (currentUser && currentUser.id === updatedUser.id) {
      setCurrentUser(updatedUser);
    }
    setUsers(updatedUsers);

    const bonusTx: CreditTransaction = {
      id: `tx-${Date.now()}`,
      userId: actor.id,
      date: new Date().toISOString().split('T')[0],
      description: `Listing Bonus: ${itemData.name}`,
      amount: bonusCredits,
      type: 'earned'
    };
    const updatedHistory = [bonusTx, ...creditHistory];
    setCreditHistory(updatedHistory);

    pushLiveEvent({
      type: 'new_listing',
      title: 'New Piece Listed',
      description: `${actor.name} listed ${itemData.name} for ${itemData.credits} CR in ${actor.location}.`,
      actorName: actor.name,
      neighborhood: actor.location,
      badge: 'Available'
    });

    persistState(updatedItems, updatedUsers, bag, swaps, updatedHistory, conversations);
  };

  const adminAdjustCredits = (userId: string, amount: number, reason: string) => {
    const updatedUsers = users.map((u) => {
      if (u.id === userId) {
        return { ...u, credits: Math.max(0, u.credits + amount) };
      }
      return u;
    });
    setUsers(updatedUsers);
    if (currentUser?.id === userId) {
      setCurrentUser((prev) => (prev ? { ...prev, credits: Math.max(0, prev.credits + amount) } : null));
    }

    const tx: CreditTransaction = {
      id: `tx-adm-${Date.now()}`,
      userId,
      date: new Date().toISOString().split('T')[0],
      description: `Admin Adjustment: ${reason}`,
      amount: Math.abs(amount),
      type: amount >= 0 ? 'earned' : 'spent'
    };
    const updatedHistory = [tx, ...creditHistory];
    setCreditHistory(updatedHistory);
    persistState(items, updatedUsers, bag, swaps, updatedHistory, conversations);
  };

  const adminUpdateItemStatus = (itemId: string, status: 'available' | 'reserved' | 'swapped') => {
    const updatedItems = items.map((item) => (item.id === itemId ? { ...item, status } : item));
    setItems(updatedItems);
    persistState(updatedItems, users, bag, swaps, creditHistory, conversations);
  };

  const adminDeleteItem = (itemId: string) => {
    const updatedItems = items.filter((item) => item.id !== itemId);
    const updatedBag = bag.filter((item) => item.id !== itemId);
    setItems(updatedItems);
    setBag(updatedBag);
    persistState(updatedItems, users, updatedBag, swaps, creditHistory, conversations);
  };

  const toggleShortlistConversation = (convId: string) => {
    const updated = conversations.map((c) =>
      c.id === convId ? { ...c, isShortlisted: !c.isShortlisted } : c
    );
    setConversations(updated);
    if (activeConversation?.id === convId) {
      setActiveConversation({ ...activeConversation, isShortlisted: !activeConversation.isShortlisted });
    }
    persistState(items, users, bag, swaps, creditHistory, updated);
  };

  const toggleArchiveConversation = (convId: string) => {
    const updated = conversations.map((c) =>
      c.id === convId ? { ...c, isArchived: !c.isArchived } : c
    );
    setConversations(updated);
    if (activeConversation?.id === convId) {
      setActiveConversation({ ...activeConversation, isArchived: !activeConversation.isArchived });
    }
    persistState(items, users, bag, swaps, creditHistory, updated);
  };

  const markConversationRead = (convId: string) => {
    const updated = conversations.map((c) =>
      c.id === convId ? { ...c, isUnread: false } : c
    );
    setConversations(updated);
    if (activeConversation?.id === convId) {
      setActiveConversation({ ...activeConversation, isUnread: false });
    }
    persistState(items, users, bag, swaps, creditHistory, updated);
  };

  const advanceP2PStatus = (
    convId: string,
    nextStatus: P2POrderStatus,
    note?: string
  ) => {
    const targetConv = conversations.find((c) => c.id === convId);
    if (!targetConv) return;

    let sysText = '';
    if (nextStatus === 'Approved') {
      sysText = `✨ Swap Approved: Swapper ${targetConv.lenderName} accepted the swap request! Packaging the piece for dispatch.`;
    } else if (nextStatus === 'Dispatched') {
      sysText = `📦 Dispatched: Swapper has dispatched the piece! Locker/Courier handoff registered.`;
    } else if (nextStatus === 'Shipped') {
      sysText = `🚚 Shipped: Garment is in transit across Milan via courier / InPost locker.`;
    } else if (nextStatus === 'Delivered') {
      sysText = `📬 Delivered: Garment arrived at delivery point! Ready for Swapee to collect & try on.`;
    } else if (nextStatus === 'Loved') {
      sysText = `💖 Loved & Swapped! Swapee ${targetConv.claimerName} confirmed the piece fits amazingly. ${targetConv.itemCredits} CR released to ${targetConv.lenderName}!`;
    }

    const systemMsg: ChatMessage = {
      id: `msg-sys-${Date.now()}`,
      senderId: 'system',
      senderName: 'Ancora Exchange',
      senderAvatar: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&auto=format&fit=crop&q=80',
      timestamp: 'Just now',
      text: note ? `${sysText} Note: "${note}"` : sysText
    };

    const updatedConv: SwapConversation = {
      ...targetConv,
      orderStatus: nextStatus,
      status: nextStatus === 'Loved' ? 'Handoff Completed' : targetConv.status,
      lastUpdated: 'Just now',
      messages: [...targetConv.messages, systemMsg]
    };

    const updatedConvs = conversations.map((c) => (c.id === convId ? updatedConv : c));
    setConversations(updatedConvs);
    if (activeConversation?.id === convId) {
      setActiveConversation(updatedConv);
    }

    if (nextStatus === 'Loved') {
      const lender = users.find((u) => u.id === targetConv.lenderId);
      if (lender) {
        const updatedUsers = users.map((u) =>
          u.id === targetConv.lenderId
            ? { ...u, credits: u.credits + targetConv.itemCredits, swapsCompleted: u.swapsCompleted + 1 }
            : u
        );
        setUsers(updatedUsers);
        if (currentUser?.id === targetConv.lenderId) {
          setCurrentUser({ ...currentUser, credits: currentUser.credits + targetConv.itemCredits });
        }
      }
    }

    pushLiveEvent({
      type: 'status_advance',
      title: `Swap Order Advanced: ${nextStatus}`,
      description: `Order for "${targetConv.itemName}" transitioned to ${nextStatus}.`,
      actorName: targetConv.lenderName,
      neighborhood: targetConv.lenderLocation,
      badge: nextStatus
    });

    persistState(items, users, bag, swaps, creditHistory, updatedConvs);
  };

  const adminUpdateSwapStatus = (swapId: string, status: SwapOrder['status']) => {
    const updatedSwaps = swaps.map((s) => (s.id === swapId ? { ...s, status } : s));
    setSwaps(updatedSwaps);
    persistState(items, users, bag, updatedSwaps, creditHistory, conversations);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        items,
        bag,
        swaps,
        creditHistory,
        reviews,
        conversations,
        activeConversation,
        savedItemIds,
        activeCat,
        searchQuery,
        selectedItem,
        isBagOpen,
        isProfileOpen,
        isListItemOpen,
        isAdminOpen,
        isChatOpen,
        isAuthModalOpen,
        reports,
        liveEvents,
        setActiveCat,
        setSearchQuery,
        setSelectedItem,
        setIsBagOpen,
        setIsProfileOpen,
        setIsListItemOpen,
        setIsAdminOpen,
        setIsChatOpen,
        setIsAuthModalOpen,
        setActiveConversation,
        toggleSaveItem,
        isItemSaved,
        toggleShortlistConversation,
        toggleArchiveConversation,
        markConversationRead,
        advanceP2PStatus,
        openChatForSwap,
        sendChatMessage,
        addToBag,
        removeFromBag,
        clearBag,
        checkoutSwap,
        addNewItem,
        switchUser,
        login,
        logout,
        signUp,
        flagTarget,
        adminResolveReport,
        pushLiveEvent,
        adminAdjustCredits,
        adminUpdateItemStatus,
        adminDeleteItem,
        adminUpdateSwapStatus,
        adminToggleUserRole,
        adminToggleUserStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
