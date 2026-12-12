import { useState } from 'react'

const Practice = () => {
    const [status, setStatus] = useState('Not Marked');

    const [certificate, setCertificate] = useState('certificate');

    const [meal, setMeal] = useState('Not Confirmed');

    const [name, setName] = useState("name");

    const [email, setEmail] = useState("email");

    const [unit, setUnit] = useState("");

    const [seating, setSeating] = useState('');

    return (
        <>
            <h6> Student: Loli patil </h6>
            <p>Attendance Status :{status}</p>
            <button className='btn btn-primary m-1' onClick={() => setStatus('Present')}>
                Mark Present
            </button>


            <button className='btn btn-danger' onClick={() => setStatus('Absent')}>
                Mark Absent
            </button>

            <hr />

            <h6>Learners Eligibility Criteria</h6>

            <p>{certificate}</p>
            <button className='btn btn-secondary m-1' onClick={() => setCertificate('Your Certificate is Ready to View.')}>
                View Certificate
            </button>

            <hr />

            <h6>Order Confirmation</h6>

            <h6>Combo Meal 199 : {meal}</h6>
            <button className='btn btn-danger m-1' onClick={() => setMeal('Your order is confirmed.')}>
                Confirm Order
            </button>

            <br /><hr />


            <div style={{ height: '200px', width: '300px', border: '1px solid grey', padding: '20px', margin: '20px', background: 'wheat' }}>
                <h5>Job Application</h5>
                Name : <input type='text' placeholder='Enter Name' onChange={(e) => setName(e.target.value)} />

                <p>Name : {name}</p>

                Email : <input type='text' placeholder='Enter Email' onChange={(e) => setEmail(e.target.value)} />

                <p>Email : {email}</p>

            </div>

            <br /><hr />

            <div className='card m-4 p-3 w-25'>
                <h5> Electricity Bill Estimator</h5>
                <input type='number' className='form-control' placeholder='Enter unit' onChange={(e) => setUnit(e.target.value)} />

                <p>Estimated Bill : {unit * 8}</p>
            </div>

            <br /><hr />
            <div className='card p-3 m-4' style={{ width: '250px' }}>
                <h5>Restaurant Table Booking</h5>

                <select
                    className='form-select'
                    value={seating}
                    onChange={(e) => setSeating(e.target.value)}
                >
                    <option value=''>Select seating</option>
                    <option value='Indoor'>Indoor</option>
                    <option value='Outdoor'>Outdoor</option>
                    <option value='Rooftop'>Rooftop</option>
                </select>

                {seating && <p className='mt-3'>Selected Seating: {seating}</p>}
            </div>

            <hr />


        </>
    )
}

export default Practice
