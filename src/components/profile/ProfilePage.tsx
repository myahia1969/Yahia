import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { PostCard } from '../feed/PostCard';
import { DarkModeToggle } from '../common/DarkModeToggle';
import { 
  User as UserIcon, Edit2, Shield, Heart, Calendar, Image as ImageIcon, 
  MessageSquare, Check, Phone, Briefcase, MapPin, Sparkles, Save, X 
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { 
    currentUser, updateCurrentUser, family, posts, 
    archiveItems, events, setIsCreatePostOpen 
  } = useFamily();

  const [isEditing, setIsEditing] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'posts' | 'vault' | 'events'>('posts');

  // Form State
  const [arabicName, setArabicName] = useState(currentUser.arabicName || currentUser.name);
  const [englishName, setEnglishName] = useState(currentUser.name);
  const [arabicRelationTitle, setArabicRelationTitle] = useState(currentUser.arabicRelationTitle || currentUser.relationTitle);
  const [bio, setBio] = useState(currentUser.bio || '');
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [location, setLocation] = useState(currentUser.location || '');
  const [occupation, setOccupation] = useState(currentUser.occupation || '');
  const [avatar, setAvatar] = useState(currentUser.avatar);

  const userPosts = posts.filter(p => p.authorId === currentUser.id);
  const userMedia = archiveItems.filter(item => item.uploadedBy === currentUser.id);
  const userEvents = events.filter(e => e.rsvps.some(r => r.userId === currentUser.id));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      name: englishName,
      arabicName,
      arabicRelationTitle,
      relationTitle: arabicRelationTitle,
      bio,
      phone,
      location,
      occupation,
      avatar
    });
    setIsEditing(false);
  };

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80'
  ];

  return (
    <div className="space-y-6 pb-20 text-[#2D2A26]">
      
      {/* 1. PROFILE COVER & HEADER CARD */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#E5E2D9] bg-white shadow-sm">
        
        {/* Cover Graphic Banner */}
        <div className="h-36 sm:h-48 w-full bg-[#5A5A40] relative overflow-hidden">
          <img src={family.coverImage} alt={family.arabicName} className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-white/20">
              {family.arabicName}
            </span>
          </div>
        </div>

        {/* Profile Details Container */}
        <div className="p-6 pt-0 relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
            
            {/* Avatar */}
            <div className="relative shrink-0">
              <img
                src={currentUser.avatar}
                alt={currentUser.arabicName || currentUser.name}
                className="h-28 w-28 sm:h-32 sm:w-32 rounded-3xl object-cover ring-4 ring-white shadow-xl bg-white"
              />
              <span className="absolute bottom-2 right-2 h-4 w-4 rounded-full bg-emerald-500 ring-2 ring-white" />
            </div>

            {/* Edit Profile & Theme Toggle Buttons */}
            <div className="flex items-center gap-2">
              <DarkModeToggle showLabel />
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#4A4A34] transition-all active:scale-95"
              >
                {isEditing ? <X className="h-4 w-4" /> : <Edit2 className="h-4 w-4" />}
                <span>{isEditing ? 'إلغاء التعديل' : 'تعديل الملف الشخصي'}</span>
              </button>
            </div>
          </div>

          {/* User Information */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-serif font-bold text-[#2D2A26]">
                {currentUser.arabicName || currentUser.name}
              </h2>
              <span className="rounded-full bg-[#EAE8E0] px-3 py-0.5 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9]">
                {currentUser.arabicRelationTitle || currentUser.relationTitle}
              </span>
              <span className="rounded-full bg-[#C4A484] px-2.5 py-0.5 text-[10px] font-bold text-white">
                {currentUser.role === 'admin' ? 'مشرف العائلة' :
                 currentUser.role === 'patriarch' ? 'عميد العائلة' : 'عضو فعال'}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#4A4740] leading-relaxed max-w-2xl">
              {currentUser.bio || 'عضو في ديوانية وشجرة عائلة يحيى الرقمية.'}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A09D94] pt-1">
              {currentUser.phone && (
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-[#5A5A40]" />
                  <span className="ltr font-mono">{currentUser.phone}</span>
                </span>
              )}
              {currentUser.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#5A5A40]" />
                  <span>{currentUser.location}</span>
                </span>
              )}
              {currentUser.occupation && (
                <span className="flex items-center gap-1">
                  <Briefcase className="h-3.5 w-3.5 text-[#5A5A40]" />
                  <span>{currentUser.occupation}</span>
                </span>
              )}
            </div>
          </div>

          {/* Stats Counters Grid */}
          <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-[#E5E2D9]">
            <div className="rounded-2xl bg-[#F5F5F0] p-3 text-center border border-[#E5E2D9]">
              <span className="block text-xl font-bold font-serif text-[#5A5A40]">{userPosts.length}</span>
              <span className="text-[11px] text-[#A09D94] font-bold">منشورات مشاركة</span>
            </div>

            <div className="rounded-2xl bg-[#F5F5F0] p-3 text-center border border-[#E5E2D9]">
              <span className="block text-xl font-bold font-serif text-[#5A5A40]">{userMedia.length}</span>
              <span className="text-[11px] text-[#A09D94] font-bold">ذكريات محفوظة</span>
            </div>

            <div className="rounded-2xl bg-[#F5F5F0] p-3 text-center border border-[#E5E2D9]">
              <span className="block text-xl font-bold font-serif text-[#5A5A40]">{userEvents.length}</span>
              <span className="text-[11px] text-[#A09D94] font-bold">مناسبات مستجابة</span>
            </div>
          </div>

        </div>
      </div>

      {/* 2. EDIT FORM MODAL / EXPANDABLE PANEL */}
      {isEditing && (
        <form onSubmit={handleSave} className="rounded-[32px] border border-[#5A5A40] bg-white p-6 shadow-lg space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3">
            <h3 className="font-serif font-bold text-[#2D2A26] text-base">تحديث بيانات الملف الشخصي</h3>
            <span className="text-xs text-[#A09D94]">التغييرات ستظهر فوراً لجميع أفراد العائلة</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-[#5A5A40] mb-1">الاسم الكامل بالعربية</label>
              <input
                type="text"
                required
                value={arabicName}
                onChange={(e) => setArabicName(e.target.value)}
                className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#5A5A40] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-[#5A5A40] mb-1">صلة القرابة / المسمى العائلي</label>
              <input
                type="text"
                value={arabicRelationTitle}
                onChange={(e) => setArabicRelationTitle(e.target.value)}
                placeholder="مثال: ابن العائلة، الخال، الحفيدة..."
                className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#5A5A40] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-[#5A5A40] mb-1">نبذة عائلية (Bio)</label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="اكتب نبذة قصيرة عن نفسك واهتماماتك في العائلة..."
                className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] p-3 text-sm focus:border-[#5A5A40] focus:outline-none resize-none"
              />
            </div>

            <div>
              <label className="block font-bold text-[#5A5A40] mb-1">رقم التواصل / الهاتف</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#5A5A40] focus:outline-none ltr"
              />
            </div>

            <div>
              <label className="block font-bold text-[#5A5A40] mb-1">مكان الإقامة / المدينة</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="مثال: الرياض، جدة، الدمام..."
                className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#5A5A40] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-[#5A5A40] mb-1">الصورة الشخصية (رابط)</label>
              <input
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#5A5A40] focus:outline-none ltr"
              />

              <div className="mt-2 flex items-center gap-2">
                <span className="text-[11px] text-[#A09D94] font-bold">صور رمزية مقترحة:</span>
                {sampleAvatars.map((av, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAvatar(av)}
                    className="h-8 w-8 rounded-full overflow-hidden border border-[#E5E2D9] hover:ring-2 hover:ring-[#5A5A40]"
                  >
                    <img src={av} alt="Avatar option" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E5E2D9]">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded-full bg-[#F5F5F0] text-[#2D2A26] px-4 py-2 text-xs font-bold hover:bg-[#EAE8E0]"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-full bg-[#5A5A40] text-white px-5 py-2 text-xs font-bold hover:bg-[#4A4A34] shadow-md"
            >
              <Save className="h-4 w-4" />
              <span>حفظ التعديلات</span>
            </button>
          </div>
        </form>
      )}

      {/* 3. USER SUB-CONTENT TABS */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#E5E2D9] pb-2">
          <button
            onClick={() => setActiveSubTab('posts')}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all ${
              activeSubTab === 'posts'
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'bg-white text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>منشوراتي ({userPosts.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('vault')}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all ${
              activeSubTab === 'vault'
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'bg-white text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
            }`}
          >
            <ImageIcon className="h-4 w-4" />
            <span>ذكرياتي المرفوعة ({userMedia.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('events')}
            className={`flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all ${
              activeSubTab === 'events'
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'bg-white text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
            }`}
          >
            <Calendar className="h-4 w-4" />
            <span>المناسبات ({userEvents.length})</span>
          </button>
        </div>

        {/* Tab 1: Posts */}
        {activeSubTab === 'posts' && (
          <div className="space-y-4">
            {userPosts.length > 0 ? (
              userPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            ) : (
              <div className="rounded-[32px] border border-dashed border-[#E5E2D9] bg-white p-8 text-center space-y-3">
                <p className="text-sm font-bold text-[#5A5A40]">لم تقم بنشر أي منشور بعد</p>
                <button
                  onClick={() => setIsCreatePostOpen(true)}
                  className="rounded-full bg-[#5A5A40] text-white px-5 py-2 text-xs font-bold shadow-sm"
                >
                  كتابة أول منشور الآن
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Vault */}
        {activeSubTab === 'vault' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {userMedia.length > 0 ? (
              userMedia.map((media) => (
                <div key={media.id} className="rounded-2xl border border-[#E5E2D9] bg-white overflow-hidden shadow-sm p-3 space-y-2">
                  <img src={media.url} alt={media.title} className="h-40 w-full object-cover rounded-xl" />
                  <p className="font-bold text-xs text-[#2D2A26] truncate">{media.arabicTitle || media.title}</p>
                  <p className="text-[10px] text-[#A09D94]">{media.createdAt}</p>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-[32px] border border-dashed border-[#E5E2D9] bg-white p-8 text-center text-xs text-[#A09D94]">
                لا توجد صور أو ذكريات مرفوعة حتى الآن.
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Events */}
        {activeSubTab === 'events' && (
          <div className="space-y-3">
            {userEvents.length > 0 ? (
              userEvents.map((ev) => (
                <div key={ev.id} className="rounded-2xl border border-[#E5E2D9] bg-white p-4 flex items-center justify-between text-xs">
                  <div>
                    <h4 className="font-bold text-[#2D2A26] text-sm">{ev.arabicTitle || ev.title}</h4>
                    <p className="text-[#A09D94]">{ev.date} • {ev.location}</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 font-bold">
                    مشارك
                  </span>
                </div>
              ))
            ) : (
              <div className="rounded-[32px] border border-dashed border-[#E5E2D9] bg-white p-8 text-center text-xs text-[#A09D94]">
                لم تقم بالرد على أي مناسبات بعد.
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
