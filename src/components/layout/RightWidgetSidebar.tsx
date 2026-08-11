import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Cake, Calendar, UserCheck, RefreshCw, ChevronLeft } from 'lucide-react';

export const RightWidgetSidebar: React.FC = () => {
  const { users, currentUser, setCurrentUser, events, setActiveTab, resetToDemoData } = useFamily();

  // Upcoming Birthdays
  const birthdayUsers = users.slice(0, 3);

  // Upcoming Events
  const upcomingEvents = events.slice(0, 3);

  return (
    <aside className="hidden lg:flex h-screen w-80 flex-col gap-5 border-r border-[#E5E2D9] bg-[#FAF9F6] p-5 sticky top-0 overflow-y-auto shrink-0 text-[#2D2A26]">
      
      {/* 1. Quick Member Switcher (اختيار الحساب التجريبي) */}
      <div className="rounded-3xl border border-[#E5E2D9] bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#E5E2D9]">
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#5A5A40]">
            <UserCheck className="h-3.5 w-3.5 text-[#5A5A40]" />
            تبديل شخصية التجربة
          </span>
          <button
            onClick={resetToDemoData}
            title="إعادة ضبط البيانات"
            className="flex items-center gap-1 text-[10px] font-bold text-[#5A5A40] hover:text-[#2D2A26] transition-colors"
          >
            <RefreshCw className="h-3 w-3" />
            <span>إعادة ضبط</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {users.map((u) => {
            const isSelected = u.id === currentUser.id;
            return (
              <button
                key={u.id}
                onClick={() => setCurrentUser(u)}
                className={`flex items-center gap-2 rounded-2xl p-1.5 text-right transition-all ${
                  isSelected
                    ? 'bg-[#5A5A40] text-white shadow-sm'
                    : 'bg-[#F5F5F0] hover:bg-[#EAE8E0] text-[#2D2A26] border border-[#E5E2D9]'
                }`}
              >
                <img src={u.avatar} alt={u.arabicName || u.name} className="h-7 w-7 rounded-full object-cover shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-bold">{(u.arabicName || u.name).split(' ')[0]}</p>
                  <p className={`truncate text-[9px] ${isSelected ? 'text-stone-200' : 'text-[#A09D94]'}`}>
                    {u.arabicRelationTitle || u.relationTitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Upcoming Family Birthdays (أعياد ميلاد العائلة) */}
      <div className="rounded-3xl border border-[#E5E2D9] bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#5A5A40] font-bold text-xs">
            <Cake className="h-4 w-4 text-[#C4A484]" />
            <span>أعياد الميلاد القادمة</span>
          </div>
        </div>

        <div className="space-y-2">
          {birthdayUsers.map((u) => (
            <div key={u.id} className="flex items-center justify-between rounded-2xl bg-[#F5F5F0] p-2.5 border border-[#E5E2D9]">
              <div className="flex items-center gap-2.5">
                <img src={u.avatar} alt={u.arabicName || u.name} className="h-8 w-8 rounded-full object-cover ring-1 ring-[#5A5A40]/20" />
                <div>
                  <p className="text-xs font-bold text-[#2D2A26]">{u.arabicName || u.name}</p>
                  <p className="text-[10px] text-[#A09D94] font-medium">{u.arabicRelationTitle || u.relationTitle}</p>
                </div>
              </div>
              <span className="rounded-full bg-[#EAE8E0] px-2.5 py-1 text-[10px] font-bold text-[#5A5A40]">
                {u.birthDate.slice(5)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Upcoming Family Events (المناسبات واللقاءات) */}
      <div className="rounded-3xl border border-[#E5E2D9] bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#5A5A40] font-bold text-xs">
            <Calendar className="h-4 w-4 text-[#8C9A8E]" />
            <span>المناسبات القادمة</span>
          </div>
          <button
            onClick={() => setActiveTab('calendar')}
            className="flex items-center gap-0.5 text-[11px] text-[#5A5A40] hover:underline font-bold"
          >
            <span>عرض الكل</span>
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-2">
          {upcomingEvents.map((ev) => (
            <div 
              key={ev.id}
              onClick={() => setActiveTab('calendar')}
              className="cursor-pointer flex items-center gap-3 rounded-2xl bg-[#F5F5F0] p-2.5 border border-[#E5E2D9] hover:bg-[#EAE8E0] transition-all"
            >
              <div className="bg-white p-2 rounded-xl text-center min-w-[44px] shadow-sm border border-[#E5E2D9]">
                <p className="text-[9px] font-bold text-[#A09D94]">{ev.date.slice(5, 7)}</p>
                <p className="text-base font-bold text-[#5A5A40]">{ev.date.slice(8)}</p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#2D2A26] truncate">{ev.arabicTitle || ev.title}</p>
                <p className="text-[10px] text-[#A09D94] truncate">{ev.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Heritage Quote Card */}
      <div className="mt-auto bg-[#5A5A40] text-white p-4 rounded-3xl shadow-md relative overflow-hidden space-y-2">
        <p className="text-base font-serif font-bold text-amber-100">«خيركم خيركم لأهله»</p>
        <p className="text-xs text-stone-200 leading-relaxed">
          صلة الرحم، التكاتف، وحفظ تاريخ وذكريات العائلة للأجيال القادمة.
        </p>
        <div className="pt-2 border-t border-white/20 flex justify-between items-center text-[10px] text-stone-300 font-serif">
          <span>تطبيق بيت العائلة</span>
          <span className="text-amber-200">الرابطة الأسرية</span>
        </div>
      </div>

    </aside>
  );
};
