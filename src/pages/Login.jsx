    import React, { useContext, useState } from 'react'
    import { AppContext } from '../context/AppContext'
    import { useNavigate } from 'react-router-dom'
    import { toast } from 'react-toastify'

    const Login = () => {

    const { setToken } = useContext(AppContext);
    const navigate = useNavigate();

    const [state, setState] = useState('Sign Up');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        // Validation
        if (state === 'Sign Up' && !name) {
        toast.error('Please enter your name');
        return;
        }
        if (!email || !password) {
        toast.error('Please fill all fields');
        return;
        }

        // DATA CALL
        const fakeToken = 'fake-jwt-token-' + Date.now();
        localStorage.setItem('token', fakeToken);
        setToken(fakeToken);

        toast.success(state === 'Sign Up' ? 'Account created successfully!' : 'Login successful!', {
        position: "top-right",
        autoClose: 2000,
        style: {
            backgroundColor: '#10b981',
            color: '#ffffff'
        }
        });

        setTimeout(() => {
        navigate('/');
        }, 1500);
    }

    return (
        <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
        <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-85 sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
            <p className='text-2xl font-semibold'>{state === 'Sign Up' ? "Create Account" : "Login"}</p>
            <p>Please {state === 'Sign Up' ? 'sign up' : 'login'} to book appointment</p>
            
            {state === 'Sign Up' && (
            <div className='w-full'>
                <p>Full Name</p>
                <input 
                className='border border-zinc-300 rounded w-full p-2 mt-1' 
                type="text" 
                onChange={(e) => setName(e.target.value)} 
                value={name} 
                required 
                />
            </div>
            )}

            <div className='w-full'>
            <p>Email</p>
            <input 
                className='border border-zinc-300 rounded w-full p-2 mt-1' 
                type="email" 
                onChange={(e) => setEmail(e.target.value)} 
                value={email} 
                required 
            />
            </div>

            <div className='w-full'>
            <p>Password</p>
            <input 
                className='border border-zinc-300 rounded w-full p-2 mt-1' 
                type="password" 
                onChange={(e) => setPassword(e.target.value)} 
                value={password} 
                required 
            />
            </div>

            <button 
            type='submit' 
            className='bg-indigo-500 text-white w-full py-2 rounded-md text-base hover:bg-indigo-500/90 transition-all'
            >
            {state === 'Sign Up' ? 'Create account' : 'Login'}
            </button>

            {state === 'Sign Up' 
            ? <p>Already have an account? <span onClick={() => setState('Login')} className='text-indigo-500 underline cursor-pointer'>Login here</span></p>
            : <p>Create a new account? <span onClick={() => setState('Sign Up')} className='text-indigo-500 underline cursor-pointer'>Click here</span></p>
            }
        </div>
        </form>
    )
    }

    export default Login