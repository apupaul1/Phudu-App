import React from 'react';
import { Link } from 'react-router';
import { FaRegRegistered } from "react-icons/fa";

const DoctorCard = ({ doctor }) => {
    const {id,image, name, education, speciality, experience, registration_number,availability=[]} = doctor || {}

    const today = new Date().toLocaleString('en-US', { weekday: 'long' });
    const isAvailableToday = availability.includes(today);
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    <img className='p-6 rounded-[40px]'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div className='flex gap-5'>
                    <button className={`btn rounded-xl ${isAvailableToday ? 'bg-[#09982F10] text-[#09982F]' : 'bg-gray-100 text-gray-500 cursor-not-allowed'}`}>
                            {isAvailableToday ? 'Available' : 'Not Available'}
                        </button>
                        <button className='btn bg-[#176AE510] rounded-xl text-[#176AE5]'>{experience} Experience</button>
                    </div>
                    <h2 className="card-title font-bold">{name}</h2>
                    <p>{education}</p>
                    <hr className='border-dotted' />
                    <h2 className='flex items-center font-semibold gap-1 text-[#0F0F0F90]'><FaRegRegistered size={15} /> Reg No:{registration_number}</h2>
                    <div className="card-actions justify-center">
                        <Link to={`/doctor/${id}`}>
                        <button className="btn btn-outline btn-primary rounded-2xl mt-3 lg:w-96">View Details</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorCard;