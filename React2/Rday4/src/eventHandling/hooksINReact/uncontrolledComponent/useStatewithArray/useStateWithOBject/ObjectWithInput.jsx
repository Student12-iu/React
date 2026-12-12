import { useState } from 'react'

const ObjectWithInput = () => {

  const [bikes, setBikes] = useState({
    name: 'Ducati',
    model: 'Panigale V4',
    cc: 1103
  });

  const [newName, setNewName] = useState('');

  function ChangeBike() {
    setBikes({
      ...bikes,
      name: newName
    });
  }

  return (
    <>


      <p>Name : {bikes.name}</p>
      <p>Model : {bikes.model}</p>
      <p>CC : {bikes.cc}</p>

      <input type="text" placeholder="Enter new bike name" value={newName} onChange={(e) => setNewName(e.target.value)} />

      <button className="ms-1 btn btn-primary" onClick={ChangeBike}>Change Bike</button>


    </>
  )
}

export default ObjectWithInput
