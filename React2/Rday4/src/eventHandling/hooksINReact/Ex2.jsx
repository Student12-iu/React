import { useState } from 'react'

const Ex2 = () => {

  const [count, setCount] = useState(0);

  const [user, setUser] = useState('abc');

  const [email, setEmail] = useState('depti@gmail.com');

  const [bikes, setBikes] = useState('Aprilla-RS-457');

  const [password, setPassword] = useState('');

  const [show, setShow] = useState(false);

  const [name, setName] = useState('');

  const [address, setAddress] = useState('');

  const [showw, setShoww] = useState(false);

  const [showww, setShowww] = useState(false);


  // let count = 0;

  // function changeCount(){
  //     setCount(count+1);
  //     console.log(count);

  // }


  return (
    <>

      <p>Ex2</p>

      <h3>Counter : {count}</h3>

      <button onClick={() => setCount(count + 1)} >++</button>

      <br />

      <h4>User : {user}</h4>
      <button onClick={() => setUser("loli")}>Change User</button>


      <hr />

      <p>Email : {email}</p>

      Email : <input type='text' onChange={(e) => setEmail(e.target.value)} />

      <hr />

      <p>Bikes : {bikes}</p>

      Bikes : <input type='text' onChange={(b) => setBikes(b.target.value)} />

      <hr />

      Password : <input type='password' onChange={(e) => setPassword(e.target.value)} />

      <br /> <br />

      <button onClick={() => setShow(true)}>Show Password</button>

      {show && <p>{password}</p>}

      <br /> <br />


      Name : <input type='text' onChange={(e) => setName(e.target.value)} />

      <button onClick={() => setShoww(true)}>Show Name</button>

      {showw && <p>{name}</p>}

      <br /> <br />

      Address : <input type='text' onChange={(e) => setAddress(e.target.value)} />

      <button onClick={() => setShowww(true)}>Show Name</button>

      {showww && <p>{address}</p>}


    </>
  )
}

export default Ex2
