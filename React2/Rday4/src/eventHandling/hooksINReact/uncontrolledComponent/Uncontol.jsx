import { useRef } from 'react'

const Uncontol = () => {

    let userRef = useRef();
    let emailRef = useRef();

    function submit(e) {
        e.preventDefault();
        let user = userRef.current.value;
        let email = emailRef.current.value;
        console.log('user : ' + user);
        console.log('email : ' + email);
    }

    let bikeRef = useRef();
    let carRef = useRef();

    function wheel(e) {
        e.preventDefault();
        let bike = bikeRef.current.value;
        let car = carRef.current.value;
        console.log('bike : ' + bike);
        console.log('car : ' + car);
    }


    return (
        <>

            <form action="" onSubmit={submit} >

                User Name : <input type="text" ref={userRef} name="" id="" />
                <br /> <br />
                User Email : <input type="email" ref={emailRef} name="" id="" />
                <br /> <br />
                <input type="submit" name="" id="" />

            </form> <hr />


            <form action="" onSubmit={wheel} >

                bike : <input type="text" ref={bikeRef} />
                <br /> <br />
                car : <input type="text" ref={carRef} />
                <br /> <br />
                <input className='rounded-pill btn btn-primary' type="submit" />

            </form>


        </>
    )
}

export default Uncontol
