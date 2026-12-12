import { useForm } from 'react-hook-form'

const FormsEx = () => {

    const { register, handleSubmit } = useForm();

    function onSubmit(data) {
        console.log(data);

    }


    return (
        <>
            <div className='container mt-5'>
                <div className='row justify-content-center'>
                    <div className='col-md-6'>
                        <div className='border rounded p-4 shadow'>
                            <form className='container' action='' onSubmit={handleSubmit(onSubmit)} >
                                <h2 className="text-center mb-4"> Student Registration</h2>
                                Student Name : <input className='form-control mb-3' type='text' {...register("name")} />
                                Email : <input className='form-control mb-3' type='email' {...register("email")} />
                                Phone No. <input className='form-control mb-3' type='number' {...register("phone")} />
                                Age : <input className='form-control mb-3' type='number' {...register("age")} />
                                <button className='btn btn-primary w-100'>Submit</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}

export default FormsEx
