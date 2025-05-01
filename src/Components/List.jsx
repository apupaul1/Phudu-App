import React from 'react';
import { ToastContainer, toast } from 'react-toastify'

const List = ({doctor,handleCancel}) => {
    const {id,image, name, education, speciality, experience, registration_number,availability=[]} = doctor || {}

    return (
        <div className='bg-[#FFFFFF] rounded-2xl p-6'>
            <div className='flex gap-5 justify-between items-center'>
            <div>
                <h2 className='font-bold text-[#0F0F0F] text-lg'>{doctor.name}</h2>
                <h2 className='font-medium text-[#0F0F0F80] text-md'>{doctor.education}</h2>
            </div>
            <div className='font-medium text-[#0F0F0F80] text-md'>
                Appointment Fee : {doctor.consultation_fee} + Vat
            </div>
            </div>
            <hr className='border-dashed mt-3 text-[#0F0F0F40]'/>
            <button onClick={()=>handleCancel(id)} className='btn w-full btn-outline rounded-4xl text-[#FF0000] font-semibold mt-3'>Cancel Appointment
            </button>
        </div>
    );
};

export default List;