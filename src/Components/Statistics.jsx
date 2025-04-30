import React from 'react';
import CountUp from 'react-countup';
import Doctor from '../assets/success-doctor.png'
import Patient from '../assets/success-patients.png'
import Review from '../assets/success-review.png'
import Staff from '../assets/success-staffs.png'

const Statistics = () => {
    return (
        <div className=' mx-auto w-11/12 mb-16 mt-4'>
            <h2 className='text-center text-4xl font-extrabold text-[#0F0F0F]'>We Provide Best Medical Services</h2>
            <p className='mb-8 mt-4 text-center text-[#0F0F0F95]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            <div className='grid grid-cols-4 gap-6'>
            <div className='bg-[#FFFFFF] p-8 rounded-2xl'>
                <img src={Doctor} alt="" />
                <div className='text-5xl font-extrabold mt-6'><CountUp end={199} duration={16} />+</div>
                <h2 className='text-[#0F0F0F60] text-xl font-semibold mt-4'>Total Doctors</h2>
            </div>
            <div className='bg-[#FFFFFF] p-8 rounded-2xl'>
                <img src={Review} alt="" />
                <div className='text-5xl font-extrabold mt-6'><CountUp end={480} duration={16} />+</div>
                <h2 className='text-[#0F0F0F60] text-xl font-semibold mt-4'>Total Reviews</h2>
            </div>
            <div className='bg-[#FFFFFF] p-8 rounded-2xl'>
                <img src={Patient} alt="" />
                <div className='text-5xl font-extrabold mt-6'><CountUp end={1200} duration={16} />+</div>
                <h2 className='text-[#0F0F0F60] text-xl font-semibold mt-4'>Total Patients</h2>
            </div>
            <div className='bg-[#FFFFFF] p-8 rounded-2xl'>
                <img src={Staff} alt="" />
                <div className='text-5xl font-extrabold mt-6'><CountUp end={300} duration={16} />+</div>
                <h2 className='text-[#0F0F0F60] text-xl font-semibold mt-4'>Total Stuffs</h2>
            </div>
            </div>

        </div>
    );
};

export default Statistics;