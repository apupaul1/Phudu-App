import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const DoctorDetails = () => {
    const data = useLoaderData()
    const {id} = useParams()
    const singleDoctor = data.find(doctor => doctor.id === parseInt(id))
    return (
        <div className='mx-auto w-11/12 mt-10'>
            <div className='p-12 text-center bg-[#FFFFFF] rounded-xl mb-5'>
                <h2 className='font-extrabold text-[#0F0F0F] text-3xl mb-3'>Doctor’s Profile Details</h2>
                <p className='text-[#0F0F0F90] px-40'>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p>
            </div>
            <div>
                <h2>{singleDoctor.name}</h2>
            </div>
        </div>
    );
}; 

export default DoctorDetails;