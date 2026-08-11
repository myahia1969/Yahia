import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Shield, Copy, Check, QrCode, X, Send, UserPlus } from 'lucide-react';

export const InviteModal: React.FC = () => {
  const { family, isInviteModalOpen, setIsInviteModalOpen, triggerConfetti } = useFamily();
  const [copiedCode, setCopiedCode] = useState(false);
  const [invitedEmail, setInvitedEmail] = useState('');
  const [invitedRelation, setInvitedRelation] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  if (!isInviteModalOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(family.familyCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!invitedEmail) return;
    setSentSuccess(true);
    triggerConfetti();
    setTimeout(() => {
      setSentSuccess(false);
      setInvitedEmail('');
      setInvitedRelation('');
      setIsInviteModalOpen(false);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2A26]/40 backdrop-blur-md text-[#2D2A26]">
      <div className="relative w-full max-w-md rounded-[32px] border border-[#E5E2D9] bg-white p-6 shadow-2xl space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#5A5A40] text-white shadow-sm">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#2D2A26]">دعوة فرد من العائلة</h3>
              <p className="text-xs text-[#A09D94]">دخول آمن ومشفر لـ {family.arabicName}</p>
            </div>
          </div>
          <button
            onClick={() => setIsInviteModalOpen(false)}
            className="rounded-full p-1.5 text-[#A09D94] hover:bg-[#F5F5F0] hover:text-[#2D2A26] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Unique Family Security Code Card */}
        <div className="rounded-2xl border border-[#E5E2D9] bg-[#F5F5F0] p-4 text-center space-y-2">
          <span className="text-xs font-bold text-[#5A5A40]">
            رمز العائلة السري الخاص
          </span>
          <div className="flex items-center justify-center gap-3">
            <code className="text-2xl font-mono font-black text-[#2D2A26] tracking-widest">
              {family.familyCode}
            </code>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 rounded-full bg-[#5A5A40] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#4A4A34] transition-all"
            >
              {copiedCode ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              <span>{copiedCode ? 'تم النسخ' : 'نسخ الرمز'}</span>
            </button>
          </div>
          <p className="text-[11px] text-[#A09D94]">
            شارِك هذا الرمز السري مع أقاربك ليتسنى لهم التسجيل والانضمام لشبكة العائلة.
          </p>
        </div>

        {/* Send Direct Email / Phone Invite Form */}
        <form onSubmit={handleSendInvite} className="space-y-3 pt-1">
          <span className="text-xs font-bold text-[#2D2A26]">إرسال دعوة مباشرة عبر البريد أو الهاتف</span>
          
          <div>
            <label className="block text-xs font-bold text-[#5A5A40] mb-1">بريد أو رقم هاتف القريب</label>
            <input
              type="text"
              required
              placeholder="مثال: cousin.samir@gmail.com أو +966..."
              value={invitedEmail}
              onChange={(e) => setInvitedEmail(e.target.value)}
              className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2.5 text-xs text-[#2D2A26] placeholder-[#A09D94] focus:border-[#5A5A40] focus:outline-none shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5A5A40] mb-1">صلة القرابة / المسمى (اختياري)</label>
            <input
              type="text"
              placeholder="مثال: ابن العم، الخالة، العم..."
              value={invitedRelation}
              onChange={(e) => setInvitedRelation(e.target.value)}
              className="w-full rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2.5 text-xs text-[#2D2A26] placeholder-[#A09D94] focus:border-[#5A5A40] focus:outline-none shadow-sm"
            />
          </div>

          {sentSuccess ? (
            <div className="flex items-center justify-center gap-2 rounded-full bg-emerald-100 py-3 text-xs font-bold text-emerald-800 border border-emerald-200">
              <Check className="h-5 w-5" />
              <span>تم إرسال الدعوة بنجاح!</span>
            </div>
          ) : (
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] py-3 text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] transition-all active:scale-95"
            >
              <Send className="h-4 w-4" />
              <span>إرسال الدعوة الآن</span>
            </button>
          )}
        </form>

      </div>
    </div>
  );
};
