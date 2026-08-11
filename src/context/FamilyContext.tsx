import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Family, User, Post, TreeNode, CalendarEvent, ChatChannel, 
  ChatMessage, MediaArchiveItem, Language, ArabicFont, ActiveTab, EventCategory, NodeRelationship, Notification 
} from '../types';
import { 
  INITIAL_FAMILY, INITIAL_USERS, INITIAL_POSTS, INITIAL_TREE_NODES, 
  INITIAL_EVENTS, INITIAL_CHANNELS, INITIAL_CHAT_MESSAGES, INITIAL_ARCHIVE, INITIAL_NOTIFICATIONS 
} from '../data/initialData';

interface FamilyContextType {
  family: Family;
  families: Family[];
  activeFamilyId: string;
  users: User[];
  currentUser: User;
  setCurrentUser: (user: User) => void;
  posts: Post[];
  treeNodes: TreeNode[];
  events: CalendarEvent[];
  channels: ChatChannel[];
  chatMessages: ChatMessage[];
  archiveItems: MediaArchiveItem[];
  notifications: Notification[];
  unreadNotificationsCount: number;
  isNotificationsModalOpen: boolean;
  setIsNotificationsModalOpen: (open: boolean) => void;
  isManageFamiliesOpen: boolean;
  setIsManageFamiliesOpen: (open: boolean) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  selectedFont: ArabicFont;
  setSelectedFont: (font: ArabicFont) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  toggleDarkMode: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isInviteModalOpen: boolean;
  setIsInviteModalOpen: (open: boolean) => void;
  isCreatePostOpen: boolean;
  setIsCreatePostOpen: (open: boolean) => void;
  isAddNodeOpen: boolean;
  setIsAddNodeOpen: (open: boolean) => void;
  isAddEventOpen: boolean;
  setIsAddEventOpen: (open: boolean) => void;
  isUploadMediaOpen: boolean;
  setIsUploadMediaOpen: (open: boolean) => void;
  
  // Member & Admin Actions
  addFamilyMember: (memberData: Omit<User, 'id' | 'familyId' | 'isOnline'>) => void;
  deleteFamilyMember: (userId: string) => void;
  updateUserRole: (userId: string, newRole: Role) => void;
  clearAllChatMessages: () => void;
  isAdmin: boolean;
  addFamily: (familyData: Omit<Family, 'id' | 'totalMembers'>) => void;
  deleteFamily: (familyId: string) => void;
  switchFamily: (familyId: string) => void;

  // Post Actions
  addPost: (post: Omit<Post, 'id' | 'createdAt' | 'comments' | 'reactions'>) => void;
  deletePost: (postId: string) => void;
  togglePinPost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  toggleReaction: (postId: string, emoji: string) => void;
  addTreeNode: (node: Omit<TreeNode, 'id'>) => void;
  deleteTreeNode: (nodeId: string) => void;
  addEvent: (event: Omit<CalendarEvent, 'id' | 'rsvps' | 'createdBy' | 'createdByName'>) => void;
  toggleRsvp: (eventId: string, status: 'attending' | 'maybe' | 'declined', note?: string) => void;
  sendChatMessage: (channelId: string, content: string, mediaUrl?: string, audioUrl?: string, audioDuration?: number) => void;
  deleteChatMessage: (messageId: string) => void;
  clearChannelMessages: (channelId: string) => void;
  deleteComment: (postId: string, commentId: string) => void;
  addArchiveItem: (item: Omit<MediaArchiveItem, 'id' | 'createdAt' | 'uploadedBy' | 'uploadedByName' | 'likesCount'>) => void;
  
  // Notification Actions
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  clearNotifications: () => void;
  simulateIncomingComment: () => void;
  simulateIncomingEvent: () => void;

  updateCurrentUser: (userData: Partial<User>) => void;

  triggerConfetti: () => void;
  resetToDemoData: () => void;
}

const FamilyContext = createContext<FamilyContextType | undefined>(undefined);

