import React from 'react';
import { IoIosStar } from 'react-icons/io';

const ReviewCard = () => {
    return (
        <div className='bg-[#fafafa] p-6 rounded-2xl max-w-3xl mx-auto'>
            <div className='flex justify-center items-center gap-6 mt-10'>
                <figure>
                    <img src="https://img.freepik.com/free-photo/lifestyle-people-emotions-casual-concept-confident-nice-smiling-asian-woman-cross-arms-chest-confident-ready-help-listening-coworkers-taking-part-conversation_1258-59335.jpg" alt="" className='rounded-full w-24 h-24 object-cover' />
                </figure>
                <div>
                    <h2 className='text-xl font-semibold text-[#007E85]'>Client Name</h2>
                    <p className='flex gap-0.5 text-[#007E85]'><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /></p>
                </div>
            </div>
            <div>
                <h2 className='text-2xl font-semibold'>“An amazing service”</h2>
                <p>Lorem ipsum dolor sit ametolil col consectetur adipiscing lectus a nunc mauris scelerisque sed egestas.</p>
            </div>
        </div>
    );
};

export default ReviewCard;