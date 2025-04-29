import React from 'react';
import logo from '../assets/banner-img-1.png';

const Hero = () => {
    return (
        <>
            <div className='bg-linear-to-b from-[#FFFFFF0] to-[#FFFFFF] mx-10 rounded-xl p-10 border-3 border-white '>
                <h1 className='text-center text-[#176AE5] text-4xl font-bold '>Dependable Care, Backed by Trusted <br /> Professionals.</h1>
                <p className='text-center mt-3 px-52 text-[#0F0F0F] text-sm hidden lg:block'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                <div className=" flex justify-center mt-5 gap-4">
                    <div>
                        <label className="input validator w-[420px] lg:w-[600px] rounded-3xl">
                            <input type="text" placeholder="Search any doctor..." required  className=''/>
                        </label>
                        <div className="validator-hint hidden">Enter valid name</div>
                    </div>
                    <div>
                    <button className="btn rounded-4xl px-8 font-bold text-[#FFFFFF] bg-[#176AE5]">Search Now</button>
                    </div>
                </div>
                <div className='flex flex-col lg:flex-row gap-5 justify-center mt-5'>
                    <img src={logo} alt="" />
                    <img src={logo} alt="" />
                </div>
            </div>
        </>
    );
};

export default Hero;