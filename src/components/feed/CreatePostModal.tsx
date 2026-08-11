import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { PostCategory } from '../../types';
import { AudioRecorder } from '../common/AudioRecorder';
import { X, Image, Mic, Tag, Globe, Lock, Sparkles, Send } from 'lucide-react';

export const CreatePostModal: React.FC = () => {
  const { currentUser, isCreatePostOpen, setIsCreatePostOpen, addPost, users } = useFamily();
  
  const [content, setContent] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video' | 'audio'>('image');
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const [category, setCategory] = useState<PostCategory>('general');
  const [visibility, setVisibility] = useState<'everyone' | 'close_family' | 'admin'>('everyone');
  const [showRecorder, setShowRecorder] = useState(false);
  const [taggedUserIds, setTaggedUserIds] = useState<string[]>([]);

  if (!isCreatePostOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !mediaUrl) return;

    addPost({
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorArabicName: currentUser.arabicName,
      authorAvatar: currentUser.avatar,
      authorTitle: currentUser.relationTitle,
      content,
      mediaUrl: mediaUrl || undefined,
      mediaType: mediaUrl ? mediaType : undefined,
      audioDuration: mediaType === 'audio' ? audioDuration : undefined,
      category,
      visibility,
      taggedUserIds
    });

    // Reset & Close
    setContent('');
    setMediaUrl('');
    setShowRecorder(false);
    setTaggedUserIds([]);
    setIsCreatePostOpen(false);
  };

  const samplePhotoPresets = [
    'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1541971875076-8f970d573be6?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&auto=format&fit=crop&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2A26]/40 backdrop-blur-md overflow-y-auto text-[#2D2A26]">
      <div className="relative w-full max-w-lg rounded-[32px] border border-[#E5E2D9] bg-white p-6 shadow-2xl space-y-4 my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">✍️</span>
            <h3 className="text-lg font-serif font-bold text-[#2D2A26]">إضافة منشور عائلي جديد</h3>
          </div>
          <button
            onClick={() => setIsCreatePostOpen(false)}
            className="rounded-full p-1.5 text-[#A09D94] hover:bg-[#F5F5F0] hover:text-[#2D2A26]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Author Badge */}
        <div className="flex items-center gap-3">
          <img src={currentUser.avatar} alt={currentUser.arabicName || currentUser.name} className="h-10 w-10 rounded-full object-cover ring-2 ring-[#5A5A40]/30" />
          <div>
            <p className="text-sm font-bold text-[#2D2A26]">{currentUser.arabicName || currentUser.name}</p>
            <p className="text-xs text-[#5A5A40] font-bold">{currentUser.arabicRelationTitle || currentUser.relationTitle}</p>
          </div>
        </div>

        {/* Text Area */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            required
            rows={4}
            placeholder="شارِك قصة، ذكرى، إعلاناً، أو وصفة عائلية مع الجميع..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full rounded-2xl border border-[#E5E2D9] bg-[#F5F5F0] p-4 text-sm text-[#2D2A26] placeholder-[#A09D94] focus:border-[#5A5A40] focus:outline-none resize-none shadow-sm"
          />

          {/* Category Selector */}
          <div>
            <label className="block text-xs font-bold text-[#5A5A40] mb-1.5">تصنيف المنشور</label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'general', label: 'عام' },
                { id: 'milestone', label: 'مناسبة' },
                { id: 'recipe', label: 'وصفة عائلية' },
                { id: 'memory', label: 'ذكريات' },
                { id: 'announcement', label: 'إعلان' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id as PostCategory)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    category === cat.id
                      ? 'bg-[#5A5A40] text-white shadow-sm'
                      : 'bg-[#F5F5F0] text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Media Attachments Bar */}
          <div className="space-y-2 rounded-2xl border border-[#E5E2D9] bg-[#F5F5F0] p-3">
            <span className="text-xs font-bold text-[#5A5A40]">الوسائط والملحقات</span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowRecorder(false);
                  setMediaType('image');
                  setMediaUrl(samplePhotoPresets[0]);
                }}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  mediaType === 'image' && mediaUrl ? 'bg-[#5A5A40] text-white' : 'bg-white text-[#5A5A40] border border-[#E5E2D9]'
                }`}
              >
                <Image className="h-4 w-4" /> صورة نموذجية
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowRecorder(!showRecorder);
                  setMediaType('audio');
                }}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-all ${
                  showRecorder || (mediaType === 'audio' && mediaUrl)
                    ? 'bg-[#5A5A40] text-white'
                    : 'bg-white text-[#5A5A40] border border-[#E5E2D9]'
                }`}
              >
                <Mic className="h-4 w-4" /> تسجيل صوتی (قصة)
              </button>
            </div>

            {/* Photo URL Input */}
            {mediaType === 'image' && (
              <input
                type="text"
                placeholder="أو ألصق رابط الصورة..."
                value={mediaUrl}
                onChange={(e) => setMediaUrl(e.target.value)}
                className="w-full rounded-xl border border-[#E5E2D9] bg-white px-3 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none"
              />
            )}

            {/* Audio Voice Recorder */}
            {showRecorder && (
              <AudioRecorder
                onRecordComplete={(url, dur) => {
                  setMediaUrl(url);
                  setMediaType('audio');
                  setAudioDuration(dur);
                  setShowRecorder(false);
                }}
              />
            )}

            {/* Media Preview */}
            {mediaUrl && mediaType === 'image' && (
              <div className="relative overflow-hidden rounded-xl h-32 border border-[#E5E2D9]">
                <img src={mediaUrl} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setMediaUrl('')}
                  className="absolute top-2 right-2 rounded-full bg-[#2D2A26]/80 p-1 text-white hover:bg-red-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] py-3 text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] active:scale-95 transition-all"
          >
            <Send className="h-4 w-4" />
            <span>نشر المنشور للعائلة</span>
          </button>
        </form>

      </div>
    </div>
  );
};