export const FamilyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // LocalStorage Helpers
  const getStored = <T,>(key: string, fallback: T): T => {
    try {
      const item = localStorage.getItem(`kinship_${key}`);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  };

  const [families, setFamilies] = useState<Family[]>(() => getStored('families', [INITIAL_FAMILY]));
  const [activeFamilyId, setActiveFamilyId] = useState<string>(() => getStored('activeFamilyId', INITIAL_FAMILY.id));

  // Current active family computed
  const family = families.find(f => f.id === activeFamilyId) || families[0] || INITIAL_FAMILY;

  const [users, setUsers] = useState<User[]>(() => getStored('users', INITIAL_USERS));
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = getStored<User | null>('currentUser', null);
    return saved || INITIAL_USERS[0];
  });
  const [posts, setPosts] = useState<Post[]>(() => getStored('posts', INITIAL_POSTS));
  const [treeNodes, setTreeNodes] = useState<TreeNode[]>(() => getStored('treeNodes', INITIAL_TREE_NODES));
  const [events, setEvents] = useState<CalendarEvent[]>(() => getStored('events', INITIAL_EVENTS));
  const [channels, setChannels] = useState<ChatChannel[]>(() => getStored('channels', INITIAL_CHANNELS));
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => getStored('chatMessages', INITIAL_CHAT_MESSAGES));
  const [archiveItems, setArchiveItems] = useState<MediaArchiveItem[]>(() => getStored('archiveItems', INITIAL_ARCHIVE));
  const [notifications, setNotifications] = useState<Notification[]>(() => getStored('notifications', INITIAL_NOTIFICATIONS));
  
  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [language, setLanguage] = useState<Language>('ar');
  const [selectedFont, setSelectedFont] = useState<ArabicFont>(() => getStored<ArabicFont>('selectedFont', 'cairo'));
  const [darkMode, setDarkMode] = useState<boolean>(() => getStored<boolean>('darkMode', false));
  const [searchQuery, setSearchQuery] = useState('');

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  // Modals
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [isAddNodeOpen, setIsAddNodeOpen] = useState(false);
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [isUploadMediaOpen, setIsUploadMediaOpen] = useState(false);
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
  const [isManageFamiliesOpen, setIsManageFamiliesOpen] = useState(false);

  // Sync to LocalStorage
  useEffect(() => { localStorage.setItem('kinship_families', JSON.stringify(families)); }, [families]);
  useEffect(() => { localStorage.setItem('kinship_activeFamilyId', JSON.stringify(activeFamilyId)); }, [activeFamilyId]);
  useEffect(() => { localStorage.setItem('kinship_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('kinship_currentUser', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('kinship_posts', JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem('kinship_treeNodes', JSON.stringify(treeNodes)); }, [treeNodes]);
  useEffect(() => { localStorage.setItem('kinship_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('kinship_channels', JSON.stringify(channels)); }, [channels]);
  useEffect(() => { localStorage.setItem('kinship_chatMessages', JSON.stringify(chatMessages)); }, [chatMessages]);
  useEffect(() => { localStorage.setItem('kinship_archiveItems', JSON.stringify(archiveItems)); }, [archiveItems]);
  useEffect(() => { localStorage.setItem('kinship_notifications', JSON.stringify(notifications)); }, [notifications]);
  
  useEffect(() => { 
    localStorage.setItem('kinship_selectedFont', JSON.stringify(selectedFont)); 
    document.body.className = `h-full bg-[#F5F5F0] text-[#2D2A26] antialiased overflow-x-hidden selection:bg-[#5A5A40]/20 selection:text-[#2D2A26] font-${selectedFont}`;
  }, [selectedFont]);

  useEffect(() => { 
    localStorage.setItem('kinship_darkMode', JSON.stringify(darkMode)); 
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // Fallback
    }
  };

  // MULTI-FAMILY MANAGEMENT ACTIONS
  const addFamily = (familyData: Omit<Family, 'id' | 'totalMembers'>) => {
    const newFam: Family = {
      ...familyData,
      id: `fam-${Date.now()}`,
      totalMembers: 1,
      familyCode: familyData.familyCode || `FAM-${Math.floor(1000 + Math.random() * 9000)}`
    };
    setFamilies(prev => [...prev, newFam]);
    setActiveFamilyId(newFam.id);

    // Create system notification
    const notif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'system',
      title: 'تم إضافة عائلة جديدة 🏢',
      message: `تم إضافة "${newFam.arabicName || newFam.name}" بنجاح وتعيينها كالعائلة الحالية.`,
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'feed'
    };
    setNotifications(prev => [notif, ...prev]);
    triggerConfetti();
  };

  const deleteFamily = (familyId: string) => {
    setFamilies(prev => {
      const updated = prev.filter(f => f.id !== familyId);
      if (updated.length === 0) {
        const fallback: Family = {
          id: `fam-${Date.now()}`,
          name: 'Yahya Family',
          arabicName: 'عائلة يحيى',
          familyCode: 'YAHYA-2026',
          patriarchName: 'الشيخ إبراهيم يحيى',
          createdYear: 1955,
          motto: 'United in faith and love.',
          arabicMotto: 'مجتمعون على المحبة والتكاتف.',
          coverImage: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=80',
          totalMembers: 1
        };
        setActiveFamilyId(fallback.id);
        return [fallback];
      }
      if (activeFamilyId === familyId) {
        setActiveFamilyId(updated[0].id);
      }
      return updated;
    });

    const notif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'system',
      title: 'تم حذف / إلغاء العائلة 🗑️',
      message: 'تمت إزالة العائلة المحددة بنجاح.',
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'feed'
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const switchFamily = (familyId: string) => {
    if (families.some(f => f.id === familyId)) {
      setActiveFamilyId(familyId);
    }
  };

  // 1. ADD POST
  const addPost = (newPostData: Omit<Post, 'id' | 'createdAt' | 'comments' | 'reactions'>) => {
    const newPost: Post = {
      ...newPostData,
      id: `p-${Date.now()}`,
      createdAt: new Date().toISOString(),
      comments: [],
      reactions: {}
    };
    setPosts(prev => [newPost, ...prev]);

    // Create Notification
    const newNotif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'post',
      title: 'منشور عائلي جديد ✍️',
      message: `${currentUser.arabicName || currentUser.name} أضاف منشوراً جديداً في ديوانية ${family.arabicName || family.name}`,
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'feed',
      targetId: newPost.id,
      authorAvatar: currentUser.avatar,
      authorName: currentUser.arabicName || currentUser.name
    };
    setNotifications(prev => [newNotif, ...prev]);

    triggerConfetti();
  };

  // 1.5. DELETE & PIN POST
  const deletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const togglePinPost = (postId: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, isPinned: !p.isPinned } : p));
  };

  // 2. ADD COMMENT
  const addComment = (postId: string, content: string) => {
    const commentObj = {
      id: `c-${Date.now()}`,
      postId,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorArabicName: currentUser.arabicName,
      authorAvatar: currentUser.avatar,
      content,
      createdAt: new Date().toISOString()
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, commentObj]
        };
      }
      return p;
    }));

    // Trigger Notification for Comment
    const commentNotif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'comment',
      title: 'تعليق جديد على المنشور 💬',
      message: `${currentUser.arabicName || currentUser.name} أضاف تعليقاً: "${content.slice(0, 35)}${content.length > 35 ? '...' : ''}"`,
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'feed',
      targetId: postId,
      authorAvatar: currentUser.avatar,
      authorName: currentUser.arabicName || currentUser.name
    };
    setNotifications(prev => [commentNotif, ...prev]);
  };

  // 3. TOGGLE REACTION
  const toggleReaction = (postId: string, emoji: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      const reactions = { ...p.reactions };
      const currentUsers = reactions[emoji] || [];
      const userIndex = currentUsers.indexOf(currentUser.id);

      if (userIndex > -1) {
        reactions[emoji] = currentUsers.filter(id => id !== currentUser.id);
        if (reactions[emoji].length === 0) delete reactions[emoji];
      } else {
        reactions[emoji] = [...currentUsers, currentUser.id];
      }

      return { ...p, reactions };
    }));
  };

  // 4. ADD TREE NODE
  const addTreeNode = (nodeData: Omit<TreeNode, 'id'>) => {
    const newNode: TreeNode = {
      ...nodeData,
      id: `node-${Date.now()}`
    };
    setTreeNodes(prev => [...prev, newNode]);
    triggerConfetti();
  };

  // 5. DELETE TREE NODE
  const deleteTreeNode = (nodeId: string) => {
    setTreeNodes(prev => prev.filter(n => n.id !== nodeId));
  };

  // 6. ADD CALENDAR EVENT
  const addEvent = (eventData: Omit<CalendarEvent, 'id' | 'rsvps' | 'createdBy' | 'createdByName'>) => {
    const newEv: CalendarEvent = {
      ...eventData,
      id: `e-${Date.now()}`,
      createdBy: currentUser.id,
      createdByName: currentUser.name,
      rsvps: [{
        userId: currentUser.id,
        userName: currentUser.name,
        userAvatar: currentUser.avatar,
        status: 'attending',
        note: 'Organizer'
      }]
    };
    setEvents(prev => [...prev, newEv]);

    // Trigger Notification for Event Invitation
    const eventNotif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'event',
      title: 'دعوة لمناسبة عائلية قادمة 🎉',
      message: `دعوة عائلية جديدة من ${currentUser.arabicName || currentUser.name}: "${eventData.arabicTitle || eventData.title}" بتاريخ ${eventData.date}`,
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'calendar',
      targetId: newEv.id,
      authorAvatar: currentUser.avatar,
      authorName: currentUser.arabicName || currentUser.name
    };
    setNotifications(prev => [eventNotif, ...prev]);

    triggerConfetti();
  };

  // 7. TOGGLE RSVP
  const toggleRsvp = (eventId: string, status: 'attending' | 'maybe' | 'declined', note?: string) => {
    setEvents(prev => prev.map(e => {
      if (e.id !== eventId) return e;
      const filteredRsvps = e.rsvps.filter(r => r.userId !== currentUser.id);
      return {
        ...e,
        rsvps: [
          ...filteredRsvps,
          {
            userId: currentUser.id,
            userName: currentUser.name,
            userAvatar: currentUser.avatar,
            status,
            note
          }
        ]
      };
    }));
  };

  // 8. SEND CHAT MESSAGE
  const sendChatMessage = (channelId: string, content: string, mediaUrl?: string, audioUrl?: string, audioDuration?: number) => {
    const msg: ChatMessage = {
      id: `m-${Date.now()}`,
      channelId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      content,
      mediaUrl,
      audioUrl,
      audioDuration,
      createdAt: new Date().toISOString(),
      reactions: {}
    };
    setChatMessages(prev => [...prev, msg]);
  };

  const deleteChatMessage = (messageId: string) => {
    setChatMessages(prev => prev.filter(m => m.id !== messageId));
  };

  const isAdmin = currentUser.role === 'admin' || currentUser.role === 'patriarch';

  const clearAllChatMessages = () => {
    setChatMessages([]);
  };

  const addFamilyMember = (memberData: Omit<User, 'id' | 'familyId' | 'isOnline'>) => {
    const newUser: User = {
      ...memberData,
      id: `u-${Date.now()}`,
      familyId: activeFamilyId,
      isOnline: true
    };
    setUsers(prev => [...prev, newUser]);
    
    // Update total member count on current family
    setFamilies(prev => prev.map(f => f.id === activeFamilyId ? { ...f, totalMembers: (f.totalMembers || 0) + 1 } : f));

    // Notification
    const notif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'system',
      title: 'عضو جديد في العائلة 👤',
      message: `تم إضافة القريب "${newUser.arabicName || newUser.name}" بنجاح لصفوف العائلة.`,
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'members'
    };
    setNotifications(prev => [notif, ...prev]);
    triggerConfetti();
  };

  const deleteFamilyMember = (userId: string) => {
    setUsers(prev => {
      const filtered = prev.filter(u => u.id !== userId);
      if (currentUser.id === userId && filtered.length > 0) {
        setCurrentUser(filtered[0]);
      }
      return filtered;
    });

    setFamilies(prev => prev.map(f => f.id === activeFamilyId ? { ...f, totalMembers: Math.max(1, (f.totalMembers || 1) - 1) } : f));

    const notif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'system',
      title: 'حذف عضو من العائلة 🗑️',
      message: 'تم إزالة العضو من سجلات العائلة.',
      createdAt: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const updateUserRole = (userId: string, newRole: Role) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, role: newRole }));
    }

    const roleNameAr = newRole === 'admin' ? 'مشرف / أدمن' : newRole === 'patriarch' ? 'عميد العائلة' : 'عضو عائلي';
    const notif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'system',
      title: 'تحديث صلاحيات العضو 🛡️',
      message: `تم تغيير صلاحية العضو إلى: ${roleNameAr}.`,
      createdAt: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const clearChannelMessages = (channelId: string) => {
    setChatMessages(prev => prev.filter(m => m.channelId !== channelId));
  };

  const deleteComment = (postId: string, commentId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: p.comments.filter(c => c.id !== commentId)
        };
      }
      return p;
    }));
  };

  // 9. ADD ARCHIVE ITEM
  const addArchiveItem = (itemData: Omit<MediaArchiveItem, 'id' | 'createdAt' | 'uploadedBy' | 'uploadedByName' | 'likesCount'>) => {
    const newVault: MediaArchiveItem = {
      ...itemData,
      id: `va-${Date.now()}`,
      uploadedBy: currentUser.id,
      uploadedByName: currentUser.name,
      createdAt: new Date().toISOString().split('T')[0],
      likesCount: 1
    };
    setArchiveItems(prev => [newVault, ...prev]);
    triggerConfetti();
  };

  // NOTIFICATION HANDLERS
  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const updateCurrentUser = (userData: Partial<User>) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...userData };
      setUsers(uList => uList.map(u => u.id === updated.id ? updated : u));
      return updated;
    });
    triggerConfetti();
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // SIMULATION HELPERS
  const simulateIncomingComment = () => {
    const otherUser = users.find(u => u.id !== currentUser.id) || users[0];
    const notif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'comment',
      title: 'تعليق جديد على المنشور 💬',
      message: `${otherUser.arabicName || otherUser.name} أضاف تعليقاً: "ما شاء الله، جمعة مباركة على ${family.arabicName || family.name}!"`,
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'feed',
      authorAvatar: otherUser.avatar,
      authorName: otherUser.arabicName || otherUser.name
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const simulateIncomingEvent = () => {
    const patriarch = users.find(u => u.role === 'patriarch') || users[0];
    const notif: Notification = {
      id: `notif-${Date.now()}`,
      type: 'event',
      title: 'دعوة لمناسبة عائلية قادمة 🎉',
      message: `دعوة عائلية من ${patriarch.arabicName || patriarch.name}: "اللقاء العائلي القادم لـ ${family.arabicName || family.name} يوم الجمعة"`,
      createdAt: new Date().toISOString(),
      isRead: false,
      linkTab: 'calendar',
      authorAvatar: patriarch.avatar,
      authorName: patriarch.arabicName || patriarch.name
    };
    setNotifications(prev => [notif, ...prev]);
  };

  // RESET DEMO DATA
  const resetToDemoData = () => {
    setFamilies([INITIAL_FAMILY]);
    setActiveFamilyId(INITIAL_FAMILY.id);
    setUsers(INITIAL_USERS);
    setCurrentUser(INITIAL_USERS[0]);
    setPosts(INITIAL_POSTS);
    setTreeNodes(INITIAL_TREE_NODES);
    setEvents(INITIAL_EVENTS);
    setChannels(INITIAL_CHANNELS);
    setChatMessages(INITIAL_CHAT_MESSAGES);
    setArchiveItems(INITIAL_ARCHIVE);
    setNotifications(INITIAL_NOTIFICATIONS);
    localStorage.clear();
  };

  return (
    <FamilyContext.Provider value={{
      family,
      families,
      activeFamilyId,
      users,
      currentUser,
      setCurrentUser,
      posts,
      treeNodes,
      events,
      channels,
      chatMessages,
      archiveItems,
      notifications,
      unreadNotificationsCount,
      isNotificationsModalOpen,
      setIsNotificationsModalOpen,
      isManageFamiliesOpen,
      setIsManageFamiliesOpen,
      activeTab,
      setActiveTab,
      language,
      setLanguage,
      selectedFont,
      setSelectedFont,
      darkMode,
      setDarkMode,
      toggleDarkMode,
      searchQuery,
      setSearchQuery,
      isInviteModalOpen,
      setIsInviteModalOpen,
      isCreatePostOpen,
      setIsCreatePostOpen,
      isAddNodeOpen,
      setIsAddNodeOpen,
      isAddEventOpen,
      setIsAddEventOpen,
      isUploadMediaOpen,
      setIsUploadMediaOpen,
      addFamilyMember,
      deleteFamilyMember,
      updateUserRole,
      clearAllChatMessages,
      isAdmin,
      addFamily,
      deleteFamily,
      switchFamily,
      addPost,
      deletePost,
      togglePinPost,
      addComment,
      toggleReaction,
      addTreeNode,
      deleteTreeNode,
      addEvent,
      toggleRsvp,
      sendChatMessage,
      deleteChatMessage,
      clearChannelMessages,
      deleteComment,
      addArchiveItem,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      clearNotifications,
      simulateIncomingComment,
      simulateIncomingEvent,
      updateCurrentUser,
      triggerConfetti,
      resetToDemoData
    }}>
      {children}
    </FamilyContext.Provider>
  );
};

export const useFamily = () => {
  const context = useContext(FamilyContext);
  if (!context) throw new Error('useFamily must be used within a FamilyProvider');
  return context;
};
