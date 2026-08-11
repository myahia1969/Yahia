import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Sun, Moon } from 'lucide-react';

interface DarkModeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export const DarkModeToggle: React.FC<DarkModeToggleProps> = ({ showLabel = false, className = '' }) => {
  const { darkMode, toggleDarkMode } = useFamily();

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className={`group relative flex items-center gap-2 rounded-full border border-[#E5E2D9] dark:border-[#38342E] bg-white dark:bg-[#22201C] px-3 py-1.5 text-xs font-bold text-[#5A5A40] dark:text-[#D6D3BF] shadow-sm hover:border-[#5A5A40] dark:hover:border-[#C5C3AD] transition-all active:scale-95 ${className}`}
      title={darkMode ? 'التبديل إلى الوضع النهاري (Light Mode)' : 'التبديل إلى الوضع الليلي (Dark Mode)'}
    >
      <div className="relative flex h-4 w-4 items-center justify-center">
        {darkMode ? (
          <Moon className="h-4 w-4 text-amber-300 fill-amber-300 transition-transform group-hover:rotate-12" />
        ) : (
          <Sun className="h-4 w-4 text-amber-500 fill-amber-500 transition-transform group-hover:rotate-45" />
        )}
      </div>

      {showLabel && (
        <span>{darkMode ? 'الوضع الليلي' : 'الوضع النهاري'}</span>
      )}
    </button>
  );
};
