import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { IoMdInformationCircleOutline } from "react-icons/io";
import { FaRegRegistered } from "react-icons/fa";
import { bookAppointment } from '../utilities';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const DoctorDetails = () => {
    const navigate = useNavigate()
    const data = useLoaderData()
    const { id } = useParams()
    const singleDoctor = data.find(doctor => doctor.id === parseInt(id))

    const today = new Date().toLocaleString('en-US', { weekday: 'long' });
    const isAvailableToday = singleDoctor.availability.includes(today);

    const handleAppointment = () => {
       const success = bookAppointment(singleDoctor)
       if (!success) {
        toast.error(`You’ve already booked an appointment with Dr. ${singleDoctor.name}`);
        return;
      }
    
      toast.success(`Appointment booked with Dr. ${singleDoctor.name}`);
      navigate('/bookings');
    }

    return (
        <div className='mx-auto w-11/12 mt-10 mb-16'>
            <div className='p-12 text-center bg-[#FFFFFF] rounded-xl mb-5'>
                <h2 className='font-extrabold text-[#0F0F0F] text-3xl mb-3'>Doctor’s Profile Details</h2>
                <p className='text-[#0F0F0F90] px-40'>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p>
            </div>
            <div className='flex gap-5 bg-[#FFFFFF] p-10 rounded-xl mb-5'>
                <div className='w-2/5'>
                    <img className='rounded-2xl w-full' src={singleDoctor.image} alt="" />
                </div>
                <div className='flex-1'>
                    <h2 className='mb-3 mt-1 font-extrabold text-[#0F0F0F] text-2xl'>{singleDoctor.name}</h2>
                    <p className='text-[#0F0F0F95] text-sm font-medium'>{singleDoctor.education}</p>
                    <p className='text-[#0F0F0F95] text-sm font-medium mb-3'>{singleDoctor.speciality}</p>
                    <p className='text-[#0F0F0F95] text-md font-medium '>Working at</p>
                    <p className='mb-6 font-extrabold text-[#0F0F0F] text-lg'>{singleDoctor.working_place}</p>
                    <hr className='border-dotted' />
                    <p className='my-4 flex items-center gap-3 text-[#0F0F0F70] font-medium text-md'>
                        <FaRegRegistered size={18} />
                        Reg No:
                        {singleDoctor.registration_number}
                    </p>
                    <hr className='border-dotted' />
                    <div className='flex gap-4 items-center mt-6'>
                        <span className='text-[#0F0F0F] text-sm font-bold'>Availability</span>
                        {
                            singleDoctor.availability.map((day) => (
                                <button className='btn btn-outline rounded-3xl bg-[#FFA00010] text-[#FFA000]'>{day}</button>
                            ))
                        }
                    </div>
                    <p className='mt-6 text-[#176AE5] font-bold text-sm'><span className='text-[#0F0F0F] text-sm font-bold'>Consultation Fee:</span> {singleDoctor.consultation_fee} <span className='text-[#0F0F0F95]'>(incl. Vat)</span> <span className='font-medium'>Per consultation</span> </p>
                </div>
            </div>
            {/* Book an Appointment Section */}
            <div className='p-8 bg-[#FFFFFF] rounded-xl mb-5 space-y-3'>
                <h2 className='text-center text-[#141414] font-extrabold text-2xl'>Book an Appointment</h2>
                <hr className='border-dotted' />
                <div className='flex justify-between items-center'>
                    <h2 className='text-[#141414] font-bold text-md'>Availability</h2>
                    <button className={`btn rounded-xl ${isAvailableToday ? 'bg-[#09982F20] text-[#09982F] hover:bg-slate-800 hover:text-white ' : 'bg-gray-100 text-gray-500 cursor-not-allowed'}`}>
                        {isAvailableToday ? 'Doctor Available Today' : 'Not Available'}
                    </button>
                </div>
                <hr className='border-dotted' />
                <button className='btn text-[#FFA000] bg-[#FFA00020] rounded-2xl'><IoMdInformationCircleOutline size={15} /> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</button>

                <div className='text-center mt-8'>
                    {isAvailableToday ? (
                            <button
                                onClick={handleAppointment}
                                className='btn bg-[#176AE5] text-[#FFFFFF] w-full rounded-2xl' >
                                Book Appointment Now
                            </button>
                    ) : (
                        <button
                            className='btn bg-gray-200 text-gray-400 w-full rounded-2xl cursor-not-allowed'
                            disabled>
                            Not Available Today
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
};

export default DoctorDetails;