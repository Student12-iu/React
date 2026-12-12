import { useEffect, useState } from 'react'

const Ex2 = () => {

    const [count, setCount] = useState(0);
    const [name, setName] = useState('loli');

    //case 2 : without dependency array

    useEffect(() => {
        console.log('Ex2 component rendered');  //on every render

    })

    return (
        <>
            <p>Ex2</p>

            <h2>Counter:{count}</h2>

            <button onClick={() => setCount(count + 1)}>Increase</button>

            <hr />

            <h2>Name : {name}</h2>

            <button onClick={() => setName('deepti')}>ChangeName</button>


        </>
    )
}

export default Ex2
