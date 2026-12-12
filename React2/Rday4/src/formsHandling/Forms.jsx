import { useForm } from 'react-hook-form'


const Forms = () => {

const {register , handleSubmit, formState: {errors} } = useForm();

function onSubmit(data){
  console.log(data);

  console.log('form submitted');

}

  return (
    <>

    <form action='' onSubmit={handleSubmit(onSubmit)} >

      Name : <input type='text' {...register("name",{
        required : 'this field is required',
        minLength:{
          value :3,
          message : 'min 3 characters arer required'
        },
        maxLength:{
          value: 10,
          message: 'max 10 characters are required'
        }
      })}   />

      <p style={{'color':'red'}}>{errors.name && errors.name.message}</p>

      Email : <input type='email' {...register("Email",{
        required: 'this field is required',
        pattern:{
          value :  /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message : 'proper email is required '
        }
      }) } />

        <p style={{'color':'red'}}>{errors.Email && errors.Email.message}</p>

      Phone No: <input type='number' {...register("phone",{
        required: 'this field is required',
        minLength :{
          value: 10,
          message:'min 10 numbers are requried'
        }
      })} />

      <p style={{'color':'red'}}>{errors.phone && errors.phone.message}</p>

      <input type='submit' name='' id='' />

    </form>

    </>

  )
}

export default Forms
