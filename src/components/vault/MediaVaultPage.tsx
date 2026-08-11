import React, { useState, useMemo } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { UploadMediaModal } from './UploadMediaModal';
import { AudioPlayer } from '../common/AudioPlayer';
import { MediaArchiveItem, EraTag } from '../../types';
import { 
  Archive, Image, Mic, FileText, Heart, Plus, Search, 
  Tag, Download, Sparkles, X, Eye, Calendar, FolderHeart, 
  ChevronRight, ChevronLeft, Filter, Layers, Clock, Film
} from 'lucide-react';

type GalleryViewMode = 'albums' | 'occasions' | 'timeline' | 'grid';

export const MediaVaultPage: React.FC = () => {
  const { archiveItems, setIsUploadMediaOpen } = useFamily();

  const [viewMode, setViewMode] = useState<GalleryViewMode>('albums');
  const [selectedAlbum, setSelectedAlbum] = useState<string | null>(null);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Lightbox / Modal state
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const eras: EraTag[] = ['1950s', '1970s', '1990s', '2000s', '2010s', 'Present'];
  const occasions = [
    { key: 'مناسبات وأعياد', label: 'مناسبات وأعياد 🎉' },
    { key: 'لقاء عائلي', label: 'لقاءات وديوانية ☕' },
    { key: 'تخرج ونجاح', label: 'تخرج ونجاح 🎓' },
    { key: 'رحلات وسفر', label: 'رحلات وسفر ✈️' },
    { key: 'تراث ووثائق', label: 'تراث ووثائق 📜' },
  ];

  // Group items into Albums
  const albumsMap = useMemo(() => {
    const map: Record<string, { name: string; cover: string; count: number; items: MediaArchiveItem[]; eras: Set<string>; occasions: Set<string> }> = {};
    
    archiveItems.forEach(item => {
      const album = item.albumName || 'ألبوم ذكريات العائلة العامة';
      if (!map[album]) {
        map[album] = {
          name: album,
          cover: item.mediaUrl,
          count: 0,
          items: [],
          eras: new Set(),
          occasions: new Set()
        };
      }
      map[album].items.push(item);
      map[album].count += 1;
      map[album].eras.add(item.era);
      if (item.occasion) map[album].occasions.add(item.occasion);
    });

    return map;
  }, [archiveItems]);

  const albumList = useMemo(() => Object.values(albumsMap), [albumsMap]);

  // Filter items for Grid/Occasions/Timeline
  const filteredItems = useMemo(() => {
    return archiveItems.filter(item => {
      const matchesSearch = !searchQuery.trim() || 
        item.arabicTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.uploadedByName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesAlbum = !selectedAlbum || (item.albumName || 'ألبوم ذكريات العائلة العامة') === selectedAlbum;
      const matchesOccasion = selectedOccasion === 'all' || item.occasion === selectedOccasion;
      const matchesEra = selectedEra === 'all' || item.era === selectedEra;
      const matchesType = selectedType === 'all' || item.type === selectedType;

      return matchesSearch && matchesAlbum && matchesOccasion && matchesEra && matchesType;
    });
  }, [archiveItems, searchQuery, selectedAlbum, selectedOccasion, selectedEra, selectedType]);

  const activeItem = selectedItemIndex !== null ? filteredItems[selectedItemIndex] : null;

  const handleNextPhoto = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex((selectedItemIndex + 1) % filteredItems.length);
  };

  const handlePrevPhoto = () => {
    if (selectedItemIndex === null) return;
    setSelectedItemIndex((selectedItemIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const toggleLike = (id: string) => {
    setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 pb-20 text-[#2D2A26]">
      
      {/* Main Banner */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#E5E2D9] bg-white p-6 md:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE8E0] px-3.5 py-1 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9]">
              <FolderHeart className="h-3.5 w-3.5" />
              <span>معرض صور وألبوم تاريخ العائلة</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#2D2A26] tracking-tight">
              معرض الصور والألبومات العائلية
            </h2>
            <p className="text-xs md:text-sm text-[#4A4740] max-w-xl leading-relaxed">
              تنظيم وتصفح صور العائلة، الوثائق التاريخية، والألبومات المصنفة حسب المناسبات والتسلسل الزمني.
            </p>
          </div>

          <button
            onClick={() => setIsUploadMediaOpen(true)}
            className="flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] px-6 py-3 text-xs md:text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] active:scale-95 transition-all shrink-0"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
            <span>إضافة ألبوم / صورة جديدة</span>
          </button>
        </div>
      </div>

      {/* Navigation & View Mode Controls */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#E5E2D9] pb-4">
        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 bg-[#EAE8E0]/70 p-1 rounded-full border border-[#E5E2D9] self-start overflow-x-auto max-w-full">
          <button
            onClick={() => { setViewMode('albums'); setSelectedAlbum(null); }}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all shrink-0 ${
              viewMode === 'albums'
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'text-[#5A5A40] hover:bg-white/60'
            }`}
          >
            <FolderHeart className="h-3.5 w-3.5" />
            <span>الألبومات ({albumList.length})</span>
          </button>

          <button
            onClick={() => setViewMode('occasions')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all shrink-0 ${
              viewMode === 'occasions'
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'text-[#5A5A40] hover:bg-white/60'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>حسب المناسبات</span>
          </button>

          <button
            onClick={() => setViewMode('timeline')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all shrink-0 ${
              viewMode === 'timeline'
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'text-[#5A5A40] hover:bg-white/60'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>التسلسل الزمني</span>
          </button>

          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all shrink-0 ${
              viewMode === 'grid'
                ? 'bg-[#5A5A40] text-white shadow-sm'
                : 'text-[#5A5A40] hover:bg-white/60'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>جميع الصور ({archiveItems.length})</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#A09D94]" />
          <input
            type="text"
            placeholder="البحث في معرض الصور..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-[#E5E2D9] bg-white pr-10 pl-4 py-2 text-xs text-[#2D2A26] focus:border-[#5A5A40] focus:outline-none shadow-sm"
          />
        </div>
      </div>

      {/* Selected Album Filter Indicator */}
      {selectedAlbum && (
        <div className="flex items-center justify-between rounded-2xl bg-[#FAF9F6] border border-[#E5E2D9] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            <FolderHeart className="h-4 w-4 text-[#5A5A40]" />
            <span>معروض حالياً: <strong className="text-[#2D2A26]">{selectedAlbum}</strong> ({filteredItems.length} عناصر)</span>
          </div>
          <button
            onClick={() => setSelectedAlbum(null)}
            className="flex items-center gap-1 font-bold text-[#5A5A40] hover:underline"
          >
            <span>عرض كافة الألبومات</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* FILTER BAR FOR OCCASIONS / ERAS / MEDIA TYPES */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Occasion Filter */}
        <select
          value={selectedOccasion}
          onChange={(e) => setSelectedOccasion(e.target.value)}
          className="rounded-full border border-[#E5E2D9] bg-white px-3.5 py-1.5 text-xs font-bold text-[#5A5A40] focus:border-[#5A5A40] focus:outline-none shadow-sm"
        >
          <option value="all">كافة المناسبات العائلية 🌟</option>
          {occasions.map(occ => (
            <option key={occ.key} value={occ.key}>{occ.label}</option>
          ))}
        </select>

        {/* Era Filter */}
        <select
          value={selectedEra}
          onChange={(e) => setSelectedEra(e.target.value)}
          className="rounded-full border border-[#E5E2D9] bg-white px-3.5 py-1.5 text-xs font-bold text-[#5A5A40] focus:border-[#5A5A40] focus:outline-none shadow-sm"
        >
          <option value="all">جميع الحقب الزمنية ⏳</option>
          {eras.map(era => (
            <option key={era} value={era}>{era === 'Present' ? 'الوقت الحالي' : era}</option>
          ))}
        </select>

        {/* Content Type Filter */}
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="rounded-full border border-[#E5E2D9] bg-white px-3.5 py-1.5 text-xs font-bold text-[#5A5A40] focus:border-[#5A5A40] focus:outline-none shadow-sm"
        >
          <option value="all">جميع أنواع المحتوى 🖼️</option>
          <option value="photo">صور تاريخية 📷</option>
          <option value="document">وثائق ورسائل 📜</option>
          <option value="audio_story">قصص صوتية 🎙️</option>
          <option value="video">مقاطع فيديو 🎥</option>
        </select>

        {(selectedOccasion !== 'all' || selectedEra !== 'all' || selectedType !== 'all' || searchQuery) && (
          <button
            onClick={() => {
              setSelectedOccasion('all');
              setSelectedEra('all');
              setSelectedType('all');
              setSearchQuery('');
            }}
            className="text-[11px] font-bold text-rose-600 hover:underline px-2"
          >
            إعادة ضبط الفلاتر
          </button>
        )}
      </div>

      {/* VIEW 1: ALBUMS CARDS */}
      {viewMode === 'albums' && !selectedAlbum && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {albumList.map((alb) => (
            <div
              key={alb.name}
              onClick={() => {
                setSelectedAlbum(alb.name);
                setViewMode('grid');
              }}
              className="group cursor-pointer rounded-[32px] border border-[#E5E2D9] bg-white p-4 shadow-sm hover:border-[#5A5A40] hover:shadow-md transition-all hover:-translate-y-1 space-y-3"
            >
              {/* Cover stack */}
              <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-[#F5F5F0]">
                <img 
                  src={alb.cover} 
                  alt={alb.name} 
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-3 right-3 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 flex items-center gap-1 border border-white/20">
                  <Image className="h-3.5 w-3.5" />
                  <span>{alb.count} صورة</span>
                </div>

                <div className="absolute bottom-3 right-3 left-3 text-white space-y-0.5">
                  <h3 className="font-serif font-bold text-lg leading-tight drop-shadow">{alb.name}</h3>
                  <p className="text-[10px] text-white/80 font-sans">
                    {Array.from(alb.eras).join(', ')}
                  </p>
                </div>
              </div>

              {/* Album Stats & Occasion Pills */}
              <div className="flex items-center justify-between text-xs text-[#A09D94] pt-1 px-1">
                <div className="flex flex-wrap items-center gap-1">
                  {Array.from(alb.occasions).map(occ => (
                    <span key={occ} className="rounded-full bg-[#FAF9F6] border border-[#E5E2D9] text-[#5A5A40] text-[10px] px-2.5 py-0.5 font-bold">
                      {occ}
                    </span>
                  ))}
                </div>
                <span className="font-bold text-[#5A5A40] group-hover:underline flex items-center gap-0.5">
                  تصفح <ChevronLeft className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 2: OCCASIONS GROUPED VIEW */}
      {viewMode === 'occasions' && (
        <div className="space-y-8">
          {occasions.map(occ => {
            const occItems = filteredItems.filter(i => i.occasion === occ.key);
            if (occItems.length === 0) return null;

            return (
              <div key={occ.key} className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-2">
                  <h3 className="font-serif font-bold text-lg text-[#2D2A26] flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#5A5A40]" />
                    <span>{occ.label}</span>
                  </h3>
                  <span className="text-xs text-[#A09D94] font-bold">{occItems.length} ذكريات</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {occItems.map(item => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItemIndex(filteredItems.findIndex(i => i.id === item.id))}
                      className="group cursor-pointer rounded-2xl border border-[#E5E2D9] bg-white overflow-hidden shadow-sm hover:border-[#5A5A40] transition-all hover:-translate-y-1"
                    >
                      <div className="h-36 w-full relative bg-[#F5F5F0]">
                        <img src={item.mediaUrl} alt={item.arabicTitle} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                        <span className="absolute bottom-2 right-2 rounded-full bg-black/50 text-white text-[9px] font-bold px-2 py-0.5 backdrop-blur-sm">
                          {item.era}
                        </span>
                      </div>
                      <div className="p-2.5 space-y-0.5">
                        <p className="font-serif font-bold text-xs text-[#2D2A26] line-clamp-1">{item.arabicTitle}</p>
                        <p className="text-[10px] text-[#A09D94] line-clamp-1">{item.uploadedByName}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 3: TIMELINE VIEW */}
      {viewMode === 'timeline' && (
        <div className="relative border-r-2 border-[#5A5A40]/30 mr-4 pr-6 space-y-8">
          {eras.map(era => {
            const eraItems = filteredItems.filter(i => i.era === era);
            if (eraItems.length === 0) return null;

            return (
              <div key={era} className="relative space-y-4">
                {/* Timeline Dot */}
                <div className="absolute -right-[31px] top-1.5 h-4 w-4 rounded-full bg-[#5A5A40] ring-4 ring-[#FAF9F6]" />
                
                <div className="space-y-1">
                  <span className="font-serif font-bold text-xl text-[#5A5A40]">
                    {era === 'Present' ? 'الوقت الحالي' : `حقبة ${era}`}
                  </span>
                  <p className="text-xs text-[#A09D94]">أرشيف ذكريات وتراث العائلة في هذه الفترة</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {eraItems.map(item => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItemIndex(filteredItems.findIndex(i => i.id === item.id))}
                      className="group cursor-pointer rounded-2xl border border-[#E5E2D9] bg-white p-3 shadow-sm hover:border-[#5A5A40] transition-all flex gap-3 items-center"
                    >
                      <img src={item.mediaUrl} alt={item.arabicTitle} className="h-16 w-16 rounded-xl object-cover shrink-0" />
                      <div className="space-y-1 min-w-0">
                        <h4 className="font-serif font-bold text-xs text-[#2D2A26] line-clamp-1">{item.arabicTitle}</h4>
                        <p className="text-[10px] text-[#A09D94] line-clamp-1">{item.description}</p>
                        <span className="inline-block rounded-full bg-[#F5F5F0] text-[9px] font-bold text-[#5A5A40] px-2 py-0.5">
                          {item.occasion || 'ذكرى عائلية'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 4: ALL PHOTOS GRID / FILTERED RESULT */}
      {(viewMode === 'grid' || selectedAlbum) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedItemIndex(idx)}
              className="group cursor-pointer rounded-[24px] border border-[#E5E2D9] bg-white overflow-hidden shadow-sm hover:border-[#5A5A40] transition-all hover:-translate-y-1"
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-[#F5F5F0] overflow-hidden">
                {item.type === 'photo' || item.type === 'document' ? (
                  <img
                    src={item.mediaUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#EAE8E0] p-6 text-center">
                    <div className="space-y-2">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#5A5A40] text-2xl shadow-sm">
                        🎙️
                      </div>
                      <p className="text-xs font-bold text-[#5A5A40]">تسجيل صوني شفهي</p>
                    </div>
                  </div>
                )}

                <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-[#2D2A26] border border-[#E5E2D9] backdrop-blur-md shadow-sm">
                  {item.era}
                </span>

                {item.occasion && (
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/60 text-white px-2.5 py-0.5 text-[10px] font-bold backdrop-blur-md">
                    {item.occasion}
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-4 space-y-1.5">
                <h3 className="font-serif font-bold text-[#2D2A26] text-sm line-clamp-1">{item.arabicTitle}</h3>
                <p className="text-xs text-[#A09D94] line-clamp-2">{item.description}</p>

                <div className="pt-2 flex items-center justify-between text-[10px] text-[#A09D94] border-t border-[#F5F5F0]">
                  <span>بواسطة {item.uploadedByName}</span>
                  <span className="font-mono">{item.createdAt}</span>
                </div>
              </div>
            </div>
          ))}

          {filteredItems.length === 0 && (
            <div className="col-span-full rounded-[32px] border border-dashed border-[#E5E2D9] bg-white p-12 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F5F0] text-2xl text-[#5A5A40]">
                🖼️
              </div>
              <h3 className="text-base font-serif font-bold text-[#2D2A26]">لم يتم العثور على صور مطابقة</h3>
              <p className="text-xs text-[#A09D94]">جرب تغيير الفلاتر أو البحث عن كلمة أخرى.</p>
            </div>
          )}
        </div>
      )}

      {/* LIGHTBOX / INTERACTIVE SLIDESHOW MODAL */}
      {activeItem && selectedItemIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto text-white animate-fadeIn"
          onClick={() => setSelectedItemIndex(null)}
        >
          <div 
            className="relative w-full max-w-4xl rounded-[32px] bg-[#1C1A17] border border-white/10 p-6 shadow-2xl space-y-4 my-8 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header controls */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white/10 px-3 py-1 font-bold text-white/90">
                  {activeItem.era} • {activeItem.occasion || 'ذكرى عائلية'}
                </span>
                <span className="text-white/60">
                  الصورة {selectedItemIndex + 1} من {filteredItems.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleLike(activeItem.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-bold transition-all ${
                    likedItems[activeItem.id]
                      ? 'bg-rose-500 text-white'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${likedItems[activeItem.id] ? 'fill-current' : ''}`} />
                  <span>{activeItem.likesCount + (likedItems[activeItem.id] ? 1 : 0)}</span>
                </button>

                <button
                  onClick={() => setSelectedItemIndex(null)}
                  className="rounded-full p-2 bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Main Stage & Slideshow Controls */}
            <div className="relative flex items-center justify-center min-h-[300px] max-h-[500px] rounded-2xl bg-black/50 overflow-hidden">
              {/* Previous Photo Button */}
              {filteredItems.length > 1 && (
                <button
                  onClick={handlePrevPhoto}
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-all shadow-lg"
                  title="الصورة السابقة"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}

              {/* Media Display */}
              {activeItem.type === 'photo' || activeItem.type === 'document' ? (
                <img 
                  src={activeItem.mediaUrl} 
                  alt={activeItem.arabicTitle} 
                  className="max-h-[480px] w-auto max-w-full object-contain"
                />
              ) : (
                <div className="w-full p-8">
                  <AudioPlayer src={activeItem.mediaUrl} duration={60} />
                </div>
              )}

              {/* Next Photo Button */}
              {filteredItems.length > 1 && (
                <button
                  onClick={handleNextPhoto}
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-white hover:text-black transition-all shadow-lg"
                  title="الصورة التالية"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}
            </div>

            {/* Description & Details Footer */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-serif font-bold text-white">{activeItem.arabicTitle}</h3>
                  <p className="text-xs text-white/60">{activeItem.albumName || 'ألبوم ذكريات العائلة'}</p>
                </div>

                <a
                  href={activeItem.mediaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#2D2A26] px-4 py-2 text-xs font-bold hover:bg-[#FAF9F6] transition-all shrink-0"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>تنزيل النسخة الأصلية</span>
                </a>
              </div>

              <p className="text-xs md:text-sm text-white/80 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/10">
                {activeItem.description}
              </p>

              <div className="flex items-center justify-between text-[11px] text-white/50 pt-1">
                <span>تاريخ التوثيق: {activeItem.createdAt} • بواسطة {activeItem.uploadedByName}</span>
                <span>فرع: {activeItem.branchTag}</span>
              </div>
            </div>

          </div>
        </div>
      )}

      <UploadMediaModal />

    </div>
  );
};
