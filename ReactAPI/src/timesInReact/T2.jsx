import { useState } from 'react'

const T2 = () => {

const [count , setCount] = useState(0);

function start(){

    setInterval(()=>{
        setCount(count => count+1);
    },1000);

}

  return (
    <>

    <p>T2.jsx</p>

    <h3>{count}</h3>

    <button onClick={start}>StartCounter</button>

    </>
  )
}

export default T2
