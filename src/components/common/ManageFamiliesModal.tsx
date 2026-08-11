import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { 
  Building, Plus, Trash2, Check, X, Shield, Users, 
  Sparkles, Calendar, Image as ImageIcon, HeartHandshake, AlertTriangle 
} from 'lucide-react';

export const ManageFamiliesModal: React.FC = () => {
  const { 
    families, activeFamilyId, isManageFamiliesOpen, setIsManageFamiliesOpen,
    addFamily, deleteFamily, switchFamily 
  } = useFamily();

  const [mode, setMode] = useState<'list' | 'add'>('list');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // New Family Form state
  const [arabicName, setArabicName] = useState('');
  const [englishName, setEnglishName] = useState('');
  const [patriarchName, setPatriarchName] = useState('');
  const [createdYear, setCreatedYear] = useState<number>(new Date().getFullYear());
  const [arabicMotto, setArabicMotto] = useState('');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=80');

  if (!isManageFamiliesOpen) return null;

  const handleCreateFamily = (e: React.FormEvent) => {
    e.preventDefault();
    if (!arabicName.trim()) return;

    addFamily({
      name: englishName.trim() || arabicName.trim(),
      arabicName: arabicName.trim(),
      patriarchName: patriarchName.trim() || 'عميد العائلة',
      createdYear: Number(createdYear) || 2026,
      motto: 'United in family love and values.',
      arabicMotto: arabicMotto.trim() || 'مجتمعون على المحبة والتكاتف الأسرى الدائم.',
      coverImage: coverImage.trim() || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=80',
      familyCode: `FAM-${Math.floor(1000 + Math.random() * 9000)}`
    });

    // Reset Form
    setArabicName('');
    setEnglishName('');
    setPatriarchName('');
    setArabicMotto('');
    setMode('list');
  };

  const handleDelete = (id: string) => {
    deleteFamily(id);
    setDeleteConfirmId(null);
  };

  const presetCovers = [
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-xl rounded-[32px] border border-[#E5E2D9] bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-[#2D2A26]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] p-5 bg-[#FAF9F6]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5A5A40] text-white shadow-md">
              <Building className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#2D2A26]">إدارة وإضافة العائلات</h3>
              <p className="text-xs text-[#A09D94]">التنقل بين العائلات، إضافة عائلة جديدة، أو إلغاء وحذف عائلة</p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsManageFamiliesOpen(false);
              setMode('list');
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAE8E0] text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Sub Header Navigation */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] px-5 py-3 bg-white text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMode('list')}
              className={`rounded-full px-4 py-1.5 font-bold transition-all ${
                mode === 'list'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-[#F5F5F0] text-[#5A5A40] hover:bg-[#EAE8E0]'
              }`}
            >
              قائمة العائلات ({families.length})
            </button>
            <button
              onClick={() => setMode('add')}
              className={`flex items-center gap-1 rounded-full px-4 py-1.5 font-bold transition-all ${
                mode === 'add'
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-[#F5F5F0] text-[#5A5A40] hover:bg-[#EAE8E0]'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>إضافة عائلة جديدة</span>
            </button>
          </div>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {mode === 'list' ? (
            <div className="space-y-4">
              {families.map((fam) => {
                const isActive = fam.id === activeFamilyId;
                const isDeleting = deleteConfirmId === fam.id;

                return (
                  <div 
                    key={fam.id}
                    className={`relative overflow-hidden rounded-2xl border transition-all ${
                      isActive 
                        ? 'border-[#5A5A40] bg-[#FAF9F6] ring-2 ring-[#5A5A40]/20 shadow-md' 
                        : 'border-[#E5E2D9] bg-white hover:border-[#A09D94]'
                    }`}
                  >
                    {/* Cover Header */}
                    <div className="h-20 w-full relative bg-slate-200">
                      <img src={fam.coverImage} alt={fam.arabicName} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-2 right-3 left-3 flex items-center justify-between text-white">
                        <span className="font-serif font-bold text-base">{fam.arabicName}</span>
                        <span className="text-[10px] bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full">
                          تأسست {fam.createdYear}
                        </span>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="p-4 flex items-center justify-between gap-3 text-xs">
                      <div className="space-y-1">
                        <p className="text-[#A09D94] flex items-center gap-1">
                          <Shield className="h-3.5 w-3.5 text-[#5A5A40]" />
                          <span>عميد العائلة: <strong className="text-[#2D2A26]">{fam.patriarchName}</strong></span>
                        </p>
                        <p className="text-[#A09D94] flex items-center gap-1">
                          <HeartHandshake className="h-3.5 w-3.5 text-[#5A5A40]" />
                          <span>{fam.arabicMotto}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {!isActive ? (
                          <button
                            onClick={() => switchFamily(fam.id)}
                            className="flex items-center gap-1 rounded-full bg-[#5A5A40] text-white px-3 py-1.5 font-bold hover:bg-[#4A4A34] transition-all shadow-sm active:scale-95"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>اختيار وتفعيل</span>
                          </button>
                        ) : (
                          <span className="flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 font-bold">
                            <Check className="h-3.5 w-3.5" />
                            <span>العائلة النشطة</span>
                          </span>
                        )}

                        {/* Delete / Cancel Family Button */}
                        <button
                          onClick={() => setDeleteConfirmId(isDeleting ? null : fam.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all border border-rose-200"
                          title="إلغاء أو حذف العائلة"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Delete Confirmation Box */}
                    {isDeleting && (
                      <div className="border-t border-rose-200 bg-rose-50/90 p-3 text-xs flex items-center justify-between gap-2 animate-fadeIn">
                        <div className="flex items-center gap-1.5 text-rose-800 font-bold">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          <span>هل أنت تأكد من إلغاء/حذف "{fam.arabicName}"؟</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDelete(fam.id)}
                            className="rounded-full bg-rose-600 text-white px-3 py-1 font-bold hover:bg-rose-700 transition-colors"
                          >
                            تأكيد الحذف
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="rounded-full bg-white text-[#2D2A26] border border-[#E5E2D9] px-3 py-1 font-bold hover:bg-[#F5F5F0]"
                          >
                            إلغاء
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* ADD NEW FAMILY FORM */
            <form onSubmit={handleCreateFamily} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-[#2D2A26] mb-1">
                  اسم العائلة بالعربية <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: عائلة يحيى، عائلة آل الشيخ..."
                  value={arabicName}
                  onChange={(e) => setArabicName(e.target.value)}
                  className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 text-sm focus:border-[#5A5A40] focus:outline-none focus:ring-1 focus:ring-[#5A5A40]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#2D2A26] mb-1">
                    اسم العائلة بالإنجليزية
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. The Yahya Family"
                    value={englishName}
                    onChange={(e) => setEnglishName(e.target.value)}
                    className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 focus:border-[#5A5A40] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#2D2A26] mb-1">
                    سنة التأسيس / النشأة
                  </label>
                  <input
                    type="number"
                    value={createdYear}
                    onChange={(e) => setCreatedYear(parseInt(e.target.value) || 2026)}
                    className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 focus:border-[#5A5A40] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#2D2A26] mb-1">
                  اسم عميد العائلة / الجد الأكبر
                </label>
                <input
                  type="text"
                  placeholder="مثال: الشيخ إبراهيم يحيى"
                  value={patriarchName}
                  onChange={(e) => setPatriarchName(e.target.value)}
                  className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 focus:border-[#5A5A40] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#2D2A26] mb-1">
                  الشعار أو المقولة العائلية
                </label>
                <input
                  type="text"
                  placeholder="مثال: مجتمعون على المحبة، الحكمة، والتكاتف الدائم."
                  value={arabicMotto}
                  onChange={(e) => setArabicMotto(e.target.value)}
                  className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 focus:border-[#5A5A40] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-[#2D2A26] mb-1">
                  صورة غلاف العائلة (رابط)
                </label>
                <input
                  type="url"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] px-4 py-2.5 focus:border-[#5A5A40] focus:outline-none text-left ltr"
                />

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[11px] text-[#A09D94] font-bold">صور مقترحة:</span>
                  {presetCovers.map((cover, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCoverImage(cover)}
                      className="h-7 w-12 rounded-lg overflow-hidden border border-[#E5E2D9] hover:ring-2 hover:ring-[#5A5A40] transition-all"
                    >
                      <img src={cover} alt="Preset" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setMode('list')}
                  className="rounded-full bg-[#F5F5F0] text-[#2D2A26] px-4 py-2 font-bold hover:bg-[#EAE8E0]"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-full bg-[#5A5A40] text-white px-5 py-2 font-bold hover:bg-[#4A4A34] shadow-md active:scale-95 transition-all"
                >
                  <Plus className="h-4 w-4" />
                  <span>حفظ وإضافة العائلة</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Modal Footer */}
        <div className="border-t border-[#E5E2D9] p-3.5 bg-[#FAF9F6] flex items-center justify-between text-xs text-[#A09D94]">
          <span>يمكنك الانتقال بين العائلات المختلفة وسجلاتهم بحرية.</span>
          <button
            onClick={() => setIsManageFamiliesOpen(false)}
            className="font-bold text-[#5A5A40] hover:underline"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
