import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <>
        <div className='w-11/12 mx-auto mb-3'>
        <div className="navbar">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li>
                            <NavLink to='/'>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to='/bookings'>My-Bookings</NavLink>
                        </li>
                        <li>
                            <NavLink to='blogs'>Blogs</NavLink>
                        </li>
                        <li>
                            <NavLink to='/contact'>Contact Us</NavLink>
                        </li>
                        </ul>
                    </div>
                    <div className='flex gap-3 items-center'>
                        <img src="https://i.ibb.co.com/XkDBmDbf/logo.png" alt="" className='w-[40px]'/>
                    <a className=" text-3xl font-bold">Phudu</a>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className='flex gap-12'>
                        <li>
                            <NavLink className={({isActive})=>(isActive?'text-indigo-600':'')} to='/'>Home</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive})=>(isActive?'text-indigo-600':'')} to='/bookings'>My-Bookings</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive})=>(isActive?'text-indigo-600':'')} to='blogs'>Blogs</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive})=>(isActive?'text-indigo-600':'')} to='/contact'>Contact Us</NavLink>
                        </li>
                    </ul>
                </div>
                <div className="navbar-end">
                    <button className="btn rounded-4xl px-8 font-bold text-[#FFFFFF] bg-[#176AE5] hover:bg-red-500">Emergency</button>
                </div>
            </div>
        </div>
        </>
    );
};

export default Navbar;