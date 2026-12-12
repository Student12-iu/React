import { useState } from 'react'
import { useForm } from 'react-hook-form'

const Register = () => {

    const [submitted, setSubmitted] = useState(false);
    const { register, getValues, handleSubmit, formState: { errors } } = useForm();

    function onSubmit() {
        setSubmitted(true);
    }


    return (
        <>
            <div className='container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light py-5'>
                <div className='row w-100 justify-content-center'>
                    <div className='col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5'>
                        <div className='card border-0 shadow-lg rounded-4'>

                            {/* logo */}
                            <div className='register-logo justify-content-center mt-4'>
                                <a className="shopkart-brand justify-content-center" href="/">
                                    <span>Shop<span className="shopkart-accent justify-content-center">Kart</span></span>
                                </a>
                            </div>

                            {/* title */}
                            <h2 className='register-title text-center fw-bold'>Create your account</h2>
                            <p className='register-subtitle fw-bold text-center'>Register to start shopping with shopkart</p>

                            {/* main form */}
                            <form onSubmit={handleSubmit(onSubmit)}>
                                <div className='form-group m-4'>

                                    <label>Full Name</label>
                                    <input className='form-control' type='text' placeholder='enter your full name'
                                        {...register("fullName", {
                                            required: 'full name is required',
                                        })} />

                                    <p style={{ 'color': 'red' }}>{errors.fullName && errors.fullName.message}</p>

                                    <label>Username</label>
                                    <input className='form-control' type='text' placeholder='enter your user name'
                                        {...register("username", {
                                            required: 'username is required',
                                            pattern: { value: /^[a-zA-Z0-9_]{3,16}$/, message: 'Use 3 to 16 letters, numbers or underscores' },
                                        })} />

                                    <p style={{ 'color': 'red' }}>{errors.username && errors.username.message}</p>

                                    <label>Email</label>
                                    <input className='form-control' type='email' placeholder='enter your email'
                                        {...register("email", {
                                            required: 'email is required',
                                        })} />

                                    <p style={{ 'color': 'red' }}>{errors.email && errors.email.message}</p>

                                    <label>Password</label>
                                    <input className='form-control' type='password' placeholder='enter your password'
                                        {...register("password", {
                                            required: 'Password is required',
                                            minLength: { value: 7, message: 'Use at least 7 characters' }
                                        })} />

                                    <p style={{ 'color': 'red' }}>{errors.password && errors.password.message}</p>

                                    <label>Confirm Password</label>
                                    <input className='form-control' type='password' placeholder='confirm your password'
                                        {...register("confirmPassword", {
                                            required: 'confirm your password',
                                            validate: value => value === getValues('password') || 'Passwords must match'
                                        })} />

                                    <p role="alert">{errors.confirmPassword?.message}</p>
                                    <label htmlFor="phone">Phone No.</label>
                                    <input id="phone" className="form-control" type="tel" {...register('phone')} />
                                    <button className='btn btn-success w-100 mb-2 mt-3' type='submit'>Register</button>

                                    <p className="register-text text-center"> Already have an account ?<a href="/login">Login</a> </p>

                                </div>
                            <p role="status">{submitted && "Demo form submitted."}</p>
                    </form>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}

export default Register
