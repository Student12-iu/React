import { useState } from 'react'

const UseState = () => {


    // Task 1: Volume
    const [volume, setVolume] = useState(50);

    // Task 2: AC
    const [temp, setTemp] = useState(24);

    // Task 3: Water
    const [intake, setIntake] = useState(0);

    let arr = [1, 2, 3, 4, 5];

    return (
        <>


            <div className='d-flex gap-3 p-3'>

                {/* Task 1: Mobile Volume Controller */}
                <div className='card p-3' style={{ width: '280px' }}>
                    <h5>Volume Controller</h5>
                    <p>Volume: {volume}%</p>
                    <div className='d-flex gap-2'>
                        <button className='btn btn-primary' onClick={() => setVolume(Math.min(100, volume + 10))}>Increase Volume</button>
                        <button className='btn btn-secondary' onClick={() => setVolume(Math.max(0, volume - 10))}>Decrease Volume</button>
                        <button className='btn btn-danger' onClick={() => setVolume(0)}>Mute</button>
                    </div>
                </div>

                {/* Task 2: Smart AC Controller */}
                <div className='card p-3' style={{ width: '280px' }}>
                    <h5>Smart AC Controller</h5>
                    <p>Temperature: {temp}°C</p>
                    <div className='d-flex gap-2'>
                        <button className='btn btn-primary' onClick={() => setTemp(temp + 1)}>+1°C</button>
                        <button className='btn btn-secondary' onClick={() => setTemp(temp - 1)}>-1°C</button>
                        <button className='btn btn-warning' onClick={() => setTemp(24)}>Reset</button>
                    </div>
                </div>

                {/* Task 3: Water Intake Tracker */}
                <div className='card p-3' style={{ width: '280px' }}>
                    <h5>Water Intake Tracker</h5>
                    <p>Total Intake: {intake} ml</p>
                    <div className='d-flex gap-2'>
                        <button className='btn btn-primary' onClick={() => setIntake(intake + 250)}>+250 ml</button>
                        <button className='btn btn-info' onClick={() => setIntake(intake + 500)}>+500 ml</button>
                        <button className='btn btn-warning' onClick={() => setIntake(0)}>Reset</button>
                    </div>
                </div>

            </div>
            <hr />

            Arr: {arr}

            {arr.map((e) =>
                <li>{e}</li>)}

        </>
    )
}

export default UseState
