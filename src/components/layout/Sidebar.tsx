import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { ActiveTab } from '../../types';
import { 
  Home, GitFork, MessageSquare, Calendar, Archive, Code2, 
  Users, Plus, Shield, Copy, Check, Bell, Building 
} from 'lucide-react';
import { FontSelector } from '../common/FontSelector';
import { DarkModeToggle } from '../common/DarkModeToggle';

export const Sidebar: React.FC = () => {
  const { 
    family, currentUser, activeTab, setActiveTab, 
    channels, setIsInviteModalOpen, setIsCreatePostOpen, 
    setIsAddNodeOpen, setIsAddEventOpen, setIsUploadMediaOpen,
    unreadNotificationsCount, setIsNotificationsModalOpen,
    setIsManageFamiliesOpen, families 
  } = useFamily();

  const [copiedCode, setCopiedCode] = React.useState(false);

  const totalUnreadChat = channels.reduce((acc, c) => acc + c.unreadCount, 0);

  const copyCode = () => {
    navigator.clipboard.writeText(family.familyCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const navLinks: { id: ActiveTab; arabicLabel: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'feed', arabicLabel: 'منشورات العائلة', icon: <Home className="h-5 w-5" /> },
    { id: 'tree', arabicLabel: 'شجرة العائلة الرقمية', icon: <GitFork className="h-5 w-5" /> },
    { id: 'chat', arabicLabel: 'المحادثات والديوانية', icon: <MessageSquare className="h-5 w-5" />, badge: totalUnreadChat },
    { id: 'calendar', arabicLabel: 'المناسبات والتقويم', icon: <Calendar className="h-5 w-5" /> },
    { id: 'vault', arabicLabel: 'أرشيف الذكريات والتاريخ', icon: <Archive className="h-5 w-5" /> },
    { id: 'schema', arabicLabel: 'مخطط البيانات (SQL)', icon: <Code2 className="h-5 w-5" /> },
  ];

  return (
    <aside className="hidden md:flex h-screen w-72 flex-col justify-between border-l border-[#E5E2D9] bg-[#FAF9F6] p-5 sticky top-0 overflow-y-auto shrink-0 text-[#2D2A26]">
      <div className="space-y-5">
        {/* App Logo & Branding */}
        <div className="flex items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5A5A40] text-2xl text-white shadow-md shrink-0">
              🌳
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold tracking-tight text-[#5A5A40]">
                {family.arabicName}
              </h1>
              <p className="text-[11px] text-[#A09D94] font-medium">{family.name}</p>
            </div>
          </div>

          {/* Notification Bell Button */}
          <button
            onClick={() => setIsNotificationsModalOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-[#E5E2D9] text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-all shadow-sm active:scale-95"
            title="الإشعارات والتنبيهات"
          >
            <Bell className="h-5 w-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-extrabold text-white ring-2 ring-white">
                {unreadNotificationsCount}
              </span>
            )}
          </button>
        </div>

        {/* Manage & Add / Cancel Family Button */}
        <button
          onClick={() => setIsManageFamiliesOpen(true)}
          className="w-full flex items-center justify-between rounded-2xl border border-[#5A5A40]/30 bg-white px-3.5 py-2.5 text-xs font-bold text-[#5A5A40] shadow-sm hover:bg-[#5A5A40] hover:text-white transition-all group"
        >
          <div className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            <span>إدارة وإضافة العائلات ({families.length})</span>
          </div>
          <span className="text-[10px] bg-[#F5F5F0] text-[#5A5A40] group-hover:bg-white/20 group-hover:text-white px-2 py-0.5 rounded-full font-sans">
            إضافة / حذف
          </span>
        </button>

        {/* Theme & Font Selector Controls */}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex-1">
            <FontSelector />
          </div>
          <DarkModeToggle showLabel />
        </div>


        {/* Family Code Card */}
        <div className="rounded-2xl border border-[#E5E2D9] bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#5A5A40]">
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-[#5A5A40]" />
              رمز العائلة الخاص
            </span>
            <span className="text-[10px] text-[#A09D94]">دعوة خاصة</span>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-xl bg-[#F5F5F0] p-2 border border-[#E5E2D9]">
            <code className="font-mono text-sm font-bold text-[#2D2A26] tracking-widest">
              {family.familyCode}
            </code>
            <button
              onClick={copyCode}
              className="flex items-center gap-1 text-xs font-bold text-[#5A5A40] hover:text-[#2D2A26] transition-colors"
            >
              {copiedCode ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedCode ? 'تم النسخ' : 'نسخ'}</span>
            </button>
          </div>
          <button
            onClick={() => setIsInviteModalOpen(true)}
            className="mt-2.5 w-full flex items-center justify-center gap-2 rounded-xl bg-[#FAF9F6] border border-[#E5E2D9] py-1.5 text-xs font-bold text-[#5A5A40] hover:bg-[#EAE8E0] transition-colors"
          >
            <Users className="h-3.5 w-3.5" />
            <span>دعوة أفراد العائلة</span>
          </button>
        </div>

        {/* Primary Action Button */}
        <button
          onClick={() => {
            if (activeTab === 'tree') setIsAddNodeOpen(true);
            else if (activeTab === 'calendar') setIsAddEventOpen(true);
            else if (activeTab === 'vault') setIsUploadMediaOpen(true);
            else setIsCreatePostOpen(true);
          }}
          className="w-full flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] py-3 text-xs md:text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] active:scale-95 transition-all"
        >
          <Plus className="h-5 w-5 stroke-[2.5]" />
          <span>
            {activeTab === 'tree' ? 'إضافة فرد للشجرة' :
             activeTab === 'calendar' ? 'إضافة مناسبة جديدة' :
             activeTab === 'vault' ? 'أرشفة ذكريات' : 'إضافة منشور جديد'}
          </span>
        </button>

        {/* Navigation Links */}
        <nav className="space-y-1.5 pt-1">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-xs md:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-[#5A5A40] text-white rounded-full shadow-md'
                    : 'text-[#5A5A40] hover:bg-[#EAE8E0] rounded-full'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span>
                    {link.icon}
                  </span>
                  <span>{link.arabicLabel}</span>
                </div>

                {link.badge && link.badge > 0 ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C4A484] text-xs font-bold text-white">
                    {link.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Profile Footer Card */}
      <div className="pt-4 border-t border-[#E5E2D9]">
        <div 
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm border border-[#E5E2D9] hover:bg-[#FAF9F6] cursor-pointer transition-all"
        >
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.arabicName || currentUser.name}
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#5A5A40]/40"
            />
            <span className="absolute bottom-0 left-0 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="truncate text-xs font-bold text-[#2D2A26]">{currentUser.arabicName || currentUser.name}</p>
              <span className="rounded bg-[#EAE8E0] px-1.5 py-0.5 text-[9px] font-bold text-[#5A5A40]">
                {currentUser.role === 'admin' ? 'مشرف' :
                 currentUser.role === 'patriarch' ? 'عميد العائلة' :
                 currentUser.role === 'matriarch' ? 'كبيرة العائلة' : 'عضو'}
              </span>
            </div>
            <p className="truncate text-[10px] text-[#A09D94] font-semibold">{currentUser.arabicRelationTitle || currentUser.relationTitle}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
