import React from 'react';

const Bannar = () => {
    return (
        <div className='max-w-8/12 mx-auto  mt-20'>
            <p >Hlw, Mr.  <span className='text-2xl font-bold text-[#007E85]'>Shuvashis</span></p>

            <div className='flex  justify-center items-center h-full rounded-2xl mt-4  bg-linear-to-tr from-amber-0 to-[#22e5f0]'>
                <div className=' m-10'>
                    <h1 className='text-4xl  text-[#2B6977] font-bold'>Providing Quality <br />
                        Healthcare</h1>
                    <p className=' mt-4 text-[#000000B2]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris at nunc feugiat, pretium quam malesuada, luctus ex. Duis eu dui rhoncus, faucibus diam ac, iaculis urna. Phasellus pellentesque dui in suscipit eleifend.</p>
                </div>

                <img className='mx-auto w-96 h-96 object-contain -mt-15' src="https://purepng.com/public/uploads/thumbnail//purepng.com-doctorsdoctorsdoctors-and-nursesa-qualified-practitioner-of-medicine-aclinicianmedical-practitionermale-doctornotepad-1421526856962nfokf.png" alt="" />
            </div>
        </div>
    );
};

export default Bannar;