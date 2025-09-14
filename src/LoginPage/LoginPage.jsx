import React from 'react';

const LoginPage = () => {
    return (
        <div>
            <h2 className='text-4xl font-bold text-center'>Sing up now</h2>
            <form className='max-w-8/12 mx-auto' action="">
                <div>
                    <h1 className='text-xl ml-6 font-semibold'>Username</h1>
                    <input type="text" className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your username' />
                </div>
                <div>
                    <h1 className='text-xl ml-6 font-semibold'>Password</h1>
                    <input type="text" className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your password' />
                </div>
                <button className='bg-[#06ABA1] w-36 px-6 py-2 rounded-full font-bold text-amber-50  mt-5' type='submit'>Long In</button>
            </form>
        </div>
    );
};

export default LoginPage;