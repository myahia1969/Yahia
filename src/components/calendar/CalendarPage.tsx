import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { AddEventModal } from './AddEventModal';
import { EventCategory } from '../../types';
import { 
  Calendar, MapPin, Clock, Users, Plus, Check, X, 
  HelpCircle, Share2, ExternalLink, Sparkles, Cake 
} from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const { events, currentUser, toggleRsvp, setIsAddEventOpen } = useFamily();
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const filteredEvents = events.filter(e => selectedCat === 'all' || e.category === selectedCat);

  const getCategoryBadge = (cat: EventCategory) => {
    switch(cat) {
      case 'birthday': return { label: 'Birthday 🎂', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
      case 'anniversary': return { label: 'Anniversary 💍', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' };
      case 'gathering': return { label: 'Gathering 🏡', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
      case 'wedding': return { label: 'Wedding 🎉', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' };
      default: return { label: 'Event 📅', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' };
    }
  };

  return (
    <div className="space-y-6 pb-20 text-[#2D2A26]">
      
      {/* Banner */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#E5E2D9] bg-white p-6 md:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="rounded-full bg-[#EAE8E0] px-3.5 py-1 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9]">
              التقويم العائلي والتجمعات
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#2D2A26] tracking-tight">
              المناسبات العائلية وتأكيد الحضور
            </h2>
            <p className="text-xs md:text-sm text-[#4A4740] max-w-lg leading-relaxed">
              تابع أعياد الميلاد، حفلات الزفاف، واللقاءات العائلية الدورية. تأكيد الحضور فورياً مع الجميع.
            </p>
          </div>

          <button
            onClick={() => setIsAddEventOpen(true)}
            className="flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] px-6 py-3 text-xs md:text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] active:scale-95 transition-all shrink-0"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
            <span>جدولة مناسبة جديدة</span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'all', label: 'جميع المناسبات' },
          { id: 'birthday', label: 'أعياد ميلاد 🎂' },
          { id: 'anniversary', label: 'ذكرى سنوية 💍' },
          { id: 'gathering', label: 'تجمع عائلي 🏡' },
          { id: 'wedding', label: 'حفل زفاف 🎉' }
        ].map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedCat(c.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              selectedCat === c.id
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'bg-white text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredEvents.map(event => {
          const badge = getCategoryBadge(event.category);
          const currentRsvp = event.rsvps.find(r => r.userId === currentUser.id);
          const attendingCount = event.rsvps.filter(r => r.status === 'attending').length;

          return (
            <div key={event.id} className="rounded-[32px] border border-[#E5E2D9] bg-white overflow-hidden shadow-sm hover:border-[#5A5A40] transition-all space-y-4 p-6">
              
              {/* Event Cover Photo if available */}
              {event.coverImage && (
                <div className="relative h-40 overflow-hidden rounded-2xl border border-[#E5E2D9] -mx-1 -mt-1">
                  <img src={event.coverImage} alt={event.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold bg-white/90 text-[#2D2A26] border border-[#E5E2D9] backdrop-blur-md shadow-sm">
                    {badge.label}
                  </span>
                </div>
              )}

              {/* Title & Date Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif font-bold text-[#2D2A26] text-lg">{event.title}</h3>
                  <p className="font-serif text-xs text-[#5A5A40] font-semibold">{event.arabicTitle}</p>
                </div>
              </div>

              {/* Event Metadata */}
              <div className="space-y-2 text-xs text-[#4A4740] bg-[#FAF9F6] p-3.5 rounded-2xl border border-[#E5E2D9]">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#5A5A40] shrink-0" />
                  <span className="font-bold text-[#2D2A26]">{event.date}</span>
                  <span>at</span>
                  <span className="font-mono">{event.time}</span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#5A5A40] shrink-0" />
                  <span>{event.location}</span>
                </div>
              </div>

              {/* Description */}
              {event.description && (
                <p className="text-xs text-[#4A4740] leading-relaxed">
                  {event.description}
                </p>
              )}

              {/* Attendees List */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs font-semibold text-[#5A5A40]">
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#5A5A40]" />
                    <span>{attendingCount} Attending</span>
                  </span>
                  <span className="text-[10px] text-[#A09D94]">Organized by {event.createdByName}</span>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {event.rsvps.map(rsvp => (
                    <div key={rsvp.userId} className="relative group" title={`${rsvp.userName} (${rsvp.status})`}>
                      <img src={rsvp.userAvatar} alt={rsvp.userName} className="h-8 w-8 rounded-full object-cover ring-2 ring-[#E5E2D9]" />
                      <span className={`absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[8px] font-bold text-white ${
                        rsvp.status === 'attending' ? 'bg-emerald-600' : rsvp.status === 'maybe' ? 'bg-[#5A5A40]' : 'bg-red-500'
                      }`}>
                        {rsvp.status === 'attending' ? '✓' : '?'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RSVP Action Bar */}
              <div className="pt-3 border-t border-[#E5E2D9] flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#5A5A40]">تأكيد الحضور:</span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => toggleRsvp(event.id, 'attending')}
                    className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      currentRsvp?.status === 'attending'
                        ? 'bg-[#5A5A40] text-white shadow-sm'
                        : 'bg-[#FAF9F6] text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" /> سأحضر إن شاء الله
                  </button>

                  <button
                    onClick={() => toggleRsvp(event.id, 'maybe')}
                    className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      currentRsvp?.status === 'maybe'
                        ? 'bg-[#C4A484] text-white shadow-sm'
                        : 'bg-[#FAF9F6] text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
                    }`}
                  >
                    <HelpCircle className="h-3.5 w-3.5" /> ربما
                  </button>

                  <button
                    onClick={() => toggleRsvp(event.id, 'declined')}
                    className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      currentRsvp?.status === 'declined'
                        ? 'bg-rose-700 text-white shadow-sm'
                        : 'bg-[#FAF9F6] text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
                    }`}
                  >
                    <X className="h-3.5 w-3.5" /> اعتذار
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      <AddEventModal />

    </div>
  );
};
