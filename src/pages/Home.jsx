import React from 'react';
import Hero from '../Components/Hero';
import DoctorsContainer from '../Components/DoctorsContainer'
import { useLoaderData } from 'react-router';
import Statistics from '../Components/Statistics'

const Home = () => {
    // data
    const data = useLoaderData()
    console.log(data);
    return (
        <div>
            <Hero></Hero>
            <DoctorsContainer doctors={data}></DoctorsContainer>
            <Statistics></Statistics>
        </div>
    );
};

export default Home;