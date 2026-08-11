import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { 
  Bell, Check, Trash2, MessageSquare, Calendar, Sparkles, X, 
  ExternalLink, CheckCheck, Clock 
} from 'lucide-react';
import { NotificationType } from '../../types';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({ isOpen, onClose }) => {
  const { 
    notifications, unreadNotificationsCount, markNotificationAsRead, 
    markAllNotificationsAsRead, clearNotifications, setActiveTab,
    simulateIncomingComment, simulateIncomingEvent
  } = useFamily();

  const [filter, setFilter] = useState<'all' | 'unread' | 'comments' | 'events'>('all');

  if (!isOpen) return null;

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.isRead;
    if (filter === 'comments') return n.type === 'comment';
    if (filter === 'events') return n.type === 'event';
    return true;
  });

  const getIcon = (type: NotificationType) => {
    switch (type) {
      case 'comment':
        return <MessageSquare className="h-4 w-4 text-[#C4A484]" />;
      case 'event':
        return <Calendar className="h-4 w-4 text-[#8C9A8E]" />;
      case 'post':
        return <Sparkles className="h-4 w-4 text-[#5A5A40]" />;
      default:
        return <Bell className="h-4 w-4 text-[#5A5A40]" />;
    }
  };

  const handleNotificationClick = (n: typeof notifications[0]) => {
    markNotificationAsRead(n.id);
    if (n.linkTab) {
      setActiveTab(n.linkTab);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-lg rounded-[32px] border border-[#E5E2D9] bg-white shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-[#2D2A26]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] p-5 bg-[#FAF9F6]">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-[#5A5A40] text-white shadow-md">
              <Bell className="h-5 w-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-extrabold text-white ring-2 ring-white">
                  {unreadNotificationsCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#2D2A26]">إشعارات عائلة يحيى</h3>
              <p className="text-xs text-[#A09D94]">
                {unreadNotificationsCount > 0 
                  ? `لديك ${unreadNotificationsCount} إشعار جديد غير مقروء` 
                  : 'جميع الإشعارات مقروءة'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAE8E0] text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Action Bar & Quick Filter Tabs */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] px-5 py-3 bg-white text-xs gap-2 overflow-x-auto">
          <div className="flex items-center gap-1 shrink-0">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'unread', label: `غير مقروء (${unreadNotificationsCount})` },
              { id: 'comments', label: 'تعليقات' },
              { id: 'events', label: 'مناسبات' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`rounded-full px-3 py-1.5 font-bold transition-all ${
                  filter === tab.id
                    ? 'bg-[#5A5A40] text-white shadow-sm'
                    : 'bg-[#F5F5F0] text-[#5A5A40] hover:bg-[#EAE8E0]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {unreadNotificationsCount > 0 && (
              <button
                onClick={markAllNotificationsAsRead}
                className="flex items-center gap-1 font-bold text-[#5A5A40] hover:text-[#2D2A26] transition-colors"
                title="تحديد الكل كمقروء"
              >
                <CheckCheck className="h-4 w-4" />
                <span className="hidden sm:inline">مقروء للكل</span>
              </button>
            )}

            {notifications.length > 0 && (
              <button
                onClick={clearNotifications}
                className="flex items-center gap-1 font-bold text-rose-600 hover:text-rose-800 transition-colors"
                title="مسح كافة الإشعارات"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {filtered.length > 0 ? (
            filtered.map(n => (
              <div
                key={n.id}
                onClick={() => handleNotificationClick(n)}
                className={`cursor-pointer group flex items-start gap-3 rounded-2xl p-3.5 border transition-all ${
                  !n.isRead 
                    ? 'bg-[#FAF9F6] border-[#5A5A40]/40 shadow-sm' 
                    : 'bg-white border-[#E5E2D9] opacity-80 hover:opacity-100'
                }`}
              >
                <div className="relative shrink-0 pt-0.5">
                  {n.authorAvatar ? (
                    <img src={n.authorAvatar} alt={n.authorName || 'عضو'} className="h-9 w-9 rounded-full object-cover ring-2 ring-[#5A5A40]/30" />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#EAE8E0] border border-[#E5E2D9]">
                      {getIcon(n.type)}
                    </div>
                  )}

                  {!n.isRead && (
                    <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white animate-pulse" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-[#2D2A26] group-hover:text-[#5A5A40] transition-colors">
                      {n.title}
                    </h4>
                    <span className="text-[10px] text-[#A09D94] font-medium shrink-0 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(n.createdAt).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-[#4A4740] leading-relaxed">
                    {n.message}
                  </p>

                  <div className="mt-2 flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#5A5A40] group-hover:underline flex items-center gap-1">
                      <span>عرض التفاصيل</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>

                    {!n.isRead && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          markNotificationAsRead(n.id);
                        }}
                        className="text-[#A09D94] hover:text-[#5A5A40] font-bold"
                      >
                        تعليم كمقروء
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F5F0] text-[#5A5A40]">
                <Bell className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold text-[#2D2A26]">لا توجد إشعارات حالياً</p>
              <p className="text-xs text-[#A09D94]">عند تلقي تعليق جديد أو دعوة لمناسبة عائلية ستظهر التنبيهات هنا.</p>
            </div>
          )}
        </div>

        {/* Modal Footer / Interactive Test Simulations */}
        <div className="border-t border-[#E5E2D9] p-3.5 bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[11px] font-bold text-[#5A5A40]">تجربة الإشعارات التفاعلية:</span>
          <div className="flex items-center gap-2">
            <button
              onClick={simulateIncomingComment}
              className="flex items-center gap-1 rounded-full bg-white border border-[#E5E2D9] px-3 py-1.5 text-[11px] font-bold text-[#5A5A40] hover:bg-[#EAE8E0] active:scale-95 transition-all shadow-sm"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>تجربة تعليق</span>
            </button>
            <button
              onClick={simulateIncomingEvent}
              className="flex items-center gap-1 rounded-full bg-[#5A5A40] text-white px-3 py-1.5 text-[11px] font-bold hover:bg-[#4A4A34] active:scale-95 transition-all shadow-sm"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>تجربة دعوة مناسبة</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
