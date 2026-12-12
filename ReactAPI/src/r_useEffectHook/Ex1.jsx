import { useEffect, useState } from 'react'

const Ex1 = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('Ex1 component rendered');

    }, [])

    return (
        <>
            <p>Ex1.jsx</p>

            <h2>Counter :{count}</h2>

            <button onClick={() => setCount(count + 1)}>Increase</button>


        </>
    )
}

export default Ex1
