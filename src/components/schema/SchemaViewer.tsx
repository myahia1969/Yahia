import React, { useState } from 'react';
import { Database, Code2, Copy, Check, Download, ShieldCheck, Sparkles, Terminal } from 'lucide-react';

export const SchemaViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const sqlSchema = `-- ====================================================================
-- Kinship (بيت العائلة) - PostgreSQL Database Schema
-- Production-Ready Private Family Social Network Architecture
-- ====================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. FAMILIES TABLE
CREATE TABLE IF NOT EXISTS families (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    arabic_name VARCHAR(100) NOT NULL,
    family_code VARCHAR(30) UNIQUE NOT NULL,
    patriarch_name VARCHAR(100),
    created_year INT DEFAULT 2026,
    motto TEXT,
    arabic_motto TEXT,
    cover_image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. USERS TABLE
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    arabic_name VARCHAR(100) NOT NULL,
    avatar TEXT,
    role VARCHAR(30) DEFAULT 'member' CHECK (role IN ('admin', 'patriarch', 'matriarch', 'member', 'youth', 'elder')),
    generation INT DEFAULT 3 CHECK (generation BETWEEN 1 AND 5),
    relation_title VARCHAR(100),
    arabic_relation_title VARCHAR(100),
    is_online BOOLEAN DEFAULT FALSE,
    bio TEXT,
    birth_date DATE,
    phone VARCHAR(30),
    location VARCHAR(100),
    branch_name VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. FAMILY TREE NODES TABLE
CREATE TABLE IF NOT EXISTS family_tree_nodes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    arabic_name VARCHAR(100) NOT NULL,
    relationship VARCHAR(50) NOT NULL,
    arabic_relationship VARCHAR(50) NOT NULL,
    generation_level INT NOT NULL,
    parent_ids UUID[] DEFAULT '{}',
    spouse_id UUID REFERENCES family_tree_nodes(id) ON DELETE SET NULL,
    children_ids UUID[] DEFAULT '{}',
    birth_year VARCHAR(10),
    death_year VARCHAR(10),
    photo TEXT,
    bio TEXT,
    location VARCHAR(100),
    occupation VARCHAR(100),
    is_living BOOLEAN DEFAULT TRUE,
    gender VARCHAR(10) CHECK (gender IN ('male', 'female')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. POSTS TABLE
CREATE TABLE IF NOT EXISTS posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
    author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    media_url TEXT,
    media_type VARCHAR(20) CHECK (media_type IN ('image', 'video', 'audio')),
    audio_duration INT DEFAULT 0,
    category VARCHAR(30) DEFAULT 'general' CHECK (category IN ('milestone', 'recipe', 'memory', 'general', 'announcement')),
    visibility VARCHAR(20) DEFAULT 'everyone' CHECK (visibility IN ('everyone', 'close_family', 'admin')),
    tagged_user_ids UUID[] DEFAULT '{}',
    is_pinned BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. COMMENTS TABLE
CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_comment_id UUID REFERENCES comments(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. CALENDAR EVENTS TABLE
CREATE TABLE IF NOT EXISTS calendar_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    arabic_title VARCHAR(150) NOT NULL,
    description TEXT,
    event_date DATE NOT NULL,
    event_time TIME,
    location VARCHAR(200),
    category VARCHAR(30) CHECK (category IN ('birthday', 'anniversary', 'gathering', 'wedding', 'memorial', 'holiday')),
    created_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    is_recurring BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. CHAT MESSAGES TABLE
CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    channel_id VARCHAR(100) NOT NULL,
    sender_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT,
    media_url TEXT,
    audio_url TEXT,
    audio_duration INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. MEDIA ARCHIVE TABLE
CREATE TABLE IF NOT EXISTS media_archive (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    arabic_title VARCHAR(150) NOT NULL,
    description TEXT,
    media_url TEXT NOT NULL,
    type VARCHAR(20) CHECK (type IN ('photo', 'video', 'document', 'audio_story')),
    era VARCHAR(20) CHECK (era IN ('1950s', '1970s', '1990s', '2000s', '2010s', 'Present')),
    uploaded_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
`;

  const copySql = () => {
    navigator.clipboard.writeText(sqlSchema);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSql = () => {
    const blob = new Blob([sqlSchema], { type: 'text/sql' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kinship_family_schema.sql';
    a.click();
  };

  return (
    <div className="space-y-6 pb-20 text-[#2D2A26]">
      
      {/* Banner */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#E5E2D9] bg-white p-6 md:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="rounded-full bg-[#EAE8E0] px-3.5 py-1 text-xs font-bold text-[#5A5A40] border border-[#E5E2D9]">
              مواصفات قاعدة البيانات PostgreSQL
            </span>
            <h2 className="text-3xl font-serif font-bold text-[#2D2A26] tracking-tight">
              هيكلية قاعدة البيانات (SQL)
            </h2>
            <p className="text-xs md:text-sm text-[#4A4740] max-w-lg leading-relaxed">
              المخطط العلاقاتي الكامل لجداول العائلات، المستخدمين، المنشورات، التعليقات، شجرة الأنساب، المناسبات، المحادثات، وخزانة الذكريات.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copySql}
              className="flex items-center gap-1.5 rounded-full bg-[#5A5A40] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#4A4A34] active:scale-95 transition-all"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'تم النسخ' : 'نسخ ملف SQL'}</span>
            </button>

            <button
              onClick={downloadSql}
              className="flex items-center gap-1.5 rounded-full border border-[#E5E2D9] bg-[#FAF9F6] px-5 py-2.5 text-xs font-bold text-[#5A5A40] hover:bg-[#EAE8E0] transition-all"
            >
              <Download className="h-4 w-4" />
              <span>تنزيل .SQL</span>
            </button>
          </div>
        </div>
      </div>

      {/* SQL Code Block */}
      <div className="relative overflow-hidden rounded-[32px] border border-[#E5E2D9] bg-[#FAF9F6] p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E5E2D9] pb-3 mb-3 px-2">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#5A5A40]" />
            <span className="text-xs font-mono font-bold text-[#5A5A40]">schema.sql</span>
          </div>
          <span className="text-[10px] text-[#A09D94] uppercase font-mono">PostgreSQL 15+ Compatible</span>
        </div>

        <pre className="overflow-x-auto text-xs font-mono text-[#4A4740] leading-relaxed p-2 selection:bg-[#5A5A40]/20">
          {sqlSchema}
        </pre>
      </div>

    </div>
  );
};
