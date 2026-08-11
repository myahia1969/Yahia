import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { ArabicFont } from '../../types';
import { Type, Check } from 'lucide-react';

interface FontOption {
  id: ArabicFont;
  name: string;
  englishName: string;
  fontClass: string;
  description: string;
}

const FONT_OPTIONS: FontOption[] = [
  {
    id: 'cairo',
    name: 'خط كايرو (Cairo)',
    englishName: 'Cairo',
    fontClass: 'font-cairo',
    description: 'خط عصري ممتاز جداً للهواتف الذكية وأجهزة الكمبيوتر'
  },
  {
    id: 'tajawal',
    name: 'خط تجوَّل (Tajawal)',
    englishName: 'Tajawal',
    fontClass: 'font-tajawal',
    description: 'خط هندسي ناعم ومريح للعين في القراءة الممتدة'
  },
  {
    id: 'alexandria',
    name: 'خط الإسكندرية (Alexandria)',
    englishName: 'Alexandria',
    fontClass: 'font-alexandria',
    description: 'خط رقمي حديث عالي الوضوح والدقة للشاشات'
  },
  {
    id: 'amiri',
    name: 'الخط الأميري الأصيل (Amiri)',
    englishName: 'Amiri',
    fontClass: 'font-amiri',
    description: 'خط عربي كلاسيكي فاخر مستوحى من التراث والخط العربي'
  }
];

export const FontSelector: React.FC = () => {
  const { selectedFont, setSelectedFont } = useFamily();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-[#E5E2D9] bg-white px-3.5 py-1.5 text-xs font-bold text-[#5A5A40] shadow-sm hover:bg-[#EAE8E0] active:scale-95 transition-all"
        title="تغيير خط التطبيق"
      >
        <Type className="h-4 w-4 text-[#5A5A40]" />
        <span>الخط: {FONT_OPTIONS.find(f => f.id === selectedFont)?.englishName || 'Cairo'}</span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

          {/* Dropdown Menu */}
          <div className="absolute left-0 sm:left-auto right-0 mt-2 z-50 w-80 sm:w-88 rounded-3xl border border-[#E5E2D9] bg-white p-4 shadow-xl text-[#2D2A26] space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E2D9]">
              <div className="flex items-center gap-2">
                <Type className="h-4 w-4 text-[#5A5A40]" />
                <h4 className="text-sm font-bold text-[#2D2A26]">اختر خط التطبيق</h4>
              </div>
              <span className="text-[10px] text-[#A09D94] font-medium">كمبيوتر وهاتف</span>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto no-scrollbar">
              {FONT_OPTIONS.map((font) => {
                const isSelected = selectedFont === font.id;
                return (
                  <button
                    key={font.id}
                    onClick={() => {
                      setSelectedFont(font.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-right p-3 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'border-[#5A5A40] bg-[#FAF9F6] ring-1 ring-[#5A5A40]/30'
                        : 'border-[#E5E2D9] hover:bg-[#F5F5F0]'
                    }`}
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <p className={`text-sm font-bold text-[#2D2A26] ${font.fontClass}`}>
                        {font.name}
                      </p>
                      <p className={`text-xs text-[#5A5A40] ${font.fontClass}`}>
                        «بسم الله الرحمن الرحيم - بيت العائلة»
                      </p>
                      <p className="text-[10px] text-[#A09D94] leading-normal">
                        {font.description}
                      </p>
                    </div>

                    {isSelected && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#5A5A40] text-white shrink-0 mt-0.5">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
