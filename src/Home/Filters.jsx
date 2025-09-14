import React from 'react';
import { RiFilter3Line } from 'react-icons/ri';
import { VscListFilter } from 'react-icons/vsc';

const Filters = () => {
    return (
        <div className="w-64 bg-gray-100 flex flex-col rounded-2xl shadow-md overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white">
                <span className="text-pink-300 flex justify-center items-center gap-1 font-semibold"><RiFilter3Line /> Filter Doctors</span>
            </div>

            {/* Select: Name */}
            <select className="px-4 py-3 bg-teal-600 text-white font-medium outline-none">
                <option value="">Name</option>
                <option value="john">John</option>
                <option value="mary">Mary</option>
                <option value="alex">Alex</option>
            </select>

            {/* Select: Designation */}
            <select className="px-4 py-3 bg-teal-400 text-white font-medium outline-none">
                <option value="">Designation</option>
                <option value="senior">Senior Doctor</option>
                <option value="junior">Junior Doctor</option>
            </select>

            {/* Select: Specialisation */}
            <select className="px-4 py-3 bg-teal-300 text-white font-medium outline-none">
                <option value="">Specialisation</option>
                <option value="cardiology">Cardiology</option>
                <option value="neurology">Neurology</option>
                <option value="orthopedics">Orthopedics</option>
            </select>
        </div>
    );
};

export default Filters;