import { useState } from 'react'

const AddStudent = ({ onAdded }) => {

    const [id , setId] = useState("");
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [major, setMajor] = useState("");

    function addStudent(e) {

        e.preventDefault();
        const form = e.currentTarget;
        const newStudent = {
            id: id.trim(),
            name: name,
            age: Number(age),
            major: major
        }

        fetch('http://localhost:3000/students', {

            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newStudent)
        })
        .then(resp => { if (!resp.ok) throw new Error('Save failed'); return resp.json(); })
        .then(data => { onAdded(data); form.reset(); setId(''); setName(''); setAge(''); setMajor(''); })
        .catch ((error) => alert(error.message))

    }

    return (
        <>

        <h3>Add Student</h3>
          <div className='container border border-dark p-3 w-25'>
        <form onSubmit={addStudent}>
            Student ID: <input required className='mb-2 form-control w-100' type='text' onChange={(e) => setId(e.target.value)} /> <br />
            Student Name: <input required className='mb-2 form-control w-100' type='text' onChange={(e) => setName(e.target.value)} /> <br />
            Student Age: <input required className='mb-2 form-control w-100' type='number' min='0' onChange={(e) => setAge(e.target.value)} /> <br />
            Student Major: <input required className='mb-2 form-control w-100' type='text' onChange={(e) => setMajor(e.target.value)} /> <br />
            <button className='btn btn-secondary  w-100' type='submit'>Add Student</button>
        </form></div>


        </>
    )
}

export default AddStudent
