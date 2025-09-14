import React from 'react';
import { Link } from 'react-router-dom';

const DoctorCard = ({doctor}) => {
    const {user,id,image,specialty,experience,location} = doctor;
    return (
        <div className='bg-[#ffffff] text-center p-4 rounded-2xl shadow-md flex flex-col items-center gap-4'>
            <figure className=' rounded-full'>
                <img src={image} alt="" className="rounded-full w-48 h-48 object-cover"
 />
            </figure>
            <div>
                <h2 className='text-2xl font-bold text-[#007E85]'>{user}</h2>
                <p className='text-[#555555]'>Cardiologist</p>
                <p className='text-[#555555]'>Experience: 10 years</p>
                <p className='text-[#555555]'>Location: New York, USA</p>
                <Link to={`/doctor/${doctor.id}`}  className='bg-[#007E85] text-white px-4 py-2 font-semibold'>Details</Link>
                
            </div>
        </div>
    );
};

export default DoctorCard;