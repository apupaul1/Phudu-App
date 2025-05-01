import React from 'react';
import { NavLink } from 'react-router';

const EmptyAppointment = () => {
    return (
        <div>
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

export default EmptyAppointment;