import React, { useState, useEffect } from 'react';
import { Smartphone, Download, X, Check, ShieldCheck } from 'lucide-react';

export const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      alert('لتثبيت تطبيق بيت العائلة على iPhone/iPad: اضغط على زر المشاركة -> "إضافة إلى الشاشة الرئيسية". على أجهزة Android/Chrome: اختر "تثبيت التطبيق" من قائمة المتصفح.');
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (isDismissed || isInstalled) return null;

  return (
    <div className="my-3 rounded-[24px] border border-[#E5E2D9] bg-white p-4 shadow-sm text-[#2D2A26]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#5A5A40] text-white font-bold text-lg shadow-sm">
            📲
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-serif font-bold text-[#2D2A26]">تثبيت تطبيق بيت العائلة</h4>
              <span className="rounded-full bg-[#EAE8E0] px-2 py-0.5 text-[10px] font-extrabold text-[#5A5A40] border border-[#E5E2D9]">
                تطبيق جوال PWA
              </span>
            </div>
            <p className="text-xs text-[#4A4740]">
              أضِف التطبيق للشاشة الرئيسية لهاتفك للوصول السريع وتلقي التنبيهات العائلية.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleInstallClick}
            className="flex items-center gap-1.5 rounded-full bg-[#5A5A40] px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-[#4A4A34] active:scale-95 transition-all"
          >
            <Download className="h-4 w-4 stroke-[2.5]" />
            <span>تثبيت الآن</span>
          </button>
          <button
            onClick={() => setIsDismissed(true)}
            className="rounded-full p-1 text-[#A09D94] hover:text-[#2D2A26] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
