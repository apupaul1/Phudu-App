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
                hydrateFallbackElement: <p>Loading, Please wait.....</p>,
                loader: ()=> fetch('../doctors.json'),
            },
            {
                path:'/doctor/:id',
                Component: DoctorDetails,
                loader:()=> fetch('../doctors.json')
            },
            {
                path:'/bookings',
                Component: AppointmentList,
            },
            {
                path:'/blogs',
                Component: Blogs,
            },
            {
                path:'/contact',
                Component: Contact,
            },
        ],
    },
])


export default router;