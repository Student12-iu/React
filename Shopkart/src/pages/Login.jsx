import { useState } from 'react'
import { useForm } from 'react-hook-form'

const Login = () => {

    const [submitted, setSubmitted] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();


    return (
        <>
            <div className='login-page justify-content-center row col-md-6 mt-5'>
                <div className='login-container justify-content-center border rounded row col-md-6 '>

                    <div className='login-logo'>
                        <a className="shopkart-brand" href="/">
                            <span>Shop<span className="shopkart-accent">Kart</span></span>
                        </a>
                    </div>

                    <h2>Welcome Back!</h2>
                    <p className='login-subtitle fw-bold'>Login to continue shopping with shopkart</p>

                    <form onSubmit={handleSubmit(() => setSubmitted(true))} >
                        <div className='form-group'>
                            <label>Username :</label>
                            <input className='form-control mb-2' type='text' placeholder='Enter Your Username'
                                {...register("username", {
                                    required: "Username is required"
                                })} />

                            {errors.username && (
                                <p className='form-error'>
                                    {errors.username.message}
                                </p>
                            )}
                        </div>
                        <div className='form-group'>
                            <label>Password :</label>

                            <input className='form-control mb-2' type='password' placeholder='Enter Your Password'
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 7,
                                        message: "Password must be at least 7 characters"
                                    }
                                })} />
                            {errors.password && (
                                <p className="form-error">
                                    {errors.password.message}
                                </p>)}
                        </div>
                        <button className='w-100 btn btn-success mb-2' type='submit'>Login</button>
                    <p role="status">{submitted && "Demo form submitted."}</p>
                    </form>

                    <p className="register-text"> Don't have an account? <a href="/register">
          Register</a> </p>

                </div>
            </div>


        </>
    )
}

export default Login
