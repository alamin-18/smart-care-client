import React from 'react';
import Swal from 'sweetalert2';

const SingUp = () => {

    const handanleSingUp = event => {
        event.preventDefault();
        const form = event.target;
        const username = form.username.value;
        const first_name = form.first_name.value;
        const last_name = form.last_name.value;
        const email = form.email.value;
        const password = form.password.value;
        const confirm = form.confirm.value;
        if (password !== confirm) {

            Swal.fire("Your password did not match!");
            return;
        }
        else if (password.length < 8) {
            // alert('Password must be 8 characters or longer');
            Swal.fire("Password must be 8 characters or longer!");
            return;
        }
        const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
        if (!regex.test(password)) {
            Swal.fire("Password must have one letter, one number and one special character!");
            return;
        }

        fetch('http://127.0.0.1:8000/patient/register/', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({
                username,
                first_name,
                last_name,
                email,
                password,
                confirm_password: confirm
            })
        })
            .then(data => {
                Swal.fire('Success!', 'Registration successful! Please check your email.', 'success');
                console.log(data);
            })
            .catch(err => {
                console.error(err);
                Swal.fire('Error', 'Registration failed!', 'error');
            });


        form.reset();
        // console.log({ username, first_name, last_name, email, password, confirm });
    }
    return (
        <div>
            <h2 className='text-4xl font-bold text-center'>Sing Up Now</h2>
            <form className='max-w-8/12 mx-auto' onSubmit={handanleSingUp} action="">
                <div>
                    <h1 className='text-xl ml-6 font-semibold'>Username</h1>
                    <input type="text" name='username' className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your username' />
                </div>
                <div>
                    <h1 className='text-xl ml-6 font-semibold'>First Name</h1>
                    <input type="text" name='first_name' className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your full name' />
                </div>
                <div>
                    <h1 className='text-xl ml-6 font-semibold'>Last Name</h1>
                    <input type="text" name='last_name' className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your full name' />
                </div>
                <div>
                    <h1 className='text-xl ml-6 font-semibold'>Email</h1>
                    <input type="email" name='email' className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your email' />
                </div>

                <div>
                    <h1 className='text-xl ml-6 font-semibold'>Password</h1>
                    <input type="password" name='password' className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your password' />
                </div>
                <div>
                    <h1 className='text-xl ml-6 font-semibold'>Confirm Password</h1>
                    <input type="password" name='confirm' className='w-full bg-white h-12 rounded-full px-6' placeholder='Type your confirm password' />
                </div>
                <button className='bg-[#06ABA1] w-36 px-6 py-2 rounded-full font-bold text-amber-50  mt-5' type='submit'>Sing Up</button>
            </form>
        </div>
    );
};

export default SingUp;