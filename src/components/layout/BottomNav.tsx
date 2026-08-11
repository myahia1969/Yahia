import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { ActiveTab } from '../../types';
import { Home, GitFork, MessageSquare, Calendar, Archive, Code2, User } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, channels } = useFamily();

  const totalUnreadChat = channels.reduce((acc, c) => acc + c.unreadCount, 0);

  const navItems: { id: ActiveTab; label: string; arabicLabel: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'feed', label: 'Feed', arabicLabel: 'الرئيسية', icon: <Home className="h-5 w-5" /> },
    { id: 'tree', label: 'Tree', arabicLabel: 'الشجرة', icon: <GitFork className="h-5 w-5" /> },
    { id: 'chat', label: 'Chat', arabicLabel: 'المحادثة', icon: <MessageSquare className="h-5 w-5" />, badge: totalUnreadChat },
    { id: 'calendar', label: 'Events', arabicLabel: 'التقويم', icon: <Calendar className="h-5 w-5" /> },
    { id: 'vault', label: 'Vault', arabicLabel: 'الأرشيف', icon: <Archive className="h-5 w-5" /> },
    { id: 'schema', label: 'SQL', arabicLabel: 'البيانات', icon: <Code2 className="h-5 w-5" /> }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E5E2D9] bg-[#FAF9F6]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden text-[#2D2A26]">
      <div className="flex h-16 items-center justify-around px-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2 transition-all active:scale-90 ${
                isActive ? 'text-[#5A5A40] font-bold' : 'text-[#A09D94] hover:text-[#2D2A26]'
              }`}
            >
              {isActive && (
                <span className="absolute -top-3 h-1 w-8 rounded-full bg-[#5A5A40] shadow-sm" />
              )}
              
              <div className="relative">
                {item.icon}
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C4A484] text-[10px] font-extrabold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </div>

              <span className="mt-1 text-[11px] font-bold tracking-tight">
                {item.arabicLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
