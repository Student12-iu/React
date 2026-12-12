import { useState } from 'react'


const FormHandling = () => {

    const[user,setUser] = useState('');
    const[email,setEmail] = useState('');
    const[pass,setPass] = useState('');

    const[student,setStudent] = useState('');
    const[address,setAddress] = useState('');
    const[contactno,setContactno] = useState('');

    const[empname, setEmpname] = useState('');
    const[designation,setDesignation] = useState('');
    const[salary, setSalary] = useState('');

    function submit(e){
        e.preventDefault();
        console.log('Form Submitted');
    }

    function information (a){
       a.preventDefault();
       console.log("Student Information Submitted")
    }

    function employee (b){
      b.preventDefault();
      console.log('Emplopyee Information Submitted')
    }

  return (
    <>

    <form action="" onSubmit={submit}>
    USer Name : <input type='text' onChange={(e)=> setUser(e.target.value)}/> <br /><br />
    User Email : <input type="text" onChange={(e)=> setEmail(e.target.value)} /> <br /> <br />
    User Password : <input type="text" onChange={(e) => setPass(e.target.value)} /> <br /><br />

    <input type="submit" /><br /><br />

    </form>

    <p>User : {user}</p>
    <p>Email : {email}</p>
    <p>Password : {pass}</p>

    <hr />

    <h2>Student Information</h2>

    <form action="" onSubmit={information}>

      Student Name : <input type="text"  onChange={(a) => setStudent(a.target.value)}/> <br /><br />
      Student Address : <input type="text"  onChange={(a) => setAddress(a.target.value)}/> <br /><br />
      Contact No : <input type="text" onChange={(a) => setContactno(a.target.value)} /> <br /><br />

      <input type="submit" />
    </form>

    <p>Student Name : {student}</p>
    <p>Student Address : {address}</p>
    <p>Contact No : {contactno}</p>

    <hr />

    <h2>Employee Information</h2>
<form action="" onSubmit={employee}>
    Employee Name : <input type="text" onChange={(b) => setEmpname(b.target.value)} /> <br /><br />
    Designation : <input type="text" onChange={(b) => setDesignation(b.target.value)} /> <br /><br />
    Salary : <input type="text" onChange={(b) => setSalary(b.target.value)} /> <br /><br />

    <input type="submit" />

</form>

<p>Employee Name : {empname}</p>
<p>Designation : {designation}</p>
<p>Salary : {salary}</p>


    </>
  )
}

export default FormHandling
