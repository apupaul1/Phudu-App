import React from 'react';
import { Link } from 'react-router';
import { FaRegRegistered } from "react-icons/fa";

const DoctorCard = ({ doctor }) => {
    const {image, name, education, speciality, experience, registration_number} = doctor || {}
    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    <img className='p-6 rounded-[40px]'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div>
                        <button className='btn mr-3 bg-[#09982F10] rounded-xl text-[#09982F]'>Available</button>
                        <button className='btn bg-[#176AE510] rounded-xl text-[#176AE5]'>{experience} Experience</button>
                    </div>
                    <h2 className="card-title">{name}</h2>
                    <p>{education}</p>
                    <hr className='border-dotted' />
                    <h2 className='flex items-center gap-1 text-[#0F0F0F90]'><FaRegRegistered size={15} /> Reg No:{registration_number}</h2>
                    <div className="card-actions justify-center">
                        <Link to='/doctor'>
                        <button className="btn btn-outline btn-primary rounded-2xl lg:w-96">View Details</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorCard;