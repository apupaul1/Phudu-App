import React from 'react';
import Navbar from '../Components/Navbar';
import { NavLink, useLocation } from 'react-router';

const ErrorPage = () => {
    const location = useLocation();
    const hideLayout = location.pathname.startsWith('/doctor/');
    return (
<div>
            {/* Conditionally render Navbar */}
            {!hideLayout && <Navbar />}
            
            <div className='flex justify-center items-center pt-12'>
                <img
                    className='w-2/4 rounded-4xl shadow-lg'
                    src="https://i.ibb.co.com/8gZdM2Vz/page-not-found-error-404-system-updates-uploading-computing-operation-installation-programs-system-m.jpg"
                    alt="Error 404"
                />
            </div>
            <div className='p-8 text-center'>
                <h2 className='text-4xl font-bold text-pink-600 mb-2'>404 - Page Not Found</h2>
                <h2 className='mb-4'>Oops! The page you're looking for doesn't exist</h2>
                <NavLink to={'/'}>
                    <button className='btn mb-12 font-bold text-white bg-[#176AE5] rounded-xl hover:bg-slate-800'>
                        Go Back Home
                    </button>
                </NavLink>
            </div>

            {/* Conditionally render Footer */}
            {!hideLayout && (
                <footer className='text-center text-sm text-gray-400 py-4'>
                    &copy; 2025 Your Company. All rights reserved.
                </footer>
            )}
        </div>
    );
};

export default ErrorPage;