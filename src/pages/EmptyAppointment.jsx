import React from 'react';
import { NavLink } from 'react-router';

const EmptyAppointment = () => {
    return (
        <div>
            <div className='p-18 text-center'>
                <h2 className='text-3xl font-bold pb-4'>You have not Booked any appointment yet</h2>
                <h2 className='pb-4 text-gray-500'>Our Platform connects you with verified,experienced doctors across various specialties-all at your convenience</h2>
                <NavLink to={'/'}>
                <button className="btn rounded-2xl px-8 font-bold text-[#FFFFFF] bg-[#176AE5] hover:bg-slate-700">Book an Appointment</button>
                </NavLink>
            </div>
        </div>
    );
};

export default EmptyAppointment;