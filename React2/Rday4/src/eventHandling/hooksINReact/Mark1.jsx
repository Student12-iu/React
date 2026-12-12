import { useState } from 'react'

const Mark1 = () => {

    const [count, setCount] = useState(0);

    const [show, setShow] = useState(false);

    const [color, setColor] = useState("grey");

    const [name, setName] = useState("");

    const [display, setDisplay] = useState("");


    return (
        <>

            <div className='container border border-dark p-3 w-auto d-inline-block m-2'>
                <p className='ms-4 fw-bold'>Counter : {count} </p>

                <button className='m-1 btn btn-primary rounded-pill' onClick={() => setCount(count + 1)}>Add</button>

                <button className='btn btn-danger rounded-pill' onClick={() => setCount(count - 1)}>Minus</button>
            </div>


            <div className='container border border-dark p-3 w-auto d-inline-block m-2'>

                <label className='fw-bold'>Password : </label> <input type={show ? "text" : "password"} placeholder="Enter Password" />

                <button className='btn btn-secondary ms-1' onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
            </div>

            <div className='container border border-dark p-3 w-auto d-inline-block m-2' style={{ backgroundColor: color }}>
                <h5>Change background color</h5>
            </div>
            <button className='btn btn-secondary rounded-pill' onClick={() => setColor("lightblue")}>Change Color</button>


            <div className='container border border-dark p-3 w-auto d-inline-block m-2'>

                <input type="text" placeholder="Enter Student Name" onChange={(e) => setName(e.target.value)} />

                <button className='btn btn-primary ms-1 rounded-pill' onClick={() => setDisplay(name)}>Submit</button>

                <h4>Student Name: {display}</h4>
            </div>


        </>
    )
}

export default Mark1
