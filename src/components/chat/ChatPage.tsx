import React, { useState, useRef, useEffect } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { AudioPlayer } from '../common/AudioPlayer';
import { AudioRecorder } from '../common/AudioRecorder';
import { 
  MessageSquare, Users, Sparkles, Send, Mic, Image, 
  Smile, Shield, Phone, Video, Search, ChevronRight, CheckCheck, Trash2, AlertTriangle 
} from 'lucide-react';

export const ChatPage: React.FC = () => {
  const { 
    channels, chatMessages, currentUser, users, 
    sendChatMessage, deleteChatMessage, clearChannelMessages, clearAllChatMessages, isAdmin 
  } = useFamily();

  const [activeChannelId, setActiveChannelId] = useState<string>(channels[0]?.id || 'ch-1');
  const [inputText, setInputText] = useState('');
  const [showRecorder, setShowRecorder] = useState(false);
  const [sampleImage, setSampleImage] = useState<string>('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showClearAllConfirm, setShowClearAllConfirm] = useState(false);
  const [deletingMsgId, setDeletingMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeChannel = channels.find(c => c.id === activeChannelId) || {
    id: activeChannelId,
    name: 'المحادثة الحالية',
    arabicName: activeChannelId.startsWith('dm-') ? 'محادثة خاصة' : 'غرفة المحادثة',
    description: 'محادثة عائلية',
    arabicDescription: 'محادثة عائلية خاصة'
  };

  const currentMessages = chatMessages.filter(m => m.channelId === activeChannelId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !sampleImage) return;

    sendChatMessage(activeChannelId, inputText, sampleImage || undefined);
    setInputText('');
    setSampleImage('');
  };

  const handleVoiceNoteRecorded = (audioUrl: string, duration: number) => {
    sendChatMessage(activeChannelId, '🎙️ Voice Note', undefined, audioUrl, duration);
    setShowRecorder(false);
  };

  const confirmClearChannel = () => {
    clearChannelMessages(activeChannelId);
    setShowClearConfirm(false);
  };

  const confirmClearAllChats = () => {
    clearAllChatMessages();
    setShowClearAllConfirm(false);
  };

  const confirmDeleteMessage = () => {
    if (deletingMsgId) {
      deleteChatMessage(deletingMsgId);
      setDeletingMsgId(null);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] md:h-[calc(100vh-2rem)] rounded-[32px] border border-[#E5E2D9] bg-white overflow-hidden shadow-sm text-[#2D2A26]">
      
      {/* 1. CHANNELS & DMS SIDEBAR */}
      <div className="w-full md:w-80 shrink-0 border-r border-[#E5E2D9] bg-[#FAF9F6] flex flex-col">
        
        {/* Header */}
        <div className="p-4 border-b border-[#E5E2D9] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-[#5A5A40]" />
            <h2 className="font-serif font-bold text-[#2D2A26] text-base">غرف المحادثة العائلية</h2>
          </div>
          <span className="rounded-full bg-[#EAE8E0] px-2.5 py-0.5 text-[10px] font-extrabold text-[#5A5A40] border border-[#E5E2D9]">
            مباشر
          </span>
        </div>

        {/* Group Channels */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#A09D94] px-2">
              القاعات العائلية
            </span>

            {channels.filter(c => !c.isDirect).map(ch => {
              const isActive = ch.id === activeChannelId;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActiveChannelId(ch.id)}
                  className={`w-full flex items-center justify-between rounded-2xl p-2.5 transition-all text-right ${
                    isActive
                      ? 'bg-[#5A5A40] text-white shadow-sm font-bold'
                      : 'hover:bg-[#EAE8E0] text-[#2D2A26]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl text-base shrink-0 ${isActive ? 'bg-[#4A4A34] text-white' : 'bg-[#EAE8E0] text-[#5A5A40]'}`}>
                      💬
                    </div>
                    <div className="min-w-0">
                      <p className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-[#2D2A26]'}`}>{ch.arabicName || ch.name}</p>
                      <p className={`text-[10px] truncate ${isActive ? 'text-white/80' : 'text-[#A09D94]'}`}>{ch.name}</p>
                    </div>
                  </div>

                  {ch.unreadCount > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#C4A484] text-[10px] font-bold text-white">
                      {ch.unreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Direct Messages */}
          <div className="space-y-1 pt-2 border-t border-[#E5E2D9]">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#A09D94] px-2">
              محادثات خاصة
            </span>

            {users.filter(u => u.id !== currentUser.id).map(user => {
              const dmChannelId = `dm-${user.id}`;
              const isActive = activeChannelId === dmChannelId;
              return (
                <button
                  key={user.id}
                  onClick={() => setActiveChannelId(dmChannelId)}
                  className={`w-full flex items-center gap-2.5 rounded-2xl p-2.5 transition-all text-right ${
                    isActive
                      ? 'bg-[#5A5A40] text-white shadow-sm font-bold'
                      : 'hover:bg-[#EAE8E0] text-[#2D2A26]'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img src={user.avatar} alt={user.arabicName || user.name} className="h-9 w-9 rounded-full object-cover" />
                    <span className="absolute bottom-0 left-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-bold truncate ${isActive ? 'text-white' : 'text-[#2D2A26]'}`}>{user.arabicName || user.name}</p>
                    <p className={`text-[10px] truncate ${isActive ? 'text-white/80' : 'text-[#A09D94]'}`}>{user.arabicRelationTitle || user.relationTitle}</p>
                  </div>
                </button>
              );
            })}
          </div>

        </div>

      </div>

      {/* 2. ACTIVE CHAT STAGE */}
      <div className="flex-1 flex flex-col bg-white min-w-0">
        
        {/* Active Header */}
        <div className="p-4 border-b border-[#E5E2D9] bg-[#FAF9F6] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EAE8E0] text-[#5A5A40] text-xl font-bold">
              💬
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#2D2A26]">
                {activeChannel.arabicName || activeChannel.name}
              </h3>
              <p className="text-xs text-[#A09D94]">
                {activeChannel.arabicDescription || activeChannel.description || 'غرفة المحادثة العائلية المباشرة'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {currentMessages.length > 0 && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 px-3 py-1 text-[11px] font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 transition-colors"
                title="مسح سجل المحادثة بالكامل"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>حذف المحادثة</span>
              </button>
            )}

            <span className="hidden sm:flex items-center gap-1.5 rounded-full bg-[#EAE8E0] px-3 py-1 text-[10px] font-bold text-[#5A5A40] border border-[#E5E2D9]">
              <span className="h-2 w-2 rounded-full bg-[#5A5A40] animate-pulse" />
              تشفير عائلي آمن
            </span>
          </div>
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF9F6]">
          {currentMessages.length > 0 ? (
            currentMessages.map((msg) => {
              const isSelf = msg.senderId === currentUser.id;
              const canDelete = isSelf || currentUser.role === 'admin' || currentUser.role === 'patriarch';

              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 max-w-[85%] md:max-w-[70%] ${isSelf ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <img
                    src={msg.senderAvatar}
                    alt={msg.senderName}
                    className="h-8 w-8 rounded-full object-cover shrink-0 mt-1"
                  />

                  <div className="space-y-1">
                    <div className={`flex items-center gap-2 text-[10px] ${isSelf ? 'justify-end text-[#5A5A40]' : 'text-[#A09D94]'}`}>
                      <span className="font-bold">{msg.senderName}</span>
                      <span>•</span>
                      <span>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>

                    <div className="group relative flex items-center gap-1">
                      <div className={`rounded-2xl p-3.5 text-xs md:text-sm leading-relaxed ${
                        isSelf
                          ? 'bg-[#5A5A40] text-white font-medium rounded-tr-none shadow-sm'
                          : 'bg-white text-[#2D2A26] rounded-tl-none border border-[#E5E2D9] shadow-sm'
                      }`}>
                        {msg.content}

                        {msg.audioUrl && (
                          <div className="mt-2">
                            <AudioPlayer src={msg.audioUrl} duration={msg.audioDuration || 15} compact />
                          </div>
                        )}

                        {msg.mediaUrl && (
                          <img src={msg.mediaUrl} alt="Attachment" className="mt-2 rounded-xl max-h-48 object-cover" />
                        )}
                      </div>

                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => setDeletingMsgId(msg.id)}
                          className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 rounded-full text-[#A09D94] hover:text-rose-600 hover:bg-white dark:hover:bg-[#22201C] transition-all shrink-0"
                          title="حذف هذه الرسالة"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex h-full items-center justify-center text-center text-[#A09D94] text-xs">
              <div>
                <p className="font-serif font-bold text-[#5A5A40] text-base">مرحباً بك في {activeChannel.arabicName || activeChannel.name}</p>
                <p className="mt-1">أرسل أول رسالة أو تسجيل صوتی لجميع أفراد العائلة!</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Voice Note Recorder Panel */}
        {showRecorder && (
          <div className="p-3 bg-[#FAF9F6] border-t border-[#E5E2D9]">
            <AudioRecorder
              onRecordComplete={handleVoiceNoteRecorded}
              onCancel={() => setShowRecorder(false)}
            />
          </div>
        )}

        {/* Message Input Box */}
        <form onSubmit={handleSend} className="p-3 border-t border-[#E5E2D9] bg-white flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowRecorder(!showRecorder)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAE8E0] text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white transition-colors"
            title="تسجيل رسالة صوتية"
          >
            <Mic className="h-5 w-5" />
          </button>

          <input
            type="text"
            placeholder={`اكتب رسالة في ${activeChannel.arabicName || activeChannel.name}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 rounded-full border border-[#E5E2D9] bg-[#F5F5F0] px-4 py-2.5 text-xs md:text-sm text-[#2D2A26] placeholder-[#A09D94] focus:border-[#5A5A40] focus:outline-none shadow-sm"
          />

          <button
            type="submit"
            disabled={!inputText.trim() && !sampleImage}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5A5A40] text-white disabled:opacity-40 hover:bg-[#4A4A34] active:scale-95 transition-all shadow-md shadow-[#5A5A40]/20"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

      </div>

      {/* Clear Channel Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fadeIn">
          <div 
            className="w-full max-w-sm rounded-[28px] border border-[#E5E2D9] dark:border-[#38342E] bg-white dark:bg-[#22201C] p-6 shadow-2xl text-center space-y-4 text-[#2D2A26] dark:text-[#F0EDE6]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400 shadow-sm">
              <Trash2 className="h-7 w-7" />
            </div>

            <div className="space-y-1">
              <h3 className="font-serif font-bold text-lg text-[#2D2A26] dark:text-[#F0EDE6]">
                حذف سجل المحادثة
              </h3>
              <p className="text-xs text-[#A09D94] leading-relaxed">
                هل أنت تأكد من رغبتك في مسح كافة الرسائل والتسجيلات الصوتية في "{activeChannel.arabicName || activeChannel.name}"؟
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#E5E2D9] dark:border-[#38342E]">
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 rounded-full bg-[#F5F5F0] dark:bg-[#2C2923] text-[#2D2A26] dark:text-[#F0EDE6] py-2.5 text-xs font-bold hover:bg-[#EAE8E0] transition-colors"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={confirmClearChannel}
                className="flex-1 rounded-full bg-rose-600 hover:bg-rose-700 text-white py-2.5 text-xs font-bold shadow-md transition-all active:scale-95"
              >
                مسح المحادثة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Single Message Confirmation Modal */}
      {deletingMsgId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fadeIn">
          <div 
            className="w-full max-w-sm rounded-[28px] border border-[#E5E2D9] dark:border-[#38342E] bg-white dark:bg-[#22201C] p-6 shadow-2xl text-center space-y-4 text-[#2D2A26] dark:text-[#F0EDE6]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400 shadow-sm">
              <Trash2 className="h-6 w-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-serif font-bold text-base text-[#2D2A26] dark:text-[#F0EDE6]">
                حذف الرسالة
              </h3>
              <p className="text-xs text-[#A09D94] leading-relaxed">
                هل ترغب في حذف هذه الرسالة من المحادثة؟
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#E5E2D9] dark:border-[#38342E]">
              <button
                type="button"
                onClick={() => setDeletingMsgId(null)}
                className="flex-1 rounded-full bg-[#F5F5F0] dark:bg-[#2C2923] text-[#2D2A26] dark:text-[#F0EDE6] py-2.5 text-xs font-bold hover:bg-[#EAE8E0] transition-colors"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={confirmDeleteMessage}
                className="flex-1 rounded-full bg-rose-600 hover:bg-rose-700 text-white py-2.5 text-xs font-bold shadow-md transition-all active:scale-95"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
