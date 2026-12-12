function About() {

    let emp = {
        id: 202,
        name: 'sanket',
        address: 'pune'
    }

    let employess = [
        { eid: '111', name: 'satyam', salary: 10000 },
        { eid: '222', name: 'sanket', salary: 20000 },
        { eid: '333', name: 'sukuna', salary: 30000 },
        { eid: '444', name: 'zoro', salary: 40000 },
    ]

    let bikes = [
        { name: 's1000rr', cc: '1000', price: 2400000 },
        { name: 'R1M', cc: '1000', price: 3000000 },
        { name: 'Panigale v4', cc: '1100', price: 3500000 },
        { name: 'Aprilla RS457', cc: '475', price: 550000 },
    ]

    return (
        <>

            <h3 style={{'color': 'greenyellow', 'backgroundColor': 'blueviolet'}}>About Component</h3>
            <p>emp id : {emp.id}</p>
            <p>emp name : {emp.name}</p>
            <p>emp address : {emp.address}</p>

            {
                employess.map((e) => (
                    <p key={e.eid}>{e.eid} - {e.name} - {e.salary}</p>
                ))
            }


            {
                <table border="1" cellPadding="10" cellSpacing="0">

                    {
                        bikes.map((b) => (
                            <tr key={b.name}>
                                <td>{b.name}</td>
                                <td>{b.cc}</td>
                                <td>{b.price}</td>
                            </tr>
                        ))
                    }
                </table>
            }

            <br /><br />
            <button className="btn btn-primary">Click You</button>
            <br /><br />

        </>
    )
}
export default About
