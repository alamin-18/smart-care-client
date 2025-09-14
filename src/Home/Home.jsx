import React from 'react';
import Bannar from './Bannar';
import Services from './Services';
import Doctors from './Doctors';
import Review from './Review';

const Home = () => {
    return (
        <div className=''>
        <Bannar/>
        <Services/>
        <Doctors/>
        <Review/>
        </div>
    );
};

export default Home;