import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';

const Layout = () => {
    return (
        <div className=' bg-[#ececec] h-screen'>
            <Navbar/>
           <Outlet></Outlet>
           <Footer/> 
        </div>
    );
};

export default Layout;