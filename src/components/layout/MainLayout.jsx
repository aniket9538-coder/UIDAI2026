import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../ui/Header';
import Breadcrumb from '../ui/Breadcrumb';
import AlertNotification from '../ui/AlertNotification';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AlertNotification />
      
      <div className="pt-16">
        <Breadcrumb />
        
        <main className="px-4 lg:px-6 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;