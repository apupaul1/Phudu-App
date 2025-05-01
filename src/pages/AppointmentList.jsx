import React, { useEffect, useState } from 'react';
import List from '../Components/List';
import { cancelAppointment, getAppointments } from '../utilities';

const AppointmentList = () => {
     const [displayDoctor, setDisplayDoctor] = useState([])
     useEffect(()=>{
        const savedAppointment = getAppointments
        setDisplayDoctor(savedAppointment)
     },[])

     const handleCancel = id =>{
        cancelAppointment(id)
        setDisplayDoctor(getAppointments())
     }

    return (
        <div className='py-12 mx-auto w-11/12 mt-5'>
            <div className='flex flex-col gap-5'>
                {
                    displayDoctor.map(doctor => (
                        <List key={doctor.id} doctor={doctor} handleCancel={handleCancel}></List>
                    )
                    )
                }
            </div>
        </div>
    );
};

export default AppointmentList;