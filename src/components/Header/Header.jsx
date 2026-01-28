    import React from 'react'
    import { assets } from '../../assets/assets'

    const Header = () => {
    return (
        <div className="flex flex-col md:flex-row flex-wrap bg-indigo-500 rounded-lg px-6 md:px-10 lg:px-20">

        {/* =========== LEFT SIDE ============ */}
        <div className="md:w-1/2 flex flex-col justify-center gap-6 py-10 md:py-[10vw]">

            <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight">
            Book Appointment <br /> With Trusted Doctors
            </p>

            <div className="flex items-center gap-3 text-white font-light">
            <img className="w-28" src={assets.group_profiles} alt="group_profiles" />
            <p>
                Simply browse through our extensive list of doctors.
                <br className="hidden sm:block" />
                Schedule your appointment with the doctor of your choice.
            </p>
            </div>

            <a href="#speciality"
            className="flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600
            text-sm w-fit hover:scale-105 hover:shadow-lg transition-all duration-300">
            Book appointment
            <img src={assets.arrow_icon} alt="arrow" className="w-3" />
            </a>
        </div>

        {/* ============ RIGHT SIDE ============ */}
        <div className="md:w-1/2 relative">
            <img
            className="w-full md:absolute bottom-0 h-auto rounded-lg"
            src={assets.header_img}
            alt="header_img"/>
        </div>

        </div>
    )
    }

    export default Header
