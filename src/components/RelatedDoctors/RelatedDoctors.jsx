import React from 'react'
import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'

const RelatedDoctors = ({docId, speciality}) => {

    const { doctors } = useContext(AppContext);
    const navigate = useNavigate();
    const [relDocs, setRelDocs] = useState([]);

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter(doc => doc.speciality === speciality && doc._id !== docId);
            setRelDocs(doctorsData);
            
        }
    }, [doctors, speciality, docId]);

    return (
        <div className="flex flex-col items-center gap-4 py-16 text-gray-800 md:mx-10">

        {/* TITLE */}
        <h1 className="text-3xl font-medium">Related Doctors</h1>
        <p className="sm:w-1/3 text-center text-sm">
            Simply browse through our extensive list of trusted doctors.
        </p>

        {/* START CARDS */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 pt-5 px-3 sm:px-0">
            {relDocs.slice(0, 5).map((item, index) => (
            <div
                onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0); }}
                key={index}
                className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer
                hover:-translate-y-2 hover:shadow-lg transition-all duration-300 bg-white">
                {/* IMAGE CONTAINER */}
                <div className="h-48 bg-blue-50 flex items-center justify-center overflow-hidden">
                <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                />
                </div>

                <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-green-500 mb-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <p>Available</p>
                </div>

                <p className="font-medium text-lg text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-500">{item.speciality}</p>
                </div>
            </div>
            ))}
        </div>

        {/* BUTTON */}
        <button 
            onClick={() => { navigate('/doctors'); scrollTo(0, 0); }}
            className="mt-10 px-10 py-3 border border-gray-300 rounded-full
            text-sm hover:bg-indigo-500 hover:text-white transition-all duration-300">
            More
        </button>

        </div>
    )
}

export default RelatedDoctors