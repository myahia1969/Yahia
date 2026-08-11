import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { EventCategory } from '../../types';
import { X, Calendar, MapPin, Clock, Image, Plus } from 'lucide-react';

export const AddEventModal: React.FC = () => {
  const { isAddEventOpen, setIsAddEventOpen, addEvent } = useFamily();

  const [title, setTitle] = useState('');
  const [arabicTitle, setArabicTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('2026-09-15');
  const [time, setTime] = useState('19:30');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<EventCategory>('gathering');
  const [isRecurring, setIsRecurring] = useState(true);
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=80');

  if (!isAddEventOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    addEvent({
      title,
      arabicTitle: arabicTitle || title,
      description,
      date,
      time,
      location,
      category,
      isRecurring,
      coverImage
    });

    setTitle('');
    setArabicTitle('');
    setDescription('');
    setIsAddEventOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2A26]/40 backdrop-blur-md overflow-y-auto text-[#2D2A26]">
      <div className="relative w-full max-w-lg rounded-[32px] border border-[#E5E2D9] bg-white p-6 shadow-2xl space-y-4 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-[#5A5A40]" />
            <h3 className="text-lg font-serif font-bold text-[#2D2A26]">جدولة مناسبة عائلية</h3>
          </div>
          <button
            onClick={() => setIsAddEventOpen(false)}
            className="rounded-full p-1.5 text-[#A09D94] hover:bg-[#F5F5F0] hover:text-[#2D2A26]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">عنوان المناسبة (عربي)</label>
              <input
                type="text"
                required
                placeholder="مثال: رحلة العائلة السنوية"
                value={arabicTitle}
                onChange={(e) => {
                  setArabicTitle(e.target.value);
                  if (!title) setTitle(e.target.value);
                }}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">العنوان بالإنجليزي (اختياري)</label>
              <input
                type="text"
                placeholder="e.g. Annual Family Retreat"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">التاريخ</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">الوقت</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">تصنيف المناسبة</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              >
                <option value="birthday">عيد ميلاد 🎂</option>
                <option value="anniversary">ذكرى زواج 💍</option>
                <option value="gathering">تجمع عائلي 🏡</option>
                <option value="wedding">حفل زفاف 🎉</option>
                <option value="holiday">عيد / مناسبة دينية 🌙</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">المكان / العنوان</label>
              <input
                type="text"
                placeholder="مثال: بيت الجد، جدة"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5A5A40] mb-1">الوصف والتفاصيل</label>
            <textarea
              rows={3}
              placeholder="اكتب تفاصيل المناسبة، جدول العشاء، أو أي ملاحظات..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-2xl border border-[#E5E2D9] bg-[#F5F5F0] p-3 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] py-3 text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] transition-all active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span>إضافة المناسبة للتقويم العائلي</span>
          </button>

        </form>

      </div>
    </div>
  );
};
