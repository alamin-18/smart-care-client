import React from 'react';
import ReviewCard from './ReviewCard';


const Review = () => {
    return (
        <div>
            <div className='text-center mt-20'>
                <h1 className='text-2xl text-[#007E85] font-semibold'>Clients Review about us</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipiscing elit semper dalar <br /> elementum tempus hac tellus libero accumsan. </p>
            </div>
            <div className='mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                <ReviewCard/>
                <ReviewCard/>
                <ReviewCard/>
            </div>
            
        </div>
    );
};

export default Review;