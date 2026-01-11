import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { IssuerList } from './components/IssuerList';
import { SignatureEditor } from './components/SignatureEditor';
import { PDFPreview } from './components/PDFPreview';
import { 
  LayoutDashboard, 
  Users, 
  PenTool, 
  FileText,
  Bell,
  Settings as SettingsIcon,
  Search,
  Menu,
  X
} from 'lucide-react';

type TabType = 'dashboard' | 'issuers' | 'editor' | 'preview';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard' as TabType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'issuers' as TabType, label: 'Issuers', icon: Users },
    { id: 'editor' as TabType, label: 'Signature Editor', icon: PenTool },
    { id: 'preview' as TabType, label: 'PDF Preview', icon: FileText },
  ];

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="bg-white border-b border-gray-200 px-4 md:px-6 py-3 md:py-4">
        <div className="flex items-center justify-between max-w-[1440px] mx-auto">
          {/* Logo/Title & Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600" />
              )}
            </button>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
              <PenTool className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <h1 className="text-base md:text-xl font-serif font-semibold text-gray-900">
              <span className="hidden sm:inline">Admin Issuer Portal</span>
              <span className="sm:hidden">Portal</span>
            </h1>
          </div>

          {/* Global Search - Hidden on small mobile */}
          <div className="hidden sm:flex flex-1 max-w-xl mx-4 md:mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-9 md:pl-10 pr-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="hidden md:block p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <SettingsIcon className="w-5 h-5 text-gray-600" />
            </button>
            <div className="hidden md:flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-600 to-yellow-600 flex items-center justify-center text-white text-sm font-semibold">
                AU
              </div>
              <div className="hidden lg:block text-sm">
                <p className="font-medium text-gray-900">Admin User</p>
                <p className="text-gray-500 text-xs">admin@portal.com</p>
              </div>
            </div>
            {/* Mobile Avatar */}
            <div className="md:hidden w-8 h-8 rounded-full bg-gradient-to-br from-green-600 to-yellow-600 flex items-center justify-center text-white text-xs font-semibold">
              AU
            </div>
          </div>
        </div>

        {/* Mobile Search - Below header */}
        <div className="sm:hidden mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setMobileMenuOpen(false)}>
          <div className="bg-white w-64 h-full shadow-xl" onClick={(e) => e.stopPropagation()}>
            <nav className="p-4 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-green-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Navigation Tabs - Desktop only */}
      <nav className="hidden lg:block bg-white border-b border-gray-200 px-6">
        <div className="max-w-[1440px] mx-auto flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-600 text-green-700 bg-green-50'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30">
        <div className="grid grid-cols-4 gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-2 py-3 transition-colors ${
                  activeTab === tab.id
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium truncate w-full text-center">{tab.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20 lg:pb-0">
        <div className="max-w-[1440px] mx-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'issuers' && <IssuerList />}
          {activeTab === 'editor' && <SignatureEditor />}
          {activeTab === 'preview' && <PDFPreview />}
        </div>
      </main>
    </div>
  );
}