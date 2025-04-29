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
        <div className='py-12 mx-auto w-11/12'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    displayDoctor.map(doctor => (
                        <DoctorCard key={doctor.id} doctor={doctor}></DoctorCard>
                    )
                    )
                }
            </div>
            <div className='text-center mt-10'>
                <button onClick={() => {setShowAll(prv => !prv)
                    if(showAll) window.scrollTo(0,700)
                } }
            className="btn rounded-4xl px-8 font-bold text-[#FFFFFF] bg-[#176AE5] hover:bg-slate-900">{showAll ? 'Show Less' : 'View All Doctors'}</button>
            </div>
        </div>
    );
};

export default DoctorsContainer;