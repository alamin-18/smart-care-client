import React, { useEffect, useState } from 'react';
import Filters from './Filters';
import DoctorCard from './DoctorCard';

const Doctors = () => {
    const [doctors,setDoctors] = useState([]);
    console.log(doctors);
    useEffect(()=>{
        fetch("http://127.0.0.1:8000/doctor/list")
        .then((res) => res.json())
        .then((data) => setDoctors(data))
        .catch((err) => console.error("Error fetching doctors:", err));
    },[])
    return (

        <div className='max-w-10/12 mx-auto my-20 flex '>
            <Filters />
            <div>
                <div>
                    <input type="search" placeholder='Search' className='bg-[#FFFFFF] p-2 rounded-full ml-10 shadow-2xl w-full ' />
                </div>
                <div className='grid grid-cols-1 md:grid-cols-3  mt-10 gap-5 mx-10'>
                    {
                        doctors.map(doctor => <DoctorCard
                            key={doctor.id}
                            doctor={doctor}
                        ></DoctorCard>)
                    }
                </div>
                <div className="flex items-center gap-2 p-4">
                    {/* Previous Button */}
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300">
                        &lt;
                    </button>

                    {/* Page Numbers */}
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-600 text-white font-bold">
                        1
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-400 text-black font-bold hover:bg-teal-500">
                        2
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-300 text-black font-bold">
                        ...
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-300 text-black font-bold hover:bg-teal-400">
                        50
                    </button>

                    {/* Next Button */}
                    <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300">
                        &gt;
                    </button>
                </div>
            </div>

        </div>

    );
};

export default Doctors;