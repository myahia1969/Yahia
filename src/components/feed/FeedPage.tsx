import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { PostCard } from './PostCard';
import { PostCategory } from '../../types';
import { Sparkles, Plus, Search, Filter, Heart, MessageSquare } from 'lucide-react';

export const FeedPage: React.FC = () => {
  const { posts, family, setIsCreatePostOpen, searchQuery, setSearchQuery } = useFamily();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories: { id: string; label: string; arabicLabel: string }[] = [
    { id: 'all', label: 'All Posts', arabicLabel: 'الكل' },
    { id: 'milestone', label: 'Milestones', arabicLabel: 'المناسبات' },
    { id: 'recipe', label: 'Recipes', arabicLabel: 'وصفات العائلة' },
    { id: 'memory', label: 'Memories', arabicLabel: 'ذكريات' },
    { id: 'announcement', label: 'Announcements', arabicLabel: 'إعلانات' },
  ];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.authorName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-20 text-[#2D2A26]">
      
      {/* Feed Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#E5E2D9] bg-white p-6 md:p-8 shadow-sm">
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#EAE8E0] px-3 py-1 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9] font-serif">
              {family.arabicName}
            </span>
            <span className="text-xs text-[#A09D94] font-medium">Est. {family.createdYear}</span>
          </div>

          <h2 className="text-3xl font-serif text-[#2D2A26] tracking-tight">
            منشورات وأخبار العائلة
          </h2>

          <p className="text-xs md:text-sm text-[#4A4740] max-w-xl leading-relaxed">
            {family.arabicMotto || family.motto}
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="flex items-center gap-2 rounded-full bg-[#5A5A40] px-6 py-2.5 text-xs md:text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] active:scale-95 transition-all"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              <span>شارِك منشوراً أو تحديثاً مع العائلة</span>
            </button>
          </div>
        </div>

        {/* Decorative Background */}
        <div className="absolute left-4 bottom-2 text-7xl opacity-10 pointer-events-none select-none">
          🌳
        </div>
      </div>

      {/* Category Pills & Search Filter */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#5A5A40] text-white shadow-sm'
                  : 'bg-white text-[#5A5A40] border border-[#E5E2D9] hover:bg-[#EAE8E0]'
              }`}
            >
              <span>{cat.arabicLabel}</span>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative shrink-0 sm:w-64">
          <Search className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A09D94]" />
          <input
            type="text"
            placeholder="بحث في منشورات العائلة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-[#E5E2D9] bg-white pr-10 pl-4 py-2 text-xs text-[#2D2A26] placeholder-[#A09D94] focus:border-[#5A5A40] focus:outline-none shadow-sm"
          />
        </div>

      </div>

      {/* Posts Feed Stack */}
      {filteredPosts.length > 0 ? (
        <div className="space-y-6">
          {filteredPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-[32px] border border-dashed border-[#E5E2D9] bg-white p-12 text-center space-y-3 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F5F0] text-[#5A5A40] text-2xl">
            📖
          </div>
          <h3 className="text-base font-serif font-bold text-[#2D2A26]">لا توجد منشورات مطابقة</h3>
          <p className="text-xs text-[#A09D94] max-w-md mx-auto">
            كن أول من يشارك قصة، وصفة عائلية، صورة، أو تسجيل صوتی مع العائلة!
          </p>
          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#5A5A40] px-5 py-2.5 text-xs font-bold text-white shadow-md"
          >
            <Plus className="h-4 w-4" /> كتابة منشور جديد
          </button>
        </div>
      )}

    </div>
  );
};
