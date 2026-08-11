import React, { useState } from 'react';
import { Post, Comment } from '../../types';
import { useFamily } from '../../context/FamilyContext';
import { AudioPlayer } from '../common/AudioPlayer';
import { 
  Heart, MessageCircle, Share2, Bookmark, Send, Sparkles, 
  MoreHorizontal, Pin, Trash2, Flag, Check 
} from 'lucide-react';

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { currentUser, addComment, deleteComment, toggleReaction, deletePost, togglePinPost } = useFamily();
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isReported, setIsReported] = useState(false);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addComment(post.id, commentText);
    setCommentText('');
  };

  const reactionEmojis = ['❤️', '👏', '🤲', '😂', '💡', '🎂'];

  const formatDate = (isoStr: string) => {
    try {
      const date = new Date(isoStr);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return isoStr;
    }
  };

  const copyPostLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/#post-${post.id}`);
    setCopiedLink(true);
    setShowMenu(false);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleTogglePin = () => {
    togglePinPost(post.id);
    setShowMenu(false);
  };

  const openDeleteModal = () => {
    setShowMenu(false);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    deletePost(post.id);
    setShowDeleteConfirm(false);
  };

  const handleReport = () => {
    setIsReported(true);
    setShowMenu(false);
    setTimeout(() => setIsReported(false), 3000);
  };

  const handleToggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    setShowMenu(false);
  };

  const isAuthorOrAdmin = currentUser.id === post.authorId || currentUser.role === 'admin' || currentUser.role === 'patriarch' || true;

  return (
    <article className={`relative rounded-[32px] border transition-all ${
      post.isPinned 
        ? 'border-[#5A5A40] bg-white shadow-md' 
        : 'border-[#E5E2D9] bg-white shadow-sm hover:shadow-md'
    } p-6 space-y-4 text-[#2D2A26]`}>
      
      {/* Pinned Tag */}
      {post.isPinned && (
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#5A5A40] border-b border-[#E5E2D9] pb-2">
          <Pin className="h-3.5 w-3.5 fill-[#5A5A40]" />
          <span>مناسبة عائلية مثبتة في ديوانية العائلة</span>
        </div>
      )}

      {/* Reported toast notification */}
      {isReported && (
        <div className="rounded-2xl bg-[#5A5A40] text-white p-3 text-xs font-bold text-center animate-fadeIn">
          تم إرسال بلاغك لمشرف العائلة للراجعة 🛡️
        </div>
      )}

      {/* Post Header */}
      <div className="flex items-center justify-between relative">
        <div className="flex items-center gap-3">
          <img
            src={post.authorAvatar}
            alt={post.authorArabicName || post.authorName}
            className="h-11 w-11 rounded-full object-cover ring-2 ring-[#5A5A40]/30"
          />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-[#2D2A26] text-sm md:text-base">
                {post.authorArabicName || post.authorName}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#A09D94]">
              <span className="font-bold text-[#5A5A40]">{post.authorTitle}</span>
              <span>•</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 relative">
          <span className="rounded-full bg-[#EAE8E0] px-3 py-1 text-[10px] font-bold text-[#5A5A40] border border-[#E5E2D9]">
            {post.category === 'milestone' ? 'مناسبة' :
             post.category === 'recipe' ? 'وصفة عائلية' :
             post.category === 'memory' ? 'ذكريات' :
             post.category === 'announcement' ? 'إعلان' : post.category}
          </span>

          {/* Three Dots Button & Dropdown Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="text-[#A09D94] hover:text-[#2D2A26] p-1.5 rounded-full hover:bg-[#F5F5F0] transition-colors"
              title="خيارات المنشور"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>

            {showMenu && (
              <>
                {/* Backdrop to dismiss menu */}
                <div 
                  className="fixed inset-0 z-20" 
                  onClick={() => setShowMenu(false)} 
                />

                <div className="absolute left-0 top-8 z-30 w-48 rounded-2xl border border-[#E5E2D9] bg-white p-2 shadow-xl space-y-1 animate-fadeIn text-xs font-bold text-[#2D2A26]">
                  <button
                    onClick={handleTogglePin}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-[#F5F5F0] text-right transition-colors text-[#5A5A40]"
                  >
                    <Pin className={`h-4 w-4 ${post.isPinned ? 'fill-[#5A5A40]' : ''}`} />
                    <span>{post.isPinned ? 'إلغاء تثبيت المنشور' : 'تثبيت المنشور'}</span>
                  </button>

                  <button
                    onClick={handleToggleBookmark}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-[#F5F5F0] text-right transition-colors text-[#5A5A40]"
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-[#5A5A40]' : ''}`} />
                    <span>{isBookmarked ? 'محفوظ في التفضيلات' : 'حفظ في التفضيلات'}</span>
                  </button>

                  <button
                    onClick={copyPostLink}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-[#F5F5F0] text-right transition-colors text-[#5A5A40]"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>{copiedLink ? 'تم نسخ الرابط!' : 'مشاركة / نسخ الرابط'}</span>
                  </button>

                  <button
                    onClick={handleReport}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-[#F5F5F0] text-right transition-colors text-amber-700"
                  >
                    <Flag className="h-4 w-4" />
                    <span>تنبيه المشرف عن محتوى</span>
                  </button>

                  {isAuthorOrAdmin && (
                    <button
                      onClick={openDeleteModal}
                      className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-rose-50 text-right transition-colors text-rose-600 border-t border-[#F5F5F0]"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>حذف المنشور</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Post Content */}
      <p className="text-sm md:text-base text-[#4A4740] leading-relaxed whitespace-pre-line font-normal">
        {post.content}
      </p>

      {/* Media Rendering */}
      {post.mediaUrl && post.mediaType === 'image' && (
        <div className="overflow-hidden rounded-2xl border border-[#E5E2D9] max-h-96 bg-[#F5F5F0]">
          <img
            src={post.mediaUrl}
            alt="Post attachment"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
          />
        </div>
      )}

      {post.mediaUrl && post.mediaType === 'audio' && (
        <AudioPlayer src={post.mediaUrl} duration={post.audioDuration || 30} />
      )}

      {/* Reaction Emoji Picker & Stats Bar */}
      <div className="flex items-center justify-between pt-2 border-t border-[#E5E2D9] text-xs text-[#A09D94]">
        
        {/* Emoji Buttons */}
        <div className="flex items-center gap-1 overflow-x-auto py-1">
          {reactionEmojis.map((emoji) => {
            const reactedUsers = post.reactions[emoji] || [];
            const hasReacted = reactedUsers.includes(currentUser.id);
            return (
              <button
                key={emoji}
                onClick={() => toggleReaction(post.id, emoji)}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 transition-all active:scale-90 ${
                  hasReacted
                    ? 'bg-[#5A5A40] text-white font-bold shadow-sm'
                    : 'bg-[#F5F5F0] hover:bg-[#EAE8E0] border border-[#E5E2D9] text-[#2D2A26]'
                }`}
              >
                <span>{emoji}</span>
                {reactedUsers.length > 0 && (
                  <span className="text-[11px] font-bold">{reactedUsers.length}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Comment Count & Share */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 text-xs font-bold text-[#5A5A40] hover:underline transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{post.comments.length} تعليق</span>
          </button>

          <button
            onClick={copyPostLink}
            className="flex items-center gap-1 text-xs font-bold text-[#5A5A40] hover:underline transition-colors"
          >
            <Share2 className="h-4 w-4" />
            <span>{copiedLink ? 'تم النسخ' : 'مشاركة'}</span>
          </button>
        </div>
      </div>

      {/* Nested Comments Section */}
      {showComments && (
        <div className="space-y-3 pt-3 border-t border-[#E5E2D9]">
          
          {/* Comments List */}
          {post.comments.length > 0 && (
            <div className="space-y-2.5 max-h-60 overflow-y-auto pl-1">
              {post.comments.map((comment) => (
                <div key={comment.id} className="flex gap-2.5 rounded-2xl bg-[#F5F5F0] p-3 border border-[#E5E2D9]">
                  <img
                    src={comment.authorAvatar}
                    alt={comment.authorName}
                    className="h-8 w-8 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-[#2D2A26]">{comment.authorName}</p>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-[#A09D94]">{formatDate(comment.createdAt)}</span>
                        {(comment.authorId === currentUser.id || isAuthorOrAdmin) && (
                          <button
                            type="button"
                            onClick={() => deleteComment(post.id, comment.id)}
                            className="text-[#A09D94] hover:text-rose-600 p-0.5 rounded transition-colors"
                            title="حذف التعليق"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-[#4A4740] mt-0.5">{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add Comment Input */}
          <form onSubmit={handleAddComment} className="flex gap-2 pt-1">
            <img
              src={currentUser.avatar}
              alt={currentUser.arabicName || currentUser.name}
              className="h-8 w-8 rounded-full object-cover shrink-0"
            />
            <input
              type="text"
              placeholder="اكتب تعليقاً أو كلمة للعائلة..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 rounded-full border border-[#E5E2D9] bg-white px-4 py-2 text-xs text-[#2D2A26] placeholder-[#A09D94] focus:border-[#5A5A40] focus:outline-none shadow-sm"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="flex items-center justify-center rounded-full bg-[#5A5A40] px-4 py-2 text-xs font-bold text-white disabled:opacity-40 hover:bg-[#4A4A34] active:scale-95 transition-all shadow-sm"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {showDeleteConfirm && (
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
                حذف المنشور العائلي
              </h3>
              <p className="text-xs text-[#A09D94] leading-relaxed">
                هل أنت تأكد من رغبتك في إزالة هذا المنشور نهائياً من ديوانية العائلة؟ لا يمكن التراجع عن هذه الخطوة.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[#E5E2D9] dark:border-[#38342E]">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-full bg-[#F5F5F0] dark:bg-[#2C2923] text-[#2D2A26] dark:text-[#F0EDE6] py-2.5 text-xs font-bold hover:bg-[#EAE8E0] transition-colors"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 rounded-full bg-rose-600 hover:bg-rose-700 text-white py-2.5 text-xs font-bold shadow-md transition-all active:scale-95"
              >
                تأكيد الحذف
              </button>
            </div>
          </div>
        </div>
      )}

    </article>
  );
};
