export type Role = 'admin' | 'patriarch' | 'matriarch' | 'member' | 'youth' | 'elder';
export type Language = 'en' | 'ar';
export type ArabicFont = 'cairo' | 'tajawal' | 'amiri' | 'alexandria';
export type ActiveTab = 'feed' | 'tree' | 'chat' | 'calendar' | 'vault' | 'schema' | 'profile' | 'members';

export interface Family {
  id: string;
  name: string;
  arabicName: string;
  familyCode: string;
  patriarchName: string;
  createdYear: number;
  motto: string;
  arabicMotto: string;
  coverImage: string;
  totalMembers: number;
}

export interface User {
  id: string;
  familyId: string;
  name: string;
  arabicName: string;
  email: string;
  avatar: string;
  role: Role;
  generation: number; // 1 = Ancestors, 2 = Parents/Uncles, 3 = Current Gen, 4 = Youth/Children
  relationTitle: string; // e.g. "Grandfather", "Eldest Son", "Uncle"
  arabicRelationTitle: string;
  isOnline: boolean;
  bio: string;
  birthDate: string; // YYYY-MM-DD
  phone: string;
  location: string;
  branchName: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorArabicName?: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  parentCommentId?: string;
}

export type PostCategory = 'milestone' | 'recipe' | 'memory' | 'general' | 'announcement';

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorArabicName?: string;
  authorAvatar: string;
  authorTitle: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'audio';
  audioDuration?: number; // in seconds
  createdAt: string;
  category: PostCategory;
  visibility: 'everyone' | 'close_family' | 'admin';
  taggedUserIds: string[];
  reactions: Record<string, string[]>; // reactionEmoji -> array of userIds
  comments: Comment[];
  isPinned?: boolean;
}

export type NodeRelationship = 
  | 'patriarch' 
  | 'matriarch' 
  | 'father' 
  | 'mother' 
  | 'spouse' 
  | 'son' 
  | 'daughter' 
  | 'brother' 
  | 'sister' 
  | 'uncle' 
  | 'aunt' 
  | 'cousin' 
  | 'grandparent';

export interface TreeNode {
  id: string;
  userId?: string;
  name: string;
  arabicName: string;
  relationship: NodeRelationship;
  arabicRelationship: string;
  generationLevel: number; // 1 = Grandparents/Ancestors, 2 = Parents/Uncles, 3 = Self/Siblings/Spouses, 4 = Children
  parentIds: string[];
  spouseId?: string;
  childrenIds: string[];
  birthYear: string;
  deathYear?: string;
  photo: string;
  bio: string;
  arabicBio?: string;
  location: string;
  occupation?: string;
  isLiving: boolean;
  gender: 'male' | 'female';
}

export type EventCategory = 'birthday' | 'anniversary' | 'gathering' | 'wedding' | 'memorial' | 'holiday';

export interface EventRSVP {
  userId: string;
  userName: string;
  userAvatar: string;
  status: 'attending' | 'maybe' | 'declined';
  note?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  date: string; // YYYY-MM-DD
  time: string;
  location: string;
  category: EventCategory;
  createdBy: string;
  createdByName: string;
  rsvps: EventRSVP[];
  isRecurring: boolean;
  coverImage?: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  arabicName: string;
  description: string;
  iconName: string;
  isDirect: boolean;
  recipientId?: string;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  mediaUrl?: string;
  audioUrl?: string;
  audioDuration?: number;
  createdAt: string;
  reactions: Record<string, string[]>;
}

export type ArchiveMediaType = 'photo' | 'video' | 'document' | 'audio_story';
export type EraTag = '1950s' | '1970s' | '1990s' | '2000s' | '2010s' | 'Present';

export interface MediaArchiveItem {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  mediaUrl: string;
  type: ArchiveMediaType;
  era: EraTag;
  taggedUserIds: string[];
  uploadedBy: string;
  uploadedByName: string;
  createdAt: string;
  branchTag: string;
  likesCount: number;
  occasion?: string;
  albumName?: string;
}

export type NotificationType = 'comment' | 'event' | 'post' | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
  linkTab?: ActiveTab;
  targetId?: string;
  authorAvatar?: string;
  authorName?: string;
}

