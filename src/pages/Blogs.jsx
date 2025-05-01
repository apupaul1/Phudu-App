import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import { MdOutlineDateRange } from "react-icons/md";

const Blogs = () => {
    const blogs = useLoaderData()
    console.log(blogs);
    return (
        <div className='mx-auto w-11/12'>
            <h2 className='text-center mt-16 mb-4 text-[#0F0F0F] font-bold text-3xl'>Blogs</h2>
            <p className='text-center mb-12 text-[#0F0F0F90] font-medium'>Let's explore some basic concept that will make you a good developer</p>
            <div className='grid grid-cols-1 gap-8'>
                <div className='bg-[#FFFFFF] p-8 rounded-xl'>
                    <h1 className='mb-2 font-bold text-lg'>{blogs[0].question}</h1>
                    <hr className='border-dashed text-[#0F0F0F40]' />
                    <p className='my-3'> <span className='text-blue-400 font-semibold'>Answer:</span> <br /> {blogs[0].answer}</p>
                    <hr className='border-dashed text-[#0F0F0F40]'  />
                    <h1 className='mt-3 text-[#0F0F0F90] font-semibold flex items-center gap-2'><MdOutlineDateRange size={20} /> Added at {blogs[0].date}</h1>
                </div>
                <div className='bg-[#FFFFFF] p-8 rounded-xl'>
                    <h1 className='mb-2 font-bold text-lg'>{blogs[1].question}</h1>
                    <hr className='border-dashed text-[#0F0F0F40]' />
                    <p className='my-3'> <span className='text-blue-400 font-semibold'>Answer:</span> <br /> {blogs[1].answer}</p>
                    <hr className='border-dashed text-[#0F0F0F40]'  />
                    <h1 className='mt-3 text-[#0F0F0F90] font-semibold flex items-center gap-2'><MdOutlineDateRange size={20} />Added at {blogs[1].date}</h1>
                </div>
                <div className='bg-[#FFFFFF] p-8 rounded-xl'>
                    <h1 className='mb-2 font-bold text-lg'>{blogs[3].question}</h1>
                    <hr className='border-dashed text-[#0F0F0F40]' />
                    <p className='my-3'> <span className='text-blue-400 font-semibold'>Answer:</span> <br /> {blogs[3].answer}</p>
                    <hr className='border-dashed text-[#0F0F0F40]'  />
                    <h1 className='mt-3 text-[#0F0F0F90] font-semibold flex items-center gap-2'><MdOutlineDateRange size={20} />Added at {blogs[3].date}</h1>
                </div>
                <div className='bg-[#FFFFFF] p-8 rounded-xl'>
                    <h1 className='mb-2 font-bold text-lg'>{blogs[4].question}</h1>
                    <hr className='border-dashed text-[#0F0F0F40]' />
                    <p className='my-3'> <span className='text-blue-400 font-semibold'>Answer:</span> <br /> {blogs[4].answer}</p>
                    <hr className='border-dashed text-[#0F0F0F40]'  />
                    <h1 className='mt-3 text-[#0F0F0F90] font-semibold flex items-center gap-2'><MdOutlineDateRange size={20} />Added at {blogs[4].date}</h1>
                </div>
                <div className='bg-[#FFFFFF] p-8 rounded-xl'>
                    <h1 className='mb-2 font-bold text-lg'>{blogs[2].question}</h1>
                    <hr className='border-dashed text-[#0F0F0F40]' />
                    <p className='my-3'> <span className='text-blue-400 font-semibold'>Answer:</span> <br /> {blogs[2].answer}</p>
                    <hr className='border-dashed text-[#0F0F0F40]'  />
                    <h1 className='mt-3 text-[#0F0F0F90] font-semibold flex items-center gap-2'><MdOutlineDateRange size={20} />Added at {blogs[2].date}</h1>
                </div>
            </div>
        </div>
    );
};

export default Blogs;