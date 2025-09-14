import React from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';

const ServiceCard = ({service}) => {
    const {id, name, description, image} = service;
    return (
        <div className='bg-[#fafafa] w-72 p-4 rounded-2xl'>
            
                <figure className=" ">
                    <img src={image} alt="Shoes" className="rounded-xl w-72" />
                </figure>
                <div className="mt-3">
                    <h2 className=" text-[#007E85] text-2xl font-bold">{name}</h2>
                    <p className='text-[#555555] '>{description.slice(0, 150)}</p>
                    <div className="mb-3 ">
                        <button className="flex justify-center items-center gap-1 font-bold text-[#007E85] ">Learn more <FaArrowRightLong /></button>
                    </div>
                </div>
        </div>
    );
};

export default ServiceCard;