import { createBrowserRouter } from 'react-router';
import React from 'react';
import Home from '../pages/Home';
import Root from '../layouts/Root';
import DoctorDetails from '../pages/DoctorDetails';
import AppointmentList from '../pages/AppointmentList';
import Blogs from '../pages/Blogs';
import ErrorPage from '../pages/ErrorPage';
import Contact from '../pages/Contact';


const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                path:'/',
                Component: Home,
                hydrateFallbackElement: <div className='pt-64 text-center flex justify-center items-center'>
                    <span className="flex justify-center loading loading-bars loading-xl "></span>
                </div>,
                loader: ()=> fetch('../doctors.json'),
            },
            {
                path:'/doctor/:id',
                Component: DoctorDetails,
                hydrateFallbackElement: <div className='pt-64 text-center flex justify-center items-center'>
                <span className="flex justify-center loading loading-bars loading-xl "></span>
            </div>,
                loader:()=> fetch('../doctors.json'),
                errorElement: <Contact/>,
            },
            {
                path:'/bookings',
                Component: AppointmentList,
                hydrateFallbackElement: <div className='pt-64 text-center flex justify-center items-center'>
                <span className="flex justify-center loading loading-bars loading-xl "></span>
            </div>,
            },
            {
                path:'/blogs',
                Component: Blogs,
                hydrateFallbackElement: <div className='pt-64 text-center flex justify-center items-center'>
                <span className="flex justify-center loading loading-bars loading-xl "></span>
            </div>,
                loader:()=>fetch('../blogs.json'),
            },

        ],
    },
])


export default router;