import { Family, User, Post, TreeNode, CalendarEvent, ChatChannel, ChatMessage, MediaArchiveItem, Notification } from '../types';

export const INITIAL_FAMILY: Family = {
  id: 'fam-1',
  name: 'The Yahya Family',
  arabicName: 'عائلة يحيى',
  familyCode: 'YAHYA-2026',
  patriarchName: 'الشيخ إبراهيم يحيى',
  createdYear: 1955,
  motto: 'United in faith, wisdom, and family heritage.',
  arabicMotto: 'مجتمعون على المحبة والتكاتف وحفظ التراث العائلي الأصيل.',
  coverImage: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=80',
  totalMembers: 4
};

export const INITIAL_USERS: User[] = [
  {
    id: 'u-1',
    familyId: 'fam-1',
    name: 'Tariq Yahya',
    arabicName: 'طارق يحيى',
    email: 'tariq@yahya.family',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    role: 'admin',
    generation: 3,
    relationTitle: 'Grandson',
    arabicRelationTitle: 'الحفيد (أدمن المنصة)',
    isOnline: true,
    bio: 'أحد أفراد عائلة يحيى، يسعى لحفظ التراث الرقمي والتواصل الأسرى.',
    birthDate: '1996-05-14',
    phone: '+966 50 123 4567',
    location: 'الرياض، المملكة العربية السعودية',
    branchName: 'الفرع الرئيسي'
  },
  {
    id: 'u-2',
    familyId: 'fam-1',
    name: 'Sheikh Ibrahim Yahya',
    arabicName: 'الشيخ إبراهيم يحيى',
    email: 'ibrahim@yahya.family',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    role: 'patriarch',
    generation: 1,
    relationTitle: 'Family Patriarch',
    arabicRelationTitle: 'عميد عائلة يحيى',
    isOnline: true,
    bio: 'عميد عائلة يحيى، حفظ الله جميع الأبناء والأحفاد.',
    birthDate: '1938-11-20',
    phone: '+966 50 999 8888',
    location: 'جدة، المملكة العربية السعودية',
    branchName: 'فرع الجد'
  },
  {
    id: 'u-3',
    familyId: 'fam-1',
    name: 'Hajja Fatima Yahya',
    arabicName: 'الحاجة فاطمة يحيى',
    email: 'fatima@yahya.family',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    role: 'matriarch',
    generation: 1,
    relationTitle: 'Family Matriarch',
    arabicRelationTitle: 'كبيرة العائلة',
    isOnline: true,
    bio: 'حافطة ذكريات ووصفات عائلة يحيى.',
    birthDate: '1942-03-10',
    phone: '+966 50 888 7777',
    location: 'جدة، المملكة العربية السعودية',
    branchName: 'فرع الجد'
  },
  {
    id: 'u-4',
    familyId: 'fam-1',
    name: 'Dr. Ahmad Yahya',
    arabicName: 'د. أحمد يحيى',
    email: 'ahmad@yahya.family',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    role: 'elder',
    generation: 2,
    relationTitle: 'Eldest Son',
    arabicRelationTitle: 'الابن الأكبر (طبيب)',
    isOnline: false,
    bio: 'طبيب، ابن الشيخ إبراهيم يحيى.',
    birthDate: '1968-08-25',
    phone: '+966 50 777 6666',
    location: 'الرياض، المملكة العربية السعودية',
    branchName: 'فرع أحمد'
  }
];

// Completely empty arrays for user content (Clean slate for Yahya Family)
export const INITIAL_POSTS: Post[] = [];

export const INITIAL_TREE_NODES: TreeNode[] = [];

export const INITIAL_EVENTS: CalendarEvent[] = [];

