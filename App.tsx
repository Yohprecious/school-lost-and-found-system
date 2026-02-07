
import React, { useState, useEffect } from 'react';
import { Page, Item } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Browse from './pages/Browse';
import ReportItem from './pages/ReportItem';
import ItemDetail from './pages/ItemDetail';
import Messages from './pages/Messages';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import Login from './pages/Login';
import SuccessStories from './pages/SuccessStories';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  // Handle hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as Page;
      if (hash) setCurrentPage(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: Page, item?: Item) => {
    if (item) setSelectedItem(item);
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigateTo} />;
      case 'browse':
        return <Browse onNavigate={navigateTo} />;
      case 'report':
        return <ReportItem onNavigate={navigateTo} />;
      case 'detail':
        return <ItemDetail item={selectedItem} onNavigate={navigateTo} />;
      case 'messages':
        return <Messages onNavigate={navigateTo} selectedItem={selectedItem} />;
      case 'admin':
        return <AdminDashboard onNavigate={navigateTo} />;
      case 'dashboard':
        return <UserDashboard onNavigate={navigateTo} />;
      case 'login':
        return <Login onNavigate={navigateTo} />;
      case 'success':
        return <SuccessStories onNavigate={navigateTo} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  // Hide nav/footer on login and admin pages
  const hideLayout = currentPage === 'login' || currentPage === 'admin';

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Navbar currentPage={currentPage} onNavigate={navigateTo} />}
      <main className="flex-grow">
        {renderPage()}
      </main>
      {!hideLayout && <Footer onNavigate={navigateTo} />}
      {!hideLayout && <AIAssistant />}
    </div>
  );
};

export default App;
