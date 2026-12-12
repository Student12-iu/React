import { useState } from 'react'

const T1 = () => {

    const [show, setShow] = useState(false);

    function welcome() {
        setShow(true);

        setTimeout(() => {
            setShow(false);
        }, 3000);
    }


    return (
        <>

            <p>Timeout</p>

            <button onClick={welcome}>Login</button>

            {show && <h3>Welcome to ITVedant</h3>}

        </>
    )
}

export default T1
