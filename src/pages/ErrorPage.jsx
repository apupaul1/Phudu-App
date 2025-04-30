import React from 'react';
import Navbar from '../Components/Navbar';
import { NavLink } from 'react-router';

const ErrorPage = () => {
    return (
        <div>
            <Navbar></Navbar>
            <div  className='flex justify-center items-center my-8'>
            <img className='w-2/4  rounded-4xl shadow-lg' src="https://i.ibb.co.com/8gZdM2Vz/page-not-found-error-404-system-updates-uploading-computing-operation-installation-programs-system-m.jpg" alt="" />
            </div>
            <div className='p-18'>
                <h2>404 - Page Not Found</h2>
                <h2>Oops! The page you're looking for doesn't exist</h2>
                <NavLink to={'/'}>
                <button className='btn'>Go Back Home</button>
                </NavLink>
            </div>
        </div>
    );
};

export default ErrorPage;