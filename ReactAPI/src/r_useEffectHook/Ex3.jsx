import { useEffect, useState } from 'react'

const Ex3 = () => {

    const [count, setCount] = useState(0);
    const [name, setName] = useState('loli');
    const [city , setCity] = useState('pune');

    // case 3 : with dependency array

    useEffect(() => {

        console.log('handling side effect on button click : count'); // on button click

    }, [count])

     useEffect(() => {

        console.log('handling side effect on button click : Name'); // on button click

    }, [name])


    return (
        <>

            <p>Ex2</p>

            <h2>Counter:{count}</h2>

            <button onClick={() => setCount(count + 1)}>Increase</button>

            <hr />

            <h2>Name : {name}</h2>

            <button onClick={() => setName('deepti')}>ChangeName</button>

            <hr />

            <h2>City : {city}</h2>

            <button onClick={() => setCity('Mumbai')}>ChangeCity</button>


        </>
    )
}

export default Ex3
