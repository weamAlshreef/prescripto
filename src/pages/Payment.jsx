    import React, { useState } from 'react'
    import { useLocation, useNavigate } from 'react-router-dom'
    import { assets } from '../assets/assets'
    import { toast } from 'react-toastify'

    const Payment = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const appointment = location.state?.appointment;

    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: ''
    });

    // إذا لم يكن هناك موعد، نرجع للصفحة الرئيسية
    if (!appointment) {
        navigate('/my-appointments');
        return null;
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        
        // Format card number with spaces
        if (name === 'cardNumber') {
        const formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
        if (formattedValue.replace(/\s/g, '').length <= 16) {
            setCardDetails({ ...cardDetails, [name]: formattedValue });
        }
        }
        // Format expiry date
        else if (name === 'expiryDate') {
        let formattedValue = value.replace(/\D/g, '');
        if (formattedValue.length >= 2) {
            formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4);
        }
        if (formattedValue.length <= 5) {
            setCardDetails({ ...cardDetails, [name]: formattedValue });
        }
        }
        // Format CVV
        else if (name === 'cvv') {
        if (value.length <= 3) {
            setCardDetails({ ...cardDetails, [name]: value });
        }
        }
        else {
        setCardDetails({ ...cardDetails, [name]: value });
        }
    };

    const handlePayment = (e) => {
        e.preventDefault();

        // Validation
        if (paymentMethod === 'card') {
        if (!cardDetails.cardNumber || !cardDetails.cardName || !cardDetails.expiryDate || !cardDetails.cvv) {
            toast.error('Please fill in all card details');
            return;
        }
        
        if (cardDetails.cardNumber.replace(/\s/g, '').length !== 16) {
            toast.error('Invalid card number');
            return;
        }
        
        if (cardDetails.cvv.length !== 3) {
            toast.error('Invalid CVV');
            return;
        }
        }

        // Payment success
        toast.success('Payment successful! Your appointment is confirmed.', {
        position: "top-right",
        autoClose: 3000,
        style: {
            backgroundColor: '#10b981',
            color: '#ffffff'
        }
        });

        setTimeout(() => {
        navigate('/my-appointments');
        }, 2000);
    };

    return (
        <div className='min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8'>
        <div className="max-w-4xl mx-auto">
            
            {/* Header */}
            <div className="text-center mb-8">
            <h1 className='text-3xl font-bold text-gray-900 mb-2'>Complete Your Payment</h1>
            <p className='text-gray-600'>Secure checkout for your appointment</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
            
            {/* Payment Form - Left Side */}
            <div className="md:col-span-2 bg-white rounded-lg shadow-md p-6">
                
                {/* Payment Method Selection */}
                <div className="mb-6">
                <h2 className='text-xl font-semibold text-gray-900 mb-4'>Payment Method</h2>
                
                <div className="grid grid-cols-3 gap-4">
                    <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                        paymentMethod === 'card' 
                        ? 'border-indigo-500 bg-indigo-50' 
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}
                    >
                    <div className="text-center">
                        <div className="text-2xl mb-1">💳</div>
                        <p className='text-sm font-medium'>Card</p>
                    </div>
                    </button>

                    <button
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                        paymentMethod === 'paypal' 
                        ? 'border-indigo-500 bg-indigo-50' 
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}
                    >
                    <div className="text-center">
                        <div className="text-2xl mb-1">🅿️</div>
                        <p className='text-sm font-medium'>PayPal</p>
                    </div>
                    </button>

                    <button
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-4 border-2 rounded-lg transition-all ${
                        paymentMethod === 'wallet' 
                        ? 'border-indigo-500 bg-indigo-50' 
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}
                    >
                    <div className="text-center">
                        <div className="text-2xl mb-1">👛</div>
                        <p className='text-sm font-medium'>Wallet</p>
                    </div>
                    </button>
                </div>
                </div>

                {/* Card Payment Form */}
                {paymentMethod === 'card' && (
                <form onSubmit={handlePayment}>
                    <h3 className='text-lg font-semibold text-gray-900 mb-4'>Card Details</h3>
                    
                    {/* Card Number */}
                    <div className="mb-4">
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Card Number
                    </label>
                    <input
                        type="text"
                        name="cardNumber"
                        value={cardDetails.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    />
                    </div>

                    {/* Card Holder Name */}
                    <div className="mb-4">
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Card Holder Name
                    </label>
                    <input
                        type="text"
                        name="cardName"
                        value={cardDetails.cardName}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    />
                    </div>

                    {/* Expiry Date & CVV */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Expiry Date
                        </label>
                        <input
                        type="text"
                        name="expiryDate"
                        value={cardDetails.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                        CVV
                        </label>
                        <input
                        type="text"
                        name="cvv"
                        value={cardDetails.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength="3"
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                        />
                    </div>
                    </div>

                    <button
                    type="submit"
                    className='w-full bg-indigo-500 text-white py-3 rounded-lg font-semibold hover:bg-indigo-600 transition-all'
                    >
                    Pay Now
                    </button>
                </form>
                )}

                {/* PayPal Payment */}
                {paymentMethod === 'paypal' && (
                <div className="text-center py-8">
                    <div className="text-6xl mb-4">🅿️</div>
                    <h3 className='text-lg font-semibold mb-2'>PayPal Payment</h3>
                    <p className='text-gray-600 mb-6'>You will be redirected to PayPal to complete your payment</p>
                    <button
                    onClick={handlePayment}
                    className='bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all'
                    >
                    Continue with PayPal
                    </button>
                </div>
                )}

                {/* Wallet Payment */}
                {paymentMethod === 'wallet' && (
                <div className="text-center py-8">
                    <div className="text-6xl mb-4">👛</div>
                    <h3 className='text-lg font-semibold mb-2'>Digital Wallet</h3>
                    <p className='text-gray-600 mb-6'>Pay using your digital wallet</p>
                    <button
                    onClick={handlePayment}
                    className='bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all'
                    >
                    Pay with Wallet
                    </button>
                </div>
                )}

                {/* Security Notice */}
                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Secure encrypted payment</span>
                </div>
            </div>

            {/* Order Summary - Right Side */}
            <div className="md:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                <h2 className='text-xl font-semibold text-gray-900 mb-4'>Order Summary</h2>
                
                {/* Doctor Info */}
                <div className="mb-4">
                    <img 
                    src={appointment.docImage} 
                    alt={appointment.docName}
                    className='w-20 h-20 rounded-full mx-auto mb-3 object-cover'
                    />
                    <h3 className='text-center font-semibold text-gray-900'>{appointment.docName}</h3>
                    <p className='text-center text-sm text-gray-600'>{appointment.speciality}</p>
                </div>

                <div className="border-t border-b border-gray-200 py-4 my-4 space-y-2">
                    <div className="flex justify-between text-sm">
                    <span className='text-gray-600'>Date:</span>
                    <span className='font-medium'>{appointment.date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                    <span className='text-gray-600'>Time:</span>
                    <span className='font-medium'>{appointment.time}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                    <span className='text-gray-600'>Consultation Fee:</span>
                    <span className='font-medium'>${appointment.fees}</span>
                    </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total Amount:</span>
                    <span className='text-indigo-600'>${appointment.fees}</span>
                </div>

                {/* Address */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                    <p className='text-xs text-gray-500 mb-1'>Address:</p>
                    <p className='text-sm text-gray-700'>{appointment.address.line1}</p>
                    <p className='text-sm text-gray-700'>{appointment.address.line2}</p>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>
    )
    }

    export default Payment