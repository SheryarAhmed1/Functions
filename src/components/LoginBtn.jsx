import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

const LoginBtn = () => {
    const navigate = useNavigate();
    function handleLogin() {
        navigate('/loginform');
    }
    return (
        <div>
            <button onClick={handleLogin} className='rounded-full bg-neutral-900 px-4 py-1.5 text-white transition hover:bg-neutral-800 cursor-pointer'>
                Login
            </button>
        </div>
    )
}

export default LoginBtn
