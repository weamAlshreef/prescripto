import React from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const MyAppointments = () => {

  const {appointments, cancelAppointment, currencySymbol} = useContext(AppContext);
  const navigate = useNavigate();

  // Function to navigate to payment page
  const handlePayOnline = (appointment) => {
    navigate('/payment', { state: { appointment } });
  }

  return (
    <div>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My Appointments</p>
      
      {appointments.length === 0 ? (
        <p className='text-gray-500 text-center mt-8'>No appointments booked yet.</p>
      ) : (
        <div className="">
          {appointments.map((item, index) => (
            <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-4 border-b' key={item.id}>
              {/* Doctor Image */}
              <div>
                <img className='w-32 bg-indigo-50' src={item.docImage} alt={item.docName} />
              </div>

              {/* Doctor Info */}
              <div className='flex-1 text-sm text-zinc-600'>
                <p className='text-neutral-800 font-semibold'>{item.docName}</p>
                <p>{item.speciality}</p>
                <p className='text-zinc-700 font-medium mt-1'>Address:</p>
                <p className='text-xs'>{item.address.line1}</p>
                <p className='text-xs'>{item.address.line2}</p>
                <p className='text-xs mt-1'>
                  <span className='text-sm text-neutral-700 font-medium'>Date & Time:</span> {item.date} | {item.time}
                </p>
              </div>

              {/* Empty space for responsive layout */}
              <div></div>

              {/* Action Buttons */}
              <div className='flex flex-col gap-2 justify-end'>
                <button 
                  onClick={() => handlePayOnline(item)}
                  className='text-sm text-center sm:min-w-48 py-2 border rounded hover:bg-indigo-500 hover:text-white transition-all duration-300'
                >
                  Pay Online
                </button>
                <button 
                  onClick={() => cancelAppointment(item.id)}
                  className='text-sm text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'
                >
                  Cancel appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyAppointments