import React, { useEffect, useState } from 'react';
import DoctorCard from './DoctorCard';

const DoctorsContainer = ({ doctors }) => {
    const [displayDoctor, setDisplayDoctor] = useState([])
    const [showAll, setShowAll] = useState(false)
    useEffect(() => {
        if (showAll) {
            setDisplayDoctor(doctors)
        }
        else {
            setDisplayDoctor(doctors.slice(0, 6))
        }
    }, [doctors, showAll])
    useEffect(() => {
        setDisplayDoctor(doctors.slice(0, 6))
    }, [])


    return (
        <div className='py-12 mx-auto w-11/12 mt-5'>
            <div className='text-center mb-10'>
                <h2 className='font-extrabold text-[#0F0F0F] text-3xl mb-3'>Our Best Doctors</h2>
                <p className='text-[#0F0F0F90] px-40'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    displayDoctor.map(doctor => (
                        <DoctorCard key={doctor.id} doctor={doctor}></DoctorCard>
                    )
                    )
                }
            </div>
            <div className='text-center mt-10'>
                <button onClick={() => {
                    setShowAll(prv => !prv)
                    if (showAll) window.scrollTo(0, 700)
                }}
                    className="btn rounded-4xl px-8 font-bold text-[#FFFFFF] bg-[#176AE5] hover:bg-slate-900">{showAll ? 'Show Less' : 'View All Doctors'}</button>
            </div>
        </div>
    );
};

export default DoctorsContainer;