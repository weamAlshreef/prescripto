import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'

const Navbar = () => {

    const navigate = useNavigate();
    const { token, setToken } = useContext(AppContext);

    const [showMenu, setShowMenu] = useState(false);

    const logout = () => {
        setToken(false);
        localStorage.removeItem('token');
        navigate('/login');
    }

    return (
        <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-400">
        
        <NavLink to="/">
            <img src={assets.logo} alt="Logo" className="w-44 cursor-pointer" />
        </NavLink>

        {/* LINKS / ACTIVATION */}
        <ul className="hidden md:flex items-center gap-5 font-medium">
            
            {[
            { name: "HOME", path: "/" },
            { name: "ALL DOCTORS", path: "/doctors" },
            { name: "ABOUT", path: "/about" },
            { name: "CONTACT", path: "/contact" },
            ].map((item) => (
            <NavLink key={item.path} to={item.path}>
                {({ isActive }) => (
                <li className="py-1 text-center">
                    {item.name}
                    {isActive && (
                    <hr className="border-none h-0.5 bg-indigo-500 w-3/5 mx-auto mt-1" />
                    )}
                </li>
                )}
                </NavLink>
            ))}

            </ul>
            <div className='flex items-center gap-4'>
                {
                    token 
                    ? <div className='flex items-center gap-2 cursor-pointer group relative'>
                        <img className='w-8 rounded-full' src={assets.profile_pic} alt="profile" />
                        <img className='w-2.5' src={assets.dropdown_icon} alt="dropdown" />
                        <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                                <p onClick={() => navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                                <p onClick={() => navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
                                <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
                            </div>
                        </div>
                    </div>
                    : <button onClick={() => navigate('/login')} className='bg-indigo-500 text-white px-8 py-3 rounded-full font-light hidden md:block'>Create account</button>
                }
                <img onClick={() => setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="menu" />
                {/* Mobile Menu */}
                <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                    <div className='flex items-center justify-between px-5 py-6'>
                        <img className='w-36' src={assets.logo} alt="logo" />
                        <img className='w-7' onClick={() => setShowMenu(false)} src={assets.cross_icon} alt="close" />
                    </div>
                    <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                        <NavLink onClick={() => setShowMenu(false)} to='/'><p className='px-4 py-2 rounded inline-block'>HOME</p></NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/doctors'><p className='px-4 py-2 rounded inline-block'>ALL DOCTORS</p></NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/about'><p className='px-4 py-2 rounded inline-block'>ABOUT</p></NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/contact'><p className='px-4 py-2 rounded inline-block'>CONTACT</p></NavLink>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Navbar