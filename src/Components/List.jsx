import React from 'react';

const List = ({doctor}) => {
    const {id,image, name, education, speciality, experience, registration_number,availability=[]} = doctor || {}

    return (
        <div className='bg-[#FFFFFF] rounded-2xl p-6'>
            <div className='flex gap-5 justify-between'>
            <div>
                <h2>{doctor.name}</h2>
                <h2>{doctor.education}</h2>
            </div>
            <div>
                {doctor.consultation_fee}
            </div>
            </div>
            <button className='btn w-full'>Cancel Appointment</button>
        </div>
    );
};

export default List;