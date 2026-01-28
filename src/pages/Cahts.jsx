    import React, { useState, useEffect, useRef, useContext } from 'react'
    import { AppContext } from '../context/AppContext'
    import { useNavigate } from 'react-router-dom'

    const Chats = () => {
    
    const { token, doctors } = useContext(AppContext);
    const navigate = useNavigate();
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    // Sample chat data
    const chatSample = {
        doc1: [
        { id: 1, sender: 'doctor', text: 'Hello! How can I help you today?', time: '10:00 AM' },
        { id: 2, sender: 'user', text: 'I have a question about my appointment', time: '10:02 AM' },
        { id: 3, sender: 'doctor', text: 'Sure, what would you like to know?', time: '10:03 AM' }
        ]
    };

    useEffect(() => {
        if (selectedDoctor) {
        setMessages(chatSample[selectedDoctor._id] || []);
        }
    }, [selectedDoctor]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        
        if (!newMessage.trim()) return;

        const message = {
        id: Date.now(),
        sender: 'user',
        text: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, message]);
        setNewMessage('');

        // Simulate doctor reply after 2 seconds
        setTimeout(() => {
        const reply = {
            id: Date.now() + 1,
            sender: 'doctor',
            text: 'Thank you for your message. I will get back to you shortly.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, reply]);
        }, 2000);
    };

    if (!token) {
        return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center">
            <h2 className='text-2xl font-semibold mb-4'>Please Login</h2>
            <p className='text-gray-600 mb-4'>You need to login to access messaging</p>
            <button
                onClick={() => navigate('/login')}
                className='bg-indigo-500 text-white px-6 py-2 rounded-full hover:bg-indigo-600'
            >
                Go to Login
            </button>
            </div>
        </div>
        );
    }

    return (
        <div className='min-h-[80vh] py-8'>
        <h1 className='text-3xl font-bold mb-6'>Messages</h1>
        
        <div className="grid md:grid-cols-[300px_1fr] gap-4 h-150">
            
            {/* Doctors List */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-y-auto">
            <div className="p-4 border-b">
                <h2 className='font-semibold'>Your Doctors</h2>
            </div>
            {doctors.slice(0, 5).map((doctor) => (
                <div
                key={doctor._id}
                onClick={() => setSelectedDoctor(doctor)}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-all ${
                    selectedDoctor?._id === doctor._id ? 'bg-indigo-50' : ''
                }`}
                >
                <div className="flex items-center gap-3">
                    <img src={doctor.image} alt={doctor.name} className='w-12 h-12 rounded-full object-cover' />
                    <div className="flex-1">
                    <h3 className='font-semibold text-sm'>{doctor.name}</h3>
                    <p className='text-xs text-gray-500'>{doctor.speciality}</p>
                    </div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                </div>
            ))}
            </div>

            {/* Chat Area */}
            <div className="bg-white border border-gray-200 rounded-lg flex flex-col">
            {selectedDoctor ? (
                <>
                {/* Chat Header */}
                <div className="p-4 border-b flex items-center gap-3">
                    <img src={selectedDoctor.image} alt={selectedDoctor.name} className='w-10 h-10 rounded-full' />
                    <div>
                    <h3 className='font-semibold'>{selectedDoctor.name}</h3>
                    <p className='text-xs text-green-500'>● Online</p>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                        className={`max-w-[70%] rounded-lg p-3 ${
                            message.sender === 'user'
                            ? 'bg-indigo-500 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                        >
                        <p className='text-sm'>{message.text}</p>
                        <p className={`text-xs mt-1 ${
                            message.sender === 'user' ? 'text-indigo-100' : 'text-gray-500'
                        }`}>
                            {message.time}
                        </p>
                        </div>
                    </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <form onSubmit={handleSendMessage} className="p-4 border-t">
                    <div className="flex gap-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className='flex-1 border border-gray-300 rounded-full px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                    />
                    <button
                        type="submit"
                        className='bg-indigo-500 text-white px-6 py-2 rounded-full hover:bg-indigo-600 transition-all'
                    >
                        Send
                    </button>
                    </div>
                </form>
                </>
            ) : (
                <div className="flex-1 flex items-center justify-center text-gray-400">
                <div className="text-center">
                    <div className="text-6xl mb-4">💬</div>
                    <p>Select a doctor to start messaging</p>
                </div>
                </div>
            )}
            </div>
        </div>
        </div>
    )
    }

    export default Chats