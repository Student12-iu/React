import { useEffect, useState } from 'react'

const EditStudent = ({id, onEdited}) => {

const [idd , setId] = useState('');
const [name, setName] = useState('');
const [age, setAge] = useState('');
const [major, setMajor] = useState('');
const [showForm, setShowForm] = useState(false);

useEffect(()=>{
    fetch(`http://localhost:3000/students/${id}`)
    .then(resp => { if (!resp.ok) throw new Error('Request failed'); return resp.json(); })
    .then(data => {
        setId(data.id);
        setName(data.name);
        setAge(data.age);
        setMajor(data.major);
    })
    .catch(error => alert(error.message))
},[id])

function editStudent(e) {

    e.preventDefault();
    const updatedStudent = {
        id: id,
        name: name,
        age: Number(age),
        major: major
    }
    fetch(`http://localhost:3000/students/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedStudent)
    })
    .then(resp => { if (!resp.ok) throw new Error('Request failed'); return resp.json(); })
    .then(data => { onEdited(data); setShowForm(false); })
    .catch(error => alert(error.message))

}


  return (
    <>
    <button className="btn btn-success mt-2" onClick={() => setShowForm(!showForm)}>Edit Student</button>

    {showForm && (
        <form onSubmit={editStudent}>
        student id : <input required className='mb-2 form-control w-25' type='text' value={idd} readOnly /> <br />
        student name : <input required className='mb-2 form-control w-25' type='text' value={name} onChange={(e) => setName(e.target.value)} /> <br />
        student age : <input required className='mb-2 form-control w-25' type='number' min='0' value={age} onChange={(e) => setAge(e.target.value)} /> <br />
        student major : <input required className='mb-2 form-control w-25' type='text' value={major} onChange={(e) => setMajor(e.target.value)} /> <br />
        <button className='btn btn-primary ms-2' type='submit' >Update Student</button>
        </form>
    )}

    </>
  )
}

export default EditStudent
