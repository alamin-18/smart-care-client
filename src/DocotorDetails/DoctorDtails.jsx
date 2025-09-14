import React from 'react';
import { useLoaderData } from 'react-router-dom';

const DoctorDtails = () => {
    const doctor = useLoaderData();
    console.log(doctor);
    return (
        <div className='max-w-8/12 mx-auto  mt-20 bg-[#ffffff] p-10 rounded-2xl shadow-md'>
            <div className='flex flex-col md:flex-row items-center gap-10'>
                <div>
                    <figure ><img className="rounded-full w-72 h-72 object-cover"  src={doctor.image} alt="" /></figure>
                </div>
                <div>
                    <h2 className='text-2xl font-bold text-[#007E85]'>Doctor Name: {doctor.user}</h2>
                    <p className='text-[#555555]'>Specialty: {doctor.designation}</p>
                    <p className='text-[#555555]'>Specialization: {doctor.specialization} years</p>
                    <p className='text-[#555555]'>Location: {doctor.address}</p>
                    <p className='text-[#555555]'>About: {doctor.bio}</p>
                    <button className='bg-[#007E85] py-1 px-2 mt-8 text-white font-semibold'>Take Appointment</button>
                </div>
            </div>
            <div>
                <h2 className='text-2xl text-center font-bold text-[#007E85] mt-10 mb-5'>Available Appointment Time</h2>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
                    {
                        doctor.available_time.map((time, index) => (
                            <div key={index} className='bg-[#f0f0f0] p-4 rounded-lg text-center'>
                                <p className='text-[#555555]'>{time}</p>
                            </div>
                        ))
                    }
                    </div>
            </div>
            <div>
                <h2 className='text-2xl text-center font-bold text-[#007E85] mt-10 mb-5'>Patient Reviews</h2>
                <div className='space-y-4'>
                    {
                        doctor.reviews?.map((review, index) => (
                            <div key={index} className='bg-[#f9f9f9] p-4 rounded-lg'>
                                <p className='text-[#555555]'>" {review?.comment} "</p>
                                <p className='text-[#007E85] font-semibold mt-2'>- {review?.patient_name}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default DoctorDtails;