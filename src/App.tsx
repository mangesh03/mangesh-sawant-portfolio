import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/screens/HomeScreen';
import { ServicesScreen } from './components/screens/ServicesScreen';
import { WorkScreen } from './components/screens/WorkScreen';
import { AboutScreen } from './components/screens/AboutScreen';
import { ContactScreen } from './components/screens/ContactScreen';
import { StartProjectModal } from './components/StartProjectModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProfileModal } from './components/ProfileModal';
import { Project, Service, TabType } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isStartProjectOpen, setIsStartProjectOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<Service | null>(null);

  const handleOpenStartProject = (service?: Service) => {
    if (service) {
      setSelectedServiceForInquiry(service);
    } else {
      setSelectedServiceForInquiry(null);
    }
    setIsStartProjectOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#080b0e] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenStartProject={() => handleOpenStartProject()}
        onChangeTab={(tab) => setActiveTab(tab)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pb-16 lg:pb-0">
        {activeTab === 'home' && (
          <HomeScreen
            onNavigateTab={(tab) => setActiveTab(tab)}
            onOpenStartProject={() => handleOpenStartProject()}
            onOpenContact={() => setActiveTab('contact')}
          />
        )}

        {activeTab === 'services' && (
          <ServicesScreen
            onSelectService={(service) => handleOpenStartProject(service)}
            onOpenStartProject={() => handleOpenStartProject()}
          />
        )}

        {activeTab === 'work' && (
          <WorkScreen
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenStartProject={() => handleOpenStartProject()}
          />
        )}

        {activeTab === 'about' && (
          <AboutScreen
            onOpenStartProject={() => handleOpenStartProject()}
            onOpenContact={() => setActiveTab('contact')}
          />
        )}

        {activeTab === 'contact' && (
          <ContactScreen />
        )}
      </main>

      {/* Bottom Navigation - Hidden on desktop */}
      <div className="lg:hidden">
        <BottomNav
          activeTab={activeTab}
          onChangeTab={(tab) => setActiveTab(tab)}
        />
      </div>

      {/* Start Project Drawer Modal */}
      <StartProjectModal
        isOpen={isStartProjectOpen}
        onClose={() => {
          setIsStartProjectOpen(false);
          setSelectedServiceForInquiry(null);
        }}
        initialService={selectedServiceForInquiry}
      />

      {/* Project Case Study Deep-Dive Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenStartProject={() => {
          setSelectedProject(null);
          setIsStartProjectOpen(true);
        }}
      />

      {/* Profile & Info Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onOpenStartProject={() => {
          setIsProfileOpen(false);
          setIsStartProjectOpen(true);
        }}
      />
    </div>
  );
}
