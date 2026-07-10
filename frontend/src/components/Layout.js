import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children, userType }) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar userType={userType} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;