import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Users, Plus, Bell, Building } from 'lucide-react';
import { FontSelector } from '../common/FontSelector';
import { DarkModeToggle } from '../common/DarkModeToggle';

export const MobileHeader: React.FC = () => {
  const { 
    family, currentUser, setActiveTab, setIsInviteModalOpen, 
    setIsCreatePostOpen, unreadNotificationsCount, setIsNotificationsModalOpen,
    setIsManageFamiliesOpen
  } = useFamily();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-[#E5E2D9] bg-[#FAF9F6]/95 px-3 md:px-4 backdrop-blur-xl md:hidden text-[#2D2A26]">
      {/* Brand & Family Badge (Clickable to manage families) */}
      <div 
        onClick={() => setIsManageFamiliesOpen(true)}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#5A5A40] text-xl text-white shadow-md group-hover:scale-105 transition-transform">
          🌳
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="font-serif font-bold text-[#5A5A40] text-sm group-hover:underline">{family.arabicName}</span>
            <Building className="h-3.5 w-3.5 text-[#5A5A40]" />
          </div>
          <p className="text-[10px] text-[#A09D94] font-mono font-medium">{family.familyCode}</p>
        </div>
      </div>

      {/* Quick Actions & Font Selector */}
      <div className="flex items-center gap-1.5">
        <DarkModeToggle />
        <FontSelector />

        {/* Notification Bell */}
        <button
          onClick={() => setIsNotificationsModalOpen(true)}
          className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white border border-[#E5E2D9] text-[#5A5A40] font-bold shadow-sm active:scale-95 transition-transform"
          title="الإشعارات والتنبيهات"
        >
          <Bell className="h-4 w-4" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white ring-2 ring-white">
              {unreadNotificationsCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setIsCreatePostOpen(true)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5A5A40] text-white font-bold shadow-sm active:scale-95 transition-transform"
          title="إضافة منشور جديد"
        >
          <Plus className="h-5 w-5" />
        </button>

        <button
          onClick={() => setIsInviteModalOpen(true)}
          className="flex h-9 items-center gap-1 rounded-full border border-[#E5E2D9] bg-white px-2.5 text-xs font-bold text-[#5A5A40] active:scale-95 transition-all shadow-sm"
          title="دعوة فرد للعائلة"
        >
          <Users className="h-3.5 w-3.5" />
          <span>دعوة</span>
        </button>

        {/* Current User Avatar */}
        <div 
          onClick={() => setActiveTab('profile')}
          className="relative cursor-pointer shrink-0"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.arabicName || currentUser.name}
            className="h-9 w-9 rounded-full object-cover ring-2 ring-[#5A5A40]/40"
          />
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
        </div>
      </div>
    </header>
  );
};


