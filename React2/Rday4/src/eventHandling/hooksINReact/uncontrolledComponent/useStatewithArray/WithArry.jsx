import { useState } from 'react'

const WithArry = () => {

    const [names ,setNames] = useState(['Zoro','Obito']);

    function add()
    {
        setNames([...names,'Naruto']);
    }

    const [bikes , setBikes]= useState(['s1000rr','r1m']);

    function addBikes()
    {
        setBikes([...bikes,'Panigale v4']);
    }


  return (
    <>


    {names.map((n)=>(
        <p>{n}</p>
    ))}

    <button onClick={add}>Add</button>
    <hr />

    {bikes.map((b)=>(
        <p>{b}</p>
    ))}

    <button className="btn btn-primary" onClick={addBikes}>Add Bike</button>


    </>

  )
}

export default WithArry
