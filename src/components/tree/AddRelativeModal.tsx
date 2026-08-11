import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { NodeRelationship } from '../../types';
import { X, UserPlus, GitFork, Image } from 'lucide-react';

export const AddRelativeModal: React.FC = () => {
  const { isAddNodeOpen, setIsAddNodeOpen, addTreeNode, treeNodes } = useFamily();

  const [name, setName] = useState('');
  const [arabicName, setArabicName] = useState('');
  const [relationship, setRelationship] = useState<NodeRelationship>('son');
  const [arabicRelationship, setArabicRelationship] = useState('ابن');
  const [generationLevel, setGenerationLevel] = useState<number>(3);
  const [birthYear, setBirthYear] = useState('1998');
  const [location, setLocation] = useState('Riyadh');
  const [occupation, setOccupation] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [parentId, setParentId] = useState<string>('');
  const [photo, setPhoto] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80');
  const [bio, setBio] = useState('');

  if (!isAddNodeOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !arabicName) return;

    addTreeNode({
      name,
      arabicName,
      relationship,
      arabicRelationship,
      generationLevel,
      parentIds: parentId ? [parentId] : [],
      childrenIds: [],
      birthYear,
      photo,
      bio,
      location,
      occupation,
      isLiving: true,
      gender
    });

    // Reset & Close
    setName('');
    setArabicName('');
    setIsAddNodeOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2A26]/40 backdrop-blur-md overflow-y-auto text-[#2D2A26]">
      <div className="relative w-full max-w-lg rounded-[32px] border border-[#E5E2D9] bg-white p-6 shadow-2xl space-y-4 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3">
          <div className="flex items-center gap-2">
            <GitFork className="h-5 w-5 text-[#5A5A40]" />
            <h3 className="text-lg font-serif font-bold text-[#2D2A26]">إضافة فرد جديد لشجرة العائلة</h3>
          </div>
          <button
            onClick={() => setIsAddNodeOpen(false)}
            className="rounded-full p-1.5 text-[#A09D94] hover:bg-[#F5F5F0] hover:text-[#2D2A26]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">الاسم بالعربي</label>
              <input
                type="text"
                required
                placeholder="مثال: فيصل بن عبد المحسن"
                value={arabicName}
                onChange={(e) => setArabicName(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">الاسم بالإنجليزية</label>
              <input
                type="text"
                required
                placeholder="مثال: Faisal Al-Sayed"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">صلة القرابة</label>
              <select
                value={relationship}
                onChange={(e) => {
                  const rel = e.target.value as NodeRelationship;
                  setRelationship(rel);
                  if (rel === 'father' || rel === 'mother') { setGenerationLevel(2); setArabicRelationship('والد/والدة'); }
                  else if (rel === 'son' || rel === 'daughter') { setGenerationLevel(3); setArabicRelationship('ابن/ابنة'); }
                  else if (rel === 'grandparent') { setGenerationLevel(1); setArabicRelationship('جد/جدة'); }
                }}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              >
                <option value="son">ابن</option>
                <option value="daughter">ابنة</option>
                <option value="father">أب / والد</option>
                <option value="mother">أم / والدة</option>
                <option value="spouse">زوج / زوجة</option>
                <option value="brother">أخ</option>
                <option value="sister">أخت</option>
                <option value="uncle">عم / خال</option>
                <option value="aunt">عمة / خالة</option>
                <option value="cousin">ابن عم / خال</option>
                <option value="grandparent">جد / جدة</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">مستوى الجيل</label>
              <select
                value={generationLevel}
                onChange={(e) => setGenerationLevel(Number(e.target.value))}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              >
                <option value={1}>الجيل الأول: الأجداد والرعيل الأول</option>
                <option value={2}>الجيل الثاني: الآباء والأعمام</option>
                <option value={3}>الجيل الثالث: الأحفاد والشباب</option>
                <option value={4}>الجيل الرابع: الأبناء الصغار</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">سنة الميلاد</label>
              <input
                type="text"
                placeholder="مثال: 1995"
                value={birthYear}
                onChange={(e) => setBirthYear(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">ربط بالوالد / الوالدة (اختياري)</label>
              <select
                value={parentId}
                onChange={(e) => setParentId(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              >
                <option value="">بدون (مستقل / رأس السلالة)</option>
                {treeNodes.map((n) => (
                  <option key={n.id} value={n.id}>{n.arabicName || n.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">المدينة / الإقامة</label>
              <input
                type="text"
                placeholder="مثال: الرياض، جدة، دبي"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5A5A40] mb-1">المهنة / التخصص</label>
              <input
                type="text"
                placeholder="مثال: مهندس، طالب، معلم"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5A5A40] mb-1">رابط الصورة الشخصية</label>
            <input
              type="text"
              value={photo}
              onChange={(e) => setPhoto(e.target.value)}
              className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] py-3 text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] transition-all active:scale-95"
          >
            <UserPlus className="h-4 w-4" />
            <span>حفظ القريب بالشجرة</span>
          </button>

        </form>

      </div>
    </div>
  );
};
