import React from 'react';
import { FamilyProvider, useFamily } from './context/FamilyContext';
import { MobileHeader } from './components/layout/MobileHeader';
import { BottomNav } from './components/layout/BottomNav';
import { Sidebar } from './components/layout/Sidebar';
import { RightWidgetSidebar } from './components/layout/RightWidgetSidebar';
import { PWAInstallPrompt } from './components/pwa/PWAInstallPrompt';
import { InviteModal } from './components/auth/InviteModal';
import { CreatePostModal } from './components/feed/CreatePostModal';
import { NotificationsModal } from './components/common/NotificationsModal';
import { ManageFamiliesModal } from './components/common/ManageFamiliesModal';
import { FeedPage } from './components/feed/FeedPage';
import { FamilyTreePage } from './components/tree/FamilyTreePage';
import { ChatPage } from './components/chat/ChatPage';
import { CalendarPage } from './components/calendar/CalendarPage';
import { MediaVaultPage } from './components/vault/MediaVaultPage';
import { SchemaViewer } from './components/schema/SchemaViewer';
import { ProfilePage } from './components/profile/ProfilePage';

const AppContent: React.FC = () => {
  const { activeTab, isNotificationsModalOpen, setIsNotificationsModalOpen } = useFamily();

  return (
    <div className="flex h-dvh w-full bg-[#F5F5F0] text-[#2D2A26] overflow-hidden font-sans">
      
      {/* Desktop Left Sidebar */}
      <Sidebar />

      {/* Center Main Stage Wrapper */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-y-auto relative">
        
        {/* Mobile Top Header */}
        <MobileHeader />

        {/* Main Stage Padding & Max Width Container */}
        <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-6 space-y-4">
          
          {/* PWA Installation Prompt Banner */}
          <PWAInstallPrompt />

          {/* Active View Router */}
          {activeTab === 'feed' && <FeedPage />}
          {activeTab === 'tree' && <FamilyTreePage />}
          {activeTab === 'chat' && <ChatPage />}
          {activeTab === 'calendar' && <CalendarPage />}
          {activeTab === 'vault' && <MediaVaultPage />}
          {activeTab === 'schema' && <SchemaViewer />}
          {activeTab === 'profile' && <ProfilePage />}

        </main>

        {/* Mobile Fixed Bottom Navigation */}
        <BottomNav />

      </div>

      {/* Desktop Right Widget Sidebar */}
      <RightWidgetSidebar />

      {/* Global Modals */}
      <InviteModal />
      <CreatePostModal />
      <NotificationsModal 
        isOpen={isNotificationsModalOpen} 
        onClose={() => setIsNotificationsModalOpen(false)} 
      />
      <ManageFamiliesModal />

    </div>
  );
};


export default function App() {
  return (
    <FamilyProvider>
      <AppContent />
    </FamilyProvider>
  );
}
