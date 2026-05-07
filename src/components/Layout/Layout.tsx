import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const Layout: React.FC = () => {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 200px)', paddingTop: '65px' }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