export const INITIAL_CHANNELS: ChatChannel[] = [
  {
    id: 'c-1',
    name: 'Yahya General Hall',
    arabicName: 'ديوانية عائلة يحيى العامة',
    description: 'المحادثة الجماعية الرئيسية لجميع أفراد عائلة يحيى',
    iconName: 'coffee',
    isDirect: false,
    unreadCount: 0
  }
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [];

export const INITIAL_ARCHIVE: MediaArchiveItem[] = [
  {
    id: 'va-1',
    title: 'First Family Council Gathering (1955)',
    arabicTitle: 'اجتماع مجلس عائلة يحيى الأول (1955)',
    description: 'صورة نادرة تُوثق أول اجتماع رسمي لأفراد عائلة يحيى لربط أواصر القربى وتوثيق الأنساب.',
    mediaUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=80',
    type: 'photo',
    era: '1950s',
    taggedUserIds: ['u-2'],
    uploadedBy: 'u-2',
    uploadedByName: 'الشيخ إبراهيم يحيى',
    createdAt: '1955-04-12',
    branchTag: 'الفرع الرئيسي',
    likesCount: 18,
    occasion: 'لقاء عائلي',
    albumName: 'ألبوم تاريخ العائلة والرواد'
  },
  {
    id: 'va-2',
    title: 'Grand Eid Celebration (1978)',
    arabicTitle: 'احتفال عيد الفطر السعيد لعائلة يحيى (1978)',
    description: 'لقطة تجمع أبناء العائلة والأحفاد في ديوانية العائلة بجدة بمناسبة عيد الفطر المبارك.',
    mediaUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&auto=format&fit=crop&q=80',
    type: 'photo',
    era: '1970s',
    taggedUserIds: ['u-2', 'u-3', 'u-4'],
    uploadedBy: 'u-3',
    uploadedByName: 'الحاجة فاطمة يحيى',
    createdAt: '1978-09-15',
    branchTag: 'فرع الجد',
    likesCount: 24,
    occasion: 'مناسبات وأعياد',
    albumName: 'ألبوم الأعياد والمناسبات'
  },
  {
    id: 'va-3',
    title: 'Graduation Ceremony of Dr. Ahmad (1992)',
    arabicTitle: 'حفل تخرج د. أحمد يحيى من كلية الطب (1992)',
    description: 'فرحة العائلة بتخرج ابنها الأكبر الدكتور أحمد يحيى وتفوقه العلمي.',
    mediaUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
    type: 'photo',
    era: '1990s',
    taggedUserIds: ['u-4'],
    uploadedBy: 'u-4',
    uploadedByName: 'د. أحمد يحيى',
    createdAt: '1992-06-20',
    branchTag: 'فرع أحمد',
    likesCount: 32,
    occasion: 'تخرج ونجاح',
    albumName: 'ألبوم النجاحات والتخرج'
  },
  {
    id: 'va-4',
    title: 'Family Summer Trip in Abha (2008)',
    arabicTitle: 'رحلة عائلة يحيى الصيفية لأبها (2008)',
    description: 'ذكريات الرحلة السنوية بين جبال أبها الخضراء بمشاركة كافة الفروع والأبناء.',
    mediaUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    type: 'photo',
    era: '2000s',
    taggedUserIds: ['u-1', 'u-4'],
    uploadedBy: 'u-1',
    uploadedByName: 'طارق يحيى',
    createdAt: '2008-07-14',
    branchTag: 'الفرع الرئيسي',
    likesCount: 15,
    occasion: 'رحلات وسفر',
    albumName: 'ألبوم الرحلات والرحلات العائلية'
  },
  {
    id: 'va-5',
    title: 'Original Lineage Document Copy (1965)',
    arabicTitle: 'وثيقة شجرة نسب عائلة يحيى الموثقة (1965)',
    description: 'نسخة أصلية محفوظة من وثيقة النسب التاريخية بخط اليد الشريف.',
    mediaUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&auto=format&fit=crop&q=80',
    type: 'document',
    era: '1950s',
    taggedUserIds: ['u-2'],
    uploadedBy: 'u-2',
    uploadedByName: 'الشيخ إبراهيم يحيى',
    createdAt: '1965-01-10',
    branchTag: 'الفرع الرئيسي',
    likesCount: 40,
    occasion: 'تراث ووثائق',
    albumName: 'ألبوم الوثائق والتراث'
  },
  {
    id: 'va-6',
    title: 'Annual Ramadan Iftar (2025)',
    arabicTitle: 'الإفطار الرمضاني الجامع لعائلة يحيى (2025)',
    description: 'التجمع السنوي الكريم في شهر رمضان المبارك بحضور الأجيال الثلاثة.',
    mediaUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
    type: 'photo',
    era: 'Present',
    taggedUserIds: ['u-1', 'u-2', 'u-3', 'u-4'],
    uploadedBy: 'u-1',
    uploadedByName: 'طارق يحيى',
    createdAt: '2025-03-22',
    branchTag: 'الفرع الرئيسي',
    likesCount: 29,
    occasion: 'مناسبات وأعياد',
    albumName: 'ألبوم الأعياد والمناسبات'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    type: 'system',
    title: 'مرحباً بك في منصة عائلة يحيى 🌳',
    message: 'تم تدشين التطبيق العائلي بنجاح. المنصة جاهزة لاستقبال مشاركاتكم وشجرة العائلة والتقويم.',
    createdAt: new Date().toISOString(),
    isRead: false,
    linkTab: 'feed'
  },
  {
    id: 'notif-2',
    type: 'event',
    title: 'دعوة لمناسبة عائلية قادمة 📅',
    message: 'دعوة عامة لأفراد عائلة يحيى للانضمام إلى ديوانية العائلة والتقويم.',
    createdAt: new Date().toISOString(),
    isRead: false,
    linkTab: 'calendar'
  }
];
