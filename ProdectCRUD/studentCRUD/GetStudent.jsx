import { useEffect, useState } from 'react'
import DeleteStudent from './DeleteStudent';
import AddStudent from './AddStudent';
import EditStudent from './EditStudent';

const GetStudent = () => {

    const [students, setStudents] = useState([]);

    function getStudents() {
        fetch('http://localhost:3000/students')
            .then(resp => resp.json())
            .then(data => setStudents(data))
            .catch(error => console.log(error))
    }

    useEffect(() => {

        getStudents();

    }, [])

    return (
        <>
            <AddStudent onAdded={record => setStudents(list => [...list, record])} />
            <h3>All Students</h3>

            <div className='container mt-3'>
                <div className='row'>
                    {
                        students.map((student) => (
                            <div className='col-md-4 mb-3' key={student.id}>
                                <div className='card shadow p-3'>
                                    <p>Student id : {student.id}</p>
                                    <h5>Student : {student.name}</h5>
                                    <p>student Age : {student.age}</p>
                                    <p>Major : {student.major}</p>
                                    <DeleteStudent onDeleted={id => setStudents(list => list.filter(record => record.id !== id))} id={student.id} />
                                   <EditStudent onEdited={updated => setStudents(list => list.map(record => record.id === updated.id ? updated : record))} id={student.id} />

                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>


        </>
    )
}

export default GetStudent
