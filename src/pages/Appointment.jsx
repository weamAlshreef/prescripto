import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors/RelatedDoctors'
import DoctorReviews from '../components/Reviews/Reviews'
import { toast } from 'react-toastify'
import { sendAppointmentConfirmation } from '../utils/emailService'

const Appointment = () => {

    const { docId } = useParams();
    const { doctors, currencySymbol, bookAppointment, token } = useContext(AppContext);
    const navigate = useNavigate();
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    
    const [docInfo, setDocInfo] = useState(null);
    const [docSlots, setDocSlots] = useState([]);
    const [slotIndex, setSlotIndex] = useState(0);
    const [slotTime, setSlotTime] = useState('');

    const fetchDocInfo = async () => {
        const docInfo = doctors.find(doc => doc._id === docId);
        setDocInfo(docInfo);
    }

    const getAvailableSlots = async () => {
        setDocSlots([])

        let today = new Date();
        
        for (let i = 0; i < 7; i++) {
            let currentDate = new Date(today);
            currentDate.setDate(today.getDate() + i);
            
            let endTime = new Date();
            endTime.setDate(today.getDate() + i);
            endTime.setHours(21, 0, 0, 0);
            
            if (today.getDate() === currentDate.getDate()) {
                currentDate.setHours(currentDate.getHours() > 10 ?
                    currentDate.getHours() + 1 : 10);
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = [];

            while (currentDate < endTime) {
                let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                
                timeSlots.push({
                    datetime: new Date(currentDate),
                    time: formattedTime
                })
                
                currentDate.setMinutes(currentDate.getMinutes() + 30)
            }

            setDocSlots(prev => ([...prev, timeSlots]));
        }
    }

    const handleBookAppointment = async () => {
        if (!token) {
            toast.warning('Please login to book appointment', {
                position: "top-right",
                autoClose: 3000,
            });
            navigate('/login');
            return;
        }

        if (!slotTime) {
            toast.error('Please select a time slot');
            return;
        }

        const selectedSlot = docSlots[slotIndex].find(slot => slot.time === slotTime);
        
        const appointmentData = {
            id: Date.now(),
            docId: docInfo._id,
            docName: docInfo.name,
            docImage: docInfo.image,
            speciality: docInfo.speciality,
            address: docInfo.address,
            fees: docInfo.fees,
            date: selectedSlot.datetime.toLocaleDateString(),
            time: slotTime,
            datetime: selectedSlot.datetime,
            // ✅ معلومات المستخدم للإيميل
            userEmail: 'user@example.com', // هتيجي من الـ user profile
            userName: 'John Doe' // هتيجي من الـ user profile
        };

        bookAppointment(appointmentData);
        
        // ✅ إرسال إيميل تأكيد الحجز
        const emailResult = await sendAppointmentConfirmation(appointmentData);
        
        if (emailResult.success) {
            toast.success('Appointment booked successfully! Confirmation email sent.', {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                style: {
                    backgroundColor: '#10b981',
                    color: '#ffffff'
                }
            });
        } else {
            toast.success('Appointment booked successfully!', {
                position: "top-right",
                autoClose: 3000,
                style: {
                    backgroundColor: '#10b981',
                    color: '#ffffff'
                }
            });
            toast.warning('Email notification could not be sent', {
                position: "top-right",
                autoClose: 2000,
            });
        }
        
        setTimeout(() => {
            navigate('/my-appointments');
        }, 1500);
    }

    useEffect(() => {
        fetchDocInfo();
    }, [doctors, docId]);

    useEffect(() => {
        getAvailableSlots();
    }, [docInfo]);

    return docInfo && (
        <div className='px-4 sm:px-6 md:px-10'>
            {/* ===========DOCTOR DETAILS========== */}
            <div className="flex flex-col gap-4 sm:flex-row">
                <div className='w-full sm:w-auto'>
                    <img 
                        src={docInfo.image} 
                        alt="docInfo"
                        className='bg-indigo-500 w-full sm:max-w-72 rounded-lg' 
                    />
                </div>
                
                <div className="flex-1 border border-gray-400 rounded-lg p-4 sm:p-6 md:p-8 py-5 sm:py-7 bg-white -mt-16 sm:mt-0">
                    <p className='flex items-center gap-2 text-xl sm:text-2xl font-medium text-gray-900'>
                        {docInfo.name}
                        <img src={assets.verified_icon} alt="icon" className='w-4 sm:w-5' />
                    </p>
                    
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm mt-1 text-gray-600">
                        <p>
                            {docInfo.degree} - {docInfo.speciality}
                        </p>
                        <button className='py-0.5 px-2 border text-xs rounded-full'>
                            {docInfo.experience}
                        </button>
                    </div>

                    <div className='mt-3'>
                        <p className='flex items-center gap-1 text-sm font-medium text-gray-900'>
                            About <img src={assets.info_icon} alt='icon' className='w-3' />
                        </p>
                        <p className='text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed'>
                            {docInfo.about}
                        </p>
                    </div>
                    
                    <p className='text-gray-500 font-medium mt-4 text-sm sm:text-base'>
                        Appointment fee: <span className='text-gray-600'>{currencySymbol}{docInfo.fees}</span>
                    </p>
                </div>
            </div>

            {/* ========= BOOKING SLOTS =========*/}
            <div className="mt-8 sm:ml-72 sm:pl-4 font-medium text-gray-700">
                <p className='text-base sm:text-lg mb-4'>Booking slots</p>
                
                <div className="flex gap-2 sm:gap-3 items-center w-full overflow-x-auto pb-2">
                    {
                        docSlots.length && docSlots.map((item, index) => (
                            <div 
                                onClick={() => setSlotIndex(index)} 
                                key={index}
                                className={`text-center py-4 sm:py-6 min-w-14 sm:min-w-16 rounded-full cursor-pointer transition-all ${slotIndex === index ? 'bg-indigo-500 text-white' : 'border border-gray-200 hover:border-indigo-300'}`}>
                                <p className='text-xs sm:text-sm'>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                                <p className='text-sm sm:text-base font-semibold'>{item[0] && item[0].datetime.getDate()}</p>
                            </div>
                        ))
                    }
                </div>

                <div className="flex items-center gap-2 sm:gap-3 w-full overflow-x-auto mt-4 pb-2">
                    {docSlots.length && docSlots[slotIndex].map((item, index) => (
                        <p 
                            onClick={() => setSlotTime(item.time)}
                            key={index}
                            className={`text-xs sm:text-sm font-light shrink-0 px-4 sm:px-5 py-2 rounded-full cursor-pointer transition-all ${item.time === slotTime ? 'bg-indigo-500 text-white border-indigo-500' : 'text-gray-400 border border-gray-300 hover:border-indigo-300'}`}>
                            {item.time.toLowerCase()}
                        </p>
                    ))}
                </div>

                <button 
                    onClick={handleBookAppointment}
                    className='bg-indigo-500 text-white text-sm sm:text-base font-light px-10 sm:px-14 py-2.5 sm:py-3 rounded-full my-6 hover:bg-indigo-600 transition-all w-full sm:w-auto'>
                    Book an appointment
                </button>
            </div>
            
            {/* Reviews Section */}
            <DoctorReviews doctor={docInfo} />
            
            {/* Related Doctors */}
            <RelatedDoctors docId={docId} speciality={docInfo.speciality}/>
        </div>
    )
}

export default Appointment