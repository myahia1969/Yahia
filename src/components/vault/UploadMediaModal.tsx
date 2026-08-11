import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { ArchiveMediaType, EraTag } from '../../types';
import { X, Archive, Image, Mic, FileText, Plus } from 'lucide-react';

export const UploadMediaModal: React.FC = () => {
  const { isUploadMediaOpen, setIsUploadMediaOpen, addArchiveItem, currentUser } = useFamily();

  const [title, setTitle] = useState('');
  const [arabicTitle, setArabicTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [type, setType] = useState<ArchiveMediaType>('photo');
  const [era, setEra] = useState<EraTag>('1970s');
  const [branchTag, setBranchTag] = useState('Main Branch');
  const [occasion, setOccasion] = useState('مناسبات وأعياد');
  const [albumName, setAlbumName] = useState('ألبوم الأعياد والمناسبات');

  if (!isUploadMediaOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!arabicTitle.trim() && !title.trim()) return;

    addArchiveItem({
      title: title.trim() || arabicTitle.trim(),
      arabicTitle: arabicTitle.trim() || title.trim(),
      description: description.trim(),
      mediaUrl: mediaUrl.trim() || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000&auto=format&fit=crop&q=80',
      type,
      era,
      taggedUserIds: [currentUser.id],
      branchTag,
      occasion,
      albumName
    });

    setTitle('');
    setArabicTitle('');
    setDescription('');
    setMediaUrl('');
    setIsUploadMediaOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2A26]/40 backdrop-blur-md overflow-y-auto text-[#2D2A26]">
      <div className="relative w-full max-w-lg rounded-[32px] border border-[#E5E2D9] bg-white p-6 shadow-2xl space-y-4 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3">
          <div className="flex items-center gap-2">
            <Archive className="h-5 w-5 text-[#5A5A40]" />
            <h3 className="text-lg font-serif font-bold text-[#2D2A26]">أرشفة ذكرى في الخزانة العائلية</h3>
          </div>
          <button
            onClick={() => setIsUploadMediaOpen(false)}
            className="rounded-full p-1.5 text-[#A09D94] hover:bg-[#F5F5F0] hover:text-[#2D2A26]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">عنوان الذكرى (عربي)</label>
              <input
                type="text"
                required
                placeholder="مثال: دكان الجد إبراهيم الأول (1968)"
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
                placeholder="e.g. Grandfather's First Shop"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">المناسبة العائلية</label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              >
                <option value="مناسبات وأعياد">مناسبات وأعياد 🎉</option>
                <option value="لقاء عائلي">لقاء عائلي وديوانية ☕</option>
                <option value="تخرج ونجاح">تخرج ونجاح 🎓</option>
                <option value="رحلات وسفر">رحلات وسفر ✈️</option>
                <option value="زفاف وتقاليد">زفاف وتقاليد 💍</option>
                <option value="تراث ووثائق">تراث ووثائق 📜</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">اسم الألبوم العائلي</label>
              <input
                type="text"
                placeholder="مثال: ألبوم الأعياد والمناسبات..."
                value={albumName}
                onChange={(e) => setAlbumName(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">الحقبة الزمنية / العقد</label>
              <select
                value={era}
                onChange={(e) => setEra(e.target.value as EraTag)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              >
                <option value="1950s">خمسينيات القرن الماضي (1950s)</option>
                <option value="1970s">سبعينيات القرن الماضي (1970s)</option>
                <option value="1990s">تسعينيات القرن الماضي (1990s)</option>
                <option value="2000s">حقبة الألفية (2000s)</option>
                <option value="2010s">العقد الماضي (2010s)</option>
                <option value="Present">الوقت الحالي</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A5A40] mb-1">نوع المحتوى</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ArchiveMediaType)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              >
                <option value="photo">صورة تاريخية 📷</option>
                <option value="audio_story">قصة صوتية شفهية 🎙️</option>
                <option value="document">وثيقة تاريخية / رسالة 📜</option>
                <option value="video">مقطع فيديو عائلي 🎥</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5A5A40] mb-1">رابط الصورة أو الملف</label>
            <input
              type="text"
              placeholder="ضع رابط الصورة أو الملف الصوتي..."
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5A5A40] mb-1">قصة وخلفية هذه الذكرى</label>
            <textarea
              rows={3}
              placeholder="اشرح المناسبة، من التقط الصورة، أو تفاصيل القصة الشفهية..."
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
            <span>حفظ الذكرى في الأرشيف العائلي</span>
          </button>

        </form>

      </div>
    </div>
  );
};
