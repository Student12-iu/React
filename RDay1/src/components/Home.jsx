function Home() {

// javascript code

let email = 'itv@gmail.com';

function welcome(){
    alert('welcome user');

    for(let a of arr){
        console.log(a);
    }
}

let arr = [1,2,3,4,5,6,7,8,9];

let students = ['sanket', 'zoro', 'obito', 'sukuna', 'toji'];

let bikes = ['s1000rr', 'R1M', 'Panigale v4', 'Aprilla RS457'];

    return (
        <>
            <h3>Home Component</h3>
            <p>email id : {email}</p>

            <button onClick={welcome}>Welcome user</button>

            {
                arr.forEach((a)=>{
                    console.log(a);
                })
            }

            {arr.map((a)=>{
                return <p key={a}>{a}</p>
            })
            }

            <hr />

            {
                arr.map((a)=>(
                    <p key={a}>{a}</p>
                ))
            }

            <ul>
                {
                    students.map((s)=>(
                        <li key={s}>{s}</li>
                    ))
                }
            </ul>

            <ol>
                {
                    students.map((s)=>(
                        <li key={s}>{s}</li>
                    ))
                }
            </ol>

            <select name="" id="">
                {
                    students.map((s)=>(
                        <option key={s} value={s}>{s}</option>
                    ))
                }
            </select>

            <br /> <br /><br /><br /><br />

            <ol>
                {
                    bikes.map((b)=>(
                        <li key={b}>{b}</li>
                    ))
                }
            </ol>


            {/* <Header />
            header added
            <hr /> */}

            {/* <Footer />
            footer added */}
        </>
    )
}

export default Home;
