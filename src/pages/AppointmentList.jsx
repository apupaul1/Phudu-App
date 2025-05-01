import React, { useEffect, useState } from 'react';
import List from '../Components/List';
import { cancelAppointment, getAppointments } from '../utilities';
import EmptyAppointment from './EmptyAppointment';
import Rechart from '../Components/Rechart';
import { ToastContainer, toast } from 'react-toastify';

const AppointmentList = () => {
     const [displayDoctor, setDisplayDoctor] = useState([]);
     
     useEffect(() => {
        const savedAppointment = getAppointments();
        setDisplayDoctor(savedAppointment);
     }, []);

     const handleCancel = (id) => {
        cancelAppointment(id);
        setDisplayDoctor(getAppointments());
        toast.error("Appointment Canceled");
     };

     if (displayDoctor.length < 1) return <EmptyAppointment></EmptyAppointment>;

    return (
        <div className='py-12 mx-auto w-11/12 mt-5'>
            <Rechart appointments={displayDoctor}></Rechart>
            <div className='mb-4'>
                <h2 className='font-extrabold text-3xl text-[#0F0F0F] text-center'>My Today Appointments</h2>
                <p className='mt-4  text-[#0F0F0F90] text-center'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
            </div>
            <div className='flex flex-col gap-5 mt-2'>
                {
                    displayDoctor.map(doctor => (
                        <List key={doctor.id} doctor={doctor} handleCancel={handleCancel}></List>
                    ))
                }
            </div>
            <ToastContainer />
        </div>
    );
};

export default AppointmentList;
