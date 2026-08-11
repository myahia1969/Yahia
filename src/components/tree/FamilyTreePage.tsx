import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { TreeNode } from '../../types';
import { TreeNodeModal } from './TreeNodeModal';
import { AddRelativeModal } from './AddRelativeModal';
import { GitFork, Layers, Users, Plus, Search, Sparkles, MapPin, Calendar, Heart, Shield } from 'lucide-react';

export const FamilyTreePage: React.FC = () => {
  const { treeNodes, family, setIsAddNodeOpen } = useFamily();
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);
  const [viewMode, setViewMode] = useState<'stage' | 'stack' | 'directory'>('stage');
  const [search, setSearch] = useState('');

  const filteredNodes = treeNodes.filter(n => 
    !search || 
    n.name.toLowerCase().includes(search.toLowerCase()) || 
    n.arabicName.includes(search) || 
    n.relationship.toLowerCase().includes(search.toLowerCase())
  );

  // Group nodes by generation
  const gen1Nodes = filteredNodes.filter(n => n.generationLevel === 1);
  const gen2Nodes = filteredNodes.filter(n => n.generationLevel === 2);
  const gen3Nodes = filteredNodes.filter(n => n.generationLevel === 3);

  return (
    <div className="space-y-6 pb-20 text-[#2D2A26]">
      
      {/* Family Tree Banner */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#E5E2D9] bg-white p-6 md:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#EAE8E0] px-3 py-0.5 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9]">
                شجرة العائلة المباركة
              </span>
              <span className="text-xs text-[#A09D94] font-medium">{family.arabicName}</span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#2D2A26] tracking-tight">
              الشجرة الرقمية التفاعلية
            </h2>
            <p className="text-xs md:text-sm text-[#4A4740] max-w-lg leading-relaxed">
              استكشف السلالة العائلية والأنساب من الرعيل الأول والأجداد وصولاً إلى الآباء والأحفاد والشباب.
            </p>
          </div>

          <button
            onClick={() => setIsAddNodeOpen(true)}
            className="flex items-center justify-center gap-2 rounded-full bg-[#5A5A40] px-6 py-3 text-xs md:text-sm font-bold text-white shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4A4A34] active:scale-95 transition-all shrink-0"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
            <span>إضافة فرد جديد للشجرة</span>
          </button>
        </div>
      </div>

      {/* View Toggle & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        
        {/* View Switcher */}
        <div className="flex items-center gap-1.5 rounded-full bg-white p-1.5 border border-[#E5E2D9] shrink-0 shadow-sm">
          <button
            onClick={() => setViewMode('stage')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              viewMode === 'stage' ? 'bg-[#5A5A40] text-white shadow-sm' : 'text-[#5A5A40] hover:bg-[#EAE8E0]'
            }`}
          >
            <GitFork className="h-4 w-4" />
            <span>مخطط الشجرة</span>
          </button>

          <button
            onClick={() => setViewMode('stack')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              viewMode === 'stack' ? 'bg-[#5A5A40] text-white shadow-sm' : 'text-[#5A5A40] hover:bg-[#EAE8E0]'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>طبقات الأجيال</span>
          </button>

          <button
            onClick={() => setViewMode('directory')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              viewMode === 'directory' ? 'bg-[#5A5A40] text-white shadow-sm' : 'text-[#5A5A40] hover:bg-[#EAE8E0]'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>دليل الأقارب</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative shrink-0 sm:w-64">
          <Search className="absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A09D94]" />
          <input
            type="text"
            placeholder="البحث عن فرد بالاسم..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-[#E5E2D9] bg-white pr-10 pl-4 py-2 text-xs text-[#2D2A26] placeholder-[#A09D94] focus:border-[#5A5A40] focus:outline-none shadow-sm"
          />
        </div>

      </div>

      {/* Empty State when no tree nodes */}
      {filteredNodes.length === 0 && (
        <div className="rounded-[32px] border border-dashed border-[#E5E2D9] bg-white p-12 text-center space-y-3 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F5F0] text-[#5A5A40] text-2xl">
            🌳
          </div>
          <h3 className="text-base font-serif font-bold text-[#2D2A26]">شجرة عائلة يحيى خالية حالياً</h3>
          <p className="text-xs text-[#A09D94] max-w-md mx-auto">
            ابدأ ببناء شجرة الأنساب بإضافة العميد الأول، الآباء، أو أفراد عائلة يحيى!
          </p>
          <button
            onClick={() => setIsAddNodeOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#5A5A40] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#4A4A34] active:scale-95 transition-all"
          >
            <Plus className="h-4 w-4" /> إضافة فرد للشجرة
          </button>
        </div>
      )}

      {/* VIEW 1: VISUAL TREE STAGE */}
      {viewMode === 'stage' && filteredNodes.length > 0 && (
        <div className="overflow-x-auto rounded-[32px] border border-[#E5E2D9] bg-white p-6 md:p-8 space-y-10 min-w-[700px] shadow-sm">
          
          {/* Gen 1: Grandparents / Ancestors */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#EAE8E0] px-3.5 py-1 text-xs font-extrabold text-[#5A5A40] border border-[#E5E2D9] font-serif">
                Gen 1: Patriarchs & Matriarchs (الرعيل الأول)
              </span>
              <div className="flex-1 border-t border-dashed border-[#E5E2D9]" />
            </div>

            <div className="flex justify-center gap-6 md:gap-12 flex-wrap pt-2">
              {gen1Nodes.map(node => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className="group relative cursor-pointer flex flex-col items-center rounded-[24px] border border-[#E5E2D9] bg-[#FAF9F6] p-4 shadow-sm hover:border-[#5A5A40] transition-all hover:-translate-y-1 w-48 text-center"
                >
                  <img
                    src={node.photo}
                    alt={node.name}
                    className="h-16 w-16 rounded-2xl object-cover ring-2 ring-[#5A5A40]/40 shadow-sm group-hover:scale-105 transition-transform"
                  />
                  <span className="mt-2 text-xs font-bold text-[#5A5A40] font-serif">
                    {node.arabicRelationship}
                  </span>
                  <p className="text-sm font-bold text-[#2D2A26] line-clamp-1 mt-0.5">{node.arabicName || node.name}</p>
                  <p className="text-[11px] text-[#A09D94]">{node.name}</p>
                  <span className="mt-2 text-[10px] text-[#A09D94] font-mono">تاريخ الميلاد: {node.birthYear}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Connector Line */}
          <div className="flex justify-center">
            <div className="h-8 w-0.5 bg-[#E5E2D9]" />
          </div>

          {/* Gen 2: Parents, Uncles & Aunts */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#FAF9F6] px-3.5 py-1 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9]">
                الجيل الثاني: الآباء والأعمام والعمات
              </span>
              <div className="flex-1 border-t border-dashed border-[#E5E2D9]" />
            </div>

            <div className="flex justify-center gap-4 md:gap-8 flex-wrap pt-2">
              {gen2Nodes.map(node => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className="group relative cursor-pointer flex flex-col items-center rounded-[24px] border border-[#E5E2D9] bg-[#FAF9F6] p-3.5 shadow-sm hover:border-[#5A5A40] transition-all hover:-translate-y-1 w-44 text-center"
                >
                  <img
                    src={node.photo}
                    alt={node.arabicName || node.name}
                    className="h-14 w-14 rounded-2xl object-cover ring-2 ring-[#E5E2D9] group-hover:ring-[#5A5A40]/40 transition-all"
                  />
                  <span className="mt-2 text-[11px] font-bold text-[#5A5A40]">
                    {node.arabicRelationship}
                  </span>
                  <p className="text-xs font-bold text-[#2D2A26] line-clamp-1">{node.arabicName || node.name}</p>
                  <p className="text-[10px] text-[#A09D94]">{node.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Connector Line */}
          <div className="flex justify-center">
            <div className="h-8 w-0.5 bg-[#E5E2D9]" />
          </div>

          {/* Gen 3: Current Generation / Grandchildren */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#FAF9F6] px-3.5 py-1 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9]">
                الجيل الثالث: الأحفاد والشباب
              </span>
              <div className="flex-1 border-t border-dashed border-[#E5E2D9]" />
            </div>

            <div className="flex justify-center gap-4 flex-wrap pt-2">
              {gen3Nodes.map(node => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className="group relative cursor-pointer flex flex-col items-center rounded-[24px] border border-[#E5E2D9] bg-[#FAF9F6] p-3 shadow-sm hover:border-[#5A5A40] transition-all hover:-translate-y-1 w-40 text-center"
                >
                  <img
                    src={node.photo}
                    alt={node.arabicName || node.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-[#E5E2D9]"
                  />
                  <p className="text-xs font-bold text-[#2D2A26] mt-2 line-clamp-1">{node.arabicName || node.name}</p>
                  <p className="text-[10px] text-[#5A5A40]">{node.arabicRelationship}</p>
                  <span className="mt-1 text-[9px] text-[#A09D94] font-mono">تاريخ الميلاد: {node.birthYear}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* VIEW 2: GENERATIONAL STACK VIEW */}
      {viewMode === 'stack' && (
        <div className="space-y-6">
          {[
            { title: 'Generation 1: Patriarchs & Matriarchs', arabic: 'الجيل الأول - الأجداد', nodes: gen1Nodes },
            { title: 'Generation 2: Parents & Uncles/Aunts', arabic: 'الجيل الثاني - الآباء والأعمام', nodes: gen2Nodes },
            { title: 'Generation 3: Current Gen & Cousins', arabic: 'الجيل الثالث - الأحفاد', nodes: gen3Nodes }
          ].map((gen, idx) => (
            <div key={idx} className="rounded-[32px] border border-[#E5E2D9] bg-white p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3">
                <h3 className="text-sm font-serif font-bold text-[#2D2A26]">{gen.title}</h3>
                <span className="text-xs font-serif text-[#5A5A40] font-bold">{gen.arabic}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {gen.nodes.map(node => (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className="cursor-pointer flex items-center gap-3 rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E2D9] hover:border-[#5A5A40] transition-all"
                  >
                    <img src={node.photo} alt={node.name} className="h-11 w-11 rounded-2xl object-cover shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-xs text-[#2D2A26] truncate">{node.name}</p>
                      <p className="text-[11px] text-[#5A5A40] font-serif truncate">{node.arabicName}</p>
                      <p className="text-[10px] text-[#A09D94] truncate">{node.occupation || node.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: DIRECTORY LIST VIEW */}
      {viewMode === 'directory' && (
        <div className="rounded-[32px] border border-[#E5E2D9] bg-white p-6 divide-y divide-[#E5E2D9] shadow-sm">
          {filteredNodes.map(node => (
            <div
              key={node.id}
              onClick={() => setSelectedNode(node)}
              className="cursor-pointer flex items-center justify-between py-3.5 px-2 hover:bg-[#FAF9F6] rounded-2xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <img src={node.photo} alt={node.name} className="h-10 w-10 rounded-full object-cover shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-[#2D2A26]">{node.name}</p>
                    <span className="text-xs font-serif text-[#5A5A40]">({node.arabicName})</span>
                  </div>
                  <p className="text-xs text-[#A09D94]">{node.relationship} • {node.location}</p>
                </div>
              </div>

              <span className="rounded-full bg-[#EAE8E0] px-3.5 py-1 text-xs font-bold text-[#5A5A40]">
                Gen {node.generationLevel}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Relative Details Modal */}
      <TreeNodeModal node={selectedNode} onClose={() => setSelectedNode(null)} />

      {/* Add Relative Modal */}
      <AddRelativeModal />

    </div>
  );
};
