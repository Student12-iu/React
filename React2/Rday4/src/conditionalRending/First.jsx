import Dashboard from './Dashboard';
import Login from './Login';
import Error from './Error';


const First = () => {

    let isLogin = false;

    let a = 10;
    let b = 20;

    const isLoading = true;

     const isError = true;


    return (
        <>
            <p>First.jsx</p>

            {/* conditional rendering */}

            {isLogin ? <h2>Welcome User</h2> : <h2>Please Login</h2>}

            {a > b ? "a" : "b"}

            {isLogin ? <Dashboard /> : <Login />}

            {isLoading && <p>Loading....</p>}

            {isError && <Error />}


        </>
    )
}

export default First
