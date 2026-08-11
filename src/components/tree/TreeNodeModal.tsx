import React from 'react';
import { TreeNode } from '../../types';
import { useFamily } from '../../context/FamilyContext';
import { X, MapPin, Briefcase, Calendar, Heart, Shield, Trash2, Edit3 } from 'lucide-react';

interface TreeNodeModalProps {
  node: TreeNode | null;
  onClose: () => void;
}

export const TreeNodeModal: React.FC<TreeNodeModalProps> = ({ node, onClose }) => {
  const { treeNodes, deleteTreeNode, currentUser } = useFamily();

  if (!node) return null;

  // Find linked spouse & children
  const spouseNode = treeNodes.find(n => n.id === node.spouseId);
  const childrenNodes = treeNodes.filter(n => node.childrenIds.includes(n.id) || n.parentIds.includes(node.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D2A26]/40 backdrop-blur-md overflow-y-auto text-[#2D2A26]">
      <div className="relative w-full max-w-lg rounded-[32px] border border-[#E5E2D9] bg-white p-6 shadow-2xl space-y-5 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-1.5 text-[#A09D94] hover:bg-[#F5F5F0] hover:text-[#2D2A26]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Profile Photo & Title */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left pt-2">
          <img
            src={node.photo}
            alt={node.name}
            className="h-24 w-24 rounded-2xl object-cover ring-4 ring-[#5A5A40]/20 shadow-md shrink-0"
          />

          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="rounded-full bg-[#EAE8E0] px-3 py-0.5 text-xs font-bold text-[#5A5A40] font-serif border border-[#E5E2D9]">
                {node.arabicRelationship}
              </span>
              <span className="rounded-full bg-[#FAF9F6] border border-[#E5E2D9] px-2.5 py-0.5 text-[10px] font-bold text-[#5A5A40] uppercase">
                Gen {node.generationLevel}
              </span>
            </div>

            <h2 className="text-xl font-serif font-bold text-[#2D2A26]">{node.name}</h2>
            <p className="font-serif text-[#5A5A40] text-sm">{node.arabicName}</p>

            <div className="flex items-center justify-center sm:justify-start gap-3 text-xs text-[#A09D94] pt-1">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#5A5A40]" />
                {node.birthYear} {node.deathYear ? ` - ${node.deathYear}` : ''}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#5A5A40]" />
                {node.location}
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        {node.bio && (
          <div className="rounded-2xl border border-[#E5E2D9] bg-[#FAF9F6] p-3.5 text-xs text-[#2D2A26] leading-relaxed">
            <p className="font-medium">{node.bio}</p>
            {node.arabicBio && <p className="font-serif text-[#5A5A40] mt-1">{node.arabicBio}</p>}
          </div>
        )}

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          {node.occupation && (
            <div className="rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E2D9]">
              <span className="text-[10px] text-[#A09D94] font-bold block">المهنة / المسمى</span>
              <span className="font-bold text-[#2D2A26]">{node.occupation}</span>
            </div>
          )}

          <div className="rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E2D9]">
            <span className="text-[10px] text-[#A09D94] font-bold block">الحالة الحياتية</span>
            <span className={`font-bold ${node.isLiving ? 'text-emerald-700' : 'text-[#A09D94]'}`}>
              {node.isLiving ? 'على قيد الحياة' : 'متوفى (رحمه الله)'}
            </span>
          </div>
        </div>

        {/* Linked Spouse */}
        {spouseNode && (
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[#5A5A40]">الزوج / الزوجة</span>
            <div className="flex items-center gap-3 rounded-2xl bg-[#FAF9F6] p-3 border border-[#E5E2D9]">
              <img src={spouseNode.photo} alt={spouseNode.arabicName || spouseNode.name} className="h-9 w-9 rounded-full object-cover" />
              <div>
                <p className="text-xs font-bold text-[#2D2A26]">{spouseNode.arabicName || spouseNode.name}</p>
                <p className="text-[10px] text-[#5A5A40]">{spouseNode.arabicRelationship}</p>
              </div>
            </div>
          </div>
        )}

        {/* Linked Children */}
        {childrenNodes.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-xs font-bold text-[#5A5A40]">الأبناء ({childrenNodes.length})</span>
            <div className="grid grid-cols-2 gap-2">
              {childrenNodes.map((child) => (
                <div key={child.id} className="flex items-center gap-2 rounded-2xl bg-[#FAF9F6] p-2 border border-[#E5E2D9]">
                  <img src={child.photo} alt={child.arabicName || child.name} className="h-7 w-7 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#2D2A26]">{child.arabicName || child.name}</p>
                    <p className="truncate text-[10px] text-[#5A5A40]">{child.arabicRelationship}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Delete Action if Admin */}
        {currentUser.role === 'admin' && (
          <div className="pt-2 border-t border-[#E5E2D9] flex justify-end">
            <button
              onClick={() => {
                deleteTreeNode(node.id);
                onClose();
              }}
              className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
              <span>حذف الفرد من الشجرة</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
