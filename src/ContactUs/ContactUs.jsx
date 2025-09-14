import React from 'react';

const ContactUs = () => {
    return (
        <div>
            <h2 className='text-3xl mt-10 font-bold text-center'>Contact Us</h2>
            <form className=' mt-10' action="">
                <div className='w-7/12 mx-auto'>
                <h4 className='mb-2 text-xl'>Name</h4>
                <div className='flex justify-center mb-4'>

                <input className='bg-white w-full h-12 rounded-full px-4  ' name="" id="" placeholder='Type Here your name'/>
                </div>
                </div>
                <div className='w-7/12 mx-auto'>
                    <h4 className='mb-2 text-xl'>Phone</h4>
                <div className='flex justify-center mb-4'>

                <input className='bg-white w-full h-12 rounded-full px-4   ' name="" id="" placeholder='Type Here your Phone'/>
                </div>
                </div>
                <div className='flex justify-center'>

                <textarea className='bg-white w-7/12    p-5 text-sm  h-72 rounded-2xl' name="" id="" placeholder='Type Here your message'></textarea>
                </div>
                
                
                <div className='flex justify-center mt-5'>
                <button className='bg-[#06ABA1] w-36 px-6 py-2 rounded-full font-bold text-amber-50  '>Send</button>                               
                </div>
            </form>
        </div>
    );
};

export default ContactUs;