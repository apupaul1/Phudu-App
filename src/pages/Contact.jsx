import React from 'react';
import { Link } from 'react-router';

const Contact = () => {
    return (
        <div className='bg-[#FFFFFF] p-10 mt-12 w-11/12 mx-auto rounded-2xl text-center space-y-1.5'>
            <h2 className='text-2xl font-bold text-[#0F0F0F]'>No Doctor Found!!</h2>
            <p className='text-[#0F0F0F60] font-semibold'>No Doctor Found with this registration No-</p>
            <h2 className='text-[#0F0F0F] font-bold'>Reg-</h2>
            <Link to='/'>
            <button className='btn mt-4 rounded-4xl px-8 font-bold text-[#FFFFFF] bg-[#176AE5] hover:bg-slate-800'> View All Doctors</button>
            </Link>
        </div>
    );
};

export default Contact;