import React, { useState } from 'react'
import Header from './Header'

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);

    const toggleSignInForm = () =>{
           setIsSignInForm(!isSignInForm)
    }
    return (
        <div>
            <Header></Header>
            <div className='absolute'>
                <img src="https://assets.nflxext.com/ffe/siteui/vlv3/e94073b0-a056-402f-9015-16cb1e7e45c2/web/IN-en-20251110-TRIFECTA-perspective_46e74acc-70aa-4691-988a-dbcf958149d1_small.jpg"
                    alt="bg-image"
                    className='' />
            </div>
            <form className='w-3/12 mx-auto my-36 right-0 left-0 absolute p-12 bg-black text-white bg-opacity-80' >
                <h1 className='font-bold text-3xl py-4'>{isSignInForm? "SignUp" : "SignIn" }</h1>
                {isSignInForm && <input type="text" placeholder='Full Name' className='p-3 my-3  w-full bg-gray-700 rounded-lg' />
                }
                <input type="text" placeholder='Email Address' className='p-3 my-3  w-full bg-gray-700 rounded-lg' />
                <input type="password" placeholder='password' className='p-3 my-3 w-full bg-gray-700 rounded-lg' />
                <button className='p-4 my-5 bg-red-700 w-full rounded-lg'>{isSignInForm? "SignUp" : "SignIn" }</button>
                <p className='py-2 cursor-pointer' onClick={toggleSignInForm}>
                    {isSignInForm? "Already Registered? Sign In." : "New to Netflix? Sign up now."}
                </p>
            </form>


        </div>
    )
}

export default Login